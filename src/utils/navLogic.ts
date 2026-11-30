import { getDictionary, type Language } from './i18n';

export const CORE_APP_ROUTES = [
  '/',
  '/sandbox',
  '/workspace',
  '/analytics',
  '/infrastructure',
  '/marketplace',
  '/pricing',
  '/onboarding',
] as const;

export const LEGAL_APP_ROUTES = [
  '/privacy',
  '/terms',
  '/disclaimer',
] as const;

export const VALID_APP_ROUTES = [
  ...CORE_APP_ROUTES,
  ...LEGAL_APP_ROUTES,
] as const;

export type AppRoutePath = typeof VALID_APP_ROUTES[number];
export type LegalRoutePath = typeof LEGAL_APP_ROUTES[number];
export type NavCategoryId = 'tools' | 'platform';

export type NavDropdownItem = {
  id: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'layers' | 'layout' | 'store' | 'tag' | 'external' | 'barChart' | 'sandbox' | 'rocket';
} & (
  | { href: AppRoutePath; external?: false }
  | { href: string; external: true }
);

export interface NavCategory {
  id: NavCategoryId;
  label: string;
  items: NavDropdownItem[];
}

export interface RouteNavigationCategory {
  id: NavCategoryId | 'legal';
  label: string;
  items: NavDropdownItem[];
}

export function isLegalRoute(path: AppRoutePath): path is LegalRoutePath {
  return (LEGAL_APP_ROUTES as readonly string[]).includes(path);
}

const LEGAL_ITEMS_BY_LANG: Record<Language, NavDropdownItem[]> = {
  en: [
    {
      id: 'privacy',
      title: 'Privacy Policy',
      description: 'PDPA B.E. 2562, GDPR & CCPA data flows and cookie consent details',
      href: '/privacy',
      iconKey: 'shield',
    },
    {
      id: 'terms',
      title: 'Terms of Service',
      description: 'Non-custodial software scope, MIT source license, and liability limits',
      href: '/terms',
      iconKey: 'shield',
    },
    {
      id: 'disclaimer',
      title: 'Risk & Trademarks',
      description: 'Leveraged trading risk, hypothetical performance, and trademark non-affiliation',
      href: '/disclaimer',
      iconKey: 'shield',
    },
  ],
  th: [
    {
      id: 'privacy',
      title: 'นโยบายความเป็นส่วนตัว',
      description: 'รายละเอียดการคุ้มครองข้อมูลตาม PDPA พ.ศ. 2562, GDPR และ CCPA',
      href: '/privacy',
      iconKey: 'shield',
    },
    {
      id: 'terms',
      title: 'ข้อกำหนดการใช้งาน',
      description: 'ขอบเขตซอฟต์แวร์ไร้ตัวกลาง สัญญาอนุญาต MIT และข้อจำกัดความรับผิด',
      href: '/terms',
      iconKey: 'shield',
    },
    {
      id: 'disclaimer',
      title: 'ความเสี่ยงและเครื่องหมายการค้า',
      description: 'คำเตือนความเสี่ยงการเทรด ผลจำลอง และประกาศเครื่องหมายการค้าบุคคลที่สาม',
      href: '/disclaimer',
      iconKey: 'shield',
    },
  ],
};

export function getLegalNavItems(lang: Language): NavDropdownItem[] {
  return LEGAL_ITEMS_BY_LANG[lang] || LEGAL_ITEMS_BY_LANG.en;
}

export function toggleCategoryDropdown(
  currentOpen: NavCategoryId | null,
  clickedCategory: NavCategoryId
): NavCategoryId | null {
  return currentOpen === clickedCategory ? null : clickedCategory;
}

export function normalizeRoutePath(rawPathname: string): AppRoutePath {
  const cleaned = rawPathname.replace(/\/+$/, '');
  return VALID_APP_ROUTES.find((path) => path === cleaned) ?? '/';
}

export function isCategoryActive(
  category: NavCategory,
  currentPath: AppRoutePath
): boolean {
  return category.items.some((item) => !item.external && item.href === currentPath);
}

export function getRouteNavigationContext(
  currentPath: AppRoutePath,
  lang: Language
): {
  category: RouteNavigationCategory;
  currentItem: NavDropdownItem;
  prevItem: NavDropdownItem;
  nextItem: NavDropdownItem;
} {
  if (isLegalRoute(currentPath)) {
    const legalItems = getLegalNavItems(lang);
    const legalCategory: RouteNavigationCategory = {
      id: 'legal',
      label: lang === 'th' ? 'ศูนย์กฎหมายและความเป็นส่วนตัว' : 'Legal Center',
      items: legalItems,
    };
    const index = Math.max(0, legalItems.findIndex((item) => item.href === currentPath));
    const count = legalItems.length;
    return {
      category: legalCategory,
      currentItem: legalItems[index],
      prevItem: legalItems[(index - 1 + count) % count],
      nextItem: legalItems[(index + 1) % count],
    };
  }

  const internalItems = getNavCategories(lang).flatMap((category) =>
    category.items.filter((item) => !item.external).map((item) => ({ category, item }))
  );
  const index = internalItems.findIndex(({ item }) => item.href === currentPath);
  const current = Math.max(0, index);
  const count = internalItems.length;

  return {
    category: internalItems[current].category,
    currentItem: internalItems[current].item,
    prevItem: internalItems[(current - 1 + count) % count].item,
    nextItem: internalItems[(current + 1) % count].item,
  };
}

export const TREDYN_MALL_URL: string =
  import.meta.env?.VITE_TREDYN_MALL_URL ||
  import.meta.env?.VITE_TREDYN_DESK_URL ||
  'https://mall.tallynx.com/';
export const TREDYN_DESK_URL = TREDYN_MALL_URL;
export const TREDYN_MALL_CHAT_URL = 'https://mall.tallynx.com/?page=mall';
export const TALLYNX_DESK_APP_URL = 'https://desk.tallynx.com/';

export function resolveWebTheme(search: string): 'light' | 'dark' | undefined {
  const theme = new URLSearchParams(search).get('theme')?.trim().toLowerCase();
  return theme === 'light' || theme === 'dark' ? theme : undefined;
}

export function shouldForceSkeletonFromSearch(search: string): boolean {
  const value = new URLSearchParams(search).get('skeleton');
  return value === '1' || value === 'true';
}

const SKELETON_VARIANT_BY_ROUTE = {
  '/': 'hero-split',
  '/sandbox': 'live-sandbox',
  '/workspace': 'workspace-showcase',
  '/analytics': 'analytics-dashboard',
  '/infrastructure': 'comparison-split',
  '/marketplace': 'marketplace-grid',
  '/pricing': 'pricing-tiers',
  '/onboarding': 'onboarding-funnel',
  '/privacy': 'legal-document',
  '/terms': 'legal-document',
  '/disclaimer': 'legal-document',
} as const satisfies Record<AppRoutePath, string>;

export function getRouteSkeletonConfig(routePath: AppRoutePath, lang: Language) {
  const normalized = normalizeRoutePath(routePath);
  const { currentItem } = getRouteNavigationContext(normalized, lang);

  return {
    routePath: normalized,
    variant: SKELETON_VARIANT_BY_ROUTE[normalized],
    statusLabel: lang === 'th' ? `กำลังโหลด · ${normalized}` : `Loading · ${normalized}`,
    moduleTitle: currentItem.title,
  };
}

const NAV_CATEGORIES_BY_LANG: Record<Language, NavCategory[]> = {
  en: [
    {
      id: 'tools',
      label: 'Risk Tools',
      items: [
        {
          id: 'overview',
          title: 'Overview',
          description: 'Check your lot size and audit an MT5 statement',
          href: '/',
          iconKey: 'shield',
        },
        {
          id: 'sandbox',
          title: 'Live Sandbox',
          description: 'Simulate drawdown and a 15-minute cooldown without signing in',
          href: '/sandbox',
          iconKey: 'sandbox',
        },
        {
          id: 'workspace-showcase',
          title: 'Desk Workspace',
          description: 'Walk through the lot calculator, trade review, and risk rules',
          href: '/workspace',
          iconKey: 'layout',
        },
        {
          id: 'analytics',
          title: 'Drawdown Audit',
          description: 'Review a sample MT5 deal ledger, drawdown, and session stats',
          href: '/analytics',
          iconKey: 'barChart',
        },
      ],
    },
    {
      id: 'platform',
      label: 'Bridge & Setup',
      items: [
        {
          id: 'architecture',
          title: 'MT5 Bridge Safety',
          description: 'Compare the read-only local bridge with cloud copy-bots',
          href: '/infrastructure',
          iconKey: 'layers',
        },
        {
          id: 'marketplace',
          title: 'Marketplace',
          description: 'Browse verified community setups and tools',
          href: '/marketplace',
          iconKey: 'store',
        },
        {
          id: 'pricing',
          title: 'Pricing',
          description: 'Compare FREE, PRO (GHR-PRO-*), and LIFETIME (GHR-LIFE-*) Desk tiers',
          href: '/pricing',
          iconKey: 'tag',
        },
        {
          id: 'onboarding',
          title: '5-Step Onboarding',
          description: 'Configure your risk limits and carry them into Desk',
          href: '/onboarding',
          iconKey: 'rocket',
        },
        {
          id: 'launch-desk',
          title: getDictionary('en').nav.openDesk,
          description: 'Open the Desk app with your current settings',
          href: TALLYNX_DESK_APP_URL,
          external: true,
          iconKey: 'external',
        },
      ],
    },
  ],
  th: [
    {
      id: 'tools',
      label: 'เครื่องมือคุมความเสี่ยง',
      items: [
        {
          id: 'overview',
          title: 'ภาพรวม',
          description: 'เช็กขนาด Lot และตรวจรายงานการเทรด MT5',
          href: '/',
          iconKey: 'shield',
        },
        {
          id: 'sandbox',
          title: 'ทดลอง Live Sandbox',
          description: 'จำลอง Drawdown และช่วงพัก 15 นาทีโดยไม่ต้องล็อกอิน',
          href: '/sandbox',
          iconKey: 'sandbox',
        },
        {
          id: 'workspace-showcase',
          title: 'เครื่องมือในโต๊ะเทรด',
          description: 'ดูวิธีคำนวณ Lot ทบทวนออเดอร์ และตรวจเงื่อนไขความเสี่ยง',
          href: '/workspace',
          iconKey: 'layout',
        },
        {
          id: 'analytics',
          title: 'ตรวจสอบ Drawdown',
          description: 'ดูสมุดเทรด MT5 ตัวอย่าง พร้อม Drawdown และสถิติรายเซสชัน',
          href: '/analytics',
          iconKey: 'barChart',
        },
      ],
    },
    {
      id: 'platform',
      label: 'การเชื่อมต่อและตั้งค่า',
      items: [
        {
          id: 'architecture',
          title: 'ความปลอดภัยของ MT5 Bridge',
          description: 'เปรียบเทียบการอ่านข้อมูลผ่าน Local Bridge กับบอทคัดลอกออเดอร์บนคลาวด์',
          href: '/infrastructure',
          iconKey: 'layers',
        },
        {
          id: 'marketplace',
          title: 'ตลาดเซ็ตอัปและเครื่องมือ',
          description: 'เลือกดูเซ็ตอัปและเครื่องมือของชุมชนที่ผ่านการตรวจสอบ',
          href: '/marketplace',
          iconKey: 'store',
        },
        {
          id: 'pricing',
          title: 'ราคาและสิทธิ์ใช้งาน',
          description: 'เทียบแพ็กเกจ FREE, PRO (GHR-PRO-*) และ LIFETIME (GHR-LIFE-*)',
          href: '/pricing',
          iconKey: 'tag',
        },
        {
          id: 'onboarding',
          title: 'เริ่มต้นใช้งาน 5 ขั้นตอน',
          description: 'กำหนดเพดานความเสี่ยงแล้วนำค่าที่ตั้งไว้ไปใช้ในโต๊ะเทรด',
          href: '/onboarding',
          iconKey: 'rocket',
        },
        {
          id: 'launch-desk',
          title: getDictionary('th').nav.openDesk,
          description: 'เปิดโต๊ะเทรดพร้อมค่าที่ตั้งไว้',
          href: TALLYNX_DESK_APP_URL,
          external: true,
          iconKey: 'external',
        },
      ],
    },
  ],
};

export function getNavCategories(lang: Language, deskLaunchUrl?: string): NavCategory[] {
  const categories = NAV_CATEGORIES_BY_LANG[lang];
  if (!deskLaunchUrl) return categories;

  return categories.map((category) => category.id === 'platform'
    ? {
        ...category,
        items: category.items.map((item) =>
          item.external ? { ...item, href: deskLaunchUrl } : item
        ),
      }
    : category
  );
}
