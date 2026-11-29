import React from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import type { Language } from '../utils/i18n';
import { useConsentPreferences } from '../utils/consentStorage';

interface ConsentBannerProps {
  lang: Language;
  forceOpen?: boolean;
  onClose?: () => void;
  onNavigate: (path: string) => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({
  lang,
  forceOpen = false,
  onClose,
  onNavigate,
}) => {
  const { consent, acceptAnalytics, rejectAnalytics } = useConsentPreferences();
  const isTh = lang === 'th';

  const isVisible = forceOpen || !consent.decided;
  if (!isVisible) return null;

  const handleEssentialOnly = () => {
    rejectAnalytics();
    onClose?.();
  };

  const handleAcceptAnalytics = () => {
    acceptAnalytics();
    onClose?.();
  };

  const handleOpenPrivacy = (event: React.MouseEvent<HTMLAnchorElement>) => {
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
    onClose?.();
    onNavigate('/privacy');
  };

  return (
    <aside
      role="dialog"
      aria-modal={forceOpen ? 'true' : undefined}
      aria-label={isTh ? 'การตั้งค่าคุกกี้และข้อมูลสถิติ' : 'Cookie and Telemetry Preferences'}
      data-testid="consent-banner"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-xl border border-hairline bg-panel p-4 shadow-xl sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <Cookie className="h-3.5 w-3.5 text-focus" aria-hidden="true" />
              {isTh ? 'ความเป็นส่วนตัวและคุกกี้ (PDPA / GDPR)' : 'Privacy & Analytics Preferences'}
            </span>
            {consent.decided && (
              <span className="inline-flex items-center gap-1 rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted">
                <ShieldCheck className="h-3 w-3 text-focus" aria-hidden="true" />
                {consent.analytics
                  ? isTh
                    ? 'สถานะ: เปิดรับสถิติ'
                    : 'Current: Analytics Enabled'
                  : isTh
                    ? 'สถานะ: เฉพาะที่จำเป็น'
                    : 'Current: Essential Only'}
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-muted">
            {isTh
              ? 'TallyNX ใช้พื้นที่จัดเก็บเฉพาะที่จำเป็นบนเบราว์เซอร์สำหรับธีม ภาษา และค่าเครื่องคำนวณ ส่วนคุกกี้สถิติ (Vercel Analytics, Speed Insights และตัวนับการเข้าชมแบบไม่ระบุตัวตน) จะทำงานเฉพาะเมื่อคุณกดยินยอมเท่านั้น'
              : 'TallyNX uses essential browser storage for theme, language, and calculator preferences. Optional analytics (Vercel Analytics, Speed Insights, and anonymous site traffic counts) remain disabled unless you opt in.'}{' '}
            <a
              href="/privacy"
              onClick={handleOpenPrivacy}
              data-testid="consent-privacy-link"
              className="font-semibold text-focus underline hover:opacity-80"
            >
              {isTh ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy'}
            </a>
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:self-center">
          <button
            type="button"
            data-testid="consent-essential-only-btn"
            onClick={handleEssentialOnly}
            className="inline-flex min-h-9 items-center justify-center rounded-lg border border-hairline bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:border-focus cursor-pointer whitespace-nowrap"
          >
            {isTh ? 'เฉพาะที่จำเป็นเท่านั้น' : 'Essential Only'}
          </button>
          <button
            type="button"
            data-testid="consent-accept-analytics-btn"
            onClick={handleAcceptAnalytics}
            className="inline-flex min-h-9 items-center justify-center rounded-lg bg-accent-solid px-3.5 py-1.5 text-xs font-semibold text-white transition hover:brightness-95 cursor-pointer whitespace-nowrap"
          >
            {isTh ? 'ยอมรับคุกกี้สถิติ' : 'Accept Analytics'}
          </button>
          {forceOpen && consent.decided && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={isTh ? 'ปิดหน้าต่างตั้งค่าคุกกี้' : 'Close cookie preferences'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-canvas text-muted transition hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
