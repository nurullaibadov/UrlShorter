import React, { createContext, useContext, useState, useCallback } from "react";

type Language = "en" | "az";

const translations = {
  en: {
    // Header
    home: "Home",
    features: "Features",
    pricing: "Pricing",
    login: "Log In",
    register: "Sign Up",
    dashboard: "Dashboard",
    admin: "Admin",
    
    // Hero
    heroTitle: "Shorten Your Links,",
    heroTitleAccent: "Amplify Your Reach",
    heroSubtitle: "Transform long, ugly URLs into clean, trackable short links. Powerful analytics, custom domains, and blazing-fast redirects.",
    pasteUrl: "Paste your long URL here...",
    shortenBtn: "Shorten",
    
    // Features
    featuresTitle: "Everything You Need",
    featuresSubtitle: "Powerful tools to manage, track, and optimize your links",
    featureFast: "Lightning Fast",
    featureFastDesc: "Our links redirect in milliseconds with a global CDN infrastructure.",
    featureAnalytics: "Detailed Analytics",
    featureAnalyticsDesc: "Track clicks, locations, devices, and referrers in real-time.",
    featureCustom: "Custom Aliases",
    featureCustomDesc: "Create memorable branded short links with custom slugs.",
    featureSecure: "Secure & Reliable",
    featureSecureDesc: "Enterprise-grade security with 99.9% uptime guarantee.",
    featureApi: "API Access",
    featureApiDesc: "Integrate URL shortening into your apps with our REST API.",
    featureQr: "QR Codes",
    featureQrDesc: "Generate beautiful QR codes for every shortened link.",
    
    // Stats
    statsLinks: "Links Created",
    statsClicks: "Total Clicks",
    statsUsers: "Active Users",
    statsUptime: "Uptime",
    
    // Auth
    loginTitle: "Welcome Back",
    loginSubtitle: "Sign in to your account",
    registerTitle: "Create Account",
    registerSubtitle: "Start shortening links today",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm Password",
    fullName: "Full Name",
    forgotPassword: "Forgot password?",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    
    // Dashboard
    dashboardTitle: "Your Links",
    dashboardSubtitle: "Manage and track your shortened URLs",
    createNew: "Create New Link",
    totalLinks: "Total Links",
    totalClicks: "Total Clicks",
    activeLinks: "Active Links",
    
    // Admin
    adminTitle: "Admin Panel",
    adminSubtitle: "Manage users and system settings",
    allUsers: "All Users",
    allLinks: "All Links",
    systemSettings: "System Settings",
    
    // Footer
    footerDesc: "The most powerful URL shortener for modern teams.",
    product: "Product",
    company: "Company",
    about: "About",
    blog: "Blog",
    careers: "Careers",
    contact: "Contact",
    legal: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    
    // Common
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    language: "Language",
    copy: "Copy",
    copied: "Copied!",
    delete: "Delete",
    edit: "Edit",
    save: "Save",
    cancel: "Cancel",
    search: "Search...",
    loading: "Loading...",
    noResults: "No results found",
    actions: "Actions",
    status: "Status",
    date: "Date",
    clicks: "Clicks",
    originalUrl: "Original URL",
    shortUrl: "Short URL",
    active: "Active",
    inactive: "Inactive",
  },
  az: {
    home: "Ana Səhifə",
    features: "Xüsusiyyətlər",
    pricing: "Qiymətlər",
    login: "Daxil ol",
    register: "Qeydiyyat",
    dashboard: "İdarə Paneli",
    admin: "Admin",
    
    heroTitle: "Linklərinizi Qısaldın,",
    heroTitleAccent: "Əhatənizi Artırın",
    heroSubtitle: "Uzun URL-ləri təmiz, izlənilə bilən qısa linklərə çevirin. Güclü analitika, xüsusi domenlər və sürətli yönləndirmələr.",
    pasteUrl: "Uzun URL-nizi bura yapışdırın...",
    shortenBtn: "Qısalt",
    
    featuresTitle: "Lazım Olan Hər Şey",
    featuresSubtitle: "Linklərinizi idarə etmək, izləmək və optimallaşdırmaq üçün güclü alətlər",
    featureFast: "Çox Sürətli",
    featureFastDesc: "Linklərimiz qlobal CDN infrastrukturu ilə millisaniyələrdə yönləndirir.",
    featureAnalytics: "Ətraflı Analitika",
    featureAnalyticsDesc: "Kliklər, yerlər, cihazlar və istinadları real vaxtda izləyin.",
    featureCustom: "Xüsusi Adlar",
    featureCustomDesc: "Xüsusi slug-larla yaddaqalan brendli qısa linklər yaradın.",
    featureSecure: "Təhlükəsiz & Etibarlı",
    featureSecureDesc: "99.9% iş vaxtı zəmanəti ilə müəssisə səviyyəsində təhlükəsizlik.",
    featureApi: "API Girişi",
    featureApiDesc: "REST API ilə URL qısaltmanı tətbiqlərinizə inteqrasiya edin.",
    featureQr: "QR Kodlar",
    featureQrDesc: "Hər qısaldılmış link üçün gözəl QR kodlar yaradın.",
    
    statsLinks: "Yaradılmış Linklər",
    statsClicks: "Ümumi Kliklər",
    statsUsers: "Aktiv İstifadəçilər",
    statsUptime: "İş Vaxtı",
    
    loginTitle: "Xoş Gəldiniz",
    loginSubtitle: "Hesabınıza daxil olun",
    registerTitle: "Hesab Yaradın",
    registerSubtitle: "Bu gün linkləri qısaltmağa başlayın",
    email: "E-poçt",
    password: "Şifrə",
    confirmPassword: "Şifrəni Təsdiqlə",
    fullName: "Tam Ad",
    forgotPassword: "Şifrəni unutmusunuz?",
    noAccount: "Hesabınız yoxdur?",
    hasAccount: "Artıq hesabınız var?",
    
    dashboardTitle: "Linkləriniz",
    dashboardSubtitle: "Qısaldılmış URL-lərinizi idarə edin və izləyin",
    createNew: "Yeni Link Yarat",
    totalLinks: "Ümumi Linklər",
    totalClicks: "Ümumi Kliklər",
    activeLinks: "Aktiv Linklər",
    
    adminTitle: "Admin Panel",
    adminSubtitle: "İstifadəçiləri və sistem parametrlərini idarə edin",
    allUsers: "Bütün İstifadəçilər",
    allLinks: "Bütün Linklər",
    systemSettings: "Sistem Parametrləri",
    
    footerDesc: "Müasir komandalar üçün ən güclü URL qısaldıcı.",
    product: "Məhsul",
    company: "Şirkət",
    about: "Haqqında",
    blog: "Bloq",
    careers: "Karyera",
    contact: "Əlaqə",
    legal: "Hüquqi",
    privacy: "Məxfilik",
    terms: "Şərtlər",
    
    darkMode: "Qaranlıq Rejim",
    lightMode: "İşıqlı Rejim",
    language: "Dil",
    copy: "Kopyala",
    copied: "Kopyalandı!",
    delete: "Sil",
    edit: "Redaktə",
    save: "Saxla",
    cancel: "Ləğv et",
    search: "Axtar...",
    loading: "Yüklənir...",
    noResults: "Nəticə tapılmadı",
    actions: "Əməliyyatlar",
    status: "Status",
    date: "Tarix",
    clicks: "Kliklər",
    originalUrl: "Orijinal URL",
    shortUrl: "Qısa URL",
    active: "Aktiv",
    inactive: "Deaktiv",
  },
};

type TranslationKey = keyof typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = useCallback(
    (key: TranslationKey) => translations[language][key] || key,
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
