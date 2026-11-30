import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  KeyRound,
  Minus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Language } from '../utils/i18n';
import {
  type BillingCadence,
  type MatrixCellValue,
  getFeatureComparisonMatrix,
  getPricingFaq,
  getPricingPageCopy,
  getPricingTiers,
  resolveTierCtaTarget,
} from '../utils/pricingLogic';

interface PricingSectionProps {
  lang: Language;
  isDark: boolean;
  deskLaunchUrl: string;
  onNavigate: (path: string) => void;
}

function renderMatrixCell(
  value: MatrixCellValue,
  lang: Language,
  highlightCol = false
) {
  const isTh = lang === 'th';
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex items-center justify-center">
        <Check
          aria-hidden="true"
          className={`h-4 w-4 ${highlightCol ? 'text-focus' : 'text-positive'}`}
        />
        <span className="sr-only">{isTh ? 'มีให้ใช้งาน' : 'Included'}</span>
      </span>
    ) : (
      <span className="inline-flex items-center justify-center">
        <Minus aria-hidden="true" className="h-4 w-4 text-muted/50" />
        <span className="sr-only">{isTh ? 'ไม่มีในแพ็กเกจนี้' : 'Not included'}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-block font-mono text-[11px] font-semibold leading-snug ${
        highlightCol ? 'text-focus' : 'text-ink'
      }`}
    >
      {value}
    </span>
  );
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  lang,
  deskLaunchUrl,
  onNavigate,
}) => {
  const isTh = lang === 'th';
  const [cadence, setCadence] = useState<BillingCadence>('monthly');
  const [openFaqId, setOpenFaqId] = useState<string | null>('tba-pricing');

  const copy = useMemo(() => getPricingPageCopy(lang), [lang]);
  const tiers = useMemo(() => getPricingTiers(lang, cadence), [lang, cadence]);
  const matrixRows = useMemo(() => getFeatureComparisonMatrix(lang), [lang]);
  const faqItems = useMemo(() => getPricingFaq(lang), [lang]);

  const handleInternalLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="pricing"
      data-testid="pricing-section-page"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Header & Billing Cadence Toggle */}
        <div className="flex flex-col gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-focus">
              {copy.eyebrow}
            </div>
            <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              {copy.title}
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
              {copy.subtitle}
            </p>
          </div>

          {/* Monthly / Annual Cadence Preview Toggle */}
          <div className="flex shrink-0 flex-col gap-2 lg:items-end">
            <div
              role="group"
              aria-label={copy.cadenceGroupLabel}
              data-testid="pricing-cadence-toggle"
              className="inline-flex items-center gap-1 rounded-xl border border-hairline bg-panel p-1"
            >
              <button
                type="button"
                data-testid="cadence-btn-monthly"
                aria-pressed={cadence === 'monthly'}
                onClick={() => setCadence('monthly')}
                className={`min-h-9 cursor-pointer rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                  cadence === 'monthly'
                    ? 'bg-accent-solid text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {copy.monthlyLabel}
              </button>
              <button
                type="button"
                data-testid="cadence-btn-annual"
                aria-pressed={cadence === 'annual'}
                onClick={() => setCadence('annual')}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                  cadence === 'annual'
                    ? 'bg-accent-solid text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <span>{copy.annualLabel}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    cadence === 'annual'
                      ? 'bg-white/20 text-white'
                      : 'bg-focus/10 text-focus'
                  }`}
                >
                  TBA
                </span>
              </button>
            </div>
            <p className="max-w-xs text-[11px] leading-snug text-muted lg:text-right">
              {copy.cadencePreviewHint}
            </p>
          </div>
        </div>

        {/* Tier Cards Grid */}
        <div
          data-testid="pricing-tiers-grid"
          className="grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {tiers.map((tier) => {
            const target = resolveTierCtaTarget(tier.id, deskLaunchUrl);
            const isPro = tier.id === 'pro';
            const isLifetime = tier.id === 'lifetime';

            return (
              <article
                key={tier.id}
                data-testid={`pricing-tier-card-${tier.id}`}
                className={`desk-panel flex flex-col justify-between p-6 sm:p-7 transition-colors ${
                  tier.highlighted
                    ? 'border-focus/80 ring-1 ring-focus/25'
                    : 'hover:border-focus/60'
                }`}
              >
                <div>
                  {/* Top Row: Tier Code + Status Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-wider text-focus">
                      {tier.code}
                    </span>
                    <span
                      data-testid={`pricing-tier-badge-${tier.id}`}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isPro
                          ? 'border-focus/35 bg-focus/10 text-focus'
                          : isLifetime
                            ? 'border-positive/35 bg-positive/10 text-positive'
                            : 'border-hairline bg-canvas text-muted'
                      }`}
                    >
                      {isLifetime && <Sparkles aria-hidden="true" className="h-3 w-3" />}
                      <span>{tier.badge}</span>
                    </span>
                  </div>

                  {/* Price Block */}
                  <div className="mt-5">
                    <div
                      data-testid={`pricing-tier-price-${tier.id}`}
                      className="font-display text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl"
                    >
                      {tier.priceLabel}
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-muted">
                      {tier.priceSubtext}
                    </p>
                  </div>

                  {/* License Key / Billing Preview Spec Strip */}
                  <div className="mt-4 rounded-xl border border-hairline bg-canvas/85 px-3.5 py-2.5 dark:bg-[#0B0F17]/80">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                        <KeyRound aria-hidden="true" className="h-3.5 w-3.5 text-focus" />
                        <span>
                          {tier.licenseKeyPrefix
                            ? copy.licenseKeyLabel
                            : copy.noKeyRequiredLabel}
                        </span>
                      </span>
                      {tier.licenseKeyPrefix && (
                        <code
                          data-testid={`pricing-tier-key-${tier.id}`}
                          className="rounded border border-hairline bg-panel px-1.5 py-0.5 font-mono text-[11px] font-bold text-ink"
                        >
                          {tier.licenseKeyPrefix}
                        </code>
                      )}
                    </div>
                    <p
                      data-testid={`pricing-tier-cadence-note-${tier.id}`}
                      className="mt-1.5 font-mono text-[11px] text-muted"
                    >
                      {tier.cadencePreviewLabel}
                    </p>
                  </div>

                  {/* Tier Summary */}
                  <p className="mt-4 text-xs leading-relaxed text-muted sm:text-sm">
                    {tier.summary}
                  </p>

                  {/* Entitlement Feature List */}
                  <ul className="mt-5 space-y-2.5 border-t border-hairline pt-5 text-xs text-ink">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 leading-relaxed">
                        <CheckCircle2
                          aria-hidden="true"
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPro ? 'text-focus' : 'text-positive'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tier CTA */}
                <div className="mt-7 pt-2">
                  {target.external ? (
                    <a
                      href={target.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`pricing-cta-${tier.id}`}
                      className="tnx-hero-secondary min-h-11 w-full gap-2 rounded-xl px-4 text-xs transition-colors"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <a
                      href={target.href}
                      onClick={(event) => handleInternalLink(event, target.href)}
                      data-testid={`pricing-cta-${tier.id}`}
                      className={
                        isPro
                          ? 'desk-primary min-h-11 w-full px-4 text-xs'
                          : 'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-[#141618] px-4 text-xs font-semibold text-white transition-colors hover:border-focus hover:bg-accent-solid dark:bg-white dark:text-[#141618] dark:hover:bg-accent-solid dark:hover:text-white'
                      }
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Structured Feature Comparison Matrix */}
        <section
          aria-labelledby="pricing-matrix-heading"
          data-testid="pricing-comparison-matrix"
          className="space-y-4"
        >
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-focus">
              {copy.matrixEyebrow}
            </div>
            <h2
              id="pricing-matrix-heading"
              className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-ink"
            >
              {copy.matrixTitle}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
              {copy.matrixSubtitle}
            </p>
          </div>

          <div className="desk-panel overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-hairline bg-canvas/80 dark:bg-[#0B0F17]/80">
                    <th
                      scope="col"
                      className="px-5 py-3.5 text-xs font-semibold text-ink"
                    >
                      {copy.matrixFeatureCol}
                    </th>
                    <th
                      scope="col"
                      className="w-36 px-4 py-3.5 text-center font-mono text-xs font-bold text-ink"
                    >
                      <div>FREE</div>
                      <div className="mt-0.5 text-[10px] font-medium text-muted">
                        {isTh ? 'ฟรี' : '$0'}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="w-44 bg-focus/5 px-4 py-3.5 text-center font-mono text-xs font-bold text-focus"
                    >
                      <div>PRO</div>
                      <div className="mt-0.5 text-[10px] font-medium text-muted">
                        GHR-PRO-* · {isTh ? 'รอประกาศราคา' : 'TBA'}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="w-44 px-4 py-3.5 text-center font-mono text-xs font-bold text-ink"
                    >
                      <div>LIFETIME</div>
                      <div className="mt-0.5 text-[10px] font-medium text-muted">
                        GHR-LIFE-* · {isTh ? 'รอประกาศราคา' : 'TBA'}
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline text-xs">
                  {matrixRows.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-canvas/70 dark:hover:bg-neutral-900/50"
                    >
                      <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-wide text-muted">
                          {row.group}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-ink">
                          {row.feature}
                        </div>
                      </th>
                      <td className="px-4 py-3.5 text-center">
                        {renderMatrixCell(row.free, lang)}
                      </td>
                      <td className="bg-focus/5 px-4 py-3.5 text-center">
                        {renderMatrixCell(row.pro, lang, true)}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {renderMatrixCell(row.lifetime, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Pricing & Licensing FAQ */}
        <section
          aria-labelledby="pricing-faq-heading"
          data-testid="pricing-faq"
          className="space-y-4"
        >
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-focus">
              {copy.faqEyebrow}
            </div>
            <h2
              id="pricing-faq-heading"
              className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-ink"
            >
              {copy.faqTitle}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
              {copy.faqSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {faqItems.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="desk-panel overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`pricing-faq-answer-${item.id}`}
                    data-testid={`pricing-faq-trigger-${item.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-ink">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-muted transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-focus' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`pricing-faq-answer-${item.id}`}
                      className="border-t border-hairline px-5 py-3.5 text-xs leading-relaxed text-muted"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Non-Custodial Pure SaaS Boundary Banner */}
        <div
          data-testid="pricing-safe-harbor-banner"
          className="desk-panel flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-focus/10 text-focus">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-xs font-bold text-ink">
                {copy.safeHarborTitle}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {copy.safeHarborNote}
              </p>
            </div>
          </div>
          <a
            href="/infrastructure"
            onClick={(event) => handleInternalLink(event, '/infrastructure')}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-focus hover:underline whitespace-nowrap"
          >
            <span>
              {isTh ? 'ดูสถาปัตยกรรม MT5 Bridge' : 'Inspect MT5 Bridge Safety'}
            </span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
