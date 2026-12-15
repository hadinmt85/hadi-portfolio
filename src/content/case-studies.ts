import type { Lang } from "./site";

export type CaseStudySection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type CaseStudyCopy = {
  role: string;
  timeline: string;
  summary: string;
  sections: CaseStudySection[];
};

export const caseStudies: Record<Lang, Record<string, CaseStudyCopy>> = {
  fa: {
    "elora-gallery": {
      role: "طراحی رابط و توسعهٔ فرانت‌اند",
      timeline: "آذر ۱۴۰۵ — پروژهٔ شخصی",
      summary:
        "فروشگاه کامل پوشاک زنانه با برند ELORA GALLERY؛ از صفحهٔ اصلی با هیرو، ویترین سه‌بعدی و اسلایدرهای محصول تا ۸۵ صفحهٔ محصول، سبد خرید، حساب کاربری، پیگیری سفارش و مجلهٔ استایل — همه با Next.js و رابط راست‌به‌چپ.",
      sections: [
        {
          title: "مسئله",
          body: "فروشگاه‌های پوشاک ایرانی معمولاً بین ظاهر جذاب و سرعت‌دادن به خرید گیر می‌کنند: صفحات سنگین، جستجوی ضعیف و مسیرهای ناقص. هدف بازسازی کامل یک فروشگاه زنانه بود که هم هویت بصری اختصاصی داشته باشد و هم همهٔ مسیرهای خرید — از کشف محصول تا ثبت سفارش و پیگیری — واقعاً کار کنند.",
        },
        {
          title: "رویکرد",
          body: "همهٔ صفحات با Next.js App Router ساخته شدند و داده‌های ۸۵ محصول، ۱۰ دسته و ۲۳ مقاله به‌صورت تایپ‌شده در ماژول‌های محلی نگهداری می‌شوند؛ بخش‌های تعاملی فقط به‌صورت کامپوننت کلاینت جدا شده‌اند.",
          bullets: [
            "صفحهٔ اصلی با هیرو اسلایدری، ویترین سه‌بعدی ۳۶۰ درجه، ویترین فیلترشونده و مارکی برندها",
            "فروشگاه با جستجو، فیلتر دسته/قیمت/تخفیف/موجودی، مرتب‌سازی و صفحه‌بندی",
            "صفحهٔ محصول با گالری، انتخاب رنگ و تعداد، علاقه‌مندی و محصولات مشابه",
            "سبد خرید ماندگار با کد تخفیف، تسویه‌حساب نمونه و صفحهٔ پیگیری سفارش",
            "جستجوی زندهٔ هدر، مجلهٔ استایل با ۲۳ مقاله، صفحات قوانین و حریم خصوصی",
            "رابط کامل راست‌به‌چپ با فونت وزیرمتن، تصاویر محلی و بهینه‌سازی موبایل",
          ],
        },
        {
          title: "چالش فنی",
          body: "بزرگ‌ترین چالش، بازسازی دقیق ظاهر یک قالب پیچیده با CSS اصلی و در همان زمان انتقال آن به کامپوننت‌های React بود؛ از ویترین سه‌بعدی مبتنی بر محاسبهٔ موقعیت کارت‌ها تا اسکرول افقی راست‌به‌چپ و ذخیره‌سازی سبد خرید در localStorage بدون خطای هیدریشن. محدودیت‌های searchParams در Next.js 16 نیز با معماری مناسب حل شد.",
          bullets: [
            "بازنویسی ویترین سه‌بعدی با موقعیت‌دهی پویا و چرخش خودکار",
            "سبد خرید و علاقه‌مندی پایدار با localStorage و همگام‌سازی بین صفحات",
            "بهینه‌سازی تصاویر محصولات و کاورهای مقالات برای بارگذاری سریع",
            "سئوی کامل با متادیتای داینامیک، sitemap، robots و JSON-LD محصولات",
          ],
        },
        {
          title: "نتیجه",
          body: "فروشگاه روی Vercel منتشر شده و همهٔ مسیرهای اصلی به‌صورت استاتیک یا بهینه رندر می‌شوند. کد کامل روی گیت‌هاب در دسترس است.",
        },
      ],
    },
    "lumina-shop": {
      role: "طراحی رابط و توسعهٔ فرانت‌اند",
      timeline: "آذر ۱۴۰۵ — پروژهٔ شخصی",
      summary:
        "لومینا یک فروشگاه کامل لوازم آرایشی و بهداشتی است که با تمرکز بر جزئیات تجربهٔ خرید فارسی طراحی شده؛ از گالری محصول و انتخاب رنگ تا سبد خرید، تسویه‌حساب و پیگیری سفارش.",
      sections: [
        {
          title: "مسئله",
          body: "فروشگاه‌های آرایشی معمولاً بین زیبایی بصری و مسیر خرید گیر می‌کنند. هدف ساخت فروشگاهی بود که هم حس لوکس داشته باشد و هم کاربر بدون سردرگمی به محصول، رنگ و پرداخت برسد.",
        },
        {
          title: "رویکرد",
          body: "صفحهٔ محصول بر اساس ساختار فروشگاه‌های حرفه‌ای بازطراحی شد: گالری در یک ستون، اطلاعات و کارت قیمت در ستون دیگر و یک نوار خرید چسبان برای موبایل. فیلترها هم به‌جای لیست تخت، گروه‌بندی شدند تا سلسله‌مراتب دسته‌ها مشخص باشد.",
          bullets: [
            "گالری شش‌تصویری با شمارندهٔ تصویر و بندانگشتی‌ها",
            "انتخاب رنگ با نمایش رنگ‌های ناموجود و تغییر دکمه به «افزودن به سبد خرید»",
            "فیلترهای دسته‌بندی گروه‌بندی‌شده با عنوان‌های پررنگ و شمارش محصولات",
            "نوار خرید چسبان در موبایل و دسترسی سریع به قیمت",
            "پالت رز/کرم/مشکی، فونت وزیرمتن و چیدمان کامل RTL",
            "پس‌زمینهٔ گلبرگ‌های شناور با احترام به prefers-reduced-motion",
          ],
        },
        {
          title: "چالش فنی",
          body: "پیاده‌سازی اسکرول افقی RTL، هدر چسبان، انتخاب رنگ‌های ناموجود و هماهنگی تصاویر در حالت شب از چالش‌های اصلی بود. برای کاروسل به‌جای فرض جهت اسکرول، موقعیت واقعی کارت‌ها اندازه‌گیری می‌شود تا در مرورگرهای مختلف یکسان کار کند.",
          bullets: [
            "حل جهت اسکرول RTL با اندازه‌گیری موقعیت کارت‌ها",
            "مدیریت سبد خرید و علاقه‌مندی‌ها با localStorage و همگام‌سازی بین صفحات",
            "حذف بزرگ‌نمایی تصویر برای حفظ سادگی گالری",
            "بهینه‌سازی لایه‌های تزئینی فقط با CSS و بدون کتابخانهٔ اضافه",
          ],
        },
        {
          title: "نتیجه",
          body: "فروشگاه روی Vercel منتشر شده و مسیرهای خرید، ورود، پیگیری سفارش و صفحات محتوایی به‌صورت سریع و استاتیک کار می‌کنند.",
        },
      ],
    },
    "arman-dental": {
      role: "طراحی رابط و توسعهٔ فرانت‌اند",
      timeline: "آذر ۱۴۰۵ — پروژهٔ شخصی",
      summary:
        "دموی کامل وب‌سایت یک کلینیک دندانپزشکی با هویت گرم کرم/سبز/طلایی؛ از هیروی تصویری و کارت‌های خدمات تا گالری قبل/بعد و نوبت‌دهی سه‌مرحله‌ای.",
      sections: [
        {
          title: "مسئله",
          body: "بسیاری از سایت‌های دندانپزشکی یا شلوغ‌اند یا فقط یک لندینگ ساده با فرم تماس دارند. هدف ساخت تجربه‌ای کامل بود که هم اعتماد بسازد و هم مسیر رزرو نوبت را واقعاً تا انتها کار کند.",
        },
        {
          title: "رویکرد",
          body: "هیرو با عکس واقعی و کارت‌های شناور شروع می‌شود و بعد به ترتیب اعتماد، خدمات، نتیجه و تیم می‌آید. هر بخش یک کار مشخص دارد و از شماره‌گذاری و ornament طلایی برای ریتم استفاده شده است.",
          bullets: [
            "هیروی تصویری با کارت امتیاز و نوار اعتماد سه‌ستونه",
            "شش کارت خدمات با تصویر اختصاصی هر درمان",
            "اسلایدر قبل/بعد با پشتیبانی ماوس، لمس و کیبورد",
            "نوبت‌دهی سه‌مرحله‌ای با تقویم شمسی، ساعت آزاد، کد پیگیری و امکان لغو",
            "ذخیرهٔ نوبت در localStorage و اعتبارسنجی کامل فرم‌ها",
            "پالت کرم/سبز/طلایی، فونت استعداد و چیدمان کامل RTL",
          ],
        },
        {
          title: "چالش‌ها",
          body: "بزرگ‌ترین چالش، ریسپانسیو بودن فرم نوبت بود: نوار انتخاب روز عرض ذاتی زیادی داشت و در موبایل صفحه را افقی می‌کشید. با min-w-0 روی ستون‌های Grid و minmax(0,1fr) حل شد و فرم در عرض‌های ۳۲۰، ۳۶۰ و ۳۹۰ تست شد.",
        },
        {
          title: "نتیجه",
          body: "خروجی، دمویی سریع و یکدست است که در Lighthouse هر سه بخش دسترس‌پذیری، بهترین‌روش‌ها و سئو نمرهٔ ۱۰۰ می‌گیرد و همهٔ مسیرهای اصلی از خدمات تا رزرو و تماس در آن کار می‌کند.",
        },
      ],
    },
    kafeyar: {
      role: "طراحی رابط و توسعهٔ فرانت‌اند",
      timeline: "آبان ۱۴۰۵ — ۱ هفته",
      summary:
        "منوی آنلاین کافه با ۳۳ آیتم: مشتری دسته‌بندی را انتخاب می‌کند، آیتم را به سبد اضافه می‌کند و سفارش حضوری یا بیرون‌بر ثبت می‌شود. کل رابط فارسی و راست‌به‌چپ است و با Tailwind ساخته شده.",
      sections: [
        {
          title: "مسئله",
          body: "منوی کاغذی کافه سریع کهنه می‌شود و به‌روزرسانی قیمت‌ها سخت است؛ از طرف دیگر بیشتر منوهای آنلاین قالب‌های آماده با عکس‌های استوک‌اند و شخصیت کافه را از بین می‌برند. هدف این بود که منویی ساخته شود که هم سفارش بگیرد و هم شبیه خود کافه باشد.",
        },
        {
          title: "رویکرد",
          body: "به‌جای کارت و عکس، همه‌چیز از بالا و مثل نگاه به میز کافه کشیده شد: فنجان، لیوان یخ‌دار، بشقابک شیرینی و حلقه‌های ردّ فنجان. انتخاب فنجان با CSS خالص پیاده شد تا state جدیدی به منطق اضافه نشود؛ سبد خرید در localStorage می‌ماند و فاکتور با ۹٪ مالیات و شمارهٔ پیگیری از API ثبت سفارش برمی‌گردد.",
          bullets: [
            "تصویرسازی SVG برای هر ۳۳ آیتم، بدون عکس استوک",
            "انتخاب فنجان با radio و :has، بدون افزودن state به کامپوننت",
            "سبد ماندگار با localStorage و شمارندهٔ تعداد در هدر",
            "اعتبارسنجی نام، موبایل و شمارهٔ میز در کلاینت و سرور",
            "سه فونت: Aref Ruqaa برای تیتر، وزیرمتن برای متن و نسخ برای قیمت",
            "همهٔ فاصله‌ها با logical properties تا RTL درست کار کند",
          ],
        },
        {
          title: "چالش‌ها",
          body: "بزرگ‌ترین چالش کنتراست بود: مسی روشن روی کرم فقط ۳٫۳:۱ می‌داد و از حد AA پایین‌تر بود، بنابراین متن‌های کوچک و دکمه‌های توپر به مسی تیره‌تر تغییر کردند. چالش دوم ذخیرهٔ سفارش روی Vercel بود؛ فایل‌سیستم سرورلس فقط‌خواندنی است، پس دمو پیام خطای شفاف نشان می‌دهد و ذخیره‌سازی واقعی به دیتابیس یا ربات تلگرام موکول شده است.",
        },
        {
          title: "نتیجه",
          body: "خروجی، منویی است که روی موبایل و دسکتاپ یکدست است، در Lighthouse هر سه بخش دسترس‌پذیری، بهترین‌روش‌ها و سئو نمرهٔ ۱۰۰ می‌گیرد و با ویرایش یک فایل داده برای هر کافه‌ای قابل استفاده است.",
        },
      ],
    },
    "hadi-store": {
      role: "طراحی و توسعهٔ فول‌استک",
      timeline: "آبان ۱۴۰۵ — پروژهٔ شخصی",
      summary:
        "فروشگاه اینترنتی کالای دیجیتال با Next.js و PostgreSQL؛ از احراز هویت و سبد خرید تا علاقه‌مندی‌ها، تسویه و پیگیری سفارش، همراه با پنل مدیریت.",
      sections: [
        {
          title: "مسئله",
          body: "بیشتر نمونه‌فروشگاه‌ها فقط چند صفحهٔ ثابت دارند و جریان واقعی خرید را پوشش نمی‌دهند. می‌خواستم فروشگاهی بسازم که کاربر در آن ثبت‌نام کند، وارد شود، خریدش را نهایی کند و بعد سفارشش را پیگیری کند؛ و مدیر هم بدون واسطه سفارش‌ها و محصولات را مدیریت کند.",
        },
        {
          title: "رویکرد",
          body: "کل پروژه یک اپلیکیشن Next.js با App Router است؛ صفحات سنگین سمت سرور رندر می‌شوند و فقط بخش‌های تعاملی کامپوننت کلاینت هستند.",
          bullets: [
            "ثبت‌نام و ورود با هش رمز به روش scrypt و نشست‌های امن ذخیره‌شده در پایگاه داده",
            "سبد خرید مهمان که بعد از ورود، به‌صورت خودکار به حساب کاربر منتقل می‌شود",
            "علاقه‌مندی‌ها با قلب روی کارت محصول و بخش اختصاصی در حساب کاربری",
            "تسویهٔ سفارش، صدور کد پیگیری و صفحهٔ وضعیت سفارش",
            "پنل مدیریت برای مشاهدهٔ آمار، تغییر وضعیت سفارش‌ها و افزودن محصول",
            "رابط راست‌به‌چپ واکنش‌گرا با تمرکز بر تایپوگرافی فارسی و دسترس‌پذیری",
          ],
        },
        {
          title: "چالش‌ها",
          body: "سخت‌ترین بخش، هماهنگ نگه‌داشتن سبد خرید هنگام گذر از حالت مهمان به کاربر واردشده بود؛ باید مطمئن می‌شدم کالایی که مهمان انتخاب کرده از دست نمی‌رود و در عین حال مسیرهای حساس مثل تسویه و پنل مدیریت بدون ورود باز نمی‌شوند.",
        },
        {
          title: "نتیجه",
          body: "یک فروشگاه کامل و آنلاین که تمام مسیر خرید — از دیدن محصول تا پیگیری سفارش — را پوشش می‌دهد و روی Vercel با پایگاه دادهٔ Neon اجرا می‌شود. کد کامل روی گیت‌هاب در دسترس است.",
        },
      ],
    },
    "product-store": {
      role: "توسعه‌دهندهٔ فرانت‌اند",
      timeline: "۱۴۰۵ — پروژهٔ شخصی",
      summary:
        "فروشگاه اینترنتی واکنش‌گرا با Next.js و TypeScript که محصولات را از یک API واقعی می‌گیرد و جریان کامل خرید را بدون بک‌اند اختصاصی شبیه‌سازی می‌کند.",
      sections: [
        {
          title: "مسئله",
          body: "می‌خواستم یک جریان خرید واقعی را از صفر تمرین کنم: از دیدن محصولات و فیلتر دسته‌بندی تا صفحهٔ جزئیات، سبد خرید و ورود کاربر. هدف این بود که همهٔ حالت‌های یک اپ واقعی — لودینگ، خطا، خالی‌بودن سبد — را در عمل پیاده کنم، نه فقط ظاهر.",
        },
        {
          title: "رویکرد",
          body: "ساختار پروژه بر پایهٔ App Router است و بخش‌های تعاملی به‌صورت کامپوننت کلاینت جدا شده‌اند تا بقیهٔ صفحه سبک بماند.",
          bullets: [
            "دریافت محصولات از REST API و مدیریت حالت‌های لودینگ، خطا و دادهٔ خالی",
            "فیلتر دسته‌بندی و مودال جزئیات محصول با بستن از طریق کیبورد",
            "اسکلتون لودینگ به‌جای پرشِ صفحه هنگام دریافت داده",
            "مدیریت توکن ورود در مرورگر و محافظت از مسیرهای نیازمند حساب",
            "طراحی واکنش‌گرا با Tailwind و رعایت سلسله‌مراتب بصری",
          ],
        },
        {
          title: "چالش‌ها",
          body: "سخت‌ترین بخش، هماهنگ نگه‌داشتن وضعیت سبد خرید با پاسخ‌های API بود؛ به‌خصوص وقتی درخواست شکست می‌خورد. برای هر عمل، حالت «در حال ارسال» و پیام خطای قابل‌فهم اضافه کردم تا کاربر هیچ‌وقت در بلاتکلیفی نماند.",
        },
        {
          title: "نتیجه",
          body: "یک نمونهٔ کامل و قابل دمو از الگوهای رایج فرانت‌اند: مصرف API، مدیریت وضعیت، فرم و دسترس‌پذیری. کد کامل روی گیت‌هاب در دسترس است.",
        },
      ],
    },
    "license-market": {
      role: "توسعه‌دهندهٔ فرانت‌اند",
      timeline: "۱۴۰۵ — پروژهٔ شخصی",
      summary:
        "صفحهٔ فرود فروش لایسنس و خدمات نرم‌افزاری با بخش‌های متنوع، کاروسل و فرم ورود؛ ساخته‌شده با Next.js و کامپوننت‌های shadcn/ui.",
      sections: [
        {
          title: "مسئله",
          body: "یک لندینگ بازاریابی باید در چند ثانیه اعتماد بسازد و کاربر را به خرید یا ثبت‌نام برساند. چالش این بود که بخش‌های زیادی — هیرو، پیشنهادها، دسته‌بندی محصولات، وبلاگ و فرم — بدون شلوغی و با ظاهری یکدست کنار هم بنشینند.",
        },
        {
          title: "رویکرد",
          body: "به‌جای ساختن همه‌چیز از صفر، از کامپوننت‌های آمادهٔ shadcn/ui استفاده کردم تا روی چیدمان و تجربهٔ کاربری تمرکز کنم.",
          bullets: [
            "بخش‌بندی صفحه به کامپوننت‌های کوچک و قابل استفادهٔ مجدد",
            "کاروسل خودکار با Embla برای نمایش پیشنهادها",
            "ریتم بصری یکسان در فاصله‌ها، تایپوگرافی و دکمه‌ها",
            "ریسپانسیو از موبایل تا دسکتاپ",
          ],
        },
        {
          title: "چالش‌ها",
          body: "بزرگ‌ترین ریسک این نوع پروژه‌ها، ناهماهنگی بصری بین بخش‌هایی است که در زمان‌های مختلف ساخته می‌شوند. با تعریف توکن‌های رنگ و فاصله و بازبینی نهایی کل صفحه، یکدستی را حفظ کردم.",
        },
        {
          title: "نتیجه",
          body: "یک لندینگ سبک و سریع با بخش‌های مستقل که هر کدام را می‌توان بدون دست‌زدن به بقیه تغییر داد.",
        },
      ],
    },
    portfolio: {
      role: "طراحی و توسعه",
      timeline: "۱۴۰۵ — همین سایت",
      summary:
        "سایت شخصی دوزبانهٔ فارسی/انگلیسی با پشتیبانی کامل RTL، حالت روشن و تیره، انیمیشن‌های سبک و بدون هیچ بک‌اند.",
      sections: [
        {
          title: "مسئله",
          body: "یک رزومهٔ ثابت PDF نمی‌توانست نمونه‌کارها، جزئیات فنی و راه‌های تماس را کنار هم نشان بدهد. می‌خواستم سایتی داشته باشم که هم برای کارفرمای ایرانی و هم برای مخاطب انگلیسی‌زبان درست کار کند و روی اینترنت ضعیف هم سریع باز شود.",
        },
        {
          title: "رویکرد",
          body: "همهٔ متن‌ها در یک فایل محتوا متمرکز شده‌اند و رابط کاربری فقط آن‌ها را نمایش می‌دهد.",
          bullets: [
            "دوزبانه با تغییر کامل جهت صفحه (RTL/LTR) و فونت مناسب هر زبان",
            "حالت روشن و تیره بر پایهٔ تنظیم سیستم و انتخاب کاربر",
            "انیمیشن ورود با CSS خالص، بدون وابستگی به جاوااسکریپت",
            "تصاویر پروژه‌ها با next/image و اسکرول داخلی برای اسکرین‌شات‌های بلند",
            "متادیتای SEO، sitemap و robots",
          ],
        },
        {
          title: "چالش‌ها",
          body: "بزرگ‌ترین درس این پروژه، عملکرد روی اینترنت ضعیف بود: انیمیشن‌های وابسته به جاوااسکریپت باعث می‌شدند صفحه تا زمان hydrate شدن خالی به‌نظر برسد. آن‌ها را با نسخهٔ CSS-only جایگزین کردم تا محتوا از همان ابتدا دیده شود.",
        },
        {
          title: "نتیجه",
          body: "سایتی سبک، دوزبانه و بدون بک‌اند که با یک push روی گیت‌هاب به‌صورت خودکار منتشر می‌شود.",
        },
      ],
    },
    "arta-code": {
      role: "طراحی رابط و توسعهٔ فرانت‌اند",
      timeline: "آذر ۱۴۰۵ — پروژهٔ تیمی",
      summary:
        "سایت رسمی تیم هفت‌نفرهٔ آرتا کد؛ تجربه‌ای تیره و پرجزئیات با پورتفولیوی تعاملی، پیش‌نمایش زندهٔ پروژه‌ها، صفحهٔ اختصاصی هر عضو و پس‌زمینه‌های DNA که بدون افت عملکرد اجرا می‌شوند.",
      sections: [
        {
          title: "مسئله",
          body: "تیم آرتا کد به یک سایت معرفی حرفه‌ای نیاز داشت که هم هویت تیمی و نمونه‌کارها را نشان بدهد و هم مسیر دریافت پروژه را ساده کند. قالب آماده نمی‌توانست این حجم از محتوا و شخصیت برند را پوشش بدهد.",
        },
        {
          title: "رویکرد",
          body: "سایت از صفر با Next.js و TypeScript ساخته شد و تمام محتوا در فایل‌های دادهٔ تایپ‌شده متمرکز است.",
          bullets: [
            "هویت تیره و آبی/سیان با تایپوگرافی فارسی و چیدمان کامل RTL",
            "پورتفولیوی فیلترشونده با قاب مرورگر و پیش‌نمایش زندهٔ اسکرول‌شونده",
            "صفحهٔ اختصاصی برای هر عضو تیم و پروژه‌های همان عضو",
            "پلن‌های قیمت، فرایند همکاری، سؤالات متداول و فرم تماس",
            "پس‌زمینه‌های DNA با Canvas بهینه‌شده و توقف خارج از دید",
            "فاوآیکون اختصاصی، متادیتا و ساختار کامل TypeScript",
          ],
        },
        {
          title: "چالش فنی",
          body: "انیمیشن‌های Canvas در ابتدا روی صفحهٔ تیم سنگین بودند و نرخ فریم را به ۱.۷ می‌رساندند. با محدودکردن ارتفاع Canvas، حذف shadowBlur، کاهش رزولوشن و سقف ۳۰ فریم، نرخ فریم به ۶۰ رسید و ظاهر انیمیشن حفظ شد.",
        },
        {
          title: "نتیجه",
          body: "سایت روی Vercel منتشر شده و شامل صفحهٔ اصلی، نمونه‌کارهای تعاملی، صفحات اعضای تیم و مسیر تماس است. کد کامل روی گیت‌هاب در دسترس است.",
        },
      ],
    },
  },
  en: {
    "elora-gallery": {
      role: "UI design & front-end development",
      timeline: "Dec 2026 — personal project",
      summary:
        "A complete women's fashion store built for the ELORA GALLERY brand: a landing page with a hero slider, 360° lookbook stage and product rails, 85 product pages, a persistent cart, accounts, order tracking and a style journal — built with Next.js and RTL-first.",
      sections: [
        {
          title: "The problem",
          body: "Iranian fashion stores often have to choose between a striking look and a fast path to purchase: heavy pages, weak search and incomplete flows. The goal was a full rebuild that keeps a distinctive visual identity while making every step — from product discovery to checkout and order tracking — actually work.",
        },
        {
          title: "The approach",
          body: "Every page is built with the Next.js App Router and the data for 85 products, 10 categories and 23 articles lives in typed local modules; only interactive parts are isolated as client components.",
          bullets: [
            "A landing page with hero slider, 360° lookbook stage, filterable showcase and brand marquee",
            "A shop with search, category/price/sale/stock filters, sorting and pagination",
            "Product pages with gallery, colour and quantity selection, wishlist and related items",
            "A persistent cart with coupon codes, sample checkout and an order-tracking page",
            "Live header search, a 23-article style journal, legal and privacy pages",
            "Full RTL layout with Vazirmatn, local assets and mobile-first polish",
          ],
        },
        {
          title: "Technical challenge",
          body: "The hard part was faithfully reproducing a complex theme with its original CSS while moving it into React components — from a 3D showcase driven by card offsets to RTL horizontal scrolling and a localStorage cart without hydration mismatches. Next.js 16 searchParams constraints were handled with a matching architecture.",
          bullets: [
            "3D lookbook stage with dynamic transforms and auto-rotation",
            "Cart and wishlist persisted in localStorage and synced across pages",
            "Product images and article covers optimised for fast loading",
            "Full SEO with dynamic metadata, sitemap, robots and product JSON-LD",
          ],
        },
        {
          title: "Result",
          body: "The store is live on Vercel and every main route is statically generated or efficiently rendered. The full source is available on GitHub.",
        },
      ],
    },
    "lumina-shop": {
      role: "UI design & front-end development",
      timeline: "Dec 2026 — personal project",
      summary:
        "Lumina is a complete Persian beauty storefront built around the details of the shopping experience: product galleries, shade selection, cart, checkout and order tracking.",
      sections: [
        {
          title: "Problem",
          body: "Beauty stores often get caught between visual polish and a clear buying path. The goal was a store that feels premium while letting people reach a product, a shade and checkout without confusion.",
        },
        {
          title: "Approach",
          body: "The product page was rebuilt around the patterns of a professional store: gallery in one column, information and price card in the other, and a sticky buy bar on mobile. Category filters became grouped lists so the hierarchy is obvious.",
          bullets: [
            "Six-image gallery with a counter and thumbnails",
            "Shade selection with sold-out states and a CTA that switches to Add to cart",
            "Grouped category filters with bold headers and product counts",
            "A sticky mobile buy bar with quick access to the price",
            "Rose/cream/ink palette, Vazirmatn typeface and a fully RTL layout",
            "A floating-petals background that respects prefers-reduced-motion",
          ],
        },
        {
          title: "Engineering",
          body: "RTL horizontal scrolling, the sticky header, sold-out shade handling and keeping product imagery consistent in dark mode were the main challenges. The carousel measures real card positions instead of assuming a scroll direction, so it behaves the same across browsers.",
          bullets: [
            "RTL scroll direction solved by measuring card positions",
            "Cart and wishlist persisted in localStorage and synced across pages",
            "Image zoom removed to keep the gallery simple",
            "Decorative layers built with CSS only, no extra library",
          ],
        },
        {
          title: "Outcome",
          body: "The store is live on Vercel, with shopping, sign-in, order tracking and content pages all working quickly as a static front end.",
        },
      ],
    },
    "arman-dental": {
      role: "UI design & front-end development",
      timeline: "Nov 2026 — personal project",
      summary:
        "A complete dental-clinic website demo with a warm cream/green/gold identity: editorial hero, service cards, before/after gallery and a three-step booking flow.",
      sections: [
        {
          title: "Problem",
          body: "Most dental sites are either overloaded or a simple landing page with a contact form. The goal was a full experience that builds trust and makes the booking journey actually work end to end.",
        },
        {
          title: "Approach",
          body: "The page opens with a real-photo hero and floating cards, then moves through trust, services, results and the team. Each section has one job, with numbered eyebrows and a gold ornament for rhythm.",
          bullets: [
            "Editorial hero with a rating card and a three-column trust bar",
            "Six service cards with a dedicated treatment photo each",
            "Before/after slider with mouse, touch and keyboard support",
            "Three-step booking with a Persian calendar, free slots, tracking code and cancellation",
            "Appointments persisted in localStorage with full form validation",
            "Cream/green/gold palette, Estedad typeface and a fully RTL layout",
          ],
        },
        {
          title: "Challenges",
          body: "The hardest part was the booking flow on mobile: the day picker had a large intrinsic width and stretched the page horizontally. Fixed with min-w-0 on grid children and minmax(0,1fr), then verified at 320, 360 and 390 px.",
        },
        {
          title: "Outcome",
          body: "A fast, consistent demo that scores 100 in Lighthouse accessibility, best practices and SEO, with every main route working from services to booking and contact.",
        },
      ],
    },
    kafeyar: {
      role: "UI design & front-end development",
      timeline: "Nov 2026 — 1 week",
      summary:
        "An online cafe menu with 33 items: pick a category, add to cart and place a dine-in or takeaway order. The whole interface is Persian and RTL-first, built with Tailwind.",
      sections: [
        {
          title: "Problem",
          body: "Paper menus go stale fast and updating prices is painful, while most online menus are generic templates with stock photos that erase the cafe's character. The goal was a menu that both takes orders and still feels like the place.",
        },
        {
          title: "Approach",
          body: "Instead of cards and photos, everything is drawn from above, like looking down at a cafe table: cups, iced glasses, pastry plates and the rings a cup leaves behind. Cup selection is pure CSS so no extra state was added to the logic; the cart lives in localStorage and the bill comes back from the order API with 9% tax and a tracking code.",
          bullets: [
            "SVG illustration for all 33 items instead of stock photography",
            "Cup selection with radio inputs and :has, no extra component state",
            "Persistent cart in localStorage with a header counter",
            "Name, phone and table validation on both client and server",
            "Three typefaces: Aref Ruqaa for headings, Vazirmatn for body, Naskh for prices",
            "Logical spacing properties so RTL behaves correctly",
          ],
        },
        {
          title: "Challenges",
          body: "Contrast was the main one: light copper on cream only reached 3.3:1 and failed AA, so small text and filled buttons moved to a deeper copper. The second was order storage on Vercel — the serverless filesystem is read-only, so the demo shows a clear error message and real persistence is left to a database or a Telegram bot.",
        },
        {
          title: "Result",
          body: "A consistent menu on mobile and desktop that scores 100 in all three Lighthouse categories (accessibility, best practices, SEO) and can be reused for any cafe by editing a single data file.",
        },
      ],
    },
    "hadi-store": {
      role: "Full-stack design & development",
      timeline: "Nov 2026 — Personal project",
      summary:
        "A digital-gadget online store built with Next.js and PostgreSQL: authentication, cart, wishlist, checkout and order tracking, plus an admin panel.",
      sections: [
        {
          title: "The problem",
          body: "Most storefront demos stop at a few static pages and skip the real purchase flow. I wanted a store where a customer can register, sign in, complete a purchase and then track the order — and where an admin can manage orders and products directly.",
        },
        {
          title: "The approach",
          body: "The whole product is a single Next.js app using the App Router: data-heavy pages render on the server, and only the interactive pieces are client components.",
          bullets: [
            "Registration and sign-in with scrypt password hashing and database-backed sessions",
            "A guest cart that is carried over to the account automatically after login",
            "Wishlist with a heart on every product card and a dedicated account section",
            "Checkout, order codes and a status page for tracking",
            "An admin panel for stats, order status updates and adding products",
            "A responsive RTL-first interface focused on Persian typography and accessibility",
          ],
        },
        {
          title: "Challenges",
          body: "The hard part was keeping the cart intact while a guest becomes a signed-in user: the item chosen before login must not be lost, while sensitive routes such as checkout and the admin panel stay protected at the same time.",
        },
        {
          title: "Result",
          body: "A complete, live store covering the whole journey from browsing to order tracking, running on Vercel with a Neon Postgres database. The full code is on GitHub.",
        },
      ],
    },
    "product-store": {
      role: "Front-end developer",
      timeline: "2026 — Personal project",
      summary:
        "A responsive online store built with Next.js and TypeScript that consumes a real REST API and simulates a complete shopping flow without a custom back end.",
      sections: [
        {
          title: "The problem",
          body: "I wanted to practise a real shopping flow end to end: browsing products, filtering by category, opening product details, managing a cart and signing in. The goal was to handle the states a real app actually has — loading, errors and empty states — not just the happy path.",
        },
        {
          title: "The approach",
          body: "The project uses the App Router, with interactive pieces isolated as client components so the rest of the page stays light.",
          bullets: [
            "Fetching products from a REST API with loading, error and empty states",
            "Category filtering and a product detail modal that closes from the keyboard",
            "Loading skeletons instead of layout jumps while data arrives",
            "Storing the auth token in the browser and guarding signed-in routes",
            "Responsive layout with Tailwind and a clear visual hierarchy",
          ],
        },
        {
          title: "Challenges",
          body: "Keeping the cart state in sync with API responses was the hard part, especially when a request failed. Every action gets a pending state and a readable error message so the user is never left guessing.",
        },
        {
          title: "Result",
          body: "A complete, demo-ready example of everyday front-end patterns: API consumption, state management, forms and accessibility. The full code is on GitHub.",
        },
      ],
    },
    "license-market": {
      role: "Front-end developer",
      timeline: "2026 — Personal project",
      summary:
        "A landing page for a software licence marketplace, with hero, offers, product categories, blog and a sign-in form, built with Next.js and shadcn/ui.",
      sections: [
        {
          title: "The problem",
          body: "A marketing landing page has a few seconds to earn trust and move the visitor to a purchase or sign-up. The challenge was fitting many sections — hero, offers, categories, blog and a form — together without feeling cluttered.",
        },
        {
          title: "The approach",
          body: "Instead of building every control from scratch, I used shadcn/ui components so I could focus on layout and user experience.",
          bullets: [
            "Splitting the page into small, reusable section components",
            "An autoplaying Embla carousel for the offers",
            "A consistent rhythm for spacing, typography and buttons",
            "Responsive from mobile through desktop",
          ],
        },
        {
          title: "Challenges",
          body: "The main risk in this kind of page is visual drift between sections built at different times. Colour and spacing tokens plus a final pass over the whole page kept everything consistent.",
        },
        {
          title: "Result",
          body: "A fast, lightweight landing page whose sections can each be changed independently.",
        },
      ],
    },
    portfolio: {
      role: "Design and development",
      timeline: "2026 — This site",
      summary:
        "A bilingual Persian/English personal site with full RTL support, light and dark themes, lightweight animations and no back end.",
      sections: [
        {
          title: "The problem",
          body: "A static PDF résumé could not show projects, technical details and contact options side by side. I wanted a site that works for Iranian and English-speaking visitors alike, and still opens quickly on a slow connection.",
        },
        {
          title: "The approach",
          body: "All copy lives in a single content module and the UI simply renders it.",
          bullets: [
            "Bilingual with a full direction switch (RTL/LTR) and the right font per language",
            "Light and dark themes based on system preference and user choice",
            "Entrance animations in pure CSS with no JavaScript dependency",
            "Project screenshots through next/image with an inner scroll area for tall shots",
            "SEO metadata, sitemap and robots",
          ],
        },
        {
          title: "Challenges",
          body: "The biggest lesson was performance on weak connections: JavaScript-driven reveal animations left the page looking empty until hydration finished. I replaced them with a CSS-only version so content is visible immediately.",
        },
        {
          title: "Result",
          body: "A fast, bilingual, back-end-free site that redeploys automatically on every push to GitHub.",
        },
      ],
    },
    "arta-code": {
      role: "UI design & front-end development",
      timeline: "Dec 2026 — team project",
      summary:
        "The official site for the seven-person Arta Code team: a rich dark experience with an interactive portfolio, live project previews, a page per team member and DNA backgrounds that stay fast.",
      sections: [
        {
          title: "The problem",
          body: "Arta Code needed a professional studio site that showed the team identity and selected work while making it easy to start a project. A template could not carry this much content and brand personality.",
        },
        {
          title: "The approach",
          body: "The site was built from scratch with Next.js and TypeScript, with all content kept in typed data modules.",
          bullets: [
            "A dark blue/cyan identity with Persian typography and full RTL layout",
            "A filterable portfolio with browser frames and live scrolling previews",
            "A dedicated page for each team member and their projects",
            "Pricing plans, process, FAQ and a contact flow",
            "Optimised Canvas DNA backgrounds that pause off-screen",
            "A custom favicon, metadata and a fully typed TypeScript structure",
          ],
        },
        {
          title: "Technical challenge",
          body: "The Canvas animations were initially heavy on the team pages, dropping to 1.7 FPS. Limiting the canvas height, removing shadowBlur, lowering resolution and capping at 30 FPS brought it back to 60 FPS without changing the look.",
        },
        {
          title: "Result",
          body: "The site is live on Vercel with a homepage, interactive portfolio, team member pages and a contact flow. The full source is available on GitHub.",
        },
      ],
    },
  },
};

export function getCaseStudy(lang: Lang, slug: string): CaseStudyCopy | undefined {
  return caseStudies[lang][slug];
}

export const caseStudyLabels: Record<
  Lang,
  { back: string; demo: string; code: string; stack: string; ctaTitle: string; ctaBody: string; ctaButton: string }
> = {
  fa: {
    back: "همهٔ پروژه‌ها",
    demo: "مشاهدهٔ دمو",
    code: "کد روی گیت‌هاب",
    stack: "پشتهٔ فنی",
    ctaTitle: "بیا با هم کار کنیم",
    ctaBody: "اگر این پروژه برایت جالب بود یا پروژهٔ مشابهی داری، برایم پیام بده.",
    ctaButton: "تماس با من",
  },
  en: {
    back: "All projects",
    demo: "View live demo",
    code: "Code on GitHub",
    stack: "Tech stack",
    ctaTitle: "Let's work together",
    ctaBody: "If this project caught your eye or you have something similar in mind, get in touch.",
    ctaButton: "Contact me",
  },
};
