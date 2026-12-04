export type Language = "en" | "fa";
export const pair = (en: string, fa: string) => ({ en, fa });
const list = (en: string, fa: string) => ({ en: en.split("|"), fa: fa.split("|") });

export const sections = [
  ["home", pair("Home","خانه")], ["about",pair("About","درباره من")], ["skills",pair("Skills","مهارت‌ها")],
  ["projects",pair("Projects","پروژه‌ها")], ["experience",pair("Experience","تجربه‌ها")],
  ["contact",pair("Contact","تماس")]
] as const;

export const intro = pair(
  "I’m a final-year computer science student. I enjoy solving problems, exploring new technologies, and turning ideas into practical projects. I’m interested in opportunities to collaborate and gain new experience in the workplace.",
  "دانشجوی سال آخر علوم کامپیوترم و از حل مسئله، کشف تکنولوژی‌های جدید و تبدیل ایده‌ها به پروژه‌های کاربردی لذت می‌برم. علاقه‌مند به فرصت‌های همکاری و تجربه‌های جدید در محیط کار هستم."
);

export const about = list(
  "I’m a final-year computer science student at Alzahra University. During my studies, I’ve worked on university and personal projects involving programming, databases, and artificial intelligence.|Alongside my studies, I worked part-time in software testing. I’m continuing to build my experience and skills in software development and AI-powered tools.|I enjoy teamwork, learning on the job, and contributing to practical projects. I’m open to project collaborations, part-time roles, and internships in IT and software.",
  "من دانشجوی سال آخر علوم کامپیوتر دانشگاه الزهرا (س) هستم و در طول دوران تحصیلم روی پروژه‌های مختلف دانشگاهی و شخصی در زمینه برنامه‌نویسی، پایگاه داده و هوش مصنوعی کار کرده‌ام.|در کنار تحصیل، به‌صورت پاره‌وقت در حوزه تست نرم‌افزار فعالیت کردم و در حال گسترش تجربه و مهارت‌هایم در زمینه توسعه نرم‌افزار و ابزارهای مبتنی بر هوش مصنوعی هستم.|به کار تیمی، یادگیری در محیط واقعی کار و مشارکت در پروژه‌های کاربردی علاقه دارم. برای همکاری در پروژه‌های مختلف، موقعیت‌های پاره‌وقت و فرصت‌های کارآموزی مرتبط با حوزه فناوری اطلاعات و نرم‌افزار آمادگی دارم."
);

export const skills = [
  {
    title:pair("Programming & Technical Skills","برنامه‌نویسی و مهارت‌های فنی"),
    label:pair("Hands-on","کار عملی"),
    items:list(
      "Python|JavaScript / HTML / CSS|SQL / SQL Server|Manual Software Testing|Object-Oriented Programming|Workflow Automation",
      "پایتون|جاوااسکریپت / HTML / CSS|SQL / SQL Server|تست دستی نرم‌افزار|برنامه‌نویسی شیءگرا|اتوماسیون گردش کار"
    )
  },
  {
    title:pair("Knowledge & Learning","دانش و یادگیری"),
    label:pair("Academic","دانشگاهی"),
    items:list(
      "Software Engineering|UML & Software Design|Computer Networks|Database Design|Data Science & Machine Learning",
      "مهندسی نرم‌افزار|UML و طراحی نرم‌افزار|شبکه‌های کامپیوتری|طراحی پایگاه داده|علوم داده و یادگیری ماشین"
    )
  },
  {
    title:pair("Additional Skills","مهارت‌های تکمیلی"),
    label:pair("Practical Experience","تجربهٔ عملی"),
    items:list(
      "Financial Markets & Trading|Responsibility|Follow-through|Perseverance|Teamwork",
      "بازارهای مالی و معامله‌گری|مسئولیت‌پذیری|پیگیری|پشتکار|کار تیمی"
    )
  }
];

type Localized = ReturnType<typeof pair>;
const personal = pair("Personal project","پروژه شخصی");
const academic = pair("University project","پروژه دانشگاهی");
const ongoing = pair("In progress","در حال انجام");
const completed = pair("Completed","انجام شده");
type Project = { title: Localized; category: Localized; status: Localized; description: Localized; problem: Localized; approach: Localized; tags: ReturnType<typeof list>; outcome?: Localized; github?: string };
export const projects: Project[] = [
  { title:pair("AI-Powered Telegram Calendar Assistant","دستیار هوشمند تقویم تلگرام"),category:personal,status:completed,
    description:pair("An intelligent Telegram assistant designed to manage calendar events, automate reminders, and interact with AI services.","دستیار هوشمند تلگرام برای مدیریت رویدادهای تقویم، خودکارسازی یادآوری‌ها و ارتباط با سرویس‌های هوش مصنوعی."),
    problem:pair("Calendar updates and reminders often require switching between tools.","مدیریت رویدادها و یادآوری‌ها معمولاً به جابه‌جایی میان چند ابزار نیاز دارد."),
    approach:pair("Design an n8n workflow connecting Telegram, Google Calendar and AI agents.","طراحی گردش کاری در n8n برای اتصال تلگرام، تقویم گوگل و عامل‌های هوش مصنوعی."),
    tags:list("n8n|Telegram API|AI Agents|Google Calendar|Workflow Automation","n8n|رابط تلگرام|عامل‌های هوش مصنوعی|تقویم گوگل|اتوماسیون گردش کار") },
  { title:pair("Fixed Asset Management System","سیستم مدیریت دارایی‌های ثابت"),category:academic,status:ongoing,
    description:pair("A software engineering project focused on analyzing and designing an organizational fixed asset management platform.","پروژه مهندسی نرم‌افزار با تمرکز بر تحلیل و طراحی سامانه مدیریت دارایی‌های ثابت سازمان."),
    problem:pair("Organizations need a structured way to manage information about fixed assets.","سازمان‌ها برای مدیریت اطلاعات دارایی‌های ثابت به ساختاری منسجم نیاز دارند."),
    approach:pair("Analyze requirements, model the system with UML, and design the database.","تحلیل نیازمندی‌ها، مدل‌سازی سیستم با UML و طراحی پایگاه داده."),
    tags:list("UML|Software Engineering|Database Design|Requirements Analysis","UML|مهندسی نرم‌افزار|طراحی پایگاه داده|تحلیل نیازمندی‌ها") },
  { title:pair("Restaurant Chain Database Management System","سیستم مدیریت پایگاه داده رستوران‌های زنجیره‌ای"),category:academic,status:completed,
    description:pair("A database design project for organizing and managing information across a restaurant chain.","پروژه‌ای برای طراحی پایگاه داده و سازمان‌دهی اطلاعات یک مجموعه رستوران زنجیره‌ای."),
    problem:pair("Information across a restaurant chain needs a consistent structure.","اطلاعات شعب رستوران به ساختاری یکپارچه نیاز دارد."),
    approach:pair("Represent the information in a relational database designed for SQL Server.","مدل‌سازی اطلاعات در یک پایگاه داده رابطه‌ای برای SQL Server."),
    tags:list("SQL|SQL Server|Relational Database Design","SQL|SQL Server|طراحی پایگاه داده رابطه‌ای") },
  { title:pair("Data Mining & Machine Learning","داده‌کاوی و یادگیری ماشین"),category:academic,status:completed,
    description:pair("An academic project involving data mining, machine learning model development, training, and evaluation.","پروژه دانشگاهی شامل داده‌کاوی و توسعه، آموزش و ارزیابی مدل یادگیری ماشین."),
    problem:pair("Analyze data and evaluate a model against the project objective.","تحلیل داده و ارزیابی مدل بر اساس هدف پروژه."),
    approach:pair("Use data mining techniques and develop, train, and evaluate a machine learning model.","استفاده از روش‌های داده‌کاوی و توسعه، آموزش و ارزیابی یک مدل یادگیری ماشین."),
    tags:list("Data Mining|Machine Learning","داده‌کاوی|یادگیری ماشین") },
  { title:pair("Software Testing & QA","تست و تضمین کیفیت نرم‌افزار"),category:pair("Internship / practical experience","کارآموزی و تجربه عملی"),status:pair("Practical experience","تجربه عملی"),
    description:pair("Practical exposure to enterprise software modules, quality assurance and database validation during an internship at Sepidz.","آشنایی عملی با ماژول‌های نرم‌افزار سازمانی، تضمین کیفیت و اعتبارسنجی پایگاه داده در کارآموزی سپیدز."),
    problem:pair("Enterprise software requires checks at both the interface and data layers.","نرم‌افزار سازمانی به بررسی در لایه رابط کاربری و داده نیاز دارد."),
    approach:pair("Learn manual testing practices and database validation with SQL Server.","یادگیری روش‌های تست دستی و اعتبارسنجی پایگاه داده با SQL Server."),
    outcome:pair("Gained hands-on exposure to enterprise software testing practices.","آشنایی عملی با روش‌های تست نرم‌افزار سازمانی."),
    tags:list("Manual Testing|SQL Server|Test Case Design","تست دستی|SQL Server|طراحی مورد آزمون") },
  { title:pair("Personal Portfolio Website","وب‌سایت پورتفولیوی شخصی"),category:personal,status:pair("Implemented","پیاده‌سازی شده"),
    description:pair("A bilingual, responsive personal portfolio built with Next.js, featuring motion and interactive project details.","پورتفولیوی شخصی دوزبانه و واکنش‌گرا با Next.js، انیمیشن و جزئیات تعاملی پروژه‌ها."),
    problem:pair("Present a range of academic and practical work clearly to both Persian and English readers.","معرفی روشن تجربه‌های دانشگاهی و عملی برای مخاطبان فارسی‌زبان و انگلیسی‌زبان."),
    approach:pair("Build a responsive single page with localized content, mirrored layouts, and accessible project dialogs.","ساخت صفحه‌ای واکنش‌گرا با محتوای دوزبانه، چیدمان متناسب با جهت زبان و پنجره جزئیات دسترس‌پذیر."),
    outcome:pair("Implemented the bilingual portfolio you are browsing.","پیاده‌سازی همین پورتفولیوی دوزبانه."),
    tags:list("Next.js|React|TypeScript|Tailwind CSS|Motion","Next.js|React|TypeScript|Tailwind CSS|Motion") }
];

type RecordItem = { title: Localized; label: Localized; description?: Localized; institution?: Localized; dates?: Localized; outcomes?: Localized };
export const experience: RecordItem[] = [
  { title:pair("Software Testing Intern — Sepidz","کارآموز تست نرم‌افزار — سپیدز"),label:pair("Internship","کارآموزی"),description:pair("Gained practical exposure to software testing and quality assurance in an enterprise software environment. Learned about different software modules, manual testing practices, and database validation using SQL Server.","آشنایی عملی با تست و تضمین کیفیت نرم‌افزار در محیط سازمانی، شامل ماژول‌های مختلف، روش‌های تست دستی و اعتبارسنجی پایگاه داده با SQL Server.") },
  { title:pair("Independent Trader & Financial Market Analyst","معامله‌گر و تحلیلگر مستقل بازارهای مالی"),label:pair("Independent practice · Approximately one year","فعالیت مستقل · حدود یک سال"),description:pair("Primary focus on Forex and Gold (XAUUSD), with experience following stocks, USDT, and cryptocurrency markets. Activities include technical and price action analysis, market structure identification, support and resistance, candlestick and trend analysis, risk assessment, and trading decisions. Developed analytical thinking, discipline, patience, and scenario evaluation.","تمرکز اصلی بر فارکس و طلا (XAUUSD)، همراه با پیگیری سهام، تتر و رمزارزها. فعالیت‌ها شامل تحلیل تکنیکال و پرایس اکشن، تشخیص ساختار بازار، بررسی حمایت و مقاومت، تحلیل کندل و روند، ارزیابی ریسک و تصمیم‌گیری معاملاتی است. این تجربه به تقویت تفکر تحلیلی، نظم، صبوری و بررسی سناریوها کمک کرده است.") }
];

export const profile: { github?: string; linkedin?: string; email?: string; cv?: string } = {
  email: "setayesh.yousefi1071@gmail.com",
  linkedin: "https://www.linkedin.com/in/setayesh-yousefi-811320300",
  github: "https://github.com/setayeshyou",
};
