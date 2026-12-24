import type { ChapterId, StudyDay, StudyPlanDuration } from './types';

export interface StudyPlanMeta {
  duration: StudyPlanDuration;
  label: string;
  shortLabel: string;
  totalDays: number;
  totalWeeks: number;
  dailyPace: string;
  subtitle: string;
}

export const STUDY_PLAN_META: Record<StudyPlanDuration, StudyPlanMeta> = {
  1: {
    duration: 1,
    label: 'برنامه ۱ ماهه (۳۰ روز)',
    shortLabel: '۱ ماهه',
    totalDays: 30,
    totalWeeks: 4,
    dailyPace: '۶۰ تا ۹۰ دقیقه در روز',
    subtitle: 'مسیر فشرده و متمرکز برای آمادگی سریع در ۴ هفته',
  },
  2: {
    duration: 2,
    label: 'برنامه ۲ ماهه (۶۰ روز)',
    shortLabel: '۲ ماهه',
    totalDays: 60,
    totalWeeks: 8,
    dailyPace: '۴۰ تا ۵۵ دقیقه در روز',
    subtitle: 'مسیر متعادل برای افراد شاغل و دانشجو در ۸ هفته',
  },
  3: {
    duration: 3,
    label: 'برنامه ۳ ماهه (۹۰ روز)',
    shortLabel: '۳ ماهه',
    totalDays: 90,
    totalWeeks: 12,
    dailyPace: '۲۵ تا ۴۰ دقیقه در روز',
    subtitle: 'مسیر آرام، گام‌به‌گام و عمیق ویژه افراد بدون پیش‌زمینه بازار سرمایه',
  },
};

export const STUDY_PLAN_1M: StudyDay[] = [
  // هفته ۱: پایه محاسباتی (صورت‌های مالی و روش‌های کمی)
  {
    day: 1,
    week: 1,
    month: 1,
    title: 'آشنایی با نقشه آزمون و مبانی صورت‌های مالی',
    focus: 'درسنامه فصل ۱، معادله سرمایه و حسابداری تعهدی',
    chapterId: 'financial-statements',
    formulaCategory: 'financial-statements',
    estimatedMinutes: 85,
    tasks: [
      'مطالعه درسنامه روان فصل ۱ (۵ دقیقه) برای درک پایه ترازنامه و سود و زیان',
      'حل ۵ سوال اول فصل فهم و تحلیل صورت‌های مالی',
      'یادداشت کردن نکات تله‌های تستی در بخش صورت سود و زیان',
    ],
  },
  {
    day: 2,
    week: 1,
    month: 1,
    title: 'صورت جریان وجوه نقد و نسبت‌های نقدینگی',
    focus: 'طبقه‌بندی جریان‌های نقدی، نسبت جاری/آنی و گردش دارایی',
    chapterId: 'financial-statements',
    formulaCategory: 'financial-statements',
    estimatedMinutes: 85,
    tasks: [
      'تسلط بر فرمول‌های نسبت‌های نقدینگی و گردش کل دارایی‌ها',
      'مرور مثال حل‌شده وجه نقد دریافتی از مشتریان',
      'حل کامل باقی سوالات فصل صورت‌های مالی',
    ],
  },
  {
    day: 3,
    week: 1,
    month: 1,
    title: 'تسلط بر تجزیه دوپونت و روش‌های حسابداری',
    focus: 'دوپونت (ROE/ROA)، فایفو/لایفو و اجاره عملیاتی/سرمایه‌ای',
    chapterId: 'financial-statements',
    formulaCategory: 'financial-statements',
    estimatedMinutes: 80,
    tasks: [
      'تمرین ۳ مثال عددی روی فرمول تجزیه دوپونت و سود پیش از مالیات',
      'مرور مجدد سوالات غلط فصل صورت‌های مالی تا دقت بالای ۸۰٪',
    ],
  },
  {
    day: 4,
    week: 1,
    month: 1,
    title: 'ارزش زمانی پول و نرخ بازده مؤثر',
    focus: 'درسنامه فصل ۵، تبدیل HPR به EAR و میانگین هندسی/حسابی',
    chapterId: 'quantitative-methods',
    formulaCategory: 'quantitative-methods',
    estimatedMinutes: 75,
    tasks: [
      'مطالعه درسنامه روان فصل روش‌های کمی مقدماتی',
      'یادگیری فرمول‌های EAR و میانگین هندسی با ماشین‌حساب',
      'حل ۵ سوال اول فصل روش‌های کمی مقدماتی',
    ],
  },
  {
    day: 5,
    week: 1,
    month: 1,
    title: 'آمار توصیفی، چولگی و قضیه چبیشف',
    focus: 'میانگین/میانه/مد، چولگی منفی و مثبت، چبیشف و ضریب تغییرات',
    chapterId: 'quantitative-methods',
    formulaCategory: 'quantitative-methods',
    estimatedMinutes: 75,
    tasks: [
      'مرور فرمول قضیه چبیشف (k=2 و k=3) و ضریب تغییرات (CV)',
      'تکمیل سوالات فصل روش‌های کمی مقدماتی',
    ],
  },
  {
    day: 6,
    week: 1,
    month: 1,
    title: 'نسبت شارپ، کوواریانس، همبستگی و بتا',
    focus: 'سنجش ریسک و بازده سبد سرمایه‌گذاری',
    chapterId: 'quantitative-methods',
    formulaCategory: 'quantitative-methods',
    estimatedMinutes: 75,
    tasks: [
      'حل مثال‌های عددی نسبت شارپ و ضریب بتا در بخش فرمول‌ها',
      'مرور غلط‌های هفته اول (صورت‌های مالی + روش‌های کمی)',
    ],
  },
  {
    day: 7,
    week: 1,
    month: 1,
    title: 'جمع‌بندی هفته اول و مرور فرمول‌ها',
    focus: 'تثبیت ۲ فصل اول و رفع اشکال فرمول‌ها',
    isReviewDay: true,
    estimatedMinutes: 60,
    tasks: [
      'مرور سریع ۱۰ فرمول هفته اول در بانک فرمول‌ها',
      'مرور تمام سوالات نشان‌دار (بوکمارک) هفته اول',
    ],
  },

  // هفته ۲: قلب مالی (مالی شرکتی و بازارها و نهادها)
  {
    day: 8,
    week: 2,
    month: 1,
    title: 'بودجه‌بندی سرمایه‌ای: NPV، IRR و جریان دائمی',
    focus: 'درسنامه فصل ۳ و ارزیابی پروژه‌های مستقل و مانعةالجمع',
    chapterId: 'corporate-finance',
    formulaCategory: 'corporate-finance',
    estimatedMinutes: 90,
    tasks: [
      'مطالعه درسنامه روان فصل امور مالی شرکتی',
      'تسلط بر فرمول NPV و جریان نقد دائمی در بخش فرمول‌ها',
      'حل ۵ سوال اول فصل مقدمات امور مالی شرکتی',
    ],
  },
  {
    day: 9,
    week: 2,
    month: 1,
    title: 'هزینه سرمایه (WACC)، CAPM و مدل گوردون',
    focus: 'سپر مالیاتی بدهی و ارزش‌گذاری سهام با رشد ثابت',
    chapterId: 'corporate-finance',
    formulaCategory: 'corporate-finance',
    estimatedMinutes: 90,
    tasks: [
      'تمرین فرمول‌های WACC، CAPM و مدل گوردون (تله D0 در برابر D1)',
      'ادامه تست‌های فصل امور مالی شرکتی',
    ],
  },
  {
    day: 10,
    week: 2,
    month: 1,
    title: 'نقطه سر به سر، اهرم‌ها و تقسیم سود باقیمانده',
    focus: 'محاسبه سود هدف پس از مالیات، DOL و DFL',
    chapterId: 'corporate-finance',
    formulaCategory: 'corporate-finance',
    estimatedMinutes: 85,
    tasks: [
      'تمرین فرمول نقطه سر به سر، سود هدف، DOL/DFL و سود باقیمانده',
      'تکمیل و مرور تمام غلط‌های فصل مالی شرکتی',
    ],
  },
  {
    day: 11,
    week: 2,
    month: 1,
    title: 'بازارهای مالی، سهام عادی، ممتاز و حق تقدم',
    focus: 'درسنامه فصل ۲، بازار اولیه/ثانویه و اولویت در ورشکستگی',
    chapterId: 'markets-instruments',
    formulaCategory: 'markets-instruments',
    estimatedMinutes: 80,
    tasks: [
      'مطالعه درسنامه روان فصل بازارها، ابزارها و نهادهای مالی',
      'حل ۵ سوال اول فصل مقدمات بازارها، ابزارها و نهادهای مالی',
    ],
  },
  {
    day: 12,
    week: 2,
    month: 1,
    title: 'اوراق با درآمد ثابت، شاخص‌ها و ETF',
    focus: 'ریسک نرخ بهره، اوراق بدون کوپن و تعدیل پایه شاخص',
    chapterId: 'markets-instruments',
    formulaCategory: 'markets-instruments',
    estimatedMinutes: 80,
    tasks: [
      'مرور فرمول شاخص کل (TEDPIX) و قیمت اوراق بدون کوپن',
      'ادامه تست‌های فصل بازارها و ابزارها',
    ],
  },
  {
    day: 13,
    week: 2,
    month: 1,
    title: 'فرضیه کارایی بازار و نهادهای مالی',
    focus: 'سطوح سه‌گانه کارایی و وظایف سبدگردان، مشاور و تأمین سرمایه',
    chapterId: 'markets-instruments',
    estimatedMinutes: 75,
    tasks: [
      'تکمیل تمام سوالات فصل بازارها و نهادهای مالی',
      'مرور خلاصه تفاوت کارکرد هر نهاد مالی در درسنامه فصل ۲',
    ],
  },
  {
    day: 14,
    week: 2,
    month: 1,
    title: 'آزمون ارزیابی نیمه راه (پایان هفته دوم)',
    focus: 'سنجش ۴ درس اول با شبیه‌ساز زمان‌دار',
    isMockExam: true,
    estimatedMinutes: 85,
    tasks: [
      'اجرای یک آزمون آزمایشی سریع (حالت شبیه‌ساز با نمره منفی)',
      'تحلیل کارنامه فصل‌به‌فصل و نشان‌دار کردن مباحث ضعیف',
    ],
  },

  // هفته ۳: اقتصاد، بازار سرمایه اسلامی و شروع مقررات
  {
    day: 15,
    week: 3,
    month: 1,
    title: 'اقتصاد خرد: عرضه، تقاضا و کشش‌ها',
    focus: 'درسنامه فصل ۴، حرکت روی منحنی و محاسبه کشش',
    chapterId: 'economics',
    formulaCategory: 'economics',
    estimatedMinutes: 80,
    tasks: [
      'مطالعه درسنامه روان فصل مقدماتی بر اقتصاد',
      'مرور فرمول کشش قیمتی و درآمدی در بانک فرمول‌ها',
      'حل ۵ سوال اول فصل مقدماتی بر اقتصاد',
    ],
  },
  {
    day: 16,
    week: 3,
    month: 1,
    title: 'تولید، هزینه و ساختارهای بازار در اقتصاد خرد',
    focus: 'نقطه تعطیلی (P < AVC)، رقابت کامل، انحصار و رقابت انحصاری',
    chapterId: 'economics',
    estimatedMinutes: 75,
    tasks: [
      'یادگیری شرط حداکثر سود (P=MC) و ویژگی بازارهای ۴گانه',
      'ادامه تست‌های اقتصاد خرد',
    ],
  },
  {
    day: 17,
    week: 3,
    month: 1,
    title: 'اقتصاد کلان: GDP، ضریب فزاینده و IS-LM',
    focus: 'تفاوت GDP و GNP، ضریب فزاینده کینزی و سیاست‌های پولی و مالی',
    chapterId: 'economics',
    formulaCategory: 'economics',
    estimatedMinutes: 80,
    tasks: [
      'تمرین فرمول GDP به روش مخارج و ضریب فزاینده کینزی',
      'تکمیل تمام تست‌های فصل اقتصاد',
    ],
  },
  {
    day: 18,
    week: 3,
    month: 1,
    title: 'اصول فقهی معاملات: ربا، غرر و حیله شرعی',
    focus: 'درسنامه فصل ۶، اصل صحت، بیع‌العینه و بیع کالی به کالی',
    chapterId: 'islamic-market',
    estimatedMinutes: 75,
    tasks: [
      'مطالعه درسنامه روان فصل اصول بازار سرمایه اسلامی',
      'حل ۵ سوال اول فصل اصول بازار سرمایه اسلامی',
    ],
  },
  {
    day: 19,
    week: 3,
    month: 1,
    title: 'عقود لازم و جایز و ارکان صکوک اسلامی',
    focus: 'اجاره، مضاربه، شرکت، جعاله، استصناع و ارکان انتشار صکوک',
    chapterId: 'islamic-market',
    estimatedMinutes: 80,
    tasks: [
      'حفظ جدول عقود لازم و جایز و نقش بانی، واسط، ضامن و دارندگان اوراق',
      'تکمیل تمام تست‌های فصل بازار سرمایه اسلامی',
    ],
  },
  {
    day: 20,
    week: 3,
    month: 1,
    title: 'قانون بازار اوراق بهادار (بخش اول مقررات)',
    focus: 'درسنامه فصل ۷، ماده ۱، ماده ۵ و عرضه عمومی (ماده ۲۰)',
    chapterId: 'regulations',
    estimatedMinutes: 90,
    tasks: [
      'مطالعه درسنامه روان فصل مقررات اصول بازار سرمایه',
      'حل ۵ سوال اول فصل مقررات اصول بازار سرمایه',
    ],
  },
  {
    day: 21,
    week: 3,
    month: 1,
    title: 'تخلفات ماده ۳۵، جرایم و مرور هفته سوم',
    focus: 'مراجع بدوی و تجدیدنظر تخلفات و مرور کل هفته ۳',
    chapterId: 'regulations',
    isReviewDay: true,
    estimatedMinutes: 85,
    tasks: [
      'یادگیری مرجع بدوی و تجدیدنظر تخلفات کارگزار/بازارگردان',
      'مرور سوالات غلط اقتصاد و بازار سرمایه اسلامی',
    ],
  },

  // هفته ۴: تکمیل مقررات، تسلط روی نقاط ضعف و شبیه‌سازی نهایی
  {
    day: 22,
    week: 4,
    month: 1,
    title: 'اصلاحیه قانون تجارت (مجامع، مدیران و بازرسان)',
    focus: 'صلاحیت مجمع عادی/فوق‌العاده/مؤسس و سقف ۵ ساله افزایش سرمایه',
    chapterId: 'regulations',
    estimatedMinutes: 85,
    tasks: [
      'ادامه تست‌های فصل مقررات با تمرکز بر اصلاحیه قانون تجارت',
      'یادداشت کردن حدنصاب‌های مجامع و محدودیت‌های انتخاب بازرس',
    ],
  },
  {
    day: 23,
    week: 4,
    month: 1,
    title: 'دستورالعمل افشای اطلاعات و صندوق‌های سرمایه‌گذاری',
    focus: 'مهلت گزارش ۳ماهه و ۶ماهه، افشای فوری و شفاف‌سازی شایعات',
    chapterId: 'regulations',
    estimatedMinutes: 85,
    tasks: [
      'تکمیل تمام تست‌های فصل مقررات اصول بازار سرمایه',
      'مرور مهلت‌های افشای اطلاعات (۳۰ روز، ۶۰ روز و فوری)',
    ],
  },
  {
    day: 24,
    week: 4,
    month: 1,
    title: 'تثبیت مقررات و مرور نکات پرتکرار',
    focus: 'جمع‌بندی نکات قانونی و حل مجدد غلط‌های فصل مقررات',
    chapterId: 'regulations',
    estimatedMinutes: 75,
    tasks: [
      'مرور ۳۰ ثانیه‌ای درسنامه فصل مقررات',
      'حل مجدد سوالات غلط فصل مقررات تا رسیدن به دقت بالای ۷۵٪',
    ],
  },
  {
    day: 25,
    week: 4,
    month: 1,
    title: 'اردوی فرمول‌ها: مرور کامل فرمول‌های آزمون',
    focus: 'تمرین سرعت عمل محاسباتی با ماشین‌حساب',
    isReviewDay: true,
    estimatedMinutes: 85,
    tasks: [
      'مرور تمام فرمول‌ها در تب «فرمول‌ها» از ابتدا تا انتها',
      'حل مجدد مثال‌های عددی بدون نگاه کردن به پاسخ',
    ],
  },
  {
    day: 26,
    week: 4,
    month: 1,
    title: 'آزمون شبیه‌ساز جامع شماره ۱',
    focus: 'شبیه‌سازی کامل با نمره منفی و زمان‌بندی استاندارد',
    isMockExam: true,
    estimatedMinutes: 90,
    tasks: [
      'شرکت در آزمون جامع شبیه‌ساز در تب «آزمون» با نمره منفی فعال',
      'بررسی دقیق کارنامه: کدام درس زیر ۵۰٪ بوده است؟',
    ],
  },
  {
    day: 27,
    week: 4,
    month: 1,
    title: 'جراحی نقاط ضعف (۲ فصل ضعیف‌تر کارنامه)',
    focus: 'رفع ضعف‌های شناسایی‌شده در آزمون شبیه‌ساز شماره ۱',
    isReviewDay: true,
    estimatedMinutes: 85,
    tasks: [
      'مرور درسنامه و حل مجدد تست‌های ۲ فصلی که کمترین درصد را داشتند',
      'مرور پاسخنامه‌های تشریحی سوالات غلط‌شده',
    ],
  },
  {
    day: 28,
    week: 4,
    month: 1,
    title: 'آزمون شبیه‌ساز جامع شماره ۲',
    focus: 'اطمینان از عبور همزمان از کف ۳۵٪ تک‌تک دروس و میانگین ۵۰٪ کل',
    isMockExam: true,
    estimatedMinutes: 90,
    tasks: [
      'اجرای آزمون شبیه‌ساز جامع دوم با مدیریت زمان سخت‌گیرانه',
      'ثبت وضعیت قبولی قطعی در کارنامه',
    ],
  },
  {
    day: 29,
    week: 4,
    month: 1,
    title: 'مرور طلایی درسنامه‌ها و تله‌های تستی',
    focus: 'دوره نهایی خلاصه ۳۰ ثانیه‌ای هر ۷ فصل',
    isReviewDay: true,
    estimatedMinutes: 70,
    tasks: [
      'مرور همه سوالات بوکمارک‌شده و بخش تله‌های تستی فرمول‌ها',
      'مرور باکس «مرور ۳۰ ثانیه‌ای» در انتهای درسنامه هر ۷ فصل',
    ],
  },
  {
    day: 30,
    week: 4,
    month: 1,
    title: 'آمادگی روز آزمون و استراحت ذهنی',
    focus: 'چک‌لیست وسایل جلسه و حفظ آرامش',
    isReviewDay: true,
    estimatedMinutes: 40,
    tasks: [
      'چاپ کارت ورود به جلسه از سامانه test.semedco.ir و آماده‌سازی کارت ملی',
      'بررسی باتری ماشین‌حساب ساده/مالی و مرور سبک خلاصه نکات',
      'خواب کافی شب قبل از آزمون برای دقت بالا در مدیریت نمره منفی',
    ],
  },
];

interface ChapterBlockConfig {
  chapterId: ChapterId;
  shortTitle: string;
  hasFormulas: boolean;
  steps: {
    title: string;
    focus: string;
    tasks: string[];
  }[];
}

const CHAPTER_BLOCKS_2M: ChapterBlockConfig[] = [
  {
    chapterId: 'markets-instruments',
    shortTitle: 'بازارها و نهادها',
    hasFormulas: true,
    steps: [
      {
        title: 'آشنایی با دنیای بورس: درسنامه بازارها و نهادها',
        focus: 'شروع بسیار روان با مفاهیم بازار اولیه/ثانویه و انواع اوراق',
        tasks: [
          'مطالعه کامل درسنامه روان فصل ۲ (بازارها، ابزارها و نهادها)',
          'مرور تفاوت بازار اولیه و ثانویه و اولویت پرداخت در ورشکستگی',
        ],
      },
      {
        title: 'تمرین گام اول فصل بازارها و ابزارها',
        focus: 'تست‌های ۱ تا ۵ به همراه بررسی دقیق پاسخنامه تشریحی',
        tasks: [
          'حل ۵ سوال اول فصل بازارها و نهادهای مالی',
          'نشان‌دار کردن (بوکمارک) سوالاتی که برایتان جدید بود',
        ],
      },
      {
        title: 'نهادهای مالی، صندوق ETF و شاخص کل',
        focus: 'تفاوت مشاور، سبدگردان، پردازش اطلاعات و فرضیه بازار کارا',
        tasks: [
          'مرور فرمول شاخص کل (TEDPIX) و اوراق بدون کوپن در بخش فرمول‌ها',
          'حل باقی سوالات فصل بازارها و نهادهای مالی',
        ],
      },
      {
        title: 'تثبیت و رفع اشکال فصل بازارها و نهادها',
        focus: 'مرور غلط‌ها و باکس مرور ۳۰ ثانیه‌ای فصل ۲',
        tasks: [
          'حل مجدد سوالات غلط‌شده فصل بازارها و نهادها',
          'مرور جدول تفاوت کارکرد نهادهای مالی در درسنامه',
        ],
      },
    ],
  },
  {
    chapterId: 'financial-statements',
    shortTitle: 'صورت‌های مالی',
    hasFormulas: true,
    steps: [
      {
        title: 'آشنایی ساده با صورت‌های مالی (درسنامه فصل ۱)',
        focus: 'درک ترازنامه، سود و زیان و تفاوت حسابداری تعهدی با نقدی',
        tasks: [
          'مطالعه کامل درسنامه روان فصل فهم و تحلیل صورت‌های مالی',
          'مرور ۵ عنصر اصلی صورت‌های مالی و معادله تغییرات سرمایه',
        ],
      },
      {
        title: 'تمرین معادله سرمایه و سود پیش از مالیات',
        focus: 'حل ۵ سوال اول فصل صورت‌های مالی با دقت روی محاسبات',
        tasks: [
          'مرور فرمول معادله سرمایه و سود پیش از اقلام غیرمترقبه',
          'حل ۵ سوال اول فصل صورت‌های مالی',
        ],
      },
      {
        title: 'تجزیه دوپونت، فایفو/لایفو و اجاره‌ها',
        focus: 'تسلط بر ROE/ROA و اثر روش‌های حسابداری در تورم',
        tasks: [
          'تمرین مثال حل‌شده دوپونت در تب فرمول‌ها',
          'حل ۵ سوال دوم فصل صورت‌های مالی',
        ],
      },
      {
        title: 'جمع‌بندی و رفع اشکال فصل صورت‌های مالی',
        focus: 'رسیدن به دقت بالای ۸۰٪ در فصل ضریب ۴ صورت‌های مالی',
        tasks: [
          'مرور تمام سوالات غلط و نشان‌دار فصل صورت‌های مالی',
          'مرور فرمول‌های فصل صورت‌های مالی بدون نگاه کردن به پاسخ',
        ],
      },
    ],
  },
  {
    chapterId: 'quantitative-methods',
    shortTitle: 'روش‌های کمی',
    hasFormulas: true,
    steps: [
      {
        title: 'مبانی آمار و ریسک به زبان ساده (درسنامه فصل ۵)',
        focus: 'میانگین، میانه، مد، چولگی و قضیه چبیشف',
        tasks: [
          'مطالعه کامل درسنامه روان فصل روش‌های کمی مقدماتی',
          'مرور رابطه میانگین، میانه و مد در چولگی منفی و مثبت',
        ],
      },
      {
        title: 'تمرین آمار توصیفی، چبیشف و ضریب تغییرات',
        focus: 'حل ۵ سوال اول روش‌های کمی با ماشین‌حساب',
        tasks: [
          'مرور فرمول قضیه چبیشف (k=2 و k=3) و ضریب تغییرات',
          'حل ۵ سوال اول فصل روش‌های کمی',
        ],
      },
      {
        title: 'نسبت شارپ، EAR و همبستگی دارایی‌ها',
        focus: 'سنجش بازده مازاد به ازای ریسک و تبدیل HPR به EAR',
        tasks: [
          'تمرین مثال‌های عددی شارپ و EAR در بانک فرمول‌ها',
          'تکمیل سوالات باقی‌مانده فصل روش‌های کمی',
        ],
      },
      {
        title: 'تثبیت فرمول‌های روش‌های کمی',
        focus: 'حل مجدد غلط‌ها و تمرین سرعت با ماشین‌حساب',
        tasks: [
          'مرور تمام سوالات غلط و بوکمارک‌شده فصل روش‌های کمی',
          'مرور باکس ۳۰ ثانیه‌ای درسنامه روش‌های کمی',
        ],
      },
    ],
  },
  {
    chapterId: 'corporate-finance',
    shortTitle: 'مالی شرکتی',
    hasFormulas: true,
    steps: [
      {
        title: 'نگاه مدیر مالی شرکت (درسنامه فصل ۳)',
        focus: 'بودجه‌بندی سرمایه‌ای، NPV، IRR و جریان نقد فزاینده',
        tasks: [
          'مطالعه کامل درسنامه روان فصل مقدمات امور مالی شرکتی',
          'مرور فرمول NPV و جریان نقد دائمی با مثال عددی',
        ],
      },
      {
        title: 'تمرین NPV، مدل گوردون و هزینه سرمایه (WACC)',
        focus: 'حل ۵ سوال اول مالی شرکتی و پرهیز از تله D0/D1',
        tasks: [
          'مرور فرمول‌های WACC و گوردون در بانک فرمول‌ها',
          'حل ۵ سوال اول فصل امور مالی شرکتی',
        ],
      },
      {
        title: 'نقطه سر به سر، سود هدف و اهرم‌های عملیاتی و مالی',
        focus: 'تفاوت ریسک تجاری با ریسک مالی و محاسبه سود پس از مالیات',
        tasks: [
          'تمرین مثال حل‌شده نقطه سر به سر با سود هدف',
          'حل ۵ سوال دوم فصل امور مالی شرکتی',
        ],
      },
      {
        title: 'تسلط کامل بر تست‌های محاسباتی مالی شرکتی',
        focus: 'رفع اشکال تمام سوالات غلط فصل ضریب ۴ مالی شرکتی',
        tasks: [
          'مرور سوالات غلط فصل امور مالی شرکتی',
          'حل دوباره مثال‌های NPV، گوردون و سر به سر روی کاغذ',
        ],
      },
    ],
  },
  {
    chapterId: 'economics',
    shortTitle: 'اقتصاد خرد و کلان',
    hasFormulas: true,
    steps: [
      {
        title: 'اقتصاد خرد به زبان ساده (درسنامه فصل ۴)',
        focus: 'تقاضا، حرکت روی منحنی، نقطه تعطیلی و ساختارهای بازار',
        tasks: [
          'مطالعه کامل درسنامه روان فصل مقدماتی بر اقتصاد',
          'مرور تفاوت رقابت کامل و رقابت انحصاری و شرط P = MC',
        ],
      },
      {
        title: 'تمرین تست‌های اقتصاد خرد',
        focus: 'حل ۵ سوال اول اقتصاد با مرور پاسخنامه تشریحی',
        tasks: [
          'مرور فرمول کشش در بانک فرمول‌ها',
          'حل ۵ سوال اول فصل اقتصاد',
        ],
      },
      {
        title: 'اقتصاد کلان: GDP، GNP، ضریب فزاینده و IS-LM',
        focus: 'سیاست‌های پولی و مالی مهار تورم و محاسبه ضریب کینزی',
        tasks: [
          'تمرین فرمول GDP به روش مخارج و ضریب فزاینده کینزی',
          'تکمیل سوالات باقی‌مانده فصل اقتصاد',
        ],
      },
      {
        title: 'مرور و تثبیت نکات نمره‌آور اقتصاد',
        focus: 'تثبیت نکات سریع و حل مجدد غلط‌ها',
        tasks: [
          'مرور سوالات غلط فصل اقتصاد',
          'مرور خلاصه ۳۰ ثانیه‌ای درسنامه اقتصاد',
        ],
      },
    ],
  },
  {
    chapterId: 'islamic-market',
    shortTitle: 'بازار سرمایه اسلامی',
    hasFormulas: false,
    steps: [
      {
        title: 'مبانی معاملات اسلامی به زبان ساده (درسنامه فصل ۶)',
        focus: 'غرر، ربا، بیع‌العینه و بیع کالی به کالی',
        tasks: [
          'مطالعه کامل درسنامه روان فصل اصول بازار سرمایه اسلامی',
          'یادگیری تفاوت عقود لازم (اجاره) و جایز (مضاربه و شرکت)',
        ],
      },
      {
        title: 'تمرین مبانی فقهی و جدول عقود',
        focus: 'حل ۵ سوال اول بازار سرمایه اسلامی',
        tasks: [
          'حل ۵ سوال اول فصل اصول بازار سرمایه اسلامی',
          'مرور مصادیق غرر و تعریف عقد استصناع',
        ],
      },
      {
        title: 'ارکان صکوک و دسته‌بندی اوراق اسلامی',
        focus: 'بانی، واسط، ضامن، صاحبان اوراق و اوراق انتفاعی/غیرانتفاعی',
        tasks: [
          'حل ۵ سوال دوم فصل اصول بازار سرمایه اسلامی',
          'تفکیک اوراق سود معین (اجاره، مرابحه، استصناع) از سود انتظاری',
        ],
      },
      {
        title: 'جمع‌بندی فصل بدون محاسبه و ضریب ۴ اسلامی',
        focus: 'رسیدن به دقت بالای ۸۵٪ برای تقویت میانگین کل',
        tasks: [
          'مرور سوالات غلط و نشان‌دار فصل بازار سرمایه اسلامی',
          'مرور جدول عقود و ارکان صکوک در درسنامه',
        ],
      },
    ],
  },
  {
    chapterId: 'regulations',
    shortTitle: 'مقررات بازار سرمایه',
    hasFormulas: false,
    steps: [
      {
        title: 'قانون بازار اوراق بهادار به زبان ساده (درسنامه فصل ۷)',
        focus: 'ماهیت سازمان بورس (ماده ۵)، عرضه عمومی و اطلاعات نهانی',
        tasks: [
          'مطالعه کامل درسنامه روان فصل مقررات اصول بازار سرمایه',
          'مرور تعریف پذیره‌نویسی، تعهد پذیره‌نویسی و اطلاعات نهانی',
        ],
      },
      {
        title: 'تمرین قانون بازار و تخلفات ماده ۳۵',
        focus: 'مراجع بدوی و تجدیدنظر تخلفات انضباطی',
        tasks: [
          'حل ۵ سوال اول فصل مقررات اصول بازار سرمایه',
          'یادداشت کردن مراجع رسیدگی به تخلفات کارگزاران و بازارگردانان',
        ],
      },
      {
        title: 'اصلاحیه قانون تجارت و دستورالعمل افشا',
        focus: 'مجامع سهامی، سقف ۵ ساله افزایش سرمایه و مهلت‌های ۳۰ و ۶۰ روزه',
        tasks: [
          'حل ۵ سوال دوم فصل مقررات اصول بازار سرمایه',
          'مرور موارد افشای فوری و وظیفه شفاف‌سازی شایعات در کدال',
        ],
      },
      {
        title: 'تثبیت اعداد، مهلت‌ها و مراجع قانونی',
        focus: 'مرور عمیق فصل ضریب ۴ مقررات تا دقت بالای ۸۰٪',
        tasks: [
          'حل مجدد سوالات غلط فصل مقررات',
          'مرور ۳۰ ثانیه‌ای اعداد کلیدی (۵ سال، ۳۰ روز، ۶۰ روز، ماده ۵ و ۳۵)',
        ],
      },
    ],
  },
];

function buildPlan60Days(): StudyDay[] {
  const days: StudyDay[] = [];
  const pushDay = (item: Omit<StudyDay, 'day' | 'week' | 'month'>) => {
    const dayNum = days.length + 1;
    const week = Math.ceil(dayNum / 7);
    const month: 1 | 2 | 3 = dayNum <= 30 ? 1 : 2;
    days.push({ ...item, day: dayNum, week, month });
  };

  // Phase 1: Chapters 1..7 spaced nicely with review & mini-mock days (42 days)
  CHAPTER_BLOCKS_2M.forEach((block, blockIndex) => {
    block.steps.forEach((step) => {
      pushDay({
        title: step.title,
        focus: step.focus,
        chapterId: block.chapterId,
        formulaCategory: block.hasFormulas ? block.chapterId : undefined,
        estimatedMinutes: 45,
        tasks: step.tasks,
      });
    });

    // After each chapter, add a light consolidation day (and a mini-mock after chapters 2, 4, 6)
    if (blockIndex === 1 || blockIndex === 3 || blockIndex === 5) {
      pushDay({
        title: `آزمونک ارزیابی مرحله ${blockIndex === 1 ? 'اول' : blockIndex === 3 ? 'دوم' : 'سوم'}`,
        focus: 'سنجش میزان یادگیری فصل‌های خوانده‌شده در محیط شبیه‌ساز',
        isMockExam: true,
        estimatedMinutes: 50,
        tasks: [
          'اجرای آزمون سریع در تب «آزمون» برای سنجش حافظه و سرعت عمل',
          'بررسی کارنامه و یادداشت ۲ موضوع نیازمند مرور بیشتر',
        ],
      });
    } else {
      pushDay({
        title: `مرور سبک و تثبیت فصل ${block.shortTitle}`,
        focus: 'مرور سوالات بوکمارک‌شده و استراحت فعال ذهن',
        chapterId: block.chapterId,
        isReviewDay: true,
        estimatedMinutes: 35,
        tasks: [
          `مرور سریع باکس «کلید پاسخ به تست» در درسنامه ${block.shortTitle}`,
          'مرور سوالات نشان‌دار و غلط‌های ثبت‌شده تا امروز',
        ],
      });
    }
  });

  // Now we are at day 35 (7 * 5 = 35 days). Next 25 days (Days 36..60): Deep mastery, second pass, formulas & mock exams!
  const secondPassChapters: { id: ChapterId; shortTitle: string; hasFormulas: boolean }[] = [
    { id: 'financial-statements', shortTitle: 'صورت‌های مالی', hasFormulas: true },
    { id: 'markets-instruments', shortTitle: 'بازارها و نهادها', hasFormulas: true },
    { id: 'corporate-finance', shortTitle: 'مالی شرکتی', hasFormulas: true },
    { id: 'economics', shortTitle: 'اقتصاد خرد و کلان', hasFormulas: true },
    { id: 'quantitative-methods', shortTitle: 'روش‌های کمی', hasFormulas: true },
    { id: 'islamic-market', shortTitle: 'بازار سرمایه اسلامی', hasFormulas: false },
    { id: 'regulations', shortTitle: 'مقررات بازار سرمایه', hasFormulas: false },
  ];

  // Days 36..49 (14 days): Second mastery cycle (2 days per chapter)
  secondPassChapters.forEach((ch) => {
    pushDay({
      title: `دور دوم (تسلط): مرور درسنامه و نکات ${ch.shortTitle}`,
      focus: 'تثبیت کامل مفاهیم پایه در حافظه بلندمدت',
      chapterId: ch.id,
      formulaCategory: ch.hasFormulas ? ch.id : undefined,
      estimatedMinutes: 45,
      tasks: [
        `مطالعه مجدد درسنامه فصل ${ch.shortTitle} با دید تستی`,
        ch.hasFormulas
          ? `مرور فرمول‌های فصل ${ch.shortTitle} و حل یک مثال روی کاغذ`
          : `مرور کلیدهای پرتکرار و جدول نکات فصل ${ch.shortTitle}`,
      ],
    });
    pushDay({
      title: `دور دوم (تست): آزمونک کامل فصل ${ch.shortTitle}`,
      focus: 'حل تمام سوالات فصل برای رسیدن به دقت بالای ۸۵٪',
      chapterId: ch.id,
      estimatedMinutes: 45,
      tasks: [
        `حل مجدد تمام ۱۰ سوال فصل ${ch.shortTitle} بدون نگاه کردن به جزوه`,
        'رفع کامل هر غلط باقی‌مانده در بخش مرور غلط‌ها',
      ],
    });
  });

  // Days 50..60 (11 days): Formulas camp, 3 comprehensive mock exams & final polish
  const finalStretch: Omit<StudyDay, 'day' | 'week' | 'month'>[] = [
    {
      title: 'اردوی فرمول‌ها (بخش ۱: صورت‌های مالی و مالی شرکتی)',
      focus: 'تسلط کامل بر دوپونت، NPV، گوردون، WACC و نقطه سر به سر',
      formulaCategory: 'corporate-finance',
      isReviewDay: true,
      estimatedMinutes: 50,
      tasks: [
        'مرور و حل مثال‌های عددی فرمول‌های فصل ۱ و فصل ۳',
        'تمرین سرعت محاسبه با ماشین‌حساب',
      ],
    },
    {
      title: 'اردوی فرمول‌ها (بخش ۲: کمی، اقتصاد و بازارها)',
      focus: 'شارپ، چبیشف، EAR، ضریب فزاینده کینزی و شاخص کل',
      formulaCategory: 'quantitative-methods',
      isReviewDay: true,
      estimatedMinutes: 50,
      tasks: [
        'مرور و حل مثال‌های عددی فرمول‌های فصل ۲، ۴ و ۵',
        'مرور تله‌های تستی تمام فرمول‌های نشان‌دار',
      ],
    },
    {
      title: 'آزمون شبیه‌ساز جامع شماره ۱',
      focus: 'ارزیابی جامع با نمره منفی و زمان‌بندی واقعی',
      isMockExam: true,
      estimatedMinutes: 55,
      tasks: [
        'اجرای آزمون جامع در تب «آزمون» با نمره منفی فعال',
        'تحلیل کارنامه فصل‌به‌فصل و شناسایی ۲ فصل ضعیف‌تر',
      ],
    },
    {
      title: 'جراحی نقاط ضعف آزمون شماره ۱ (فصل اول)',
      focus: 'بالا بردن درصد ضعیف‌ترین فصل کارنامه به بالای ۶۰٪',
      isReviewDay: true,
      estimatedMinutes: 50,
      tasks: [
        'مطالعه دقیق درسنامه ضعیف‌ترین فصل در کارنامه',
        'حل مجدد تمام سوالات غلط‌شده در بخش مرور غلط‌ها',
      ],
    },
    {
      title: 'جراحی نقاط ضعف آزمون شماره ۱ (فصل دوم)',
      focus: 'تقویت دومین فصل ضعیف کارنامه و مرور فرمول‌های مرتبط',
      isReviewDay: true,
      estimatedMinutes: 50,
      tasks: [
        'مرور درسنامه و تست‌های دومین فصل ضعیف کارنامه',
        'نشان‌دار کردن نکات فرار برای مرور هفته آخر',
      ],
    },
    {
      title: 'آزمون شبیه‌ساز جامع شماره ۲',
      focus: 'تثبیت استراتژی مدیریت زمان و پرهیز از نمره منفی',
      isMockExam: true,
      estimatedMinutes: 55,
      tasks: [
        'شرکت در آزمون جامع دوم با نمره منفی فعال',
        'بررسی عبور تمام ۷ فصل از حدنصاب ۳۵٪ و میانگین کل بالای ۵۰٪',
      ],
    },
    {
      title: 'مرور عمیق مقررات و بازار سرمایه اسلامی (۲ فصل ضریب ۴)',
      focus: 'ضمانت نمره بالا در دو درس حفظی و پرتکرار آزمون',
      chapterId: 'regulations',
      isReviewDay: true,
      estimatedMinutes: 45,
      tasks: [
        'مرور درسنامه و مرور ۳۰ ثانیه‌ای فصل ۶ (اسلامی) و فصل ۷ (مقررات)',
        'چک کردن اعداد کلیدی: ۵ سال، ۳۰ روز، ۶۰ روز، ماده ۵، ماده ۲۰ و ۳۵',
      ],
    },
    {
      title: 'آزمون شبیه‌ساز جامع شماره ۳ (آزمون نهایی)',
      focus: 'آمادگی کامل ذهنی و ثبت کارنامه قبولی قطعی',
      isMockExam: true,
      estimatedMinutes: 55,
      tasks: [
        'اجرای آخرین آزمون شبیه‌ساز جامع در شرایط آرام و بی‌وقفه',
        'تأیید وضعیت «قبول قطعی» در کارنامه',
      ],
    },
    {
      title: 'مرور طلایی تمام سوالات نشان‌دار و غلط‌ها',
      focus: 'صفر کردن خطاهای تکراری پیش از روز آزمون',
      isReviewDay: true,
      estimatedMinutes: 45,
      tasks: [
        'مرور کامل بخش «مرور غلط‌ها و نشان‌شده‌ها»',
        'مرور تله‌های تستی بانک فرمول‌ها',
      ],
    },
    {
      title: 'تورق سریع درسنامه‌های هر ۷ فصل',
      focus: 'مرور ۳۰ ثانیه‌ای کل کتابچه در یک نشست سبک',
      isReviewDay: true,
      estimatedMinutes: 40,
      tasks: [
        'خواندن بخش «مرور ۳۰ ثانیه‌ای» در انتهای درسنامه همه ۷ فصل',
        'یادآوری قاعده نمره منفی (پاسخ ندادن به سوالات شک‌دار)',
      ],
    },
    {
      title: 'آمادگی روز آزمون و آرامش ذهن',
      focus: 'چک‌لیست وسایل جلسه و خواب کافی',
      isReviewDay: true,
      estimatedMinutes: 30,
      tasks: [
        'چاپ کارت ورود به جلسه از سامانه test.semedco.ir و کارت ملی',
        'آماده کردن ماشین‌حساب ساده/مالی و استراحت کافی شب آزمون',
      ],
    },
  ];

  finalStretch.forEach(pushDay);
  return days;
}

function buildPlan90Days(): StudyDay[] {
  const days: StudyDay[] = [];
  const pushDay = (item: Omit<StudyDay, 'day' | 'week' | 'month'>) => {
    const dayNum = days.length + 1;
    const week = Math.ceil(dayNum / 7);
    const month: 1 | 2 | 3 = dayNum <= 30 ? 1 : dayNum <= 60 ? 2 : 3;
    days.push({ ...item, day: dayNum, week, month });
  };

  // Very gentle pace for complete beginners: 7 chapters × 8 days each = 56 days (Months 1 & 2)
  CHAPTER_BLOCKS_2M.forEach((block, idx) => {
    // Day 1 of chapter: Intro + first half of lesson
    pushDay({
      title: `آشنایی اولیه با فصل ${block.shortTitle}`,
      focus: 'مطالعه آرام بخش اول درسنامه برای درک ساده مفاهیم پایه',
      chapterId: block.chapterId,
      estimatedMinutes: 30,
      tasks: [
        `خواندن معرفی و دو بخش اول درسنامه روان فصل ${block.shortTitle}`,
        'مرور مثال‌های ساده داخل درسنامه بدون عجله برای تست زدن',
      ],
    });
    // Day 2: Second half of lesson + cheatsheet
    pushDay({
      title: `تکمیل درسنامه فصل ${block.shortTitle}`,
      focus: 'خواندن بخش‌های پایانی درسنامه و کلیدهای پاسخ به تست',
      chapterId: block.chapterId,
      estimatedMinutes: 30,
      tasks: [
        `خواندن باقی بخش‌های درسنامه فصل ${block.shortTitle}`,
        'مطالعه باکس «مرور ۳۰ ثانیه‌ای قبل از حل سوالات»',
      ],
    });
    // Day 3: First 3-4 questions
    pushDay({
      title: `تمرین سبک گام ۱ — ${block.shortTitle}`,
      focus: 'حل ۴ سوال اول با مطالعه دقیق پاسخنامه تشریحی',
      chapterId: block.chapterId,
      estimatedMinutes: 30,
      tasks: [
        `حل سوالات ۱ تا ۴ فصل ${block.shortTitle}`,
        'خواندن کامل توضیح پاسخنامه حتی برای سوالاتی که درست زدید',
      ],
    });
    // Day 4: Formulas or key concepts deep dive
    pushDay({
      title: block.hasFormulas
        ? `آشنایی با فرمول‌های فصل ${block.shortTitle}`
        : `تثبیت کلیدواژه‌ها و جدول‌های ${block.shortTitle}`,
      focus: block.hasFormulas
        ? 'یادگیری آرام فرمول‌ها با مثال حل‌شده در بانک فرمول‌ها'
        : 'مرور مثال‌ها و کلیدهای تست درسنامه بدون فشار محاسباتی',
      chapterId: block.chapterId,
      formulaCategory: block.hasFormulas ? block.chapterId : undefined,
      estimatedMinutes: 35,
      tasks: block.hasFormulas
        ? [
            `بررسی فرمول‌های فصل ${block.shortTitle} در تب «فرمول‌ها»`,
            'نشان‌دار کردن فرمول‌های مهم برای مرور ماه سوم',
          ]
        : [
            `مرور دوباره باکس‌های «کلید پاسخ به تست» در فصل ${block.shortTitle}`,
            'خلاصه‌برداری ۳ خطی از نکات جدید فصل',
          ],
    });
    // Day 5: Next 3 questions
    pushDay({
      title: `تمرین سبک گام ۲ — ${block.shortTitle}`,
      focus: 'حل سوالات ۵ تا ۷ فصل با تمرکز بر درک علت پاسخ صحیح',
      chapterId: block.chapterId,
      estimatedMinutes: 30,
      tasks: [
        `حل سوالات ۵ تا ۷ فصل ${block.shortTitle}`,
        'نشان‌دار کردن سوالاتی که نیاز به تکرار دارند',
      ],
    });
    // Day 6: Remaining 3 questions
    pushDay({
      title: `تکمیل تست‌های فصل ${block.shortTitle}`,
      focus: 'حل سوالات ۸ تا ۱۰ و تکمیل دور اول فصل',
      chapterId: block.chapterId,
      estimatedMinutes: 30,
      tasks: [
        `حل سوالات باقی‌مانده فصل ${block.shortTitle}`,
        'بررسی درصد دقت کلی خود در این فصل',
      ],
    });
    // Day 7: Chapter error review
    pushDay({
      title: `رفع اشکال و مرور غلط‌های ${block.shortTitle}`,
      focus: 'برگرداندن پاسخ‌های اشتباه به یادگیری عمیق',
      chapterId: block.chapterId,
      isReviewDay: true,
      estimatedMinutes: 30,
      tasks: [
        `حل مجدد سوالات غلط‌شده فصل ${block.shortTitle}`,
        `مرور سریع نکات طلایی درسنامه ${block.shortTitle}`,
      ],
    });
    // Day 8: Rest/consolidation or quick mock after every 2 chapters
    if (idx === 1 || idx === 3 || idx === 5) {
      pushDay({
        title: `آزمونک دوره‌ای پایان بخش ${idx === 1 ? 'اول' : idx === 3 ? 'دوم' : 'سوم'}`,
        focus: 'ارزیابی بدون استرس از فصل‌های مطالعه‌شده تا امروز',
        isMockExam: true,
        estimatedMinutes: 40,
        tasks: [
          'اجرای یک آزمون سریع در تب «آزمون»',
          'مشاهده روند رشد خود در کارنامه و ثبت نقاط نیازمند مرور',
        ],
      });
    } else {
      pushDay({
        title: `مرور سبک و تثبیت ذهنی (${block.shortTitle})`,
        focus: 'تکرار آرام برای تثبیت در حافظه بلندمدت',
        isReviewDay: true,
        estimatedMinutes: 25,
        tasks: [
          'مرور ۵ دقیقه‌ای سوالات نشان‌دار تا امروز',
          'استراحت ذهنی و آماده‌سازی برای فصل بعدی',
        ],
      });
    }
  });

  // Days 57..77 (21 days — Month 3 start): Second pass (3 gentle days per chapter)
  const secondPass: { id: ChapterId; shortTitle: string; hasFormulas: boolean }[] = [
    { id: 'financial-statements', shortTitle: 'صورت‌های مالی', hasFormulas: true },
    { id: 'markets-instruments', shortTitle: 'بازارها و نهادها', hasFormulas: true },
    { id: 'corporate-finance', shortTitle: 'مالی شرکتی', hasFormulas: true },
    { id: 'economics', shortTitle: 'اقتصاد خرد و کلان', hasFormulas: true },
    { id: 'quantitative-methods', shortTitle: 'روش‌های کمی', hasFormulas: true },
    { id: 'islamic-market', shortTitle: 'بازار سرمایه اسلامی', hasFormulas: false },
    { id: 'regulations', shortTitle: 'مقررات بازار سرمایه', hasFormulas: false },
  ];

  secondPass.forEach((ch) => {
    pushDay({
      title: `دور دوم: مرور کامل درسنامه ${ch.shortTitle}`,
      focus: 'تازه کردن حافظه با زبان ساده و کلیدهای تست',
      chapterId: ch.id,
      estimatedMinutes: 30,
      tasks: [
        `مطالعه مجدد درسنامه فصل ${ch.shortTitle} از ابتدا تا انتها`,
        'مرور مثال‌های ساده و کلیدهای پاسخ به تست',
      ],
    });
    pushDay({
      title: `دور دوم: تست‌زنی مجدد فصل ${ch.shortTitle}`,
      focus: 'ارزیابی تسلط کامل روی تمام سوالات فصل',
      chapterId: ch.id,
      formulaCategory: ch.hasFormulas ? ch.id : undefined,
      estimatedMinutes: 35,
      tasks: [
        `حل مجدد تمام سوالات فصل ${ch.shortTitle} با هدف دقت بالای ۸۵٪`,
        ch.hasFormulas
          ? `مرور فرمول‌های مرتبط با ${ch.shortTitle}`
          : 'تکرار نکات کلیدی حفظی و قانونی فصل',
      ],
    });
    pushDay({
      title: `تثبیت نهایی فصل ${ch.shortTitle}`,
      focus: 'بستن کامل پرونده فصل بدون سوال بی‌پاسخ یا مبهم',
      chapterId: ch.id,
      isReviewDay: true,
      estimatedMinutes: 25,
      tasks: [
        `پاکسازی تمام سوالات غلط باقی‌مانده فصل ${ch.shortTitle}`,
        'مرور سریع باکس ۳۰ ثانیه‌ای فصل',
      ],
    });
  });

  // Days 78..90 (13 days): Formula camp, 3 comprehensive mock exams & final calm readiness
  const final13: Omit<StudyDay, 'day' | 'week' | 'month'>[] = [
    {
      title: 'اردوی فرمول‌ها (روز ۱: صورت‌های مالی)',
      focus: 'معادله سرمایه، سود پیش از مالیات و تجزیه دوپونت',
      formulaCategory: 'financial-statements',
      isReviewDay: true,
      estimatedMinutes: 35,
      tasks: ['مرور فرمول‌های فصل صورت‌های مالی و حل مثال‌ها با ماشین‌حساب'],
    },
    {
      title: 'اردوی فرمول‌ها (روز ۲: مالی شرکتی)',
      focus: 'NPV دائمی، گوردون، WACC و نقطه سر به سر',
      formulaCategory: 'corporate-finance',
      isReviewDay: true,
      estimatedMinutes: 40,
      tasks: ['تمرین فرمول‌های فصل امور مالی شرکتی و مرور تله‌های تستی'],
    },
    {
      title: 'اردوی فرمول‌ها (روز ۳: روش‌های کمی و اقتصاد)',
      focus: 'شارپ، چبیشف، EAR، ضریب تغییرات و ضریب فزاینده',
      formulaCategory: 'quantitative-methods',
      isReviewDay: true,
      estimatedMinutes: 35,
      tasks: ['مرور فرمول‌های فصل روش‌های کمی و اقتصاد با مثال‌های عددی'],
    },
    {
      title: 'آزمون شبیه‌ساز جامع شماره ۱',
      focus: 'اولین شبیه‌سازی کامل با نمره منفی و زمان‌بندی استاندارد',
      isMockExam: true,
      estimatedMinutes: 50,
      tasks: [
        'اجرای آزمون جامع در تب «آزمون» با نمره منفی فعال',
        'ثبت کارنامه و شناسایی ۲ فصل نیازمند تقویت',
      ],
    },
    {
      title: 'تقویت نقطه ضعف اول کارنامه',
      focus: 'مرور آرام درسنامه و غلط‌های ضعیف‌ترین فصل آزمون ۱',
      isReviewDay: true,
      estimatedMinutes: 35,
      tasks: ['مطالعه درسنامه و حل مجدد سوالات ضعیف‌ترین فصل کارنامه'],
    },
    {
      title: 'تقویت نقطه ضعف دوم کارنامه',
      focus: 'مرور آرام درسنامه و غلط‌های دومین فصل ضعیف آزمون ۱',
      isReviewDay: true,
      estimatedMinutes: 35,
      tasks: ['مطالعه درسنامه و حل مجدد سوالات دومین فصل ضعیف کارنامه'],
    },
    {
      title: 'آزمون شبیه‌ساز جامع شماره ۲',
      focus: 'تثبیت سرعت، دقت و مدیریت هوشمندانه نمره منفی',
      isMockExam: true,
      estimatedMinutes: 50,
      tasks: [
        'اجرای آزمون جامع دوم با نمره منفی فعال',
        'بررسی عبور تک‌تک فصل‌ها از کف ۳۵٪ و میانگین کل از ۵۰٪',
      ],
    },
    {
      title: 'مرور اختصاصی فصل‌های ضریب ۴ (اسلامی و مقررات)',
      focus: 'تقویت تضمینی نمره کل با مرور نکات بدون محاسبه',
      chapterId: 'regulations',
      isReviewDay: true,
      estimatedMinutes: 35,
      tasks: [
        'مرور درسنامه بازار سرمایه اسلامی و جدول عقود لازم/جایز',
        'مرور درسنامه مقررات و اعداد کلیدی (۵ سال، ۳۰ روز، ۶۰ روز، ماده ۳۵)',
      ],
    },
    {
      title: 'مرور تمام سوالات غلط و نشان‌دار',
      focus: 'پاکسازی آخرین اشتباهات در بخش مرور غلط‌ها',
      isReviewDay: true,
      estimatedMinutes: 35,
      tasks: ['حل مجدد همه سوالات موجود در صفحه «مرور غلط‌ها و نشان‌شده‌ها»'],
    },
    {
      title: 'آزمون شبیه‌ساز جامع شماره ۳ (آزمون نهایی)',
      focus: 'ثبت کارنامه قبولی قطعی و افزایش اعتمادبه‌نفس',
      isMockExam: true,
      estimatedMinutes: 50,
      tasks: [
        'اجرای آزمون جامع نهایی در شرایط شبیه جلسه اصلی',
        'تحلیل نهایی و اطمینان از آمادگی کامل',
      ],
    },
    {
      title: 'مرور سریع فرمول‌های نشان‌دار و تله‌های تستی',
      focus: 'یادآوری نکات کوچک و نمره‌ساز در ۳۰ دقیقه',
      isReviewDay: true,
      estimatedMinutes: 30,
      tasks: ['مرور بخش «تله تستی» در فرمول‌های نشان‌دار و کلیدی'],
    },
    {
      title: 'تورق ۳۰ ثانیه‌ای هر ۷ فصل',
      focus: 'یک نگاه کلی و آرام به خلاصه تمام ۷ فصل',
      isReviewDay: true,
      estimatedMinutes: 30,
      tasks: ['خواندن باکس «مرور ۳۰ ثانیه‌ای» در انتهای درسنامه هر ۷ فصل'],
    },
    {
      title: 'آمادگی روز آزمون و استراحت کامل',
      focus: 'چک‌لیست مدارک جلسه و حفظ آرامش کامل',
      isReviewDay: true,
      estimatedMinutes: 25,
      tasks: [
        'چاپ کارت ورود به جلسه از test.semedco.ir و آماده‌سازی کارت ملی',
        'بررسی باتری ماشین‌حساب و خواب کافی شب قبل از آزمون',
      ],
    },
  ];

  final13.forEach(pushDay);
  return days;
}

export const STUDY_PLAN_2M: StudyDay[] = buildPlan60Days();
export const STUDY_PLAN_3M: StudyDay[] = buildPlan90Days();

export const STUDY_PLAN: StudyDay[] = STUDY_PLAN_1M;

export function getStudyPlan(duration: StudyPlanDuration): StudyDay[] {
  if (duration === 2) return STUDY_PLAN_2M;
  if (duration === 3) return STUDY_PLAN_3M;
  return STUDY_PLAN_1M;
}
