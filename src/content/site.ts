export type Lang = "fa" | "en";

export type Skill = { name: string; level: number };
export type SkillGroup = { title: string; caption: string; skills: Skill[] };
export type Highlight = { title: string; desc: string };
export type Stat = { value: string; label: string };
export type ProjectImage = { src: string; width: number; height: number };
export type Project = {
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  year: string;
  period: string;
  href: string;
  demo?: string;
  hideCode?: boolean;
  image: ProjectImage;
  ogImage?: string;
  gradient: string;
  accent: string;
};
export type Social = { label: string; href: string; icon: "github" | "telegram" | "instagram" | "mail" };
export type NavItem = { id: string; label: string };

export type SiteContent = {
  nav: NavItem[];
  languages: { fa: string; en: string; switchLabel: string };
  hero: {
    greeting: string;
    name: string;
    role: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    resume: string;
    location: string;
    card: { status: string; stackLabel: string; focusLabel: string; focus: string };
    marquee: string[];
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    highlights: Highlight[];
    stats: Stat[];
    currently: { label: string; text: string };
  };
  education: {
    kicker: string;
    title: string;
    desc: string;
    degree: string;
    university: string;
    location: string;
    period: string;
    status: string;
    coursesLabel: string;
    courses: string;
    skillsLabel: string;
    languagesLabel: string;
    languages: string;
    resumeCta: string;
    projectsLabel: string;
    focusLabel: string;
    focus: string;
    resumeNote: string;
  };
  skills: {
    kicker: string;
    title: string;
    desc: string;
    groups: SkillGroup[];
    note: string;
  };
  projects: {
    kicker: string;
    title: string;
    desc: string;
    linkLabel: string;
    allLabel: string;
    caseLabel: string;
    demoLabel: string;
    items: Project[];
  };
  contact: {
    kicker: string;
    title: string;
    desc: string;
    email: string;
    phone: string;
    location: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      note: string;
      success: string;
      sending: string;
      error: string;
      fallback: string;
      copyEmail: string;
      copied: string;
      gmail: string;
    };
    socials: Social[];
  };
  footer: {
    tagline: string;
    rights: string;
    top: string;
  };
};

const EMAIL = "namatihadi7@gmail.com";
const PHONE = "0992 343 5142";

const PROJECT_IMAGES = {
  elora: { src: "/elora-gallery.webp", width: 1440, height: 8018 },
  artaCode: { src: "/arta-code.webp", width: 1440, height: 7814 },
  store: { src: "/store.webp", width: 1200, height: 1602 },
  lisens: { src: "/lisens.webp", width: 1200, height: 5643 },
  portfolio: { src: "/portfolio.webp", width: 1200, height: 7011 },
  hadiStore: { src: "/hadi-store.webp", width: 1280, height: 3089 },
  kafeyar: { src: "/kafeyar.webp", width: 1200, height: 7585 },
  armanDental: { src: "/arman-dental-desktop.webp", width: 1200, height: 3338 },
  lumina: { src: "/lumina.webp", width: 1440, height: 4857 },
} satisfies Record<string, ProjectImage>;

export const siteLinks = {
  github: "https://github.com/hadinmt85",
  githubHandle: "@hadinmt85",
  telegram: "https://t.me/hadinmt85",
  instagram: "https://instagram.com/hadi_nmt8",
  email: EMAIL,
};

const github: Social = { label: "GitHub", href: siteLinks.github, icon: "github" };
const telegram: Social = { label: "Telegram", href: siteLinks.telegram, icon: "telegram" };
const instagram: Social = { label: "Instagram", href: siteLinks.instagram, icon: "instagram" };
const mail: Social = {
  label: "Email",
  href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
  icon: "mail",
};

export const site: Record<Lang, SiteContent> = {
  fa: {
    nav: [
      { id: "about", label: "درباره من" },
      { id: "journey", label: "تحصیلات" },
      { id: "skills", label: "مهارت‌ها" },
      { id: "projects", label: "نمونه‌کارها" },
      { id: "contact", label: "ارتباط با من" },
    ],
    languages: { fa: "فارسی", en: "English", switchLabel: "تغییر زبان" },
    hero: {
      greeting: "سلام، من",
      name: "هادی نعمتی",
      role: "توسعه‌دهندهٔ فرانت‌اند",
      lead: "رابط‌های کاربری سریع، در دسترس و زیبا می‌سازم. تمرکزم روی React و Next.js است و به جزئیات تایپوگرافی، انیمیشن‌های نرم و کد تمیز وسواس دارم.",
      primaryCta: "دیدن نمونه‌کارها",
      secondaryCta: "ارتباط با من",
      resume: "دانلود رزومه",
      location: "اردبیل، ایران",
      card: {
        status: "آمادهٔ پروژهٔ جدید",
        stackLabel: "پشتهٔ کاری",
        focusLabel: "تمرکز",
        focus: "performance & a11y",
      },
      marquee: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Playwright", "Figma"],
    },
    about: {
      kicker: "دربارهٔ من",
      title: "طراحی و کدی که کنار هم کار می‌کنند",
      paragraphs: [
        "بیش از سه سال است که روی فرانت‌اند تمرکز کرده‌ام؛ از پروژه‌های شخصی و تمرین‌های عملی تا ساخت رابط‌های کامل با React و Next.js. باور دارم رابط خوب یعنی کاربر بدون فکر کردن به مسیرش برسد.",
        "از کار تیمی با طراح‌ها و بک‌اند لذت می‌برم، در بازبینی کد سخت‌گیرم و همیشه یک قدم برای بهترکردن دسترس‌پذیری و عملکرد برمی‌دارم.",
      ],
      highlights: [
        { title: "کد تمیز و قابل نگهداری", desc: "ساختار ماژولار، تست‌پذیر و مستند." },
        { title: "عملکرد و سرعت", desc: "بهینه‌سازی Core Web Vitals و بارگذاری تدریجی." },
        { title: "همکاری شفاف", desc: "گزارش منظم، بازخورد سریع و تحویل به‌موقع." },
      ],
      stats: [
        { value: "۳+", label: "سال تجربه" },
        { value: "۹", label: "پروژهٔ متن‌باز" },
        { value: "۱۲", label: "تکنولوژی" },
        { value: "۹۰٪", label: "تمرکز روی فرانت‌اند" },
      ],
      currently: { label: "این روزها", text: "در حال عمیق‌تر شدن در Server Components و دسترس‌پذیری." },
    },
    education: {
      kicker: "مسیر حرفه‌ای",
      title: "تحصیلات و تجربه",
      desc: "دانشجوی مهندسی کامپیوتر با تمرکز روی فرانت‌اند؛ یادگیری از طریق پروژه‌های واقعی و انتشار کد روی گیت‌هاب.",
      degree: "کارشناسی مهندسی کامپیوتر",
      university: "دانشگاه آزاد",
      location: "اردبیل، ایران",
      period: "۱۴۰۵ — اکنون",
      status: "در حال تحصیل · آمادهٔ دریافت پروژه",
      coursesLabel: "دروس و تمرکز",
      courses: "ساختمان داده، برنامه‌نویسی وب، پایگاه داده، مهندسی نرم‌افزار، شبکه",
      skillsLabel: "مهارت‌ها",
      languagesLabel: "زبان",
      languages: "فارسی · انگلیسی (متوسط، در حال تقویت)",
      resumeCta: "دانلود رزومه",
      projectsLabel: "پروژه‌های منتخب",
      focusLabel: "تمرکز فعلی",
      focus: "Server Components، دسترس‌پذیری و Core Web Vitals",
      resumeNote: "جزئیات کامل دروس و پروژه‌ها در رزومه",
    },
    skills: {
      kicker: "مهارت‌ها",
      title: "ابزارهایی که هر روز با آن‌ها کار می‌کنم",
      desc: "ترکیبی از مهندسی فرانت‌اند، استایل‌دهی و ابزارهای تیمی.",
      groups: [
        {
          title: "فرانت‌اند",
          caption: "هستهٔ کار من",
          skills: [
            { name: "React", level: 82 },
            { name: "Next.js", level: 80 },
            { name: "TypeScript", level: 88 },
            { name: "JavaScript (ES2023)", level: 87 },
          ],
        },
        {
          title: "استایل و تجربهٔ کاربری",
          caption: "جزئیاتِ دیده‌شدن",
          skills: [
            { name: "Tailwind CSS", level: 94 },
            { name: "CSS / SCSS", level: 90 },
            { name: "Motion & Animation", level: 85 },
            { name: "Figma", level: 80 },
          ],
        },
        {
          title: "ابزارها و اکوسیستم",
          caption: "از لوکال تا پروداکشن",
          skills: [
            { name: "Git & GitHub", level: 85 },
            { name: "Node.js", level: 75 },
            { name: "Testing (Vitest / Playwright)", level: 76 },
            { name: "Vercel & CI", level: 80 },
          ],
        },
      ],
      note: "همیشه در حال یادگیری؛ این روزها مشغول عمیق‌تر شدن در Server Components و دسترس‌پذیری هستم.",
    },
    projects: {
      kicker: "نمونه‌کارها",
      title: "پروژه‌هایی که ساخته‌ام",
      desc: "پروژه‌های متن‌باز من؛ کد همه‌شان روی گیت‌هاب در دسترس است.",
      linkLabel: "مشاهده در گیت‌هاب",
      allLabel: "همهٔ پروژه‌ها در گیت‌هاب",
      caseLabel: "مطالعهٔ بیشتر",
      demoLabel: "دمو",
      items: [
        {
          title: "فروشگاه پوشاک ELORA GALLERY",
          blurb:
            "بازسازی کامل یک فروشگاه پوشاک زنانه با Next.js؛ صفحهٔ اصلی با هیرو، ویترین سه‌بعدی ۳۶۰ درجه و فیلتر ویترین، ۸۵ صفحهٔ محصول، جستجو و فیلتر زنده، مجلهٔ استایل، سبد خرید ماندگار با کد تخفیف، حساب کاربری و پیگیری سفارش — راست‌به‌چپ و با تصاویر و فونت محلی.",
          tags: ["Next.js", "TypeScript", "E-commerce", "RTL"],
          year: "۱۴۰۵",
          period: "آذر ۱۴۰۵",
          href: "https://github.com/hadinmt85/elora-gallery",
          image: PROJECT_IMAGES.elora,
          ogImage: "/elora-gallery-og.jpg",
          slug: "elora-gallery",
          demo: "https://elora-gallery.vercel.app",
          gradient: "linear-gradient(135deg, #2b0612 0%, #710c29 55%, #c98a9e 100%)",
          accent: "#f3c6d3",
        },
        {
          title: "وب‌سایت آرتا کد",
          blurb:
            "سایت رسمی تیم هفت‌نفرهٔ آرتا کد در اردبیل؛ طراحی تیره و اختصاصی با پورتفولیوی فیلترشونده، پیش‌نمایش زندهٔ پروژه‌ها، صفحهٔ اختصاصی هر عضو، پلن‌های قیمت، سؤالات متداول و فرم تماس — ساخته‌شده با Next.js و TypeScript.",
          tags: ["Next.js", "TypeScript", "CSS", "Canvas"],
          year: "۱۴۰۵",
          period: "آذر ۱۴۰۵",
          href: "https://github.com/hadinmt85/arta-code",
          image: PROJECT_IMAGES.artaCode,
          slug: "arta-code",
          demo: "https://arta-code.vercel.app",
          gradient: "linear-gradient(135deg, #050c20 0%, #12306b 55%, #3ce4ff 100%)",
          accent: "#a5f3fc",
        },
        {
          title: "فروشگاه لومینا",
          blurb: "فروشگاه اینترنتی لوازم آرایشی و بهداشتی با رابط RTL و پالت رز/کرم؛ گالری محصول با شش تصویر، فیلترهای گروه‌بندی‌شده، انتخاب رنگ، سبد خرید ماندگار، تسویه‌حساب، حالت روشن/تیره و پس‌زمینهٔ گلبرگ‌های متحرک.",
          tags: ["Next.js", "TypeScript", "Tailwind", "RTL"],
          year: "۱۴۰۵",
          period: "آذر ۱۴۰۵",
          href: "https://github.com/hadinmt85/lumina-shop",
          image: PROJECT_IMAGES.lumina,
          slug: "lumina-shop",
          demo: "https://lumina-shop-phi.vercel.app",
          gradient: "linear-gradient(135deg, #1b1110 0%, #6d2b34 52%, #e8b4a2 100%)",
          accent: "#f7d6cf",
        },
        {
          title: "وب‌سایت کلینیک دندانپزشکی آرمان",
          blurb: "دموی کامل یک کلینیک دندانپزشکی با هیروی تصویری، ردیف شش خدمت، گالری قبل/بعد و نوبت‌دهی سه‌مرحله‌ای با ذخیره در مرورگر؛ طراحی گرم کرم/سبز/طلایی، RTL و بهینه برای موبایل.",
          tags: ["Next.js", "TypeScript", "Tailwind", "RTL"],
          year: "۱۴۰۵",
          period: "آذر ۱۴۰۵",
          href: "https://github.com/hadinmt85/arman-dental",
          image: PROJECT_IMAGES.armanDental,
          slug: "arman-dental",
          demo: "https://arman-dental-six.vercel.app",
          gradient: "linear-gradient(135deg, #173026 0%, #356047 55%, #c9a45a 100%)",
          accent: "#f3e7c8",
        },
        {
          title: "فروشگاه Hadi Digital",
          blurb: "فروشگاه اینترنتی کالای دیجیتال با Next.js و Postgres/Neon؛ ثبت‌نام و ورود، سبد خرید متصل به حساب، علاقه‌مندی‌ها، تسویه و پیگیری سفارش با رابط راست‌به‌چپ واکنش‌گرا.",
          tags: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
          year: "۱۴۰۵",
          period: "آبان ۱۴۰۵",
          href: "https://github.com/hadinmt85/hadi-store",
          image: PROJECT_IMAGES.hadiStore,
          slug: "hadi-store",
          demo: "https://hadi-digital.ir",
          gradient: "linear-gradient(135deg, #2b2c46 0%, #3f4064 45%, #ef4056 100%)",
          accent: "#fecdd3",
        },
        {
          title: "منوی آنلاین کافه‌یار",
          blurb: "منوی آنلاین کافه با ۳۳ آیتم، فنجان‌های تصویرسازی‌شده از بالا، سبد خرید ماندگار و ثبت سفارش حضوری یا بیرون‌بر؛ رابط فارسی راست‌به‌چپ با Tailwind و کنتراست AA.",
          tags: ["Next.js", "JavaScript", "Tailwind", "RTL"],
          year: "۱۴۰۵",
          period: "آبان ۱۴۰۵",
          href: "https://github.com/hadinmt85/menu-online",
          image: PROJECT_IMAGES.kafeyar,
          slug: "kafeyar",
          demo: "https://menu-online-fawn.vercel.app",
          gradient: "linear-gradient(135deg, #2a1810 0%, #3b2418 55%, #a25a27 100%)",
          accent: "#e8c4a4",
        },
        {
          title: "فروشگاه محصولات",
          blurb: "فروشگاه واکنش‌گرا با Next.js که محصولات را از Fake Store API می‌گیرد؛ فیلتر دسته‌بندی، مودال جزئیات، اسکلتون لودینگ و صفحه‌های سبد خرید و ورود.",
          tags: ["Next.js", "TypeScript", "Tailwind", "REST API"],
          year: "۱۴۰۵",
          period: "مهر ۱۴۰۵",
          href: "https://github.com/hadinmt85/API-product-store",
          image: PROJECT_IMAGES.store,
          slug: "product-store",
          demo: "/demos/store",
          gradient: "linear-gradient(135deg, #04211c 0%, #0f766e 55%, #0891b2 100%)",
          accent: "#a7f3d0",
        },
        {
          title: "لندینگ لایسنس‌مارکت",
          blurb: "صفحهٔ فرود فروش لایسنس و خدمات نرم‌افزاری با بخش‌های هیرو، پیشنهادها، دسته‌بندی محصولات، وبلاگ و فرم ورود؛ ساخته‌شده با shadcn/ui.",
          tags: ["Next.js", "TypeScript", "shadcn/ui", "Embla"],
          year: "۱۴۰۵",
          period: "شهریور ۱۴۰۵",
          href: "https://github.com/hadinmt85/license-market",
          image: PROJECT_IMAGES.lisens,
          slug: "license-market",
          demo: "/demos/license",
          gradient: "linear-gradient(135deg, #041f1c 0%, #115e59 50%, #15803d 100%)",
          accent: "#bbf7d0",
        },
        {
          title: "همین سایت شخصی",
          blurb: "سایت دوزبانهٔ فارسی/انگلیسی با پشتیبانی کامل RTL، انیمیشن‌های اسکرول، طراحی واکنش‌گرا و بدون وابستگی به بک‌اند.",
          tags: ["Next.js", "TypeScript", "Tailwind", "i18n"],
          year: "۱۴۰۵",
          period: "آبان ۱۴۰۵",
          href: "https://github.com/hadinmt85/hadi-portfolio",
          image: PROJECT_IMAGES.portfolio,
          slug: "portfolio",
          gradient: "linear-gradient(135deg, #04211f 0%, #0e7490 55%, #4d7c0f 100%)",
          accent: "#d9f99d",
        },
      ],
    },
    contact: {
      kicker: "ارتباط با من",
      title: "بیایید چیزی بسازیم",
      desc: "برای همکاری، مشاوره یا حتی یک گفت‌وگوی کوتاه دربارهٔ فرانت‌اند پیام بده. معمولاً کمتر از یک روز کاری پاسخ می‌دهم.",
      email: EMAIL,
      phone: PHONE,
      location: "اردبیل، ایران",
      form: {
        name: "نام",
        namePlaceholder: "نام و نام خانوادگی",
        email: "ایمیل",
        emailPlaceholder: "you@example.com",
        message: "پیام",
        messagePlaceholder: "دربارهٔ پروژه‌ات بنویس…",
        submit: "ارسال پیام",
        note: "پیام مستقیم برای من ارسال می‌شود.",
        success: "پیامت رسید. ممنون! معمولاً کمتر از یک روز کاری جواب می‌دهم.",
        sending: "در حال ارسال…",
        error: "ارسال نشد. لطفاً دوباره تلاش کن یا از راه‌های زیر پیام بده.",
        fallback: "فعلاً ارسال خودکار فعال نیست؛ ایمیل را کپی کن یا از Gmail بفرست.",
        copyEmail: "کپی ایمیل",
        copied: "کپی شد",
        gmail: "ارسال از Gmail",
      },
      socials: [github, telegram, instagram, mail],
    },
    footer: {
      tagline: "ساخته‌شده با Next.js، Tailwind و مقدار زیادی قهوه.",
      rights: "همهٔ حقوق محفوظ است.",
      top: "بازگشت به بالا",
    },
  },

  en: {
    nav: [
      { id: "about", label: "About" },
      { id: "journey", label: "Education" },
      { id: "skills", label: "Skills" },
      { id: "projects", label: "Work" },
      { id: "contact", label: "Contact" },
    ],
    languages: { fa: "فارسی", en: "English", switchLabel: "Switch language" },
    hero: {
      greeting: "Hi, I'm",
      name: "Hadi Nemati",
      role: "Front-end Developer",
      lead: "I build interfaces that are fast, accessible and genuinely nice to use. My daily tools are React and Next.js, and I care a lot about typography, smooth motion and clean code.",
      primaryCta: "View my work",
      secondaryCta: "Get in touch",
      resume: "Download CV",
      location: "Ardabil, Iran",
      card: {
        status: "Available for new projects",
        stackLabel: "Stack",
        focusLabel: "Focus",
        focus: "performance & a11y",
      },
      marquee: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Playwright", "Figma"],
    },
    about: {
      kicker: "About me",
      title: "Design and code that work as one",
      paragraphs: [
        "For the past three years I've focused on front-end development, from personal projects and hands-on practice to building complete interfaces with React and Next.js. I believe a good interface lets people reach their goal without thinking about the path.",
        "I enjoy working closely with designers and back-end engineers, I'm picky in code review, and I always try to leave accessibility and performance a little better than I found them.",
      ],
      highlights: [
        { title: "Clean, maintainable code", desc: "Modular structure, typed and documented." },
        { title: "Performance first", desc: "Core Web Vitals, lazy loading, smart budgets." },
        { title: "Transparent teamwork", desc: "Regular updates, fast feedback, on-time delivery." },
      ],
      stats: [
        { value: "3+", label: "Years of experience" },
        { value: "9", label: "Open-source projects" },
        { value: "12", label: "Technologies" },
        { value: "90%", label: "Front-end focus" },
      ],
      currently: { label: "Currently", text: "Going deeper into Server Components and accessibility." },
    },
    education: {
      kicker: "Journey",
      title: "Education & experience",
      desc: "Computer engineering student focused on front-end, learning through real projects and open code on GitHub.",
      degree: "B.Sc. Computer Engineering",
      university: "Islamic Azad University",
      location: "Ardabil, Iran",
      period: "2026 — Present",
      status: "Currently studying · available for projects",
      coursesLabel: "Coursework",
      courses: "Data structures, web programming, databases, software engineering, networks",
      skillsLabel: "Skills",
      languagesLabel: "Languages",
      languages: "Persian · English (intermediate, improving)",
      resumeCta: "Download resume",
      projectsLabel: "Selected projects",
      focusLabel: "Current focus",
      focus: "Server Components, accessibility and Core Web Vitals",
      resumeNote: "Full coursework and project details in the resume",
    },
    skills: {
      kicker: "Skills",
      title: "Tools I work with every day",
      desc: "A mix of front-end engineering, styling craft and team workflows.",
      groups: [
        {
          title: "Front-end",
          caption: "The core of my work",
          skills: [
            { name: "React", level: 82 },
            { name: "Next.js", level: 80 },
            { name: "TypeScript", level: 88 },
            { name: "JavaScript (ES2023)", level: 87 },
          ],
        },
        {
          title: "Styling & UX",
          caption: "Details you can feel",
          skills: [
            { name: "Tailwind CSS", level: 94 },
            { name: "CSS / SCSS", level: 90 },
            { name: "Motion & Animation", level: 85 },
            { name: "Figma", level: 80 },
          ],
        },
        {
          title: "Tooling & ecosystem",
          caption: "From localhost to production",
          skills: [
            { name: "Git & GitHub", level: 85 },
            { name: "Node.js", level: 75 },
            { name: "Testing (Vitest / Playwright)", level: 76 },
            { name: "Vercel & CI", level: 80 },
          ],
        },
      ],
      note: "Always learning — right now I'm going deeper into Server Components and accessibility.",
    },
    projects: {
      kicker: "Selected work",
      title: "Projects I've built",
      desc: "My open-source projects — all the code is available on GitHub.",
      linkLabel: "View on GitHub",
      allLabel: "All projects on GitHub",
      caseLabel: "Read case study",
      demoLabel: "Demo",
      items: [
        {
          title: "ELORA GALLERY Fashion Store",
          blurb:
            "A complete women's fashion storefront rebuilt with Next.js: a landing page with a 360° lookbook stage and filterable showcase, 85 product pages, live search and filters, a style journal, a persistent cart with coupons, accounts and order tracking — RTL-first with fully local images and fonts.",
          tags: ["Next.js", "TypeScript", "E-commerce", "RTL"],
          year: "2026",
          period: "Dec 2026",
          href: "https://github.com/hadinmt85/elora-gallery",
          image: PROJECT_IMAGES.elora,
          ogImage: "/elora-gallery-og.jpg",
          slug: "elora-gallery",
          demo: "https://elora-gallery.vercel.app",
          gradient: "linear-gradient(135deg, #2b0612 0%, #710c29 55%, #c98a9e 100%)",
          accent: "#f3c6d3",
        },
        {
          title: "Arta Code Studio",
          blurb:
            "The official site for the seven-person Arta Code team in Ardabil: a custom dark identity with a filterable portfolio, live project previews, a page per team member, pricing, FAQ and contact flow — built with Next.js and TypeScript.",
          tags: ["Next.js", "TypeScript", "CSS", "Canvas"],
          year: "2026",
          period: "Dec 2026",
          href: "https://github.com/hadinmt85/arta-code",
          image: PROJECT_IMAGES.artaCode,
          slug: "arta-code",
          demo: "https://arta-code.vercel.app",
          gradient: "linear-gradient(135deg, #050c20 0%, #12306b 55%, #3ce4ff 100%)",
          accent: "#a5f3fc",
        },
        {
          title: "Lumina Beauty Store",
          blurb: "A Persian RTL beauty store with a rose/cream identity: six-image product galleries, grouped category filters, shade selection, a persistent cart, checkout, light/dark themes and a floating-petals background.",
          tags: ["Next.js", "TypeScript", "Tailwind", "RTL"],
          year: "2026",
          period: "Dec 2026",
          href: "https://github.com/hadinmt85/lumina-shop",
          image: PROJECT_IMAGES.lumina,
          slug: "lumina-shop",
          demo: "https://lumina-shop-phi.vercel.app",
          gradient: "linear-gradient(135deg, #1b1110 0%, #6d2b34 52%, #e8b4a2 100%)",
          accent: "#f7d6cf",
        },
        {
          title: "Arman Dental Clinic",
          blurb: "A complete dental-clinic demo with an editorial hero, a six-service row, before/after gallery and a three-step booking flow stored in the browser — warm cream/green/gold design, RTL-first and mobile-optimised.",
          tags: ["Next.js", "TypeScript", "Tailwind", "RTL"],
          year: "2026",
          period: "Nov 2026",
          href: "https://github.com/hadinmt85/arman-dental",
          image: PROJECT_IMAGES.armanDental,
          slug: "arman-dental",
          demo: "https://arman-dental-six.vercel.app",
          gradient: "linear-gradient(135deg, #173026 0%, #356047 55%, #c9a45a 100%)",
          accent: "#f3e7c8",
        },
        {
          title: "Hadi Digital",
          blurb: "A digital-gadget storefront built with Next.js and Postgres/Neon: accounts and sign-in, a login-aware cart, wishlist, checkout and order tracking, all in a responsive RTL-first interface.",
          tags: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
          year: "2026",
          period: "Nov 2026",
          href: "https://github.com/hadinmt85/hadi-store",
          image: PROJECT_IMAGES.hadiStore,
          slug: "hadi-store",
          demo: "https://hadi-digital.ir",
          gradient: "linear-gradient(135deg, #2b2c46 0%, #3f4064 45%, #ef4056 100%)",
          accent: "#fecdd3",
        },
        {
          title: "Kafeyar — Cafe Menu",
          blurb: "An online cafe menu with 33 items, top-down illustrated cups, a persistent cart and dine-in or takeaway ordering, in a Persian RTL-first interface built with Tailwind and AA contrast.",
          tags: ["Next.js", "JavaScript", "Tailwind", "RTL"],
          year: "2026",
          period: "Nov 2026",
          href: "https://github.com/hadinmt85/menu-online",
          image: PROJECT_IMAGES.kafeyar,
          slug: "kafeyar",
          demo: "https://menu-online-fawn.vercel.app",
          gradient: "linear-gradient(135deg, #2a1810 0%, #3b2418 55%, #a25a27 100%)",
          accent: "#e8c4a4",
        },
        {
          title: "Product Store",
          blurb: "A responsive storefront built with Next.js that pulls products from the Fake Store API, with category filters, a detail modal, loading skeletons, cart and sign-in pages.",
          tags: ["Next.js", "TypeScript", "Tailwind", "REST API"],
          year: "2026",
          period: "Oct 2026",
          href: "https://github.com/hadinmt85/API-product-store",
          image: PROJECT_IMAGES.store,
          slug: "product-store",
          demo: "/demos/store",
          gradient: "linear-gradient(135deg, #04211c 0%, #0f766e 55%, #0891b2 100%)",
          accent: "#a7f3d0",
        },
        {
          title: "License Market Landing",
          blurb: "A landing page for a software license and services marketplace: hero, offers, product categories, blog and a sign-in form, built with shadcn/ui.",
          tags: ["Next.js", "TypeScript", "shadcn/ui", "Embla"],
          year: "2026",
          period: "Sep 2026",
          href: "https://github.com/hadinmt85/license-market",
          image: PROJECT_IMAGES.lisens,
          slug: "license-market",
          demo: "/demos/license",
          gradient: "linear-gradient(135deg, #041f1c 0%, #115e59 50%, #15803d 100%)",
          accent: "#bbf7d0",
        },
        {
          title: "This Portfolio",
          blurb: "A bilingual FA/EN personal site with full RTL support, scroll animations, a responsive layout and no back end.",
          tags: ["Next.js", "TypeScript", "Tailwind", "i18n"],
          year: "2026",
          period: "Nov 2026",
          href: "https://github.com/hadinmt85/hadi-portfolio",
          image: PROJECT_IMAGES.portfolio,
          slug: "portfolio",
          gradient: "linear-gradient(135deg, #04211f 0%, #0e7490 55%, #4d7c0f 100%)",
          accent: "#d9f99d",
        },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Let's build something",
      desc: "Drop me a line about a project, a collaboration, or just to talk front-end. I usually reply within one business day.",
      email: EMAIL,
      phone: PHONE,
      location: "Ardabil, Iran",
      form: {
        name: "Name",
        namePlaceholder: "Your full name",
        email: "Email",
        emailPlaceholder: "you@example.com",
        message: "Message",
        messagePlaceholder: "Tell me about your project…",
        submit: "Send message",
        note: "Your message goes straight to me.",
        success: "Got it — thanks! I usually reply within one business day.",
        sending: "Sending…",
        error: "Could not send. Please try again or use one of the options below.",
        fallback: "Automatic sending is not enabled yet. Copy the address or send it from Gmail.",
        copyEmail: "Copy email",
        copied: "Copied",
        gmail: "Send via Gmail",
      },
      socials: [github, telegram, instagram, mail],
    },
    footer: {
      tagline: "Built with Next.js, Tailwind and a lot of coffee.",
      rights: "All rights reserved.",
      top: "Back to top",
    },
  },
};
