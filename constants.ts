
import { User, Ad, ProductCondition } from './types';

export const USERS: User[] = [
  { id: 'u1', name: 'أحمد الموسى', avatarUrl: 'https://picsum.photos/seed/user1/100/100', governorate: 'دمشق', rating: 4.8, reviews: 25 },
  { id: 'u2', name: 'فاطمة الزهراء', avatarUrl: 'https://picsum.photos/seed/user2/100/100', governorate: 'حلب', rating: 4.5, reviews: 12 },
  { id: 'u3', name: 'خالد العمر', avatarUrl: 'https://picsum.photos/seed/user3/100/100', governorate: 'حمص', rating: 5.0, reviews: 8 },
];

export const ADS: Ad[] = [
  {
    id: 'ad1',
    title: 'هاتف آيفون 13 برو ماكس',
    description: 'استخدام نظيف جداً، سعة 256 جيجابايت، اللون أزرق سييرا. لا يوجد أي خدوش. مع العلبة وكامل الملحقات الأصلية. البطارية 95%.',
    price: 2800000,
    category: 'هواتف',
    images: ['https://picsum.photos/seed/ad1_1/600/400', 'https://picsum.photos/seed/ad1_2/600/400', 'https://picsum.photos/seed/ad1_3/600/400'],
    condition: ProductCondition.LikeNew,
    governorate: 'دمشق',
    seller: USERS[0],
    postedDate: '2024-07-20T10:00:00Z',
  },
  {
    id: 'ad2',
    title: 'سيارة كيا ريو 2018',
    description: 'سيارة بحالة ممتازة، كاملة المواصفات، فتحة سقف، بصمة. قطعت 50,000 كم. خالية من الحوادث. صيانة دورية في الوكالة.',
    price: 95000000,
    category: 'سيارات',
    images: ['https://picsum.photos/seed/ad2_1/600/400', 'https://picsum.photos/seed/ad2_2/600/400'],
    condition: ProductCondition.Used,
    governorate: 'حلب',
    seller: USERS[1],
    postedDate: '2024-07-19T14:30:00Z',
  },
  {
    id: 'ad3',
    title: 'طقم كنبايات مودرن',
    description: 'طقم كنبايات 7 مقاعد، قماش مخملي عالي الجودة، اللون رمادي. بحالة الجديد، استخدام أقل من سنة. سبب البيع: الانتقال إلى منزل جديد.',
    price: 3500000,
    category: 'أثاث',
    images: ['https://picsum.photos/seed/ad3_1/600/400'],
    condition: ProductCondition.LikeNew,
    governorate: 'دمشق',
    seller: USERS[0],
    postedDate: '2024-07-21T09:00:00Z',
  },
  {
    id: 'ad4',
    title: 'لابتوب ديل للألعاب',
    description: 'لابتوب Dell G5 بمعالج Core i7، كرت شاشة RTX 3060، رام 16 جيجا، تخزين 1 تيرابايت SSD. مناسب للألعاب والتصميم.',
    price: 5200000,
    category: 'إلكترونيات',
    images: ['https://picsum.photos/seed/ad4_1/600/400', 'https://picsum.photos/seed/ad4_2/600/400'],
    condition: ProductCondition.Used,
    governorate: 'حمص',
    seller: USERS[2],
    postedDate: '2024-07-18T18:00:00Z',
  },
   {
    id: 'ad5',
    title: 'شاشة سامسونج 4K ذكية 55 بوصة',
    description: 'شاشة ذكية جديدة بالكرتونة، لم تستخدم. موديل 2023. تدعم جميع التطبيقات. ضمان سنة.',
    price: 4100000,
    category: 'إلكترونيات',
    images: ['https://picsum.photos/seed/ad5_1/600/400', 'https://picsum.photos/seed/ad5_2/600/400'],
    condition: ProductCondition.New,
    governorate: 'حلب',
    seller: USERS[1],
    postedDate: '2024-07-21T11:00:00Z',
  },
  {
    id: 'ad6',
    title: 'دراجة هوائية جبلية',
    description: 'دراجة هوائية ماركة Trinx، 21 سرعة، فرامل ديسك. مناسبة للطرق الوعرة والمدينة. بحالة جيدة جداً.',
    price: 900000,
    category: 'رياضة',
    images: ['https://picsum.photos/seed/ad6_1/600/400'],
    condition: ProductCondition.Used,
    governorate: 'دمشق',
    seller: USERS[0],
    postedDate: '2024-07-17T12:00:00Z',
  }
];

export const CATEGORIES = ['هواتف', 'سيارات', 'أثاث', 'إلكترونيات', 'ملابس', 'رياضة', 'عقارات'];
export const GOVERNORATES = ['دمشق', 'ريف دمشق', 'حلب', 'حمص', 'حماة', 'اللاذقية', 'طرطوس', 'السويداء'];
