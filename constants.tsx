
import { SlideType, Slide, AppTheme } from './types';

export const INITIAL_CHART_DATA = [
  { label: 'يناير', value: 400 },
  { label: 'فبراير', value: 300 },
  { label: 'مارس', value: 600 },
  { label: 'أبريل', value: 800 },
  { label: 'مايو', value: 500 },
  { label: 'يونيو', value: 900 },
];

export const INITIAL_SLIDES: Slide[] = [
  {
    id: '1',
    type: SlideType.INTRO,
    title: 'الركائز الاستراتيجية للتحول الرقمي',
    subtitle: 'تحليل البيانات والنمو الاقتصادي',
    description: 'نظرة شاملة على كيفية تحويل البيانات إلى قرارات استراتيجية فعالة.',
    buttonText: 'ابدأ الرحلة'
  },
  {
    id: '2',
    type: SlideType.CHART,
    title: 'تطور أداء الأصول',
    subtitle: 'مؤشرات الربع الأول لعام 2024',
    chartData: INITIAL_CHART_DATA
  },
  {
    id: '3',
    type: SlideType.STEPS,
    title: 'خطوات النجاح الاستثماري',
    subtitle: 'منهجية رادار المستثمر',
    points: [
      'تحليل السوق بعمق',
      'توزيع الأصول الذكي',
      'إدارة المخاطر الوقائية',
      'المتابعة الدورية للأداء'
    ]
  }
];

export const THEMES: AppTheme[] = [
  {
    id: 'investor-classic',
    name: 'ثيم المستثمر',
    primary: '#3b82f6',
    secondary: '#1e3a8a',
    accent: '#fbbf24',
    background: 'linear-gradient(135deg, #0f172a 0%, #312e81 50%, #1e1b4b 100%)',
    textColor: '#ffffff',
    footerBg: 'rgba(30, 64, 175, 0.2)',
    footerTextRight: '#ffffff',
    footerTextLeft: '#fbbf24'
  },
  {
    id: 'midnight-aurora',
    name: 'فجر منتصف الليل',
    primary: '#0ea5e9',
    secondary: '#1e40af',
    accent: '#f472b6',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
    textColor: '#ffffff',
    footerBg: 'rgba(15, 23, 42, 0.4)',
    footerTextRight: '#ffffff',
    footerTextLeft: '#0ea5e9'
  },
  {
    id: 'sunset-blaze',
    name: 'غروب ملتهب',
    primary: '#fbbf24',
    secondary: '#ea580c',
    accent: '#fef08a',
    background: 'linear-gradient(135deg, #9a3412 0%, #7c2d12 50%, #431407 100%)',
    textColor: '#ffffff',
    footerBg: 'rgba(234, 88, 12, 0.15)',
    footerTextRight: '#ffffff',
    footerTextLeft: '#fbbf24'
  },
  {
    id: 'emerald-dream',
    name: 'حلم الزمرد',
    primary: '#34d399',
    secondary: '#059669',
    accent: '#a7f3d0',
    background: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #022c22 100%)',
    textColor: '#ffffff',
    footerBg: 'rgba(16, 185, 129, 0.15)',
    footerTextRight: '#ffffff',
    footerTextLeft: '#34d399'
  },
  {
    id: 'royal-purple',
    name: 'أرجواني ملكي',
    primary: '#c084fc',
    secondary: '#7c3aed',
    accent: '#f3e8ff',
    background: 'linear-gradient(135deg, #4c1d95 0%, #5b21b6 50%, #2e1065 100%)',
    textColor: '#ffffff',
    footerBg: 'rgba(168, 85, 247, 0.15)',
    footerTextRight: '#ffffff',
    footerTextLeft: '#c084fc'
  },
  {
    id: 'silk-white',
    name: 'الحرير الأبيض',
    primary: '#2563eb',
    secondary: '#64748b',
    accent: '#3b82f6',
    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
    textColor: '#0f172a',
    footerBg: 'rgba(255, 255, 255, 0.8)',
    footerTextRight: '#1e293b',
    footerTextLeft: '#2563eb'
  }
];
