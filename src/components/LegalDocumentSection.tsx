import React from 'react';
import {
  AlertTriangle,
  FileText,
  Mail,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import type { Language } from '../utils/i18n';
import type { LegalRoutePath } from '../utils/navLogic';

interface LegalDocumentSectionProps {
  docType: LegalRoutePath;
  lang: Language;
  onNavigate: (path: string) => void;
  onOpenConsentPreferences?: () => void;
}

interface LegalSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalDocContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  updatedLabel: string;
  sections: LegalSectionBlock[];
}

const EFFECTIVE_DATE = '2026-11-29';

const LEGAL_DOCS: Record<LegalRoutePath, Record<Language, LegalDocContent>> = {
  '/privacy': {
    en: {
      eyebrow: 'PDPA B.E. 2562 · GDPR · CCPA',
      title: 'Privacy Policy',
      subtitle:
        'How TallyNX handles local browser storage, optional consent-gated telemetry, IP rate limiting, and AI Advisor requests.',
      updatedLabel: `Last updated: ${EFFECTIVE_DATE} · Operator: TallyNX · Jurisdiction: Thailand`,
      sections: [
        {
          id: 'controller',
          heading: '1. Data Controller & Contact Information',
          paragraphs: [
            'This Privacy Policy describes how TallyNX ("we", "us", or "our") processes personal and technical data when you visit tallynx.com ("TallyNX Web"). We operate under the laws of the Kingdom of Thailand, including the Personal Data Protection Act B.E. 2562 (2019) (PDPA), with technical safeguards aligned to the EU/UK General Data Protection Regulation (GDPR) and the California Consumer Privacy Act / CPRA (CCPA).',
            'Data protection inquiries and rights requests may be sent to privacy@tallynx.com. General legal notices may be sent to legal@tallynx.com, and product support inquiries to support@tallynx.com.',
          ],
        },
        {
          id: 'data-flows',
          heading: '2. Exact Data Flows & Storage Technologies',
          paragraphs: [
            'TallyNX Web is engineered as a non-custodial, browser-first analytical portal. We do not collect broker passwords, trading account funds, or payment card numbers on tallynx.com. Below is the complete inventory of technical data flows:',
          ],
          bullets: [
            'Strictly Necessary Local Storage (localStorage): We store your theme preference (tallynx.theme.v1), language preference (tallynx.lang), risk-calculator sandbox state (tallynx.onboarding.state), and cookie consent decision (tallynx.consent.v1) locally in your browser so the interface functions as requested.',
            'PWA Service Worker Cache (/sw.js): In production builds, an offline-first Service Worker caches static application bundles and assets locally on your device. No personal trading statements or credentials are stored in server caches.',
            'Local Client-Side Statement Autopsy: When you drop an MT5 HTML, HTM, or CSV file into the Statement Autopsy preview, parsing and statistical modeling execute strictly inside your browser. Uploaded statement files are never transmitted to TallyNX servers.',
            'Optional Vercel Analytics & Speed Insights (Opt-In Only): @vercel/analytics and @vercel/speed-insights are disabled by default and load only after you explicitly click "Accept Analytics". They measure aggregated page loads and Core Web Vitals performance.',
            'Optional Site Traffic Counter (Opt-In Only): Only when analytics consent is active, SiteTrafficStrip generates a random anonymous session token in sessionStorage and sends a lightweight ping to /api/telemetry/traffic. Counters are stored in Upstash Redis with a 48-hour TTL for daily deduplication and a 5-minute rolling window for active sessions.',
            'Security & Abuse Prevention (IP Rate Limiting): API routes (/api/advisor, /api/telemetry/traffic, /api/auth/sso-handoff) temporarily evaluate client IP addresses in volatile in-memory rate-limit buckets (60-second sliding window) solely to mitigate denial-of-service and spam traffic. IP addresses are not persisted to disk or databases.',
            'Google Gemini AI Advisor & Cross-Border Transfer Notice: When you actively submit a question in TallyNX Advisor, your prompt and up to 20 recent conversation messages are transmitted over HTTPS to Google LLC’s Gemini API infrastructure, which may process data on servers located outside Thailand. Do NOT enter real MT5 account logins, broker passwords, API keys, or personally identifiable information (PII) into the chat.',
          ],
        },
        {
          id: 'legal-basis',
          heading: '3. Legal Bases & Data Retention',
          paragraphs: [
            'Under Thailand PDPA and GDPR, we rely on: (a) Explicit Consent for optional analytics (Vercel Analytics, Speed Insights, and SiteTrafficStrip traffic telemetry); (b) Legitimate Interest for transient in-memory IP rate limiting and infrastructure security; and (c) Performance of a User-Requested Service for delivering AI Advisor replies when you initiate a chat and saving interface preferences locally.',
            'Retention periods are strictly minimized: Upstash Redis daily traffic keys expire automatically after 48 hours (TTL); active-session markers expire after 5 minutes; IP rate-limit buckets clear in memory after 60 seconds; browser localStorage entries remain on your device until you clear browser data or change settings.',
          ],
        },
        {
          id: 'rights',
          heading: '4. Your Data-Subject Rights (PDPA / GDPR / CCPA)',
          paragraphs: [
            'Depending on your jurisdiction, you have the right to request access to personal data we hold about you, obtain a portable copy, request correction or erasure, restrict or object to processing, opt out of optional analytics at any time, and not be discriminated against for exercising your privacy rights. TallyNX does not sell or share personal information for cross-context behavioral advertising.',
            'You can withdraw or update your analytics consent at any time using the "Cookie Preferences" button below or in the site footer. For formal PDPA/GDPR/CCPA requests, email privacy@tallynx.com. You also have the right to lodge a complaint with Thailand’s Personal Data Protection Committee (PDPC) or your local data protection authority.',
          ],
        },
      ],
    },
    th: {
      eyebrow: 'พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA พ.ศ. 2562) · GDPR · CCPA',
      title: 'นโยบายความเป็นส่วนตัว',
      subtitle:
        'รายละเอียดการจัดเก็บข้อมูลในเบราว์เซอร์ ระบบสถิติแบบขอความยินยอมล่วงหน้า การจำกัดอัตราการเรียกใช้ API และการประมวลผลผู้ช่วย AI',
      updatedLabel: `ปรับปรุงล่าสุด: ${EFFECTIVE_DATE} · ผู้ควบคุมข้อมูล: TallyNX · เขตอำนาจกฎหมาย: ประเทศไทย`,
      sections: [
        {
          id: 'controller',
          heading: '1. ผู้ควบคุมข้อมูลส่วนบุคคลและช่องทางติดต่อ',
          paragraphs: [
            'นโยบายความเป็นส่วนตัวฉบับนี้อธิบายวิธีการประมวลผลข้อมูลทางเทคนิคและข้อมูลส่วนบุคคลเมื่อคุณเข้าใช้งาน tallynx.com ("TallyNX Web") โดยมี TallyNX เป็นผู้ควบคุมข้อมูลส่วนบุคคล ภายใต้พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) แห่งราชอาณาจักรไทย พร้อมมาตรฐานการคุ้มครองที่สอดคล้องกับ EU/UK GDPR และ California CCPA/CPRA',
            'คุณสามารถติดต่อสอบถามหรือใช้สิทธิเจ้าของข้อมูลได้ที่ privacy@tallynx.com สำหรับเรื่องกฎหมายติดต่อ legal@tallynx.com และฝ่ายสนับสนุนติดต่อ support@tallynx.com',
          ],
        },
        {
          id: 'data-flows',
          heading: '2. เส้นทางข้อมูลและเทคโนโลยีการจัดเก็บทั้งหมด',
          paragraphs: [
            'TallyNX Web ออกแบบเป็นเครื่องมือวิเคราะห์แบบไร้ตัวกลาง (Non-Custodial) ที่ประมวลผลบนเบราว์เซอร์เป็นหลัก เราไม่จัดเก็บรหัสผ่านโบรเกอร์ เงินทุน หรือข้อมูลบัตรชำระเงินบน tallynx.com โดยรายละเอียดเส้นทางข้อมูลทั้งหมดมีดังนี้:',
          ],
          bullets: [
            'พื้นที่จัดเก็บที่จำเป็นในเบราว์เซอร์ (localStorage): บันทึกค่าธีม (tallynx.theme.v1), ภาษา (tallynx.lang), ค่าตั้งต้นของเครื่องคำนวณความเสี่ยง (tallynx.onboarding.state) และสถานะความยินยอมคุกกี้ (tallynx.consent.v1) ไว้ในอุปกรณ์ของคุณเท่านั้น',
            'แคชออฟไลน์ PWA Service Worker (/sw.js): ในเวอร์ชันใช้งานจริง Service Worker จะแคชไฟล์หน้าเว็บแบบสแตติกลงบนอุปกรณ์เพื่อให้โหลดได้เร็วและใช้งานออฟไลน์ โดยไม่มีการแคชข้อมูลรหัสผ่านหรือ Statement ส่วนตัวบนเซิร์ฟเวอร์',
            'การวิเคราะห์ Statement ภายในเครื่อง (Client-Side): ไฟล์ MT5 แบบ HTML, HTM หรือ CSV ที่คุณเลือกหรือลากวางใน Statement Autopsy จะถูกอ่านและคำนวณภายในเบราว์เซอร์ของคุณทั้งหมด โดยไม่มีการอัปโหลดไฟล์ไปยังเซิร์ฟเวอร์ TallyNX',
            'Vercel Analytics และ Speed Insights (เฉพาะเมื่อยินยอม): โมดูลวิเคราะห์ประสิทธิภาพและการเข้าชมจะถูกปิดเป็นค่าเริ่มต้น และจะทำงานก็ต่อเมื่อคุณกด "ยอมรับคุกกี้สถิติ" เท่านั้น',
            'ตัวนับสถิติการเข้าชมเว็บไซต์ SiteTrafficStrip (เฉพาะเมื่อยินยอม): เมื่อคุณให้ความยินยอม ระบบจะสร้างรหัสเซสชันแบบสุ่มไม่ระบุตัวตนใน sessionStorage และส่งสัญญาณไปยัง /api/telemetry/traffic เพื่อจัดเก็บตัวเลขรวมใน Upstash Redis โดยมีอายุข้อมูล (TTL) 48 ชั่วโมงสำหรับการนับรายวัน และ 5 นาทีสำหรับผู้ใช้งานออนไลน์',
            'การป้องกันการใช้งานผิดปกติด้วย IP Rate Limiting: เส้นทาง API (/api/advisor, /api/telemetry/traffic, /api/auth/sso-handoff) ตรวจสอบหมายเลข IP ชั่วคราวในหน่วยความจำหลัก (หน้าต่างเวลา 60 วินาที) เพื่อป้องกันสแปมและการโจมตี โดยไม่มีการบันทึกลงดิสก์หรือฐานข้อมูลถาวร',
            'ผู้ช่วย Google Gemini AI Advisor และการโอนข้อมูลข้ามพรมแดน: เมื่อคุณส่งคำถามใน TallyNX Advisor ข้อความและประวัติสนทนาล่าสุด (สูงสุด 20 ข้อความ) จะถูกส่งผ่าน HTTPS ไปยัง Google Gemini API (Google LLC) ซึ่งประมวลผลบนโครงสร้างพื้นฐานคลาวด์นอกประเทศไทย โปรดอย่าพิมพ์รหัสผ่าน MT5 เลขบัญชีจริง API Key หรือข้อมูลส่วนบุคคลที่ละเอียดอ่อน (PII) ลงในช่องแชท',
          ],
        },
        {
          id: 'legal-basis',
          heading: '3. ฐานกฎหมายและระยะเวลาการจัดเก็บข้อมูล',
          paragraphs: [
            'เราอาศัยฐานกฎหมายตาม PDPA และ GDPR ดังนี้: (ก) ความยินยอมโดยชัดแจ้ง สำหรับคุกกี้สถิติและตัวนับการเข้าชม; (ข) ประโยชน์โดยชอบด้วยกฎหมาย สำหรับ IP Rate Limiting เพื่อความปลอดภัยของระบบ; และ (ค) การให้บริการตามคำขอของผู้ใช้ สำหรับการตอบคำถาม AI Advisor และการบันทึกค่าธีม/ภาษาในเครื่อง',
            'ระยะเวลาจัดเก็บถูกจำกัดให้น้อยที่สุด: คีย์นับรายวันใน Upstash Redis หมดอายุอัตโนมัติใน 48 ชั่วโมง, สถานะออนไลน์หมดอายุใน 5 นาที, บัคเก็ต IP Rate Limit ล้างออกจากหน่วยความจำใน 60 วินาที และข้อมูลใน localStorage อยู่บนอุปกรณ์ของคุณจนกว่าคุณจะลบออกเอง',
          ],
        },
        {
          id: 'rights',
          heading: '4. สิทธิของเจ้าของข้อมูลส่วนบุคคล (PDPA / GDPR / CCPA)',
          paragraphs: [
            'คุณมีสิทธิขอเข้าถึงและขอรับสำเนาข้อมูล ขอโอนย้ายข้อมูล ขอแก้ไขให้ถูกต้อง ขอให้ลบหรือระงับการใช้ข้อมูล คัดค้านการประมวลผล และถอนความยินยอมคุกกี้สถิติได้ทุกเมื่อโดยไม่กระทบต่อการใช้งานเครื่องมือหลัก TallyNX ไม่มีการจำหน่ายหรือแบ่งปันข้อมูลส่วนบุคคลเพื่อการโฆษณาติดตามตัว',
            'คุณสามารถปรับเปลี่ยนหรือถอนความยินยอมได้ตลอดเวลาผ่านปุ่ม "ตั้งค่าคุกกี้และสถิติ" ด้านล่างหรือส่วนท้ายเว็บไซต์ หากต้องการใช้สิทธิอย่างเป็นทางการโปรดติดต่อ privacy@tallynx.com ทั้งนี้คุณมีสิทธิร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส. / PDPC) หรือหน่วยงานกำกับดูแลในประเทศของคุณได้',
          ],
        },
      ],
    },
  },
  '/terms': {
    en: {
      eyebrow: 'TERMS OF USE · NON-CUSTODIAL SOFTWARE',
      title: 'Terms of Service',
      subtitle:
        'Conditions governing your use of TallyNX Web analytical tools, open-source license boundaries, and limitation of liability.',
      updatedLabel: `Last updated: ${EFFECTIVE_DATE} · Operator: TallyNX · Governing Law: Thailand`,
      sections: [
        {
          id: 'scope',
          heading: '1. Non-Custodial Analytical Software Scope',
          paragraphs: [
            'By accessing or using tallynx.com ("TallyNX Web"), you agree to these Terms of Service. TallyNX provides non-custodial risk-sizing calculators, statement-review utilities, drawdown simulations, and educational documentation designed for independent traders.',
            'TallyNX is strictly analytical software. We are NOT a broker, dealer, liquidity provider, proprietary trading firm, fund manager, or licensed investment advisor. We never hold client funds, never accept broker master passwords, never issue buy/sell trade signals, and never execute, modify, or copy orders. All trading decisions and order execution occur solely inside your own MetaTrader 5 (MT5) terminal.',
          ],
        },
        {
          id: 'acceptable-use',
          heading: '2. Acceptable Use & Security Responsibilities',
          paragraphs: [
            'You agree to use TallyNX Web lawfully and responsibly. You must not:',
          ],
          bullets: [
            'Attempt to bypass rate limits, probe authentication endpoints, inject malicious payloads, or disrupt platform availability.',
            'Submit broker master passwords, live account credentials, private API secrets, or sensitive personal data (PII) into demo forms or the TallyNX AI Advisor.',
            'Misrepresent TallyNX sample blueprints, synthetic simulations, or backtest outputs as live audited performance or investment guarantees.',
            'Use any optional read-only EA (.ex5) or Cloud API integration in violation of your broker’s or proprietary trading firm’s terms of service; verifying third-party rule compliance is solely your responsibility.',
          ],
        },
        {
          id: 'license-ip',
          heading: '3. Open-Source MIT License vs. Trademarks & Hosted Services',
          paragraphs: [
            'The TallyNX Web frontend source code is made available under the MIT License (as declared in package.json and repository license documentation). You may inspect, fork, and reuse the open-source code strictly in accordance with the MIT License terms.',
            'The MIT License applies solely to the released source code and does NOT grant any license or right to use the TallyNX name, logos, wordmarks, visual identity, domain names (tallynx.com, desk.tallynx.com, mall.tallynx.com), hosted API endpoints, or third-party trademarks. Hosted services, optional paid Desk tiers (disclosed inside TallyNX Desk), and trademark assets remain exclusively owned by TallyNX or their respective holders.',
          ],
        },
        {
          id: 'warranty-liability',
          heading: '4. "AS-IS" Disclaimer & Limitation of Liability',
          paragraphs: [
            'TallyNX Web, its calculators, statement parsers, sample blueprints, AI Advisor responses, and downloadable read-only bridge scripts are provided "AS IS" and "AS AVAILABLE" without warranties of any kind, whether express, implied, or statutory, including implied warranties of merchantability, fitness for a particular purpose, accuracy, or uninterrupted availability.',
            'To the fullest extent permitted by applicable law, TallyNX and its contributors shall not be liable for any direct, indirect, incidental, special, punitive, or consequential damages — including trading losses, prop-firm challenge failures, account terminations, lost profits, or data loss — arising out of or relating to your use of or reliance on TallyNX Web.',
          ],
        },
        {
          id: 'governing-law',
          heading: '5. Governing Law, Updates & Contact',
          paragraphs: [
            'These Terms are governed by and construed in accordance with the laws of the Kingdom of Thailand, without regard to conflict-of-law principles and without limiting mandatory consumer protection rights applicable in your jurisdiction.',
            'We may update these Terms from time to time by posting a revised effective date on this page. Questions or legal notices may be directed to legal@tallynx.com or support@tallynx.com.',
          ],
        },
      ],
    },
    th: {
      eyebrow: 'ข้อกำหนดการใช้งาน · ซอฟต์แวร์วิเคราะห์ไร้ตัวกลาง',
      title: 'ข้อกำหนดการใช้งาน (Terms of Service)',
      subtitle:
        'ขอบเขตการใช้งานซอฟต์แวร์วิเคราะห์ TallyNX Web สิทธิ์ตามสัญญาอนุญาต MIT ข้อจำกัดความรับผิด และกฎหมายที่ใช้บังคับ',
      updatedLabel: `ปรับปรุงล่าสุด: ${EFFECTIVE_DATE} · ผู้ให้บริการ: TallyNX · กฎหมายที่ใช้บังคับ: ประเทศไทย`,
      sections: [
        {
          id: 'scope',
          heading: '1. ขอบเขตของซอฟต์แวร์วิเคราะห์แบบไร้ตัวกลาง',
          paragraphs: [
            'การเข้าถึงหรือใช้งาน tallynx.com ("TallyNX Web") ถือว่าคุณยอมรับข้อกำหนดการใช้งานฉบับนี้ TallyNX ให้บริการเครื่องมือคำนวณขนาดสถานะ การทบทวน Statement การจำลอง Drawdown และเนื้อหาเพื่อการศึกษาสำหรับเทรดเดอร์อิสระ',
            'TallyNX เป็นซอฟต์แวร์วิเคราะห์เท่านั้น ไม่ใช่โบรเกอร์ ผู้ค้าหลักทรัพย์ บริษัทกองทุน (Prop Firm) ผู้จัดการกองทุน หรือที่ปรึกษาการลงทุนที่ได้รับอนุญาต เราไม่ถือครองเงินทุน ไม่รับรหัสผ่าน Master Password ของโบรเกอร์ ไม่ส่งสัญญาณซื้อขาย และไม่เปิด แก้ไข หรือคัดลอกออเดอร์ให้คุณ การตัดสินใจและการส่งคำสั่งทั้งหมดเกิดขึ้นภายในโปรแกรม MetaTrader 5 (MT5) ของคุณเองเท่านั้น',
          ],
        },
        {
          id: 'acceptable-use',
          heading: '2. การใช้งานที่เหมาะสมและความรับผิดชอบด้านความปลอดภัย',
          paragraphs: [
            'คุณตกลงใช้งาน TallyNX Web โดยสุจริตและถูกต้องตามกฎหมาย และต้องไม่ดำเนินการดังต่อไปนี้:',
          ],
          bullets: [
            'พยายามเลี่ยงระบบจำกัดอัตราคำขอ (Rate Limit), ทดสอบเจาะระบบ หรือรบกวนการทำงานของเซิร์ฟเวอร์และ API',
            'กรอกรหัสผ่านโบรเกอร์ ข้อมูลบัญชีจริง API Key ลับ หรือข้อมูลส่วนบุคคลที่ละเอียดอ่อนลงในฟอร์มสาธิตหรือ TallyNX AI Advisor',
            'นำตัวอย่าง Blueprint ข้อมูลจำลอง หรือผลจำลองย้อนหลังไปอ้างว่าเป็นผลการเทรดจริงที่ผ่านการรับรองหรือเป็นการรับประกันผลตอบแทน',
            'ใช้ไฟล์ EA อ่านอย่างเดียว (.ex5) หรือการเชื่อมต่อ Cloud API ในลักษณะที่ขัดต่อกฎของโบรเกอร์หรือบริษัทกองทุนของคุณ โดยผู้ใช้มีหน้าที่ตรวจสอบกฎของบุคคลที่สามเองก่อนใช้งาน',
          ],
        },
        {
          id: 'license-ip',
          heading: '3. สัญญาอนุญาตซอร์สโค้ด MIT เทียบกับเครื่องหมายการค้าและบริการโฮสต์',
          paragraphs: [
            'ซอร์สโค้ดส่วนหน้าเว็บของ TallyNX Web เผยแพร่ภายใต้สัญญาอนุญาต MIT (ตามที่ระบุใน package.json และเอกสารสัญญาอนุญาตของคลังโค้ด) คุณสามารถตรวจสอบและนำไปใช้งานต่อได้ภายใต้เงื่อนไขของ MIT License',
            'สัญญาอนุญาต MIT ครอบคลุมเฉพาะซอร์สโค้ดที่เผยแพร่เท่านั้น และไม่ได้ให้สิทธิ์ในการใช้ชื่อการค้า TallyNX โลโก้ อัตลักษณ์แบรนด์ โดเมน (tallynx.com, desk.tallynx.com, mall.tallynx.com) บริการหลังบ้านที่โฮสต์ หรือเครื่องหมายการค้าบุคคลที่สาม โดยบริการโฮสต์และแพ็กเกจเสริมของ TallyNX Desk (ซึ่งเปิดเผยรายละเอียดในแอป) ยังคงเป็นสิทธิ์เฉพาะของ TallyNX',
          ],
        },
        {
          id: 'warranty-liability',
          heading: '4. การให้บริการตามสภาพ (AS-IS) และข้อจำกัดความรับผิด',
          paragraphs: [
            'TallyNX Web เครื่องคำนวณ ตัวอ่านไฟล์ Statement ตัวอย่าง Blueprint คำตอบจาก AI Advisor และสคริปต์เชื่อมต่อแบบอ่านอย่างเดียว ให้บริการ "ตามสภาพ" (AS-IS) และ "ตามที่มีให้บริการ" (AS-AVAILABLE) โดยไม่มีการรับประกันใด ๆ ทั้งโดยชัดแจ้งหรือโดยนัย รวมถึงความถูกต้องสมบูรณ์หรือความต่อเนื่องในการทำงาน',
            'ภายใต้ขอบเขตสูงสุดที่กฎหมายอนุญาต TallyNX และผู้พัฒนาจะไม่รับผิดชอบต่อความเสียหายใด ๆ ไม่ว่าทางตรงหรือทางอ้อม รวมถึงการขาดทุนจากการเทรด การไม่ผ่านเกณฑ์สอบกองทุน การถูกระงับบัญชี การสูญเสียกำไร หรือความเสียหายต่อข้อมูล ที่เกิดจากการใช้งานหรือการพึ่งพาข้อมูลจาก TallyNX Web',
          ],
        },
        {
          id: 'governing-law',
          heading: '5. กฎหมายที่ใช้บังคับ การปรับปรุงข้อกำหนด และการติดต่อ',
          paragraphs: [
            'ข้อกำหนดฉบับนี้อยู่ภายใต้บังคับและตีความตามกฎหมายแห่งราชอาณาจักรไทย โดยไม่ตัดสิทธิคุ้มครองผู้บริโภคขั้นพื้นฐานที่กฎหมายในเขตอำนาจของคุณบังคับใช้',
            'เราอาจปรับปรุงข้อกำหนดนี้เป็นครั้งคราวโดยแสดงวันที่ปรับปรุงล่าสุดบนหน้านี้ หากมีข้อสงสัยหรือหนังสือแจ้งทางกฎหมายโปรดติดต่อ legal@tallynx.com หรือ support@tallynx.com',
          ],
        },
      ],
    },
  },
  '/disclaimer': {
    en: {
      eyebrow: 'CFTC RULE 4.41 · THAILAND SEC ALIGNMENT · TRADEMARKS',
      title: 'Risk, Hypothetical Performance & Trademark Disclosure',
      subtitle:
        'Mandatory risk warnings for leveraged trading, hypothetical/simulated results limitations, and third-party trademark non-affiliation.',
      updatedLabel: `Last updated: ${EFFECTIVE_DATE} · Operator: TallyNX`,
      sections: [
        {
          id: 'leveraged-risk',
          heading: '1. High-Risk Warning for Leveraged FX, CFDs & Prop Evaluations',
          paragraphs: [
            'Trading foreign exchange (FX), contracts for difference (CFDs), precious metals (such as XAUUSD), stock indices, and participating in proprietary trading firm evaluations involves substantial risk of loss and is not suitable for every investor. Leverage can work both for and against you, and you may lose all evaluation fees or more than your initial capital.',
            'Before deciding to trade, carefully consider your investment objectives, level of experience, and risk appetite. Never risk funds you cannot afford to lose.',
          ],
        },
        {
          id: 'hypothetical',
          heading: '2. Hypothetical & Simulated Performance Disclosure (CFTC Rule 4.41 & Thailand SEC)',
          paragraphs: [
            'Hypothetical or simulated performance results — including Marketplace sample blueprints, Statement Autopsy counterfactual replays, Monte Carlo projections, 120-deal analytics matrices, and 3-TP/4-TP calculator outputs — have inherent limitations. Unlike an actual performance record, simulated results do not represent actual trading and are designed with the benefit of hindsight.',
            'Simulated calculations do not fully account for real-world market factors such as broker-specific contract specifications, variable spreads, overnight swaps, commissions, slippage, liquidity gaps, or psychological pressure during live execution. Past performance or simulated results are NOT indicative of, and do NOT guarantee, future results or prop-firm evaluation outcomes.',
          ],
        },
        {
          id: 'not-advice',
          heading: '3. Not Financial Advice · Zero Signals · Zero Execution',
          paragraphs: [
            'All calculators, analytics visualizations, blueprints, and TallyNX AI Advisor outputs are provided solely for educational, informational, and self-directed risk-analysis purposes. Nothing on TallyNX Web constitutes financial, investment, trading, tax, or legal advice, nor a recommendation or solicitation to buy, sell, or hold any security, currency, commodity, or derivative under Thailand SEC regulations or any other jurisdiction.',
            'TallyNX does not publish trade signals, does not manage portfolios, and has zero technical ability to execute, modify, or copy orders on your trading accounts.',
          ],
        },
        {
          id: 'trademarks',
          heading: '4. Third-Party Trademarks & Non-Affiliation Notice',
          paragraphs: [
            'TallyNX is an independent software project and is NOT endorsed by, sponsored by, partnered with, or affiliated with any third-party broker, proprietary trading firm, trading platform, or cloud provider referenced on this website. All third-party product names, presets, and logos are used strictly for nominative interoperability or illustrative rule-template reference and remain the exclusive trademarks of their respective owners:',
          ],
          bullets: [
            'MetaQuotes® and MetaTrader 5 (MT5)® are registered trademarks of MetaQuotes Ltd.',
            'FTMO®, FundedNext®, and The5%ers® are trademarks of their respective proprietary trading organizations.',
            'Myfxbook®, ProjectX®, TradingView®, and Telegram® are trademarks of their respective owners.',
            'Google® and Google Gemini® are trademarks of Google LLC; Microsoft® and Excel® are registered trademarks of Microsoft Corporation.',
          ],
        },
        {
          id: 'contacts',
          heading: '5. Compliance & Trademark Inquiries',
          paragraphs: [
            'If you are a rights holder with a trademark inquiry or wish to request a clarification regarding third-party references on tallynx.com, please contact legal@tallynx.com (or support@tallynx.com for general inquiries).',
          ],
        },
      ],
    },
    th: {
      eyebrow: 'คำเตือนความเสี่ยง · มาตรฐาน CFTC Rule 4.41 & ก.ล.ต. · เครื่องหมายการค้า',
      title: 'คำเตือนความเสี่ยง ผลจำลอง และเครื่องหมายการค้า',
      subtitle:
        'คำเตือนความเสี่ยงการเทรดแบบใช้เลเวอเรจ ข้อจำกัดของข้อมูลจำลอง และประกาศความไม่เกี่ยวข้องกับเครื่องหมายการค้าบุคคลที่สาม',
      updatedLabel: `ปรับปรุงล่าสุด: ${EFFECTIVE_DATE} · ผู้ให้บริการ: TallyNX`,
      sections: [
        {
          id: 'leveraged-risk',
          heading: '1. คำเตือนความเสี่ยงสูงสำหรับการเทรด FX, CFD และการสอบ Prop Firm',
          paragraphs: [
            'การซื้อขายอัตราแลกเปลี่ยน (FX), สัญญาส่วนต่าง (CFD), ทองคำ (เช่น XAUUSD), ดัชนีหุ้น และการเข้าร่วมการทดสอบของบริษัทกองทุน (Prop Firm Evaluation) มีความเสี่ยงสูงที่จะสูญเสียเงินทุนและอาจไม่เหมาะกับทุกคน การใช้เลเวอเรจสามารถเพิ่มได้ทั้งกำไรและขาดทุน และคุณอาจสูญเสียค่าธรรมเนียมการสอบทั้งหมดหรือเงินทุนที่ฝากไว้',
            'โปรดพิจารณาเป้าหมาย ประสบการณ์ และระดับความเสี่ยงที่ยอมรับได้ของคุณอย่างรอบคอบก่อนตัดสินใจเทรด และอย่าใช้เงินที่ไม่สามารถยอมรับการสูญเสียได้',
          ],
        },
        {
          id: 'hypothetical',
          heading: '2. คำเปิดเผยเกี่ยวกับผลจำลองและผลย้อนหลัง (CFTC Rule 4.41 และแนวทาง ก.ล.ต.)',
          paragraphs: [
            'ผลลัพธ์เชิงสมมติฐานหรือผลจำลองทั้งหมดบนเว็บไซต์ — รวมถึงตัวอย่าง Blueprint ใน Marketplace, ผลจำลอง Statement Autopsy, เส้นทาง Monte Carlo, เมทริกซ์ 120 ออเดอร์ตัวอย่าง และผลคำนวณแผน 3-TP/4-TP — มีข้อจำกัดโดยธรรมชาติ ไม่ใช่ประวัติการเทรดจริง และอาจคำนวณจากข้อมูลย้อนหลัง',
            'แบบจำลองไม่ได้สะท้อนปัจจัยตลาดจริงได้ทั้งหมด เช่น ขนาดสัญญาเฉพาะของแต่ละโบรเกอร์ สเปรดที่ผันผวน ค่าสวอป คอมมิชชัน สลิปเพจ ช่องว่างสภาพคล่อง หรือแรงกดดันทางจิตวิทยาขณะเทรดจริง ผลการดำเนินงานในอดีตหรือผลจำลองไม่ได้บ่งชี้และไม่รับประกันผลลัพธ์หรือการผ่านสอบกองทุนในอนาคต',
          ],
        },
        {
          id: 'not-advice',
          heading: '3. ไม่ใช่คำแนะนำการลงทุน · ไม่มีสัญญาณซื้อขาย · ไม่ส่งคำสั่งอัตโนมัติ',
          paragraphs: [
            'เครื่องคำนวณ แผนภาพวิเคราะห์ ตัวอย่าง Blueprint และคำตอบจาก TallyNX AI Advisor จัดทำขึ้นเพื่อการศึกษา การให้ข้อมูล และการวิเคราะห์ความเสี่ยงด้วยตนเองเท่านั้น เนื้อหาใด ๆ บน TallyNX Web ไม่ถือเป็นคำแนะนำการลงทุน คำแนะนำทางการเงิน ภาษี หรือกฎหมาย และไม่ใช่การชักชวนให้ซื้อหรือขายตราสารใด ๆ ภายใต้กฎหมายของสำนักงาน ก.ล.ต. หรือเขตอำนาจอื่นใด',
            'TallyNX ไม่เผยแพร่สัญญาณซื้อขาย ไม่บริหารพอร์ตแทนผู้ใช้ และไม่มีสิทธิ์ทางเทคนิคในการเปิด แก้ไข ปิด หรือคัดลอกออเดอร์ในบัญชีเทรดของคุณ',
          ],
        },
        {
          id: 'trademarks',
          heading: '4. ประกาศเครื่องหมายการค้าบุคคลที่สามและความเป็นอิสระ',
          paragraphs: [
            'TallyNX เป็นโครงการซอฟต์แวร์อิสระ และไม่ได้รับการรับรอง สนับสนุน เป็นพันธมิตร หรือมีความเกี่ยวข้องกับโบรเกอร์ บริษัทกองทุน แพลตฟอร์มเทรด หรือผู้ให้บริการคลาวด์บุคคลที่สามใด ๆ ที่กล่าวถึงบนเว็บไซต์นี้ ชื่อผลิตภัณฑ์และเทมเพลตกฎทั้งหมดใช้อ้างอิงเพื่ออธิบายความเข้ากันได้ทางเทคนิคหรือตัวอย่างการตั้งค่าเท่านั้น และยังคงเป็นกรรมสิทธิ์ของเจ้าของแต่ละราย:',
          ],
          bullets: [
            'MetaQuotes® และ MetaTrader 5 (MT5)® เป็นเครื่องหมายการค้าจดทะเบียนของ MetaQuotes Ltd.',
            'FTMO®, FundedNext® และ The5%ers® เป็นเครื่องหมายการค้าขององค์กรผู้ให้บริการกองทุนแต่ละราย',
            'Myfxbook®, ProjectX®, TradingView® และ Telegram® เป็นเครื่องหมายการค้าของเจ้าของแต่ละราย',
            'Google® และ Google Gemini® เป็นเครื่องหมายการค้าของ Google LLC; Microsoft® และ Excel® เป็นเครื่องหมายการค้าจดทะเบียนของ Microsoft Corporation',
          ],
        },
        {
          id: 'contacts',
          heading: '5. การติดต่อด้านกฎหมายและเครื่องหมายการค้า',
          paragraphs: [
            'หากคุณเป็นเจ้าของสิทธิ์ที่มีข้อสงสัยเกี่ยวกับเครื่องหมายการค้าหรือต้องการแจ้งแก้ไขการอ้างอิงบน tallynx.com โปรดติดต่อ legal@tallynx.com (หรือ support@tallynx.com สำหรับการสอบถามทั่วไป)',
          ],
        },
      ],
    },
  },
};

const DOC_TABS: Array<{
  route: LegalRoutePath;
  labelEn: string;
  labelTh: string;
  Icon: typeof ShieldCheck;
}> = [
  { route: '/terms', labelEn: 'Terms of Service', labelTh: 'ข้อกำหนดการใช้งาน', Icon: Scale },
  { route: '/privacy', labelEn: 'Privacy Policy', labelTh: 'นโยบายความเป็นส่วนตัว', Icon: ShieldCheck },
  { route: '/disclaimer', labelEn: 'Risk & Trademarks', labelTh: 'ความเสี่ยงและเครื่องหมายการค้า', Icon: AlertTriangle },
];

export const LegalDocumentSection: React.FC<LegalDocumentSectionProps> = ({
  docType,
  lang,
  onNavigate,
  onOpenConsentPreferences,
}) => {
  const doc = LEGAL_DOCS[docType][lang];
  const isTh = lang === 'th';

  return (
    <section
      data-testid={`legal-doc-${docType.slice(1)}`}
      className="py-10 sm:py-14"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Legal Center Navigation Tabs */}
        <nav
          aria-label={isTh ? 'เอกสารทางกฎหมายของ TallyNX' : 'TallyNX Legal Center documents'}
          className="flex flex-wrap items-center gap-2"
        >
          {DOC_TABS.map(({ route, labelEn, labelTh, Icon }) => {
            const active = route === docType;
            return (
              <a
                key={route}
                href={route}
                aria-current={active ? 'page' : undefined}
                onClick={(event) => {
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
                  onNavigate(route);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-focus bg-focus/10 text-focus'
                    : 'border-hairline bg-panel text-muted hover:border-focus hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isTh ? labelTh : labelEn}</span>
              </a>
            );
          })}
        </nav>

        {/* Document Header */}
        <header className="space-y-3 border-b border-hairline pb-6">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-focus">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{doc.eyebrow}</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {doc.title}
          </h1>
          <p className="text-sm leading-relaxed text-muted">{doc.subtitle}</p>
          <p className="font-mono text-xs text-muted">{doc.updatedLabel}</p>
        </header>

        {/* Sections */}
        <div className="space-y-6">
          {doc.sections.map((sec) => (
            <article key={sec.id} id={sec.id} className="desk-panel p-5 sm:p-6 space-y-3">
              <h2 className="text-base font-bold text-ink">{sec.heading}</h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                  {sec.bullets.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Action & Contact Footer */}
        <div className="desk-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <Mail className="h-3.5 w-3.5 text-focus" aria-hidden="true" />
              <span>{isTh ? 'ช่องทางติดต่ออย่างเป็นทางการ' : 'Official Legal & Privacy Contacts'}</span>
            </div>
            <p className="font-mono text-xs text-muted">
              legal@tallynx.com · privacy@tallynx.com · support@tallynx.com
            </p>
          </div>

          {onOpenConsentPreferences && (
            <button
              type="button"
              onClick={onOpenConsentPreferences}
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-hairline bg-canvas px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-focus cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-focus" aria-hidden="true" />
              <span>{isTh ? 'ตั้งค่าคุกกี้และข้อมูลสถิติ' : 'Cookie Preferences'}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
