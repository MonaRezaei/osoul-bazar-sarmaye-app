import type { MaterialIconName } from '@/components/ui/app-icon';

export type CategoryId = 'osoul' | 'options';

export interface LearningCategory {
  id: CategoryId;
  title: string;
  subtitle: string;
  badge: string;
  route: '/osoul' | '/options';
  icon: MaterialIconName;
  accentColor: string;
  highlights: string[];
  ctaLabel: string;
}

export const LEARNING_CATEGORIES: LearningCategory[] = [
  {
    id: 'osoul',
    title: 'آمادگی آزمون اصول بازار سرمایه',
    subtitle: 'دوره کامل ۷ سرفصل رسمی سازمان بورس با درسنامه کوتاه، ۱۴۰ تست تشریحی، ۲۴ فرمول و شبیه‌ساز آزمون',
    badge: '۷ فصل + شبیه‌ساز',
    route: '/osoul',
    icon: 'school',
    accentColor: '#065F46',
    highlights: ['۷ درسنامه کوتاه و روان', '۱۴۰ سوال با پاسخ تشریحی', 'برنامه ۱، ۲ و ۳ ماهه'],
    ctaLabel: 'ورود به بخش آزمون اصول',
  },
  {
    id: 'options',
    title: 'آموزش آپشن سهام و آپشن کالایی',
    subtitle: 'آموزش جامع و روان اختیار معامله سهام، سکه طلا و کالاها همراه با پادکست صوتی فارسی آفلاین و آزمونک',
    badge: 'پادکست آفلاین',
    route: '/options',
    icon: 'headphones',
    accentColor: '#1D4ED8',
    highlights: ['۸ اپیزود درسنامه روان', 'پادکست صوتی آفلاین', '۱۶ تمرین تشریحی'],
    ctaLabel: 'ورود به آموزش آپشن و پادکست',
  },
];
