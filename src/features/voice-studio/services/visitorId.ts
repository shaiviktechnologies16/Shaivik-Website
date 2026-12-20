const VISITOR_ID_KEY = 'shv_voice_visitor_id';

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') {
    return 'anonymous-server-visitor';
  }

  try {
    let visitorId = localStorage.getItem(VISITOR_ID_KEY);
    if (!visitorId) {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        visitorId = crypto.randomUUID();
      } else {
        visitorId = 'vst_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
      }
      localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }
    return visitorId;
  } catch {
    return 'vst_fallback_' + Math.random().toString(36).substring(2, 10);
  }
}

