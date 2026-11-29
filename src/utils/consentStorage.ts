import { useCallback, useEffect, useState } from 'react';

export const CONSENT_STORAGE_NAME = 'tallynx.consent.v1';
export const CONSENT_CHANGE_EVENT = 'tallynx:consent-change';

export interface ConsentPreferences {
  decided: boolean;
  analytics: boolean;
  updatedAt?: number;
}

export const DEFAULT_CONSENT_PREFERENCES: Readonly<ConsentPreferences> = Object.freeze({
  decided: false,
  analytics: false,
});

export function parseConsentPreferences(raw: string | null | undefined): ConsentPreferences {
  if (!raw) {
    return { ...DEFAULT_CONSENT_PREFERENCES };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed !== 'object' || parsed === null) {
      return { ...DEFAULT_CONSENT_PREFERENCES };
    }
    const decided = parsed.decided === true;
    const analytics = decided && parsed.analytics === true;
    const updatedAt =
      typeof parsed.updatedAt === 'number' && Number.isFinite(parsed.updatedAt)
        ? parsed.updatedAt
        : undefined;
    return updatedAt !== undefined
      ? { decided, analytics, updatedAt }
      : { decided, analytics };
  } catch {
    return { ...DEFAULT_CONSENT_PREFERENCES };
  }
}

export function readConsentPreferences(): ConsentPreferences {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_CONSENT_PREFERENCES };
  }
  try {
    return parseConsentPreferences(window.localStorage.getItem(CONSENT_STORAGE_NAME));
  } catch {
    return { ...DEFAULT_CONSENT_PREFERENCES };
  }
}

export function writeConsentPreferences(
  next: Pick<ConsentPreferences, 'decided' | 'analytics'>
): ConsentPreferences {
  const normalized: ConsentPreferences = {
    decided: Boolean(next.decided),
    analytics: Boolean(next.decided) && Boolean(next.analytics),
    updatedAt: Date.now(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_NAME, JSON.stringify(normalized));
    } catch {
      // Storage may be unavailable in restricted or private browsing contexts.
    }
    window.dispatchEvent(
      new CustomEvent<ConsentPreferences>(CONSENT_CHANGE_EVENT, { detail: normalized })
    );
  }

  return normalized;
}

export function subscribeConsentPreferences(
  listener: (prefs: ConsentPreferences) => void
): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleCustomEvent = (event: Event) => {
    const customEvent = event as CustomEvent<ConsentPreferences>;
    if (customEvent.detail && typeof customEvent.detail === 'object') {
      listener(customEvent.detail);
    } else {
      listener(readConsentPreferences());
    }
  };

  const handleStorageEvent = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_NAME || event.key === null) {
      listener(readConsentPreferences());
    }
  };

  window.addEventListener(CONSENT_CHANGE_EVENT, handleCustomEvent);
  window.addEventListener('storage', handleStorageEvent);

  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, handleCustomEvent);
    window.removeEventListener('storage', handleStorageEvent);
  };
}

export function useConsentPreferences() {
  const [consent, setConsent] = useState<ConsentPreferences>(() => readConsentPreferences());

  useEffect(() => {
    setConsent(readConsentPreferences());
    return subscribeConsentPreferences(setConsent);
  }, []);

  const setConsentPreferences = useCallback(
    (next: Pick<ConsentPreferences, 'decided' | 'analytics'>) => {
      const saved = writeConsentPreferences(next);
      setConsent(saved);
      return saved;
    },
    []
  );

  const acceptAnalytics = useCallback(
    () => setConsentPreferences({ decided: true, analytics: true }),
    [setConsentPreferences]
  );

  const rejectAnalytics = useCallback(
    () => setConsentPreferences({ decided: true, analytics: false }),
    [setConsentPreferences]
  );

  return {
    consent,
    acceptAnalytics,
    rejectAnalytics,
    setConsentPreferences,
  };
}
