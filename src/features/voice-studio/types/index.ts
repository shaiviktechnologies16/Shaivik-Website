export interface StudioStatus {
  success: boolean;
  status: 'ready' | 'exhausted' | 'busy' | 'error';
  isAvailable: boolean;
  maxCharacters: number;
  visitorRemaining: number;
  visitorLimit: number;
  globalRemaining: number;
  voice: string;
  model: string;
  reason?: string;
  resetsIn?: string;
}

export interface SampleSentence {
  id: string;
  language: 'Telugu' | 'English';
  label: string;
  text: string;
}

export type PlaybackSpeed = 0.8 | 1.0 | 1.2;

export interface GenerateSpeechResult {
  audioUrl: string;
  blob: Blob;
  filename: string;
  sizeBytes: number;
  voiceType?: 'cloned' | 'default';
  referenceSource?: string;
}

