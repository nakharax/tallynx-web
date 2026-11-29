import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONSENT_STORAGE_NAME,
  DEFAULT_CONSENT_PREFERENCES,
  parseConsentPreferences,
} from './consentStorage';

test('parseConsentPreferences defaults to undecided with analytics disabled (fail-closed)', () => {
  assert.equal(CONSENT_STORAGE_NAME, 'tallynx.consent.v1');
  assert.deepEqual(DEFAULT_CONSENT_PREFERENCES, { decided: false, analytics: false });
  assert.deepEqual(parseConsentPreferences(null), { decided: false, analytics: false });
  assert.deepEqual(parseConsentPreferences(''), { decided: false, analytics: false });
  assert.deepEqual(parseConsentPreferences('{invalid-json'), { decided: false, analytics: false });
});

test('parseConsentPreferences enforces decided=true before enabling analytics', () => {
  assert.deepEqual(
    parseConsentPreferences(JSON.stringify({ decided: false, analytics: true })),
    { decided: false, analytics: false }
  );
  assert.deepEqual(
    parseConsentPreferences(JSON.stringify({ decided: true, analytics: false, updatedAt: 1700000000000 })),
    { decided: true, analytics: false, updatedAt: 1700000000000 }
  );
  assert.deepEqual(
    parseConsentPreferences(JSON.stringify({ decided: true, analytics: true, updatedAt: 1700000000001 })),
    { decided: true, analytics: true, updatedAt: 1700000000001 }
  );
});
