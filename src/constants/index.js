/*
  AK Man Spa - Domain Model (DDD)
  業務領域資料結構 - 專業男士按摩SPA
*/

// ===== 公司資訊 =====
export const COMPANY_INFO = {
    name: 'AK Man Spa',
    shortName: 'AK',
    website: 'akmanspa.com',
    tagline: '專業 · 放鬆 · 舒壓',
    description: 'AK Man Spa 以專業技巧和細心呵護，幫助您釋放疲勞與壓力，重拾身心平衡。我們的健身運動型按摩師團隊，將為您帶來最優質的放鬆體驗。',
};

// ===== 授權管理員 =====
export const AUTHORIZED_ADMINS = [
    'anting13579@gmail.com', // 請替換為您的管理員 email
];

// ===== Hero =====
export const HERO_CONTENT = {
    title: 'AK Man Spa',
    subtitle: '專業男士按摩 · 頂級放鬆體驗',
    description: '釋放一天的疲憊，享受專屬於您的舒壓時光。我們的專業按摩師將為您量身打造最適合的療程。',
    ctaText: '立即預約',
    ctaSecondary: '了解服務',
};

// ===== 導航 =====
export const NAV_LINKS = [
    { id: 'about', title: '關於我們', href: '#about' },
    { id: 'services', title: '服務項目', href: '#services' },
    { id: 'pricing', title: '價格方案', href: '#pricing' },
    { id: 'team', title: '按摩師團隊', href: '#team' },
    { id: 'contact', title: '預約諮詢', href: '#contact' },
];

// ===== 關於我們 =====
export const ABOUT_CONTENT = {
    title: '關於 AK Man Spa',
    subtitle: '專業技術・極致享受',
    description: 'AK Man Spa 自創立以來，始終秉持「專業、細膩、舒適」的服務理念。我們深知現代人承受的壓力與疲勞，因此以最專業的技術、最舒適的環境，為每位顧客打造個人化的放鬆體驗。無論是商務人士的短暫充電，還是運動愛好者的肌肉放鬆，我們都能滿足您的需求。',
    features: [
        { id: 1, title: '專業團隊', description: '經驗豐富的按摩師', icon: 'Users' },
        { id: 2, title: '頂級環境', description: '私密舒適的空間', icon: 'Sparkles' },
        { id: 3, title: '客製服務', description: '根據需求量身打造', icon: 'Heart' },
    ],
    ctaText: '了解更多',
    ctaHref: '#services',
};

// ===== 服務項目 =====
export const SERVICES = {
    title: '服務項目',
    subtitle: '專業按摩療程',
    items: [
        {
            id: 'deep-pressure',
            icon: 'Hand',
            title: '深層指壓',
            description: '針對肌肉深層進行按壓，有效緩解肌肉緊繃與酸痛，適合長期久坐或運動後放鬆。',
            features: ['穴位按壓', '肌肉放鬆', '促進循環'],
            image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&h=400&fit=crop'
        },
        {
            id: 'oil-massage',
            icon: 'Droplets',
            title: '按摩油壓',
            description: '使用頂級按摩精油，以舒緩的手法滑動按摩全身，帶來極致的放鬆與舒適。',
            features: ['精油芳療', '全身放鬆', '肌膚滋潤'],
            image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop'
        },
        {
            id: 'thai-relaxation',
            icon: 'Leaf',
            title: '泰式放鬆',
            description: '結合傳統泰式按摩技法，透過拉伸和按壓，舒展筋骨，提升身體柔軟度。',
            features: ['拉伸舒展', '關節放鬆', '能量疏通'],
            image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&h=400&fit=crop'
        },
    ],
};

// ===== 價格方案 =====
export const PRICING = {
    title: '價格方案',
    subtitle: '選擇最適合您的療程時間',
    plans: [
        {
            id: 'basic',
            duration: 60,
            durationLabel: '60 分鐘',
            price: 1800,
            priceLabel: 'NT$ 1,800',
            description: '快速舒壓，適合午休或下班後放鬆',
            features: ['專業按摩服務', '熱毛巾服務', '茶水招待'],
            popular: false,
        },
        {
            id: 'standard',
            duration: 90,
            durationLabel: '90 分鐘',
            price: 2500,
            priceLabel: 'NT$ 2,500',
            description: '完整療程，深層放鬆全身肌肉',
            features: ['專業按摩服務', '熱毛巾服務', '茶水招待', '延長護理時間'],
            popular: true,
        },
        {
            id: 'premium',
            duration: 120,
            durationLabel: '120 分鐘',
            price: 3300,
            priceLabel: 'NT$ 3,300',
            description: '極致享受，頂級放鬆體驗',
            features: ['專業按摩服務', '熱毛巾服務', '精緻茶點', '全身深層放鬆', '專屬芳香精油'],
            popular: false,
        },
    ],
};

// ===== 按摩師團隊 =====
export const TEAM = {
    title: '按摩師團隊',
    subtitle: '專業且經驗豐富的技師',
    members: [
        {
            id: 1,
            name: 'Kevin',
            title: '資深按摩師',
            specialty: '深層指壓、運動按摩',
            experience: '8 年經驗',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
        },
        {
            id: 2,
            name: 'Alex',
            title: '首席按摩師',
            specialty: '油壓按摩、芳療',
            experience: '10 年經驗',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
        },
        {
            id: 3,
            name: 'Daniel',
            title: '泰式按摩專家',
            specialty: '泰式按摩、拉伸放鬆',
            experience: '6 年經驗',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop',
        },
    ],
};

// ===== 聯絡資訊 =====
export const CONTACT_INFO = {
    phone: '02-2381-0000',
    phoneDisplay: '02-2381-0000',
    lineId: '@akmanspa',
    lineUrl: 'https://line.me/R/ti/p/@akmanspa',
    email: 'service@akmanspa.com',
    address: '台北市萬華區中華路一段180號',
    mapUrl: 'https://maps.google.com/?q=台北市萬華區中華路一段180號',
    serviceHours: '每日 12:00 - 24:00',
    bookingNote: '建議提前預約，保留您的專屬時段',
};

// ===== 頁尾 =====
export const FOOTER_CONTENT = {
    description: 'AK Man Spa 專業男士按摩，以專業技巧和細心呵護，幫助您釋放疲勞與壓力，重拾身心平衡。',
    copyright: '© 2024 AK Man Spa. All rights reserved.',
    links: [
        { title: '關於我們', href: '#about' },
        { title: '服務項目', href: '#services' },
        { title: '價格方案', href: '#pricing' },
        { title: '預約諮詢', href: '#contact' },
        { title: '隱私權政策', href: '/privacy' },
    ],
};

// ===== 環境照片 =====
export const GALLERY = {
    title: '環境空間',
    subtitle: '舒適私密的放鬆空間',
    images: [
        { id: 1, src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=400&fit=crop', alt: '接待區' },
        { id: 2, src: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=600&h=400&fit=crop', alt: '按摩室' },
        { id: 3, src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop', alt: '療程服務' },
        { id: 4, src: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&h=400&fit=crop', alt: '專業器材' },
    ],
};
