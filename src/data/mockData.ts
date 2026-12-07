export type ScreenId =
  | 'splash'
  | 'home'
  | 'categories'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'profile'
  | 'admin'
  | 'courier';

export type CategoryKey =
  | 'الكل'
  | 'ملابس'
  | 'أحذية'
  | 'كرة القدم'
  | 'أدوات رياضية'
  | 'الإكسسوارات'
  | 'الرياضة المنزلية';

export type ProductVisualType =
  | 'shoe'
  | 'tracksuit'
  | 'ball'
  | 'dumbbells'
  | 'bag'
  | 'yoga'
  | 'tshirt'
  | 'cleats';

export interface Product {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  category: CategoryKey;
  visual: ProductVisualType;
  colors: string[];
  sizes: string[];
  hasDiscount?: boolean;
  featuredOffer?: boolean;
  description: string;
  features: string[];
  returnPolicy: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  fee: number;
}

export interface ExchangeCompany {
  id: string;
  name: string;
  accountHint: string;
}

export interface AdminOrder {
  id: string;
  customer: string;
  zone: string;
  total: number;
  payment: string;
  status: 'جديد' | 'قيد التجهيز' | 'خرج للتوصيل' | 'مكتمل';
  time: string;
}

/* Exact 2x3 grid order from template Screen 3 (RTL: right-to-left) */
export const CATEGORIES_GRID: {
  key: CategoryKey;
  label: string;
  visual: ProductVisualType;
}[] = [
  { key: 'أحذية', label: 'الأحذية', visual: 'shoe' },
  { key: 'ملابس', label: 'الملابس', visual: 'tracksuit' },
  { key: 'أدوات رياضية', label: 'أدوات رياضية', visual: 'dumbbells' },
  { key: 'كرة القدم', label: 'كرة القدم', visual: 'ball' },
  { key: 'الرياضة المنزلية', label: 'الرياضة المنزلية', visual: 'yoga' },
  { key: 'الإكسسوارات', label: 'الإكسسوارات', visual: 'bag' },
];

/* Exact 2x3 quick categories order from template Screen 2 (RTL: right-to-left) */
export const HOME_QUICK_CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'كرة القدم', label: 'كرة القدم' },
  { key: 'أحذية', label: 'الأحذية' },
  { key: 'ملابس', label: 'ملابس' },
  { key: 'الكل', label: 'الكل' },
  { key: 'الإكسسوارات', label: 'الإكسسوارات' },
  { key: 'أدوات رياضية', label: 'أدوات رياضية' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-tracksuit',
    title: 'طقم رياضي رجالي',
    price: 12000,
    rating: 4.8,
    reviewsCount: 19,
    category: 'ملابس',
    visual: 'tshirt',
    colors: ['#141414', '#374151', '#1E3A8A'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    hasDiscount: true,
    featuredOffer: true,
    description:
      'طقم رياضي متكامل بخامة بوليستر مرنة سريعة الجفاف، مناسب للتمارين اليومية والمباريات في أجواء حضرموت.',
    features: [
      'خامة مريحة طاردة للعرق وقابلة للتمدد',
      'خياطة رياضية متينة وتفاصيل أنيقة',
      'مناسب للجري والتمارين اليومية',
    ],
    returnPolicy: 'استبدال فوري خلال 7 أيام داخل المكلا وضواحيها.',
  },
  {
    id: 'prod-shoe',
    title: 'حذاء رياضي للجري',
    price: 18000,
    rating: 4.9,
    reviewsCount: 24,
    category: 'أحذية',
    visual: 'shoe',
    colors: ['#141414', '#1E3A8A', '#9CA3AF', '#DC2626'],
    sizes: ['41', '42', '43', '44', '45', '46'],
    hasDiscount: true,
    featuredOffer: true,
    description:
      'حذاء رياضي خفيف الوزن مصمم للجري والمشي اليومي بنعل مرن يمتص الصدمات وشبك علوي يسمح بتهوية القدم.',
    features: [
      'نعل أوسط فوم عالي المرونة لراحة طوال اليوم',
      'نسيج شبكي مسامي مقاوم للتعرق',
      'أرضية مطاطية مانعة للانزلاق',
    ],
    returnPolicy:
      'يمكنك استبدال المقاس أو إرجاع المنتج خلال 7 أيام من الاستلام بشرط بقاء العبوة الأصلية.',
  },
  {
    id: 'prod-ball',
    title: 'كرة قدم',
    price: 9500,
    rating: 4.9,
    reviewsCount: 31,
    category: 'كرة القدم',
    visual: 'ball',
    colors: ['#141414', '#F9DF0B'],
    sizes: ['مقاس 5', 'مقاس 4'],
    hasDiscount: false,
    description:
      'كرة قدم احترافية مقاس 5 بخياطة متينة وضغط هواء متوازن، مثالية للملاعب العشبية والترابية.',
    features: [
      'طبقة خارجية PU مقاومة للاحتكاك والرطوبة',
      'احتفاظ مثالي بالهواء وثبات في المسار',
      'مناسبة للمباريات والتدريبات اليومية',
    ],
    returnPolicy: 'ضمان ضد عيوب التصنيع لمدة 14 يوماً.',
  },
  {
    id: 'prod-jacket',
    title: 'جاكيت رياضي للتدريب',
    price: 14500,
    rating: 4.8,
    reviewsCount: 15,
    category: 'ملابس',
    visual: 'tracksuit',
    colors: ['#141414', '#374151'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    hasDiscount: true,
    description:
      'جاكيت رياضي بسحاب كامل مصمم للإحماء والتمارين المسائية بخامة خفيفة ومريحة.',
    features: [
      'سحاب أمامي متين مع ياقة رياضية مرتفعة',
      'جيوب جانبية عملية بسحاب',
    ],
    returnPolicy: 'استبدال خلال 7 أيام.',
  },
  {
    id: 'prod-dumbbells',
    title: 'طقم دمبل سداسي 10 كجم',
    price: 22500,
    rating: 4.8,
    reviewsCount: 14,
    category: 'أدوات رياضية',
    visual: 'dumbbells',
    colors: ['#141414'],
    sizes: ['5 كجم × 2', '10 كجم × 2'],
    hasDiscount: true,
    description:
      'زوج دمبل سداسي مغطى بالمطاط لمنع التلف والانزلاق، مثالي لتمارين القوة في المنزل أو النادي.',
    features: [
      'تصميم سداسي يمنع التدحرج على الأرضية',
      'مقبض فولاذي محزز لثبات قبضة اليد',
    ],
    returnPolicy: 'ضمان استبدال لمدة 7 أيام.',
  },
  {
    id: 'prod-bag',
    title: 'حقيبة رياضية احترافية',
    price: 14000,
    rating: 4.7,
    reviewsCount: 16,
    category: 'الإكسسوارات',
    visual: 'bag',
    colors: ['#141414', '#374151'],
    sizes: ['وسط 40 لتر', 'كبير 55 لتر'],
    hasDiscount: false,
    description:
      'حقيبة جيم وسفر واسعة مع قسم منفصل للأحذية وجيب جانبي مقاوم للماء.',
    features: [
      'قماش مقاوم للماء والتمزق',
      'حزام كتف مبطن وقابل للتعديل',
    ],
    returnPolicy: 'ضمان استبدال لمدة 7 أيام.',
  },
  {
    id: 'prod-yoga',
    title: 'مجموعة الرياضة المنزلية',
    price: 8500,
    rating: 4.7,
    reviewsCount: 11,
    category: 'الرياضة المنزلية',
    visual: 'yoga',
    colors: ['#4F46E5', '#141414'],
    sizes: ['قياسي 183×61 سم'],
    hasDiscount: true,
    description:
      'بساط تمارين سميك مانع للانزلاق مع سماعات رياضية لاسلكية للياقة المنزلية المتكاملة.',
    features: [
      'سماكة 10 ملم لحماية المفاصل والركبتين',
      'سهل الطي والحمل مع حزام مرفق',
    ],
    returnPolicy: 'ضمان استبدال لمدة 7 أيام.',
  },
  {
    id: 'prod-cleats',
    title: 'حذاء كرة قدم عشب صناعي',
    price: 21000,
    rating: 4.9,
    reviewsCount: 28,
    category: 'كرة القدم',
    visual: 'cleats',
    colors: ['#141414', '#F9DF0B'],
    sizes: ['40', '41', '42', '43', '44'],
    hasDiscount: true,
    description:
      'حذاء كرة قدم مزود ببروزات أرضية تمنحك تسارعاً وثباتاً مثالياً على ملاعب العشب الصناعي.',
    features: [
      'تحكم أدق بالكرة بفضل السطح المموج',
      'ثبات كاحل ممتاز وتخفيف للضغط',
    ],
    returnPolicy: 'استبدال المقاس خلال 7 أيام.',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    productId: 'prod-shoe',
    quantity: 1,
    selectedColor: '#141414',
    selectedSize: '42',
  },
  {
    productId: 'prod-tracksuit',
    quantity: 1,
    selectedColor: '#141414',
    selectedSize: 'L',
  },
  {
    productId: 'prod-ball',
    quantity: 1,
    selectedColor: '#141414',
    selectedSize: 'مقاس 5',
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'mukalla', name: 'المكلا', fee: 1000 },
  { id: 'fuwah', name: 'فوة', fee: 1200 },
  { id: 'shihr', name: 'الشحر', fee: 2500 },
  { id: 'seiyun', name: 'سيئون', fee: 3500 },
  { id: 'tarim', name: 'تريم', fee: 4000 },
];

export const EXCHANGE_COMPANIES: ExchangeCompany[] = [
  { id: 'kuraimi', name: 'الكريمي', accountHint: 'حساب الشماسي الرياضي - 304482190' },
  { id: 'omqi', name: 'العمقي', accountHint: 'الشماسي للملابس الرياضية - المكلا' },
  { id: 'busairi', name: 'البسيري', accountHint: 'حوالة مباشرة باسم متجر الشماسي' },
  { id: 'najm', name: 'النجم', accountHint: 'رقم المحل المعتمد: 777123456' },
];

export const INITIAL_ADMIN_ORDERS: AdminOrder[] = [
  {
    id: '#4587',
    customer: 'أحمد محمد سالم',
    zone: 'المكلا - حي السلام',
    total: 40500,
    payment: 'الكريمي',
    status: 'خرج للتوصيل',
    time: '10:30 ص',
  },
  {
    id: '#4586',
    customer: 'سالم عوض باوزير',
    zone: 'فوة - الإنشاءات',
    total: 24200,
    payment: 'عند الاستلام',
    status: 'قيد التجهيز',
    time: '09:50 ص',
  },
  {
    id: '#4585',
    customer: 'عمر خالد بن محفوظ',
    zone: 'الشحر - وسط المدينة',
    total: 33500,
    payment: 'العمقي',
    status: 'جديد',
    time: '09:15 ص',
  },
  {
    id: '#4584',
    customer: 'فيصل سعيد الكثيري',
    zone: 'المكلا - الديس',
    total: 19000,
    payment: 'عند الاستلام',
    status: 'مكتمل',
    time: 'أمس',
  },
];

export function formatYER(amount: number): string {
  return `${amount.toLocaleString('en-US')} ر.ي`;
}
