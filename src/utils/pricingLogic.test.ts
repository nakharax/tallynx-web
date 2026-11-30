import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRICING_TIER_IDS,
  getFeatureComparisonMatrix,
  getPricingFaq,
  getPricingPageCopy,
  getPricingTiers,
  resolveTierCtaTarget,
  toggleBillingCadence,
} from './pricingLogic';

test('pricing tiers cover FREE, PRO, and LIFETIME in exact order across EN and TH without invented paid prices', () => {
  assert.deepEqual(PRICING_TIER_IDS, ['free', 'pro', 'lifetime']);

  for (const lang of ['en', 'th'] as const) {
    for (const cadence of ['monthly', 'annual'] as const) {
      const tiers = getPricingTiers(lang, cadence);
      assert.deepEqual(tiers.map((tier) => tier.id), ['free', 'pro', 'lifetime']);
      assert.deepEqual(tiers.map((tier) => tier.code), ['FREE', 'PRO', 'LIFETIME']);

      const [free, pro, lifetime] = tiers;

      // FREE pricing display
      if (lang === 'en') {
        assert.equal(free.priceLabel, '$0');
        assert.equal(free.priceSubtext, 'Free to start');
      } else {
        assert.equal(free.priceLabel, 'ฟรี');
        assert.equal(free.priceSubtext, 'เริ่มใช้ทันที');
      }
      assert.equal(free.licenseKeyPrefix, null);
      assert.equal(free.features.length, 4);

      // PRO entitlement & Pricing TBA guard
      assert.equal(pro.licenseKeyPrefix, 'GHR-PRO-*');
      assert.equal(pro.priceLabel, lang === 'th' ? 'รอประกาศราคา' : 'Pricing TBA');
      assert.equal(pro.features.length, 4);

      // LIFETIME entitlement, One-Time License badge, & Pricing TBA guard
      assert.equal(lifetime.licenseKeyPrefix, 'GHR-LIFE-*');
      assert.equal(lifetime.priceLabel, lang === 'th' ? 'รอประกาศราคา' : 'Pricing TBA');
      assert.match(lifetime.badge, lang === 'th' ? /จ่ายครั้งเดียว|ถาวร/ : /One-Time License/i);
      assert.equal(lifetime.features.length, 3);

      // Strictly forbid invented numeric currency amounts for PRO and LIFETIME
      for (const paidTier of [pro, lifetime]) {
        const priceFields = [
          paidTier.priceLabel,
          paidTier.priceSubtext,
          paidTier.cadencePreviewLabel,
          paidTier.badge,
        ].join(' ');
        assert.doesNotMatch(priceFields, /\$\s*\d+/);
        assert.doesNotMatch(priceFields, /฿\s*\d+/);
        assert.doesNotMatch(priceFields, /\b\d+\s*(usd|thb|บาท)\b/i);
      }
    }
  }
});

test('billing cadence toggle flips between monthly and annual and updates PRO preview while keeping LIFETIME one-time', () => {
  assert.equal(toggleBillingCadence('monthly'), 'annual');
  assert.equal(toggleBillingCadence('annual'), 'monthly');

  for (const lang of ['en', 'th'] as const) {
    const monthlyTiers = getPricingTiers(lang, 'monthly');
    const annualTiers = getPricingTiers(lang, 'annual');

    // PRO preview text reflects selected cadence
    assert.notEqual(monthlyTiers[1].priceSubtext, annualTiers[1].priceSubtext);
    assert.notEqual(monthlyTiers[1].cadencePreviewLabel, annualTiers[1].cadencePreviewLabel);
    assert.equal(monthlyTiers[1].priceLabel, annualTiers[1].priceLabel);

    // FREE and LIFETIME stay stable across billing cadence toggle
    assert.deepEqual(monthlyTiers[0], annualTiers[0]);
    assert.deepEqual(monthlyTiers[2], annualTiers[2]);
  }
});

test('tier CTA routing sends FREE to TallyNX Desk externally and PRO/LIFETIME to /onboarding internally', () => {
  const deskUrl = 'https://desk.tallynx.com/?lang=en&theme=dark&source=pricing_free_cta';

  assert.deepEqual(resolveTierCtaTarget('free', deskUrl), {
    kind: 'desk',
    href: deskUrl,
    external: true,
  });
  assert.deepEqual(resolveTierCtaTarget('pro', deskUrl), {
    kind: 'onboarding',
    href: '/onboarding',
    external: false,
  });
  assert.deepEqual(resolveTierCtaTarget('lifetime', deskUrl), {
    kind: 'onboarding',
    href: '/onboarding',
    external: false,
  });
});

test('comparison matrix, FAQ, and page copy are complete in both EN and TH and remain strictly non-custodial', () => {
  const enMatrix = getFeatureComparisonMatrix('en');
  const thMatrix = getFeatureComparisonMatrix('th');
  assert.equal(enMatrix.length, thMatrix.length);
  assert.ok(enMatrix.length >= 8);
  assert.deepEqual(enMatrix.map((row) => row.id), thMatrix.map((row) => row.id));

  const enFaq = getPricingFaq('en');
  const thFaq = getPricingFaq('th');
  assert.equal(enFaq.length, thFaq.length);
  assert.ok(enFaq.length >= 4);
  assert.deepEqual(enFaq.map((item) => item.id), thFaq.map((item) => item.id));

  const thCopy = getPricingPageCopy('th');
  assert.match(thCopy.title, /[\u0E00-\u0E7F]/);
  assert.match(thCopy.subtitle, /[\u0E00-\u0E7F]/);

  const allText = [
    ...Object.values(getPricingPageCopy('en')),
    ...Object.values(getPricingPageCopy('th')),
    ...getPricingTiers('en', 'monthly').flatMap((t) => [t.badge, t.priceLabel, t.priceSubtext, t.summary, ...t.features]),
    ...getPricingTiers('th', 'annual').flatMap((t) => [t.badge, t.priceLabel, t.priceSubtext, t.summary, ...t.features]),
    ...enFaq.flatMap((f) => [f.question, f.answer]),
    ...thFaq.flatMap((f) => [f.question, f.answer]),
  ].join('\n');

  const forbiddenTerms = [
    ['guaranteed', 'profit'].join(' '),
    ['guaranteed', 'pass'].join(' '),
    ['risk', 'free'].join('-'),
    ['buy/sell', 'signal'].join(' '),
    '\u0E01\u0E33\u0E44\u0E23\u0E41\u0E19\u0E48\u0E19\u0E2D\u0E19',
    '\u0E1C\u0E48\u0E32\u0E19\u0E41\u0E19\u0E48\u0E19\u0E2D\u0E19',
    '\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19\u0E01\u0E33\u0E44\u0E23',
    '\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E35\u0E48\u0E22\u0E07',
  ];
  const lowerAllText = allText.toLowerCase();
  for (const term of forbiddenTerms) {
    assert.equal(lowerAllText.includes(term), false, `Unexpected forbidden term: ${term}`);
  }
});
