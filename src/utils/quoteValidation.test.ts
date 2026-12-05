import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateQuoteReference,
  isValidHttpUrl,
  validateQuoteInput,
} from './quoteValidation';

test('rejects submission without consent', () => {
  const result = validateQuoteInput({
    name: 'Mario Reyes',
    email: 'mario@example.com',
    service: 'music-video',
    budget: '1000-2500',
    vision: 'Dark rainy cyberpunk street scene synced to heavy 808s.',
    consent: false,
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.match(result.error, /confirm/i);
  }
});

test('rejects short vision text and invalid email', () => {
  const badEmail = validateQuoteInput({
    name: 'Mario Reyes',
    email: 'not-an-email',
    service: 'visual-effects',
    vision: 'Surreal glass shards floating in a dark subway tunnel.',
    consent: true,
  });
  assert.equal(badEmail.ok, false);

  const shortVision = validateQuoteInput({
    name: 'Mario Reyes',
    email: 'mario@example.com',
    service: 'visual-effects',
    vision: 'Too short',
    consent: true,
  });
  assert.equal(shortVision.ok, false);
});

test('validates optional URL strictly to http/https', () => {
  assert.equal(isValidHttpUrl('https://soundcloud.com/artist/track'), true);
  assert.equal(isValidHttpUrl('http://example.com/ref'), true);
  assert.equal(isValidHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidHttpUrl('not-a-url'), false);
});

test('accepts valid quote payload and sanitizes fields', () => {
  const result = validateQuoteInput({
    name: '  Mario Reyes  ',
    email: 'mario@example.com',
    artist: 'Underground Kid',
    service: 'release-visuals',
    budget: '500-1000',
    vision: 'Chrome boombox floating over neon rain puddle for single rollout.',
    link: 'https://open.spotify.com/track/example',
    releaseDate: '2026-12-20',
    consent: true,
    requestId: 'abc123def456',
  });
  assert.equal(result.ok, true);
  if (result.ok && !result.honeypot) {
    assert.equal(result.data.name, 'Mario Reyes');
    assert.equal(result.data.service, 'release-visuals');
    assert.equal(result.data.budget, '500-1000');
  }
});

test('flags honeypot submissions cleanly', () => {
  const result = validateQuoteInput({
    website: 'https://spam.example',
    consent: false,
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.honeypot, true);
  }
});

test('generates well-formed UFX reference code', () => {
  const ref = generateQuoteReference('9f8e7d6c-1234');
  assert.match(ref, /^UFX-\d{8}-9F8E7D$/);
});
