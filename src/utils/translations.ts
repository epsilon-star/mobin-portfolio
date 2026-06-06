// Translation Dictionary for Mobin Baratian Portfolio (English / Persian)
// Supports full-app language switcher with state persistence.

export type Language = 'en' | 'fa';

export const DICTIONARY = {
  en: {
    // Nav Bar
    brandName: 'MOBIN BARATIAN',
    systemOnline: 'SYSTEM_ONLINE // V_ALPHA.08',
    navGalaxy: '3D_Galaxy',
    navProjects: 'Project_Net',
    navLab: 'Lab_Supervisor',
    navChronicles: 'Chronicles',
    navRetro: 'Retro_OS',
    navLink: 'Link_Comm',
    rebootBios: 'Reboot_BIOS',

    // Hero Section
    sysProtocol: 'SYSTEM_PROTOCOL_ONLINE',
    codename: '// CODENAME: MOBIN_BARATIAN',
    titleFirst: 'Mobin',
    titleLast: 'Baratian',
    subtitleRole1: 'System Architect',
    subtitleRole2: 'Electrical Eng Student',
    subtitleRole3: 'Future Tech Builder',
    heroDescription: 'Synthesizing high-performance microarchitectures with clean multi-threaded design. Bridging physical electrical devices with optimized C++ kernels, Python controller systems, and robust React architectures.',
    btnBootWorkspace: 'BOOT WORKSPACE',
    btnNetworkTopology: 'NETWORK TOPOLOGY',
    btnSecureSynapse: 'SECURE SYNAPSE',

    // Section Titles
    secGalaxyTitle: '3D SKILLS_GALAXY',
    secGalaxySub: 'Telemetry Level v1.0',
    secProjectsTitle: 'PROJECT_NETWORK TOPOLOGY',
    secProjectsSub: 'Interconnected Node Graph',
    secLabTitle: 'EMBEDDED HARDWARE_LAB',
    secLabSub: 'Simulated Microcontrollers & Telemetry Oscilloscopes',
    secDesktopTitle: 'PROJECTS_DESKTOP HUD',
    secDesktopSub: 'Virtual Glassmorphism OS Environment',
    secChroniclesTitle: 'JOURNEY_CHRONICLES CHRONOLOGY',
    secChroniclesSub: 'Educational & Creative Milestones',
    secContactTitle: 'TRANSMIT SECURE LINKS',
    secContactSub: 'Secure SMTP Mesh Gateway',

    // Contact
    contactTitle: 'SECURE DATA INJECTION',
    contactTransmitTo: 'TRANSMIT TO: Guest_Aether@Host_Mobin_B',
    contactFieldName: '// COORDINATE NAME:',
    contactFieldEmail: '// COORDINATE EMAIL:',
    contactFieldMessage: '// PAYLOAD CORE DESCRIP:',
    contactPlaceholderName: 'ENTERPRISE COLDROUTE',
    contactPlaceholderEmail: 'node@network.org',
    contactPlaceholderMessage: 'Enter details and metrics you wish to relay to Mobin...',
    contactBtnTransmit: 'TRANSMIT SECURE PAYLOAD',
    contactBtnCompiling: 'COMPILING CORE METADATA',
    contactBtnTransmitting: 'RELAYING DATA STREAM',
    contactBtnCompleted: 'TRANSMITTED SUCCESSFULLY',
    contactConsoleHeader: '// TRANS_DIAG_CONSOLE',
    contactConsoleStable: 'GATEWAY: STABLE',
    contactConsoleOnline: 'ONLINE',

    // Footer
    footerSecurity: 'AETHER SECURITY VERIFIED // DESIGN BY MOBIN BARATIAN',
    footerCopyright: '© 2026 CODENAME_AETHER',
    footerGithubIndex: '[GITHUB_INDEX]',
    langToggle: 'LANGUAGE / زبان',
    muteShort: 'MUTE [M]',
    unmuteShort: 'UNMUTE [M]',
  },
  fa: {
    // Nav Bar
    brandName: 'مبین براتیان',
    systemOnline: 'سیستم فعال // نسخه آلفا.۰۸',
    navGalaxy: 'کهکشان مهارت‌ها',
    navProjects: 'شبکه پروژه‌ها',
    navLab: 'آزمایشگاه فیزیکی',
    navChronicles: 'سفرنامه',
    navRetro: 'سیستم قدیمی',
    navLink: 'ارتباط هوشمند',
    rebootBios: 'راه‌اندازی مجدد بایوس',

    // Hero Section
    sysProtocol: 'پروتکل سیستم آنلاین است',
    codename: '// شناسه کاربری: MOBIN_BARATIAN',
    titleFirst: 'مبین',
    titleLast: 'براتیان',
    subtitleRole1: 'معمار سیستم',
    subtitleRole2: 'دانشجوی مهندسی برق',
    subtitleRole3: 'توسعه‌دهنده فناوری‌های آینده',
    heroDescription: 'تلفیق میکروآرشتیکچر‌های فوق‌العاده سریع با طراحی بهینه چندرشته‌ای. ارتباط فشرده و کارآمد میان دستگاه‌های الکتریکی سخت‌افزاری و سیستم‌های کنترلی پایتون، درایورهای بهینه‌شده C++ و معماری‌های پیشرفته وب.',
    btnBootWorkspace: 'ورود به فضای کار',
    btnNetworkTopology: 'توپولوژی شبکه‌ها',
    btnSecureSynapse: 'ارتباط امن سیناپس',

    // Section Titles
    secGalaxyTitle: 'کهکشان سه‌بعدی مهارت‌ها',
    secGalaxySub: 'سطح دریافت اطلاعات تلمتری ۱.۰',
    secProjectsTitle: 'توپولوژی شبکه پروژه‌ها',
    secProjectsSub: 'نمودار گره‌های متصل به هم',
    secLabTitle: 'آزمایشگاه سخت‌افزار نهفته',
    secLabSub: 'میکروکنترلرهای شبیه‌سازی‌شده و اسیلوسکوپ‌های پیشرفته',
    secDesktopTitle: 'میزکار پروژه‌ها',
    secDesktopSub: 'سیستم‌عامل مجازی شیشه‌ای موازی',
    secChroniclesTitle: 'گاه‌شمار پیشرفت‌های سفر کاری',
    secChroniclesSub: 'نقاط مهم و کلیدی آموزشی و تخصصی',
    secContactTitle: 'ارسال فرسته‌های رمزگذاری شده',
    secContactSub: 'درگاه شبکه امن انتقال SMTP',

    // Contact
    contactTitle: 'تزریق امن داده‌های بیرونی',
    contactTransmitTo: 'گیرنده گیرشنده: Guest_Aether@Host_Mobin_B',
    contactFieldName: '// نام فرستنده یا بخش:',
    contactFieldEmail: '// نشانی پست الکترونیک:',
    contactFieldMessage: '// بدنه و توصیف داده:',
    contactPlaceholderName: 'مسیر سازمان یا نام شما',
    contactPlaceholderEmail: 'node@network.org',
    contactPlaceholderMessage: 'اطلاعاتی که می‌خواهید به مبین براتیان ارسال کنید را بنویسید...',
    contactBtnTransmit: 'ارسال ایمن فرسته اطلاعات',
    contactBtnCompiling: 'کمپایل فرا‌داده‌های رمزگذاری شده',
    contactBtnTransmitting: 'انتقال جریان داده دیجیتال',
    contactBtnCompleted: 'فرسته با موفقیت ارسال شد!',
    contactConsoleHeader: '// کنسول تشخیص ارتباط و تلمتری',
    contactConsoleStable: 'وضعیت درگاه: پایدار',
    contactConsoleOnline: 'برخط',

    // Footer
    footerSecurity: 'امنیت تأیید شده اِثیر // طراح: مبین براتیان',
    footerCopyright: 'تمامی حقوق محفوظ است ۲۰۲۶ اِثیر',
    footerGithubIndex: '[پیوند گیت‌هاب]',
    langToggle: 'ENGLISH / انگلیسی',
    muteShort: 'بی‌صدا [M]',
    unmuteShort: 'با صدا [M]',
  }
};

export function getSavedLanguage(): Language {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('baratian_portfolio_lang');
    if (saved === 'fa' || saved === 'en') {
      return saved;
    }
  }
  return 'en';
}

export function saveLanguage(lang: Language) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('baratian_portfolio_lang', lang);
  }
}
