import { StudioStatus, GenerateSpeechResult } from '../types';
import { getOrCreateVisitorId } from './visitorId';

/**
 * Fetch current TTS studio quota, availability and model status
 */
export async function fetchStudioStatus(): Promise<StudioStatus> {
  const visitorId = getOrCreateVisitorId();
  try {
    const response = await fetch('/api/tts/status', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'x-visitor-id': visitorId,
      },
      cache: 'no-store',
    });

    const defaultLimit = Number(process.env.NEXT_PUBLIC_TTS_DAILY_LIMIT || 3);

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      return {
        success: false,
        status: response.status === 429 ? 'exhausted' : 'error',
        isAvailable: false,
        maxCharacters: 500,
        visitorRemaining: 0,
        visitorLimit: defaultLimit,
        globalRemaining: 0,
        voice: 'Shaivik AI Studio Voice',
        model: 'fish-audio/s2.1-pro-free:free',
        reason: data.error || 'TTS Studio service currently unavailable',
      };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('[ttsApi] Failed to fetch studio status:', error);
    const defaultLimit = Number(process.env.NEXT_PUBLIC_TTS_DAILY_LIMIT || 3);
    return {
      success: false,
      status: 'error',
      isAvailable: true,
      maxCharacters: 500,
      visitorRemaining: defaultLimit,
      visitorLimit: defaultLimit,
      globalRemaining: 40,
      voice: 'Shaivik AI Studio Voice',
      model: 'fish-audio/s2.1-pro-free:free',
      reason: 'Could not connect to Shaivik AI backend server.',
    };
  }
}

/**
 * Generate speech from text using Shaivik AI public TTS endpoint
 */
export async function generateSpeech(
  text: string,
  speed: number = 1.0,
  options?: { referenceAudioBase64?: string; referenceText?: string }
): Promise<GenerateSpeechResult> {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('Please enter text to generate speech.');
  }

  if (trimmed.length > 500) {
    throw new Error(`Text exceeds public demo limit of 500 characters (current: ${trimmed.length}).`);
  }

  const visitorId = getOrCreateVisitorId();

  let response: Response;
  try {
    response = await fetch('/api/tts/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg, application/json',
        'x-visitor-id': visitorId,
      },
      body: JSON.stringify({
        text: trimmed,
        speed,
        referenceAudioBase64: options?.referenceAudioBase64,
        referenceText: options?.referenceText,
      }),
    });
  } catch {
    throw new Error('Could not connect to Shaivik AI speech synthesis service. Please try again shortly.');
  }

  const contentType = response.headers.get('content-type') || '';

  if (!response.ok) {
    let errorMessage = `Generation failed (${response.status})`;
    try {
      if (contentType.includes('application/json')) {
        const errorJson = await response.json();
        if (typeof errorJson.error === 'string') {
          errorMessage = errorJson.error;
        } else if (typeof errorJson.error === 'object' && errorJson.error?.message) {
          errorMessage = errorJson.error.message;
        } else if (typeof errorJson.message === 'string') {
          errorMessage = errorJson.message;
        }
      } else {
        const errorText = await response.text();
        if (errorText) errorMessage = errorText;
      }
    } catch {
      // Fallback
    }

    if (response.status === 429) {
      throw new Error(errorMessage || 'Demo quota reached. Please try again tomorrow.');
    } else if (response.status === 400) {
      throw new Error(errorMessage || 'Invalid text input provided.');
    } else {
      throw new Error(errorMessage || 'Speech synthesis failed. Please try again.');
    }
  }

  const blob = await response.blob();
  if (!blob || blob.size === 0) {
    throw new Error('Received empty audio stream from speech synthesis service.');
  }

  let filename = `shaivik-voice-${Date.now()}.mp3`;
  const disposition = response.headers.get('content-disposition');
  if (disposition && disposition.includes('filename=')) {
    const match = disposition.match(/filename="?([^";]+)"?/);
    if (match && match[1]) {
      filename = match[1];
    }
  }

  const voiceSourceHeader = response.headers.get('x-voice-source');
  const isCloned = voiceSourceHeader === 'uploaded' || (Boolean(options?.referenceAudioBase64) && voiceSourceHeader !== 'local_fallback' && voiceSourceHeader !== 'default');

  const audioUrl = URL.createObjectURL(blob);

  return {
    audioUrl,
    blob,
    filename,
    sizeBytes: blob.size,
    voiceType: isCloned ? 'cloned' : 'default',
    referenceSource: voiceSourceHeader || (options?.referenceAudioBase64 ? 'uploaded' : 'default'),
  };
}

/**
 * Safely revokes an object URL to free browser memory
 */
export function revokeAudioUrl(url: string | null | undefined): void {
  if (url && url.startsWith('blob:')) {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore
    }
  }
}

