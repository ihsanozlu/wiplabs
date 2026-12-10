import { syncFromAppStore } from './appStore.js';

// All your apps in one place — edit this file to add/update apps
// version, appIcon, updatedAt and rating are refreshed from the App Store at build time
// (see appStore.js); the values written here are only the fallback if that lookup fails.

export const apps = [
  {
    slug: "trace-order",
    name: "Trace Order",
    tagline: "Simple order tracking & accounting for every business.",
    description:
      "A mobile app built for small businesses to track customer orders, delivery status, and front-end accounting operations. Available in Turkish, English, and Spanish. Built from real family business experience — designed to work for any business, not just one.",
    platform: ["iOS", "Android"],
    status: "live",
    storeLinks: {
      ios: "https://apps.apple.com/tr/app/siparis-takip/id6754329960",
      android: "https://play.google.com/store/apps/details?id=com.ihsanozlu.badeorder",
    },
    appStoreId: "6754329960",
    appIcon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/12/9d/1c/129d1c35-b016-ddc0-6ce8-692917d7b0f1/AppIcon-0-0-1x_U007epad-0-1-85-220.png/100x100bb.jpg",
    languages: ["Turkish", "English", "Spanish"],
    version: "1.16",
    supportEmail: "hello@wiplabs.app",
    hasDataDeletion: false,
    icon: "/icons/trace-order.png",
    note: "",
  },
  {
    slug: "bade-daily-list",
    name: "Bade Daily List",
    tagline: "Create and share daily product lists effortlessly.",
    description:
      "Add products once, then generate and share a fresh daily list in seconds. Built for the daily operational needs of Bade Pastanesi, a family bakery business in Istanbul.",
    platform: ["iOS"],
    status: "live",
    storeLinks: {
      ios: "https://apps.apple.com/tr/app/bade-g%C3%BCnl%C3%BCk-%C3%BCr%C3%BCn-listesi/id6742989209",
      android: "",
    },
    appStoreId: "6742989209",
    appIcon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/19/d5/5e/19d55e6e-a968-84f0-57b8-10fc3aefe242/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/100x100bb.jpg",
    languages: ["English"],
    version: "1.1",
    supportEmail: "hello@wiplabs.app",
    hasDataDeletion: false,
    icon: "/icons/bade-daily-list.png",
    note: "Built for Bade Pastanesi — a real family business tool.",
  },
  {
    slug: 'gratefuly',
    name: 'Gratefuly Journal',
    tagline: 'Private Daily Reflection & Mood Diary',
    description: 'Start each day with gratitude. Gratefuly Journal is a beautiful, private journal that helps you build the habit of noticing the good in your life — in just 2 minutes a day. Every day brings a new writing prompt, mood tracking, streaks, and rich media entries with photos, voice recordings, and videos. Everything stays on your device — no account required, no cloud uploads.',
    platform: ['iOS', 'Android'],
    status: 'live',
    version: '1.6',
    languages: ['English', 'Turkish', 'Spanish'],
    supportEmail: 'hello@wiplabs.app',
    appIcon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b2/b4/1e/b2b41e1c-19d0-9aec-2c70-41e08b03ec5b/AppIcon-0-0-1x_U007epad-0-1-85-220.png/100x100bb.jpg',
    hasDataDeletion: false,
    note: null,
    appStoreId: '6760760312',
    storeLinks: {
      ios: 'https://apps.apple.com/us/app/gratefuly-journal/id6760760312',
      android: 'https://play.google.com/store/apps/details?id=com.ihsanozlu.gratefuly' 
    }
  },
  {
    slug: 'hukukai',
    name: 'HukukAI',
    tagline: 'Türk Hukuku Çalışma Uygulaması',
    description:
      'Hukuk meslekleri sınavlarına yapay zeka destekli hazırlık. Adli Hakimlik ve HMGS başta olmak üzere diğer hukuk meslek sınavları için 5000\'den fazla soru, mevzuat, senaryo modu ve konu analizi içeriyor.',
    platform: ['iOS', 'Android'],
    status: 'live',
    version: '1.7',
    languages: ['Turkish'],
    supportEmail: 'hello@wiplabs.app',
    appIcon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ed/70/ab/ed70ab76-8601-d320-80f5-1072f544749b/AppIcon-0-0-1x_U007epad-0-1-85-220.png/100x100bb.jpg',
    hasDataDeletion: false,
    note: null,
    appStoreId: '6761995890',
    storeLinks: {
      ios: 'https://apps.apple.com/tr/app/hukukai/id6761995890',
      android: 'https://play.google.com/store/apps/details?id=com.hukukai',
    },
  },
  {
    slug: 'opscanary',
    name: 'OpsCanary',
    tagline: 'Stay current. 30 minutes a day. Daily DevOps learning.',
    description: 'Daily DevOps learning with curated articles from official AWS, Azure, GCP, Kubernetes, and Terraform docs — plus scenario-based quizzes and free browser utilities.',
    platform: ['Web'],
    status: 'live',
    version: null,
    languages: ['English'],
    supportEmail: 'hello@wiplabs.app',
    appIcon: '/icons/opscanary.png',
    hasDataDeletion: false,
    note: null,
    appStoreId: null,
    storeLinks: { ios: null, android: null },
    webUrl: 'https://opscanary.com',
    privacyUrl: 'https://opscanary.com/privacy',
    termsUrl: 'https://opscanary.com/terms',
  },
  {
    slug: 'sgeodigital',
    name: 'SGEO Digital',
    tagline: 'Rank on Google. Get cited by AI.',
    description: 'A web design, SEO, and GEO (Generative Engine Optimization) agency helping businesses rank on Google and get cited by AI search engines like ChatGPT and Perplexity. Based in Kayseri, Turkey — serving clients globally.',
    platform: ['Web'],
    status: 'live',
    version: null,
    languages: ['Turkish', 'English'],
    supportEmail: 'hello@wiplabs.app',
    appIcon: '/icons/sgeodigital.svg',
    hasDataDeletion: false,
    note: null,
    appStoreId: null,
    storeLinks: { ios: null, android: null },
    webUrl: 'https://sgeodigital.com',
  },
];

await syncFromAppStore(apps);
