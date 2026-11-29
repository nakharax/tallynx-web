export type Language = 'en' | 'th';

export function toggleLanguage(current: Language): Language {
  return current === 'en' ? 'th' : 'en';
}

export interface TranslationDictionary {
  langCode: Language;
  switchTooltip: string;
  nav: {
    openDesk: string;
    openMall: string;
  };
  hero: {
    headlineLine1: string;
    headlineAccent: string;
    subheadline: string;
    exploreCta: string;
    auditCta: string;
  };
  infrastructure: {
    kicker1: string;
    kicker2: string;
    title: string;
    subtitle: string;
    description: string;
    tabComparison: string;
    tabBridge: string;
    riskyTitle: string;
    riskyBadge: string;
    riskyBullets: string[];
    safeTitle: string;
    safeBadge: string;
    safeBullets: Array<{ bold: string; text: string }>;
  };
  workspace: {
    eyebrow: string;
    visitLink: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    viewsLabel: string;
    playPreview: string;
    pausePreview: string;
    inspectZoom: string;
  };
  deskV32: {
    title: string;
    features: Array<{
      code: string;
      title: string;
      metricBadge: string;
      description: string;
      specFooter: string;
    }>;
  };
  ctaSection: {
    title: string;
    subtitle: string;
    sandboxCta: string;
  };
  footer: {
    rights: string;
    legalTitle: string;
    legalText: string;
  };
}

export const DICTIONARIES: Record<Language, TranslationDictionary> = {
  en: {
    langCode: 'en',
    switchTooltip: 'Switch language to Thai (ภาษาไทย)',
    nav: {
      openDesk: 'Launch TallyNX Desk',
      openMall: 'Launch TallyNX Mall',
    },
    hero: {
      headlineLine1: 'One daily DD breach',
      headlineAccent: 'can end your challenge',
      subheadline:
        'Check your lot size against the daily loss limit in 10s. Audit MT5 in 30s for trades placed within 15 minutes of a stop-loss and the 40% best-day threshold that can hold up a payout. No login.',
      exploreCta: 'Check Your Risk in 10s',
      auditCta: 'Audit MT5 Statement (30s)',
    },
    infrastructure: {
      kicker1: 'MT5 INFRASTRUCTURE',
      kicker2: 'NO CUSTODY OF FUNDS',
      title: 'Read-only connections to MetaTrader 5',
      subtitle: 'Read-only synchronization through local bridge, official Cloud API, or statement import.',
      description:
        'TallyNX only reads account data to monitor risk. Orders execute in your MT5 terminal only.',
      tabComparison: 'Structural Comparison',
      tabBridge: 'Direct MT5 Bridge Flow',
      riskyTitle: 'Typical Cloud Bots & Copy-Trade Services',
      riskyBadge: 'HIGH CUSTODIAL RISK',
      riskyBullets: [
        'Broker master passwords stored on remote servers vulnerable to leaks.',
        'Hidden automated execution can trigger unwanted liquidations.',
        'Shared IPs can breach a prop firm’s rules and put the account at risk.',
      ],
      safeTitle: 'TallyNX Non-Custodial Direct MT5 Link',
      safeBadge: '0 EXECUTION AUTHORITY',
      safeBullets: [
        {
          bold: 'Read-only channels:',
          text: 'Sync via Live Bridge (.ex5) on your machine or private VPS, Official Cloud APIs (FundedNext MCP / Myfxbook / ProjectX), or .xlsx statement import.',
        },
        {
          bold: 'No order access:',
          text: 'No signals sold, no automatic trade modifications.',
        },
        {
          bold: 'Local order execution:',
          text: 'Orders originate exclusively from your own local IP address.',
        },
      ],
    },
    workspace: {
      eyebrow: 'WORKSPACE · TALLYNX DESK v5.2',
      visitLink: 'Launch TallyNX Desk',
      titleLine1: 'Track drawdown',
      titleAccent: 'and plan position size',
      subtitle: 'Multi-TP Ladder Math, 40% Consistency Rule, Telegram & Browser Risk Alerts, Safe Harbor Risk AI, and Read-Only MT5 Sync.',
      viewsLabel: 'WORKSPACE VIEWS',
      playPreview: 'Play preview',
      pausePreview: 'Pause preview',
      inspectZoom: 'Inspect Zoom',
    },
    deskV32: {
      title: '5 Core Engines of the TallyNX Trading OS',
      features: [
        {
          code: '01. Ladder Math',
          title: 'Multi-TP Ladder Calculator & Risk Sizer',
          metricBadge: '5-State Math',
          description:
            'Computes exact entry sizing, stop-loss risk, and multi-target profit splits (3-TP & 4-TP ladders) with deterministic 5-State transition math before placing any order.',
          specFooter: 'Entry · SL · TP1–TP4 Split · Breakeven Shift',
        },
        {
          code: '02. Prop Compliance',
          title: 'Consistency Rule 40% & Prop/Personal Switcher',
          metricBadge: '40% Cap Audit',
          description:
            'Switch between Prop Evaluation and Personal modes. Check the 40% best-day consistency cap and review 7-day or monthly P&L.',
          specFooter: 'Prop / Personal Mode · 7-Day & Monthly Calendar',
        },
        {
          code: '03. AI Guardrails',
          title: 'Safe Harbor Risk AI & 12-Gate Discipline Guardrail',
          metricBadge: '15m SL Cooldown',
          description:
            'Mandatory 12-Gate pre-trade checklist paired with Safe Harbor Risk AI, a 15-minute discipline cooldown timer in Desk after any Stop-Loss hit, and US Macro News Blackout Radar.',
          specFooter: '12 Pre-Trade Gates · 15m Cooldown · Safe Harbor Risk AI',
        },
        {
          code: '04. Zero-Custody Sync',
          title: 'MT5 Read-Only Auto-Sync & Chart Snapshots',
          metricBadge: '100% Read-Only',
          description:
            'Synchronize live deals and chart snapshots using our outbound Live Bridge (.ex5), Official Cloud APIs (FundedNext MCP / Myfxbook / ProjectX), or import broker statements via .xlsx.',
          specFooter: 'Live Bridge (.ex5) · Cloud API · .xlsx Parser',
        },
        {
          code: '05. Alerts & PWA',
          title: 'Telegram Risk Bot, Browser Alerts & Offline-First PWA',
          metricBadge: 'Free & Pro · Read-Only',
          description:
            'Real-time Telegram Bot (BYOK + 1-Click Pairing) & Browser alerts on all tiers: ASCII Risk Gauges, Unicode Sparklines, Morning Briefing, and US Macro News Radar — plus an Offline-First PWA with Desk handoff.',
          specFooter: 'Telegram Bot · ASCII Gauges & Sparklines · Offline PWA',
        },
      ],
    },
    ctaSection: {
      title: 'Take your risk settings into TallyNX Desk',
      subtitle: 'Carry your lot-sizing inputs into Desk or rehearse a drawdown and cooldown scenario in the Sandbox.',
      sandboxCta: 'Try Live Sandbox',
    },
    footer: {
      rights:
        '© 2026 TallyNX · Source licensed under MIT · Third-party trademarks belong to their respective owners.',
      legalTitle: 'Legal Safe Harbor',
      legalText:
        'TallyNX provides non-custodial, read-only risk analysis and trade-review software. It is not a broker, prop firm, or financial advisor, never holds funds, and never issues signals or executes/copies trades — orders stay strictly in your local MT5 terminal. Trading leveraged FX/CFDs involves a high risk of loss; sample blueprints and simulated results are hypothetical and do not guarantee future performance. MetaTrader 5 (MT5), FTMO, FundedNext, The5%ers, Myfxbook, ProjectX, TradingView, Telegram, Google, and Excel are trademarks of their respective owners; TallyNX is independent and unaffiliated.',
    },
  },
  th: {
    langCode: 'th',
    switchTooltip: 'สลับภาษาเป็นภาษาอังกฤษ (Switch to English)',
    nav: {
      openDesk: 'เปิดโต๊ะเทรด TallyNX Desk',
      openMall: 'เปิด TallyNX Mall',
    },
    hero: {
      headlineLine1: 'ชนเพดานขาดทุนรายวัน',
      headlineAccent: 'ครั้งเดียวก็อาจจบชาเลนจ์',
      subheadline:
        'เช็ก Lot เทียบเพดานขาดทุนรายวันใน 10 วิ แล้ววิเคราะห์ประวัติ MT5 ใน 30 วิ เพื่อหาไม้แก้มือภายใน 15 นาทีหลังชน SL และเช็กเกณฑ์กำไรวันสูงสุด 40% ที่อาจทำให้การจ่ายเงินถูกระงับ ไม่ต้องล็อกอิน',
      exploreCta: 'เช็กความเสี่ยงพอร์ตฟรี (10 วิ)',
      auditCta: 'ผ่า Statement 30 วิ',
    },
    infrastructure: {
      kicker1: 'การเชื่อมต่อ MT5',
      kicker2: 'ไม่ถือเงินของเทรดเดอร์',
      title: 'เชื่อมต่อ MetaTrader 5 แบบอ่านอย่างเดียว',
      subtitle: 'ซิงก์ข้อมูลแบบอ่านอย่างเดียวผ่าน Local Bridge, Cloud API หรือไฟล์รายงานจากโบรกเกอร์',
      description:
        'TallyNX อ่านข้อมูลผ่าน Live Bridge (.ex5), Cloud API ทางการ หรือไฟล์ .xlsx เท่านั้น คุณตัดสินใจเองและส่งคำสั่งซื้อขายผ่าน MT5 เท่านั้น',
      tabComparison: 'เปรียบเทียบโครงสร้างความปลอดภัย',
      tabBridge: 'การทำงานของ Direct MT5 Bridge',
      riskyTitle: 'บอทคลาวด์และบริการ Copy-Trade ทั่วไป',
      riskyBadge: 'ความเสี่ยงสูงต่อพอร์ต',
      riskyBullets: [
        'เก็บรหัสผ่าน Master Password ไว้บนเซิร์ฟเวอร์ภายนอก เสี่ยงต่อการรั่วไหล',
        'มีการแทรกแซงเปิด/ปิดออเดอร์อัตโนมัติ อาจทำให้พอร์ตเสียหายโดยไม่ตั้งใจ',
        'การใช้ IP ร่วมกันอาจผิดกฎของ Prop Firm และทำให้เสียบัญชีได้',
      ],
      safeTitle: 'การเชื่อมต่อ MT5 แบบไร้ตัวกลางของ TallyNX',
      safeBadge: 'ไม่แทรกแซงออเดอร์ (0 AUTHORITY)',
      safeBullets: [
        {
          bold: 'ช่องทางอ่านข้อมูล:',
          text: 'รองรับ Live Bridge (.ex5) บนเครื่อง/Private VPS, Cloud API ทางการ (FundedNext MCP / Myfxbook / ProjectX) และไฟล์ .xlsx',
        },
        {
          bold: 'ไม่แทรกแซงการเทรด:',
          text: 'ไม่ขายซิกแนล และไม่มีการแก้ไขออเดอร์อัตโนมัติ',
        },
        {
          bold: 'ส่งคำสั่งจากเครื่องของคุณ:',
          text: 'คำสั่งซื้อขายออกจาก IP เครื่องของคุณเท่านั้น',
        },
      ],
    },
    workspace: {
      eyebrow: 'โต๊ะเทรด · TALLYNX DESK v5.2',
      visitLink: 'เปิดโต๊ะเทรด TallyNX Desk',
      titleLine1: 'ติดตาม Drawdown',
      titleAccent: 'และวางแผนขนาดสถานะ',
      subtitle: 'คำนวณขนาดสถานะแบบ Multi-TP เช็กกฎ Consistency 40% แจ้งเตือนผ่าน Telegram & Browser โค้ช Safe Harbor Risk AI และซิงก์ MT5 แบบอ่านอย่างเดียว',
      viewsLabel: 'มุมมองการใช้งาน',
      playPreview: 'เล่นอัตโนมัติ',
      pausePreview: 'หยุดชั่วคราว',
      inspectZoom: 'ขยายภาพเต็ม',
    },
    deskV32: {
      title: '5 ฟีเจอร์หลักของ TallyNX Trading OS',
      features: [
        {
          code: '01. Ladder Math',
          title: 'Multi-TP Ladder Calculator & Risk Sizer',
          metricBadge: '5-State Math',
          description:
            'คำนวณจุดเข้า ระยะ Stop Loss และการแบ่งไม้ทำกำไร 3-TP และ 4-TP ด้วยสมการ 5-State Math อย่างแม่นยำก่อนส่งคำสั่งจริงใน MT5',
          specFooter: 'คำนวณจุดเข้า · แบ่งเป้ากำไร TP1–TP4 · จุดเลื่อนหน้าทุน',
        },
        {
          code: '02. Prop Compliance',
          title: 'Consistency Rule 40% & Prop/Personal Switcher',
          metricBadge: 'เช็กกฎ 40%',
          description:
            'สลับโหมดพอร์ตสอบกองทุน (Prop) และพอร์ตส่วนตัว (Personal) ได้ทันที พร้อมตรวจสอบกฎกำไรรายวันไม่เกิน 40% และปฏิทินสรุปผล 7 วัน/รายเดือน',
          specFooter: 'สลับโหมด Prop/Personal · ปฏิทินกำไรขาดทุน 7 วัน & รายเดือน',
        },
        {
          code: '03. AI Guardrails',
          title: 'Safe Harbor Risk AI และด่านวินัย 12-Gate Guardrail',
          metricBadge: 'Cooldown 15 นาที',
          description:
            'ด่านตรวจวินัย 12 ข้อแบบ Fail-Closed พร้อม Safe Harbor Risk AI ตัวนับเวลาพักเทรด Cooldown 15 นาทีใน Desk หลังชน SL และเรดาร์ข่าวใหญ่สหรัฐฯ (US Macro News Blackout Radar)',
          specFooter: 'ด่านตรวจวินัย 12 ข้อ · Cooldown 15 นาที · Safe Harbor Risk AI',
        },
        {
          code: '04. Zero-Custody Sync',
          title: 'MT5 Read-Only Auto-Sync & Chart Snapshots',
          metricBadge: 'อ่านอย่างเดียว 100%',
          description:
            'ซิงก์รายการเทรดและภาพกราฟอัตโนมัติผ่าน Live Bridge (.ex5), Cloud API ทางการ (FundedNext MCP / Myfxbook / ProjectX) หรือนำเข้าประวัติการเทรดจากไฟล์ .xlsx ได้ทันที',
          specFooter: 'Live Bridge (.ex5) · Cloud API · ไฟล์ .xlsx',
        },
        {
          code: '05. Alerts & PWA',
          title: 'บอทแจ้งเตือน Telegram, Browser Alerts และ Offline-First PWA',
          metricBadge: 'Free & Pro · อ่านอย่างเดียว',
          description:
            'แจ้งเตือนความเสี่ยงเรียลไทม์ผ่าน Telegram Bot (BYOK + จับคู่ในคลิกเดียว) และเบราว์เซอร์ทุกแพ็กเกจ พร้อมเกจ ASCII, กราฟ Unicode Sparklines, Morning Briefing, เรดาร์ข่าวสหรัฐฯ และ Offline-First PWA ส่งต่อเข้า Desk ทันที',
          specFooter: 'Telegram Bot · เกจ ASCII & Sparklines · Offline PWA',
        },
      ],
    },
    ctaSection: {
      title: 'นำค่าความเสี่ยงที่ตั้งไว้ไปใช้ใน TallyNX Desk',
      subtitle: 'ส่งค่าคำนวณขนาด Lot ไปที่โต๊ะเทรด หรือลองจำลอง Drawdown และช่วงพักเทรดใน Sandbox',
      sandboxCta: 'ทดลอง Live Sandbox',
    },
    footer: {
      rights:
        '© 2026 TallyNX · ซอร์สโค้ดภายใต้สัญญาอนุญาต MIT · เครื่องหมายการค้าบุคคลที่สามเป็นกรรมสิทธิ์ของเจ้าของแต่ละราย',
      legalTitle: 'ข้อกำหนดและขอบเขตการใช้งาน',
      legalText:
        'TallyNX เป็นซอฟต์แวร์วิเคราะห์ความเสี่ยงแบบอ่านอย่างเดียวและไร้ตัวกลาง ไม่ใช่โบรเกอร์ บริษัทกองทุน หรือที่ปรึกษาการลงทุน ไม่ถือครองเงิน ไม่ให้สัญญาณซื้อขาย และไม่คัดลอกออเดอร์ คำสั่งซื้อขายทั้งหมดดำเนินการใน MT5 บนเครื่องของคุณเท่านั้น การเทรด FX/CFD แบบใช้เลเวอเรจมีความเสี่ยงสูงที่จะสูญเสียเงินทุน ตัวอย่าง Blueprint และผลจำลองเป็นเพียงข้อมูลเชิงสมมติฐานและไม่รับประกันผลลัพธ์ในอนาคต เครื่องหมายการค้า MetaTrader 5 (MT5), FTMO, FundedNext, The5%ers, Myfxbook, ProjectX, TradingView, Telegram, Google และ Excel เป็นกรรมสิทธิ์ของเจ้าของแต่ละราย โดย TallyNX เป็นผู้พัฒนาอิสระและไม่มีส่วนเกี่ยวข้องเป็นพันธมิตร',
    },
  },
};

export function getDictionary(lang: Language): TranslationDictionary {
  return DICTIONARIES[lang] || DICTIONARIES.en;
}
