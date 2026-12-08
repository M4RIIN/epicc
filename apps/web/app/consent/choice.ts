import { consentStorageKey, consentValidityInDays } from '../content/consent';

export type ConsentChoice = { analytics: boolean; media: boolean };

type StoredChoice = ConsentChoice & { savedAt: number };

export const rejectAll: ConsentChoice = { analytics: false, media: false };
export const acceptAll: ConsentChoice = { analytics: true, media: true };

const millisecondsPerDay = 24 * 60 * 60 * 1000;

function isStoredChoice(value: unknown): value is StoredChoice {
  if (typeof value !== 'object' || value === null) return false;
  const { analytics, media, savedAt } = value as Record<string, unknown>;
  return (
    typeof analytics === 'boolean' &&
    typeof media === 'boolean' &&
    typeof savedAt === 'number'
  );
}

function isStillValid({ savedAt }: StoredChoice) {
  return Date.now() - savedAt < consentValidityInDays * millisecondsPerDay;
}

export function readConsentChoice(): ConsentChoice | undefined {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(consentStorageKey) ?? 'null',
    );
    if (!isStoredChoice(stored) || !isStillValid(stored)) return undefined;
    return { analytics: stored.analytics, media: stored.media };
  } catch {
    return undefined;
  }
}

export function saveConsentChoice({ analytics, media }: ConsentChoice) {
  try {
    const stored: StoredChoice = { analytics, media, savedAt: Date.now() };
    localStorage.setItem(consentStorageKey, JSON.stringify(stored));
  } catch {
    return;
  }
}
