import type { Language } from './i18n';

export const PRICING_TIER_IDS = ['free', 'pro', 'lifetime'] as const;
export type PricingTierId = typeof PRICING_TIER_IDS[number];
export type BillingCadence = 'monthly' | 'annual';
export type PricingCtaKind = 'desk' | 'onboarding';

export interface PricingTierSpec {
  id: PricingTierId;
  code: 'FREE' | 'PRO' | 'LIFETIME';
  name: string;
  badge: string;
  licenseKeyPrefix: string | null;
  priceLabel: string;
  priceSubtext: string;
  cadencePreviewLabel: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  ctaKind: PricingCtaKind;
  highlighted: boolean;
}

export type MatrixCellValue = boolean | string;

export interface FeatureMatrixRow {
  id: string;
  group: string;
  feature: string;
  free: MatrixCellValue;
  pro: MatrixCellValue;
  lifetime: MatrixCellValue;
}

export interface PricingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  cadenceGroupLabel: string;
  monthlyLabel: string;
  annualLabel: string;
  cadencePreviewHint: string;
  licenseKeyLabel: string;
  noKeyRequiredLabel: string;
  matrixEyebrow: string;
  matrixTitle: string;
  matrixSubtitle: string;
  matrixFeatureCol: string;
  faqEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
  safeHarborTitle: string;
  safeHarborNote: string;
  homepageEyebrow: string;
  homepageTitle: string;
  homepageSubtitle: string;
  homepageViewAllLabel: string;
}

export interface TierCtaTarget {
  kind: PricingCtaKind;
  href: string;
  external: boolean;
}

export function toggleBillingCadence(current: BillingCadence): BillingCadence {
  return current === 'monthly' ? 'annual' : 'monthly';
}

export function resolveTierCtaTarget(
  tierId: PricingTierId,
  deskLaunchUrl: string
): TierCtaTarget {
  if (tierId === 'free') {
    return {
      kind: 'desk',
      href: deskLaunchUrl,
      external: true,
    };
  }
  return {
    kind: 'onboarding',
    href: '/onboarding',
    external: false,
  };
}

const PAGE_COPY_BY_LANG: Record<Language, PricingPageCopy> = {
  en: {
    eyebrow: 'LICENSING & ENTITLEMENTS',
    title: 'Clear tiers for non-custodial MT5 risk discipline',
    subtitle:
      'Start free in your browser with instant lot math and drawdown rehearsal. Upgrade with a TallyNX Desk license key when PRO and LIFETIME pricing opens.',
    cadenceGroupLabel: 'Billing cadence preview',
    monthlyLabel: 'Monthly',
    annualLabel: 'Annual',
    cadencePreviewHint:
      'PRO supports both Monthly and Annual billing cadences. Final rates are currently TBA during Early Access.',
    licenseKeyLabel: 'License Key',
    noKeyRequiredLabel: 'No license key required',
    matrixEyebrow: 'CAPABILITY MATRIX',
    matrixTitle: 'Compare FREE, PRO, and LIFETIME entitlements',
    matrixSubtitle:
      'Aligned directly with TallyNX Desk entitlement keys across browser tools, MT5 bridge telemetry, and AI discipline review.',
    matrixFeatureCol: 'Capability',
    faqEyebrow: 'PRICING & LICENSING FAQ',
    faqTitle: 'Common questions on keys and entitlements',
    faqSubtitle:
      'Straight answers on Early Access pricing, license key formats, and TallyNX non-custodial boundaries.',
    safeHarborTitle: 'Pure SaaS · Non-Custodial Scope',
    safeHarborNote:
      'Every TallyNX tier is strictly analytical software for risk sizing, statement review, and discipline tracking. TallyNX never holds funds, executes orders, or offers investment advice.',
    homepageEyebrow: 'TallyNX Desk Licensing',
    homepageTitle: 'Start free, scale with Desk entitlements',
    homepageSubtitle:
      'Compare FREE browser risk tools alongside PRO and LIFETIME license tiers — transparent scope with PRO & LIFETIME pricing TBA.',
    homepageViewAllLabel: 'Compare all tiers & FAQ',
  },
  th: {
    eyebrow: 'แพ็กเกจและสิทธิ์การใช้งาน',
    title: 'แบ่งระดับสิทธิ์ชัดเจนสำหรับซอฟต์แวร์คุมความเสี่ยง MT5',
    subtitle:
      'เริ่มต้นใช้งานฟรีบนเบราว์เซอร์ได้ทันที ทั้งคำนวณ Lot และจำลอง Drawdown และอัปเกรดด้วย License Key ของ TallyNX Desk เมื่อประกาศราคา PRO และ LIFETIME',
    cadenceGroupLabel: 'ตัวอย่างรอบการชำระเงิน',
    monthlyLabel: 'รายเดือน',
    annualLabel: 'รายปี',
    cadencePreviewHint:
      'แพ็กเกจ PRO รองรับทั้งรอบบิลรายเดือนและรายปี ปัจจุบันอยู่ในช่วง Early Access และยังรอประกาศราคาอย่างเป็นทางการ',
    licenseKeyLabel: 'รูปแบบ License Key',
    noKeyRequiredLabel: 'ไม่ต้องใช้ License Key',
    matrixEyebrow: 'ตารางเปรียบเทียบสิทธิ์',
    matrixTitle: 'เปรียบเทียบฟีเจอร์ระหว่าง FREE, PRO และ LIFETIME',
    matrixSubtitle:
      'สอดคล้องกับสิทธิ์การเปิดใช้งานใน TallyNX Desk ครอบคลุมเครื่องมือคำนวณ การซิงก์ MT5 แบบอ่านอย่างเดียว และ AI Risk Coach',
    matrixFeatureCol: 'ความสามารถ',
    faqEyebrow: 'คำถามที่พบบ่อยเรื่องราคาและสิทธิ์',
    faqTitle: 'ข้อสงสัยเกี่ยวกับ License Key และรอบบิล',
    faqSubtitle:
      'คำอธิบายสั้นกระชับเกี่ยวกับสถานะรอประกาศราคา การเปิดใช้งานคีย์ และขอบเขตซอฟต์แวร์แบบไม่ถือเงิน',
    safeHarborTitle: 'Pure SaaS · ซอฟต์แวร์วิเคราะห์แบบไม่ถือเงิน',
    safeHarborNote:
      'ทุกแพ็กเกจของ TallyNX เป็นซอฟต์แวร์วิเคราะห์ความเสี่ยงและทบทวนวินัยการเทรดเท่านั้น ไม่ถือเงินทุน ไม่ส่งคำสั่งซื้อขายแทน และไม่ให้คำแนะนำการลงทุน',
    homepageEyebrow: 'สิทธิ์การใช้งาน TallyNX Desk',
    homepageTitle: 'เริ่มใช้ฟรี และขยายสิทธิ์เมื่อพร้อม',
    homepageSubtitle:
      'เทียบสิทธิ์ FREE ที่เริ่มใช้ได้ทันที กับแพ็กเกจ PRO และ LIFETIME (รอประกาศราคาในช่วง Early Access)',
    homepageViewAllLabel: 'ดูตารางเปรียบเทียบและ FAQ',
  },
};

export function getPricingPageCopy(lang: Language): PricingPageCopy {
  return PAGE_COPY_BY_LANG[lang] ?? PAGE_COPY_BY_LANG.en;
}

export function getPricingTiers(
  lang: Language,
  cadence: BillingCadence
): PricingTierSpec[] {
  const isTh = lang === 'th';
  const isAnnual = cadence === 'annual';

  if (isTh) {
    return [
      {
        id: 'free',
        code: 'FREE',
        name: 'FREE',
        badge: 'เริ่มใช้ได้ทันที',
        licenseKeyPrefix: null,
        priceLabel: 'ฟรี',
        priceSubtext: 'เริ่มใช้ทันที',
        cadencePreviewLabel: 'ใช้งานฟรีตลอดช่วงเริ่มต้น · ไม่ต้องผูกบัตร',
        summary:
          'ชุดเครื่องมือคุมความเสี่ยงบนเบราว์เซอร์สำหรับเช็ก Lot และซ้อมวินัยก่อนเปิดออเดอร์จริงใน MT5',
        features: [
          'คำนวณ 3-TP Lot และความเสี่ยงต่อไม้แบบทันที (Instant 3-TP Calculator)',
          'Live Drawdown Sandbox พร้อมระบบจำลองพักเทรด Cooldown 15 นาที',
          'ดูตัวอย่างการวิเคราะห์ Statement Autopsy เบื้องต้น',
          'เข้าใช้งานพื้นที่ทำงาน TallyNX Desk บนเบราว์เซอร์ได้โดยตรง',
        ],
        ctaLabel: 'เปิด TallyNX Desk ฟรี',
        ctaKind: 'desk',
        highlighted: false,
      },
      {
        id: 'pro',
        code: 'PRO',
        name: 'PRO',
        badge: isAnnual ? 'Early Access · รายปี' : 'Early Access · รายเดือน',
        licenseKeyPrefix: 'GHR-PRO-*',
        priceLabel: 'รอประกาศราคา',
        priceSubtext: isAnnual
          ? 'รอบบิลรายปี (ตัวอย่างโหมดชำระเงิน) · Early Access'
          : 'รอบบิลรายเดือน (ตัวอย่างโหมดชำระเงิน) · Early Access',
        cadencePreviewLabel: isAnnual
          ? 'โหมดที่เลือก: รายปี · แจ้งราคาจริงเมื่อเปิดรอบบิล'
          : 'โหมดที่เลือก: รายเดือน · แจ้งราคาจริงเมื่อเปิดรอบบิล',
        summary:
          'ปลดล็อกสมุดคุมความเสี่ยงหลายพอร์ต การซิงก์ MT5 แบบอ่านอย่างเดียว และด่านวินัย 12-Gate ครบชุด',
        features: [
          'TallyNX Desk เต็มรูปแบบ พร้อมสมุดคุมความเสี่ยงหลายพอร์ตและ Cloud Sync',
          'วิเคราะห์ MT5 Statement Autopsy ฉบับสมบูรณ์ พร้อมเช็กลิสต์วินัย 12-Gate',
          'รับข้อมูล Telemetry และแจ้งเตือนจาก MT5/EA Bridge แบบอ่านอย่างเดียว',
          'เข้าถึง Desk Marketplace สำหรับชุดตั้งค่าและกติกาที่ตรวจสอบแล้ว',
        ],
        ctaLabel: 'ตั้งค่าและเตรียมเปิดใช้คีย์ PRO',
        ctaKind: 'onboarding',
        highlighted: true,
      },
      {
        id: 'lifetime',
        code: 'LIFETIME',
        name: 'LIFETIME',
        badge: 'สิทธิ์ใช้งานถาวร (จ่ายครั้งเดียว)',
        licenseKeyPrefix: 'GHR-LIFE-*',
        priceLabel: 'รอประกาศราคา',
        priceSubtext: 'สิทธิ์ใช้งานแบบจ่ายครั้งเดียว · ไม่มีค่ารายเดือน/รายปี',
        cadencePreviewLabel: 'One-Time License · ไม่ขึ้นกับรอบบิลรายเดือนหรือรายปี',
        summary:
          'สิทธิ์ใช้งานระดับสูงสุดครบทุกฟีเจอร์ PRO แบบไม่ต้องต่ออายุ พร้อมสิทธิ์ใช้งาน AI Risk Coach และอัปเดต Desk ในอนาคต',
        features: [
          'ครบทุกความสามารถของ PRO ด้วย License Key จ่ายครั้งเดียว (ไม่ต้องต่ออายุ)',
          'สิทธิ์ใช้งาน Platform AI Risk Coach (ทบทวนโครงสร้างและวินัยความเสี่ยงเท่านั้น)',
          'ดูแลตั้งค่าเริ่มต้นแบบเร่งด่วน (Priority Onboarding) และรับเวอร์ชัน Desk ในอนาคต',
        ],
        ctaLabel: 'เตรียมเปิดใช้คีย์ LIFETIME',
        ctaKind: 'onboarding',
        highlighted: false,
      },
    ];
  }

  return [
    {
      id: 'free',
      code: 'FREE',
      name: 'FREE',
      badge: 'Free to start',
      licenseKeyPrefix: null,
      priceLabel: '$0',
      priceSubtext: 'Free to start',
      cadencePreviewLabel: 'Always $0 · No card or license key needed',
      summary:
        'Browser-ready risk sizing and drawdown rehearsal to verify every position before placing orders in MT5.',
      features: [
        'Instant 3-TP Lot & Risk Calculator',
        'Live Drawdown Sandbox & 15-min Cooldown Simulator',
        'Statement Autopsy preview',
        'Direct TallyNX Desk browser workspace',
      ],
      ctaLabel: 'Launch TallyNX Desk Free',
      ctaKind: 'desk',
      highlighted: false,
    },
    {
      id: 'pro',
      code: 'PRO',
      name: 'PRO',
      badge: isAnnual ? 'Early Access · Annual' : 'Early Access · Monthly',
      licenseKeyPrefix: 'GHR-PRO-*',
      priceLabel: 'Pricing TBA',
      priceSubtext: isAnnual
        ? 'Annual billing preview · Early Access'
        : 'Monthly billing preview · Early Access',
      cadencePreviewLabel: isAnnual
        ? 'Selected cadence: Annual · Final rate TBA'
        : 'Selected cadence: Monthly · Final rate TBA',
      summary:
        'Full TallyNX Desk entitlement for active traders managing multi-port risk rules, audits, and live read-only MT5 telemetry.',
      features: [
        'Full TallyNX Desk multi-port risk ledger & cloud sync',
        'Complete MT5 Statement Autopsy & 12-Gate discipline checklist',
        'Read-only MT5/EA bridge telemetry & alerts',
        'Desk Marketplace access',
      ],
      ctaLabel: 'Activate or Prepare PRO Setup',
      ctaKind: 'onboarding',
      highlighted: true,
    },
    {
      id: 'lifetime',
      code: 'LIFETIME',
      name: 'LIFETIME',
      badge: 'One-Time License',
      licenseKeyPrefix: 'GHR-LIFE-*',
      priceLabel: 'Pricing TBA',
      priceSubtext: 'One-time license · No recurring renewal',
      cadencePreviewLabel: 'One-Time License · Unaffected by monthly/annual billing',
      summary:
        'Permanent Desk entitlement combining everything in PRO with AI structural discipline review and future Desk releases.',
      features: [
        'Everything in PRO with one-time license key (no recurring renewal)',
        'Platform AI Risk Coach eligibility (structural discipline review only)',
        'Priority onboarding & future Desk releases',
      ],
      ctaLabel: 'Activate or Prepare LIFETIME Setup',
      ctaKind: 'onboarding',
      highlighted: false,
    },
  ];
}

export function getFeatureComparisonMatrix(lang: Language): FeatureMatrixRow[] {
  const isTh = lang === 'th';

  return [
    {
      id: 'calc-3tp',
      group: isTh ? 'เครื่องมือความเสี่ยงหลัก' : 'Core Risk Tools',
      feature: isTh
        ? 'เครื่องคำนวณ 3-TP Lot & Risk แบบทันที'
        : 'Instant 3-TP Lot & Risk Calculator',
      free: true,
      pro: true,
      lifetime: true,
    },
    {
      id: 'sandbox-cooldown',
      group: isTh ? 'เครื่องมือความเสี่ยงหลัก' : 'Core Risk Tools',
      feature: isTh
        ? 'Live Drawdown Sandbox & ตัวจำลองพักเทรด 15 นาที'
        : 'Live Drawdown Sandbox & 15-min Cooldown Simulator',
      free: true,
      pro: true,
      lifetime: true,
    },
    {
      id: 'desk-workspace',
      group: isTh ? 'พื้นที่ทำงานและการซิงก์' : 'Workspace & Sync',
      feature: isTh
        ? 'พื้นที่ทำงาน TallyNX Desk บนเบราว์เซอร์'
        : 'TallyNX Desk browser workspace',
      free: isTh ? 'พื้นฐาน' : 'Core',
      pro: isTh ? 'หลายพอร์ต + Cloud Sync' : 'Multi-port + Cloud Sync',
      lifetime: isTh ? 'หลายพอร์ต + Cloud Sync' : 'Multi-port + Cloud Sync',
    },
    {
      id: 'statement-autopsy',
      group: isTh ? 'การตรวจสอบและวินัย' : 'Audit & Discipline',
      feature: isTh
        ? 'MT5 Statement Autopsy & เช็กลิสต์วินัย 12-Gate'
        : 'MT5 Statement Autopsy & 12-Gate checklist',
      free: isTh ? 'ตัวอย่าง (Preview)' : 'Preview',
      pro: isTh ? 'ฉบับสมบูรณ์' : 'Complete',
      lifetime: isTh ? 'ฉบับสมบูรณ์' : 'Complete',
    },
    {
      id: 'bridge-telemetry',
      group: isTh ? 'พื้นที่ทำงานและการซิงก์' : 'Workspace & Sync',
      feature: isTh
        ? 'MT5/EA Bridge Telemetry & แจ้งเตือน (อ่านอย่างเดียว)'
        : 'Read-only MT5/EA bridge telemetry & alerts',
      free: false,
      pro: true,
      lifetime: true,
    },
    {
      id: 'marketplace',
      group: isTh ? 'ระบบนิเวศ' : 'Ecosystem',
      feature: isTh ? 'การเข้าถึง Desk Marketplace' : 'Desk Marketplace access',
      free: false,
      pro: true,
      lifetime: true,
    },
    {
      id: 'ai-risk-coach',
      group: isTh ? 'AI และการสนับสนุน' : 'AI & Support',
      feature: isTh
        ? 'สิทธิ์ใช้งาน Platform AI Risk Coach (ทบทวนโครงสร้างวินัยเท่านั้น)'
        : 'Platform AI Risk Coach eligibility (structural discipline review only)',
      free: false,
      pro: false,
      lifetime: true,
    },
    {
      id: 'priority-releases',
      group: isTh ? 'AI และการสนับสนุน' : 'AI & Support',
      feature: isTh
        ? 'Priority Onboarding และอัปเดต Desk ในอนาคต'
        : 'Priority onboarding & future Desk releases',
      free: false,
      pro: false,
      lifetime: true,
    },
    {
      id: 'license-entitlement',
      group: isTh ? 'รูปแบบสิทธิ์ใช้งาน' : 'Licensing',
      feature: isTh ? 'รูปแบบ License Key และรอบการต่ออายุ' : 'License Key format & renewal model',
      free: isTh ? 'ไม่ต้องใช้คีย์ · ฟรี' : 'No key · $0',
      pro: isTh ? 'GHR-PRO-* · รายเดือน/รายปี (TBA)' : 'GHR-PRO-* · Monthly / Annual (TBA)',
      lifetime: isTh ? 'GHR-LIFE-* · จ่ายครั้งเดียว (TBA)' : 'GHR-LIFE-* · One-Time (TBA)',
    },
  ];
}

export function getPricingFaq(lang: Language): PricingFaqItem[] {
  if (lang === 'th') {
    return [
      {
        id: 'tba-pricing',
        question: 'ทำไมแพ็กเกจ PRO และ LIFETIME จึงยังแสดงสถานะ "รอประกาศราคา" ?',
        answer:
          'ขณะนี้แพ็กเกจ PRO และ LIFETIME อยู่ในช่วง Early Access เพื่อปรับสิทธิ์ให้สอดคล้องกับ TallyNX Desk เวอร์ชันล่าสุด เราไม่แสดงตัวเลขสมมติล่วงหน้า และจะประกาศราคาอย่างเป็นทางการเมื่อเปิดระบบชำระเงินจริง โดยคุณสามารถเริ่มใช้งานแพ็กเกจ FREE บนเบราว์เซอร์ได้ทันที',
      },
      {
        id: 'license-key-activation',
        question: 'รหัสสิทธิ์ GHR-PRO-* และ GHR-LIFE-* ใช้งานอย่างไร?',
        answer:
          'รหัสสิทธิ์ทั้งสองรูปแบบผูกกับระบบ Entitlement ของ TallyNX Desk โดยตรง เมื่อคุณมีคีย์แล้วสามารถไปที่หน้า Onboarding เพื่อเตรียมค่าพอร์ต กฎความเสี่ยง และส่งต่อไปเปิดใช้งานใน TallyNX Desk ได้โดยไม่ต้องติดตั้งโปรแกรมคัดลอกออเดอร์ใดๆ',
      },
      {
        id: 'pro-vs-lifetime',
        question: 'ความต่างระหว่าง PRO (รายเดือน/รายปี) กับ LIFETIME คืออะไร?',
        answer:
          'PRO เหมาะสำหรับผู้ที่ต้องการสมุดคุมความเสี่ยงหลายพอร์ต Cloud Sync ด่านวินัย 12-Gate และ MT5 Bridge Telemetry ตามรอบบิลรายเดือนหรือรายปี ส่วน LIFETIME เป็นสิทธิ์แบบจ่ายครั้งเดียวไม่ต้องต่ออายุ พร้อมเพิ่มสิทธิ์ใช้งาน Platform AI Risk Coach สำหรับทบทวนวินัยเชิงโครงสร้าง Priority Onboarding และอัปเดต Desk ในอนาคต',
      },
      {
        id: 'non-custodial-boundary',
        question: 'TallyNX มีการส่งคำสั่งเทรดอัตโนมัติหรือดูแลเงินทุนหรือไม่?',
        answer:
          'ไม่มี TallyNX เป็นซอฟต์แวร์ Pure SaaS แบบ Non-Custodial ที่อ่านข้อมูลความเสี่ยงและประวัติ MT5 แบบอ่านอย่างเดียวเท่านั้น ไม่ถือเงินทุน ไม่ให้คำแนะนำการลงทุน และคำสั่งซื้อขายทั้งหมดดำเนินการใน MT5 บนเครื่องของคุณเอง 100%',
      },
    ];
  }

  return [
    {
      id: 'tba-pricing',
      question: 'Why are PRO and LIFETIME currently labeled "Pricing TBA"?',
      answer:
        'PRO and LIFETIME entitlements are in Early Access while final commercial billing is finalized alongside TallyNX Desk releases. We intentionally avoid placeholder numbers and publish final rates only when checkout opens. You can start with the FREE tier right now at $0.',
    },
    {
      id: 'license-key-activation',
      question: 'How do GHR-PRO-* and GHR-LIFE-* license keys activate?',
      answer:
        'Entitlement keys map directly to TallyNX Desk workspaces. Use the Onboarding flow to configure your risk limits, MT5 connection mode, and license activation handoff into TallyNX Desk.',
    },
    {
      id: 'pro-vs-lifetime',
      question: 'How does PRO (Monthly / Annual) differ from LIFETIME?',
      answer:
        'PRO unlocks multi-port risk ledgers, cloud sync, complete Statement Autopsy, 12-Gate checklists, read-only MT5/EA telemetry, and Marketplace access on a recurring cadence. LIFETIME includes everything in PRO under a one-time license with no recurring renewal, plus Platform AI Risk Coach eligibility (structural discipline review only), priority onboarding, and future Desk releases.',
    },
    {
      id: 'non-custodial-boundary',
      question: 'Does TallyNX execute trades, manage funds, or offer investment advice?',
      answer:
        'No. TallyNX is strictly non-custodial analytical software. Connections to MT5 are read-only, client funds never touch TallyNX, and every trade order executes exclusively in your own MT5 terminal.',
    },
  ];
}
