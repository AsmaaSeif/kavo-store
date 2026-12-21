// ============================================================================
// Kavo Sneakers Store - Main Client Script (js/script.js)
// ============================================================================

// 1. SUPABASE CONFIGURATION
const SUPABASE_URL = 'https://zfldkwvecauzhsijenkn.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_cUgHXBxZJHzoyg7iJPuqNw_c_zwQPvS';
const KAVO_WHATSAPP_NUMBER = '201150370012';

const supabaseClient = (window.supabase && SUPABASE_URL.startsWith('http'))
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

// Enforce English (Latin) digits (0-9) across displayed numbers
function toEnglishDigits(value) {
  return String(value ?? '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776));
}

function formatEnNumber(num) {
  const cleanNum = Number(num) || 0;
  return toEnglishDigits(cleanNum.toLocaleString('en-US'));
}

// Inline SVG fallback generator for cards & hero showcase
function createSneakerSvgDataUri(title, bgColor, accentColor) {
  const safeTitle = String(title || 'KAVO').replace(/[<>&"]/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
      <rect width="800" height="560" rx="36" fill="${bgColor || '#F6F4EB'}"/>
      <circle cx="650" cy="110" r="140" fill="${accentColor || '#234224'}" opacity="0.08"/>
      <path d="M 160 355 C 210 345, 255 300, 305 245 C 335 215, 375 235, 420 275 C 470 315, 555 315, 625 320 C 652 322, 665 342, 660 368 L 155 375 Z" fill="${accentColor || '#234224'}" opacity="0.92"/>
      <rect x="150" y="368" width="515" height="28" rx="14" fill="#FFFFFF" stroke="${accentColor || '#234224'}" stroke-width="4"/>
      <text x="400" y="452" text-anchor="middle" fill="${accentColor || '#234224'}" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="2">${safeTitle}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// 2. SHIPPING RATES BY GOVERNORATE (EGP)
const SHIPPING_RATES = {
  'الإسكندرية / Alexandria': 65,
  'القاهرة / Cairo': 85,
  'الجيزة / Giza': 85,
  'الأطراف (أطراف القاهرة والجيزة، العجمي، أطراف الإسكندرية) / Outskirts': 90,
  'الدقهلية / Dakahlia': 110,
  'القليوبية / Qalyubia': 110,
  'الشرقية / Sharqia': 110,
  'الغربية / Gharbia': 110,
  'المنوفية / Monufia': 110,
  'البحيرة / Beheira': 110,
  'كفر الشيخ / Kafr El Sheikh': 110,
  'دمياط / Damietta': 110,
  'بورسعيد / Port Said': 110,
  'الإسماعيلية / Ismailia': 110,
  'السويس / Suez': 110,
  'الفيوم / Fayoum': 120,
  'بني سويف / Beni Suef': 120,
  'المنيا / Minya': 120,
  'أسيوط / Assiut': 120,
  'سوهاج / Sohag': 120,
  'قنا / Qena': 120,
  'الأقصر / Luxor': 120,
  'أسوان / Aswan': 120,
  'الوادي الجديد / New Valley': 130,
  'البحر الأحمر / Red Sea': 130,
  'مطروح / Matrouh': 135,
  'شمال سيناء / North Sinai': 150,
  'جنوب سيناء / South Sinai': 150
};

// 3. FALLBACK CATALOG
let SNEAKERS = [
  {
    id: 'kavo-01',
    category: 'classic',
    nameAr: 'Samba Silver',
    nameEn: 'Samba Silver',
    descAr: 'فضي',
    descEn: 'Silver',
    price: 800,
    oldPrice: 1050,
    badgeAr: 'الأكثر مبيعاً',
    badgeEn: 'Best Seller',
    stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
    sizes: [37, 38, 39, 40, 41],
    image: createSneakerSvgDataUri('SAMBA SILVER', '#F6F4EB', '#234224')
  }
];

// 4. TRANSLATIONS
const TRANSLATIONS = {
  ar: {
    announcement: 'توصيل سريع لجميع أنحاء مصر | تسوّق الآن',
    langBtn: 'English',
    navCollection: 'الكولكشن',
    navFeatures: 'لماذا تختارنا؟',
    navContact: 'تواصل معنا',
    cartBtn: 'السلة',
    heroTitleLine1: 'تألّق في كل خطوة',
    heroSubtitle: 'تصميمات عصرية تجمع بين الراحة الفائقة والخامات المختارة بعناية لكل خطوة في يومك.',
    heroCtaPrimary: 'تسوق الكوتشيات الآن',
    currency: 'ج.م',
    catalogEyebrow: 'تشكيلة الكوتشيات',
    catalogTitle: 'اختر استايلك المفضل',
    searchPlaceholder: 'ابحث عن كوتشي...',
    sortAllSneakers: 'كل السنيكرز',
    sortPriceAsc: 'سعر أقل',
    sortPriceDesc: 'سعر أعلى',
    sortBestSeller: 'أكثر مبيعاً',
    catAll: 'كل الكوتشيات',
    catCasual: 'كاجوال يومي',
    catClassic: 'كلاسيك',
    catLimited: 'إصدار محدود',
    noResultsTitle: 'لم نجد كوتشيات مطابقة لبحثك',
    noResultsDesc: 'جرب البحث بكلمة أخرى أو تصفح كل الموديلات',
    resetFiltersBtn: 'عرض الكل',
    selectSizeQuick: 'Select Size',
    soldOutBadge: 'نفدت الكمية',
    unavailableBtn: 'غير متوفر',
    featuresSub: 'نحن متخصصون في الكوتشيات فقط لنضمن لك أفضل خامة وأريح نعل.',
    feat1Title: 'توصيل حتى باب المنزل',
    feat1Desc: 'اطلب أونلاين في ثوانٍ واستلم كوتشيك حتى باب المنزل.',
    feat2Title: 'معاينة واستبدال المقاس',
    feat2Desc: 'عاين الكوتشي عند الاستلام، ولو احتجت مقاس مختلف نبدّله بسهولة.',
    feat3Title: 'خامات وتخصص 100%',
    feat3Desc: 'نعل مريح وخامات مناسبة للمشي الطويل والجري والاستخدام اليومي.',
    contactEyebrow: 'يسعدنا تواصلك',
    contactTitle: 'تواصل معنا',
    contactSubtitle: 'عندك استفسار عن المقاسات أو توفر الموديلات أو طلبك؟ تواصل مع فريق Kavo مباشرة على واتساب.',
    contactWhatsappBtn: 'تواصل عبر واتساب',
    allRights: 'جميع الحقوق محفوظة.',
    selectSizeLabel: 'Select Size',
    pleaseSelectSize: 'يرجى اختيار المقاس المتاح أولاً',
    addToCartBtn: 'أضف إلى السلة',
    drawerCartTitle: 'سلة المشتريات',
    drawerCheckoutTitle: 'إتمام الطلب',
    emptyCartTitle: 'سلتك فارغة حالياً',
    emptyCartSub: 'اكتشف أحدث موديلات الكوتشيات وأضف ما يناسبك',
    browseSneakersBtn: 'تصفح الكوتشيات',
    backToCartBtn: 'الرجوع للسلة',
    fullNameLabel: 'الاسم بالكامل *',
    phoneLabel: 'رقم الموبايل (واتساب / اتصال) *',
    emailRequiredLabel: 'البريد الإلكتروني للعميل *',
    govLabel: 'المحافظة / المنطقة *',
    chooseGovPlaceholder: 'اختر المحافظة / المنطقة...',
    addressLabel: 'العنوان بالتفصيل (المنطقة، الشارع، رقم العمارة) *',
    notesLabel: 'ملاحظات إضافية (اختياري)',
    confirmOrderBtn: 'Confirm',
    subtotalLabel: 'المجموع الفرعي:',
    shippingLabel: 'مصاريف الشحن:',
    freeShipping: 'مجاني',
    totalLabel: 'الإجمالي:',
    proceedToCheckoutBtn: 'إتمام الطلب',
    addedToast: 'تمت إضافة الكوتشي إلى السلة!',
    maxStockToast: 'عذراً، هذه أقصى كمية متاحة في المخزون لهذا المقاس!',
    invalidPhoneToast: 'الرقم غير صحيح: أدخل 11 رقماً يبدأ بـ 010 أو 011 أو 012 أو 015',
    invalidNameToast: 'يرجى إدخال الاسم بحروف إنجليزية فقط',
    invalidEmailToast: 'يرجى إدخال بريد إلكتروني صحيح بحروف إنجليزية فقط',
    orderDoneToast: 'الأوردر تحت التنفيذ وسوف يتم التواصل معك على الواتساب لإتمام الأوردر',
    sizeWord: 'مقاس'
  },
  en: {
    announcement: 'FAST DELIVERY ACROSS EGYPT | SHOP KAVO',
    langBtn: 'العربية',
    navCollection: 'Collection',
    navFeatures: 'Why Kavo?',
    navContact: 'Contact Us',
    cartBtn: 'Cart',
    heroTitleLine1: 'STEP IN STYLE',
    heroSubtitle: 'Modern sneakers engineered for all-day comfort and standout street style.',
    heroCtaPrimary: 'Shop Sneakers Now',
    currency: 'EGP',
    catalogEyebrow: 'Sneakers Catalog',
    catalogTitle: 'Find Your Perfect Pair',
    searchPlaceholder: 'Search sneakers...',
    sortAllSneakers: 'All Sneakers',
    sortPriceAsc: 'Low Price',
    sortPriceDesc: 'High Price',
    sortBestSeller: 'Best Seller',
    catAll: 'All Sneakers',
    catCasual: 'Casual',
    catClassic: 'Classic',
    catLimited: 'Limited Drop',
    noResultsTitle: 'No sneakers matched your search',
    noResultsDesc: 'Try another keyword or browse all available sneakers.',
    resetFiltersBtn: 'Show All',
    selectSizeQuick: 'Select Size',
    soldOutBadge: 'Sold Out',
    unavailableBtn: 'Unavailable',
    featuresSub: 'We focus 100% on sneakers to deliver superior comfort and hassle-free ordering.',
    feat1Title: 'Doorstep Delivery',
    feat1Desc: 'Place your order online in seconds and receive your sneakers straight to your doorstep.',
    feat2Title: 'Inspect & Easy Size Exchange',
    feat2Desc: 'Check your sneakers upon delivery. Need a different size? We swap it quickly.',
    feat3Title: '100% Sneakers Specialists',
    feat3Desc: 'Ergonomic cushioned soles and breathable uppers crafted for daily wear.',
    contactEyebrow: 'Get In Touch',
    contactTitle: 'Contact Us',
    contactSubtitle: 'Have a question about sizes, availability, or your order? Chat directly with Kavo on WhatsApp.',
    contactWhatsappBtn: 'Chat on WhatsApp',
    allRights: 'All rights reserved.',
    selectSizeLabel: 'Select Size',
    pleaseSelectSize: 'Please choose an available size first',
    addToCartBtn: 'Add to Cart',
    drawerCartTitle: 'Shopping Cart',
    drawerCheckoutTitle: 'Checkout',
    emptyCartTitle: 'Your cart is empty',
    emptyCartSub: 'Explore our latest sneakers collection and pick your pair.',
    browseSneakersBtn: 'Browse Sneakers',
    backToCartBtn: 'Back to Cart',
    fullNameLabel: 'Full Name *',
    phoneLabel: 'Mobile Number (WhatsApp / Call) *',
    emailRequiredLabel: 'Customer Email *',
    govLabel: 'Governorate / Area *',
    chooseGovPlaceholder: 'Choose Governorate / Area...',
    addressLabel: 'Detailed Address (Area, Street, Building) *',
    notesLabel: 'Delivery Notes (Optional)',
    confirmOrderBtn: 'Confirm',
    subtotalLabel: 'Subtotal:',
    shippingLabel: 'Shipping Fee:',
    freeShipping: 'FREE',
    totalLabel: 'Total:',
    proceedToCheckoutBtn: 'Proceed to Checkout',
    addedToast: 'Sneaker added to your cart!',
    maxStockToast: 'Sorry, maximum available stock reached for this size!',
    invalidPhoneToast: 'Invalid number: enter 11 digits starting with 010, 011, 012, or 015',
    invalidNameToast: 'Please enter the full name in English letters only',
    invalidEmailToast: 'Please enter a valid email address in English letters only',
    orderDoneToast: 'Your order is in progress and you will be contacted on WhatsApp to complete the order',
    sizeWord: 'Size'
  }
};

// 5. STATE
let currentLang = 'en';
let selectedCategory = 'all';
let cart = JSON.parse(localStorage.getItem('kavo_cart') || '[]');
let activeProductForModal = null;
let selectedSizeInModal = null;
let hasSelectedGovernorate = false;
let toastTimeout = null;
let orderBannerTimeout = null;

function getSizeStock(product, size) {
  if (!product || !product.stock) return 0;
  const val = product.stock[String(size)] ?? product.stock[Number(size)];
  return Number.isFinite(Number(val)) ? Math.max(0, Number(val)) : 0;
}

function getTotalStock(product) {
  if (!product || !product.sizes) return 0;
  return product.sizes.reduce((sum, sz) => sum + getSizeStock(product, sz), 0);
}

// 6. LANGUAGE & WORDMARKS
function buildKavoInlineLogoBadgeHTML(sizeEm = '1.25em') {
  return `
    <span dir="ltr" class="kavo-wordmark text-kavo-green align-middle mx-1" style="font-size: ${sizeEm};">
      <span>K</span><span class="kavo-a-bow">a</span><span>vo</span>
    </span>
  `;
}

function renderKavoWordmarks() {
  const featuresHeadingEl = document.getElementById('featuresTitleHeading');
  const navFeaturesLinkEl = document.getElementById('navFeaturesLink');

  if (navFeaturesLinkEl) {
    navFeaturesLinkEl.innerHTML = currentLang === 'ar'
      ? 'لماذا تختارنا؟'
      : `Why ${buildKavoInlineLogoBadgeHTML('1.35em')}?`;
  }

  if (featuresHeadingEl) {
    const inlineKavo = buildKavoInlineLogoBadgeHTML('1.25em');
    featuresHeadingEl.innerHTML = currentLang === 'ar'
      ? `ليه تطلب كوتشياتك من ${inlineKavo}؟`
      : `Why Shop Sneakers at ${inlineKavo}?`;
  }
}

function applyLanguage() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const htmlEl = document.documentElement;
  htmlEl.lang = currentLang;
  htmlEl.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  const announcementEl = document.getElementById('announcementText');
  if (announcementEl) announcementEl.textContent = t.announcement;

  const langLabelEl = document.getElementById('langToggleLabel');
  if (langLabelEl) langLabelEl.textContent = t.langBtn;

  const mobileLangLabel = document.getElementById('mobileLangToggleLabel');
  if (mobileLangLabel) mobileLangLabel.textContent = t.langBtn;

  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;

  const waBtn = document.getElementById('contactWhatsappBtn');
  if (waBtn) {
    waBtn.href = `https://wa.me/${KAVO_WHATSAPP_NUMBER}`;
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  if (typeof renderKavoWordmarks === 'function') {
    renderKavoWordmarks();
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  applyLanguage();
  renderCategoryTabs();
  renderProducts();
  updateCartUI();
  if (window.lucide) lucide.createIcons();
}

// 7. MOBILE MENU
function toggleMobileMenu() {
  const panel = document.getElementById('mobileMenuPanel');
  const btn = document.getElementById('mobileMenuBtn');
  const icon = document.getElementById('mobileMenuIcon');
  if (!panel) return;

  const isHidden = panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !isHidden);
  if (btn) btn.setAttribute('aria-expanded', String(isHidden));
  if (icon) icon.setAttribute('data-lucide', isHidden ? 'x' : 'menu');
  if (window.lucide) lucide.createIcons();
}

function closeMobileMenu() {
  const panel = document.getElementById('mobileMenuPanel');
  const btn = document.getElementById('mobileMenuBtn');
  const icon = document.getElementById('mobileMenuIcon');
  if (!panel) return;

  panel.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (icon) icon.setAttribute('data-lucide', 'menu');
  if (window.lucide) lucide.createIcons();
}

// 8. SUPABASE FETCH
async function fetchProductsFromSupabase() {
  if (!supabaseClient) return;
  try {
    const { data, error } = await supabaseClient
      .from('products')
      .select('*')
      .order('id', { ascending: true });

    if (error || !data || data.length === 0) return;

    SNEAKERS = data.map(row => {
      const stockObj = row.stock || {};
      const parsedSizes = Object.keys(stockObj).map(Number).sort((a, b) => a - b);
      const displayName = row.name_en || row.name_ar || row.id;
      const fallbackCardImg = createSneakerSvgDataUri(displayName, '#F6F4EB', '#234224');
      const isLocalImagePath = typeof row.image === 'string' && row.image.startsWith('images/');
      const isMissingPlaceholder = typeof row.image === 'string' && row.image.includes('sneaker-placeholder.svg');

      return {
        id: row.id,
        category: row.category || 'classic',
        nameAr: row.name_ar || displayName,
        nameEn: row.name_en || displayName,
        descAr: row.desc_ar || '',
        descEn: row.desc_en || '',
        price: Number(row.price) || 0,
        oldPrice: row.old_price ? Number(row.old_price) : null,
        badgeAr: row.badge_ar || null,
        badgeEn: row.badge_en || null,
        stock: stockObj,
        sizes: parsedSizes.length > 0 ? parsedSizes : [37, 38, 39, 40, 41],
        image: (!row.image || isLocalImagePath || isMissingPlaceholder) ? fallbackCardImg : row.image
      };
    });
  } catch (err) {
    console.error('fetchProductsFromSupabase error:', err);
  }
}

// 9. CATALOG & MODAL
function renderCategoryTabs() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const container = document.getElementById('categoryTabs');
  if (!container) return;

  const categories = [
    { id: 'all', label: t.catAll },
    { id: 'classic', label: t.catClassic },
    { id: 'casual', label: t.catCasual },
    { id: 'limited', label: t.catLimited }
  ];

  container.innerHTML = categories.map(cat => {
    const isActive = selectedCategory === cat.id;
    return `
      <button
        type="button"
        onclick="selectCategory('${cat.id}')"
        class="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap smooth-transition cursor-pointer ${
          isActive
            ? 'bg-kavo-green text-kavo-cream shadow-md'
            : 'bg-white text-kavo-charcoal border border-kavo-green/15 hover:border-kavo-green'
        }"
      >
        ${cat.label}
      </button>
    `;
  }).join('');
}

function selectCategory(catId) {
  selectedCategory = catId;
  renderCategoryTabs();
  renderProducts();
}

function handleSearchInput() {
  const input = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  if (input && clearBtn) {
    const hasValue = input.value.trim().length > 0;
    clearBtn.classList.toggle('hidden', !hasValue);
    clearBtn.classList.toggle('flex', hasValue);
  }
  renderProducts();
}

function clearSearchInput() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  input.value = '';
  handleSearchInput();
  input.focus();
}

function resetFilters() {
  selectedCategory = 'all';
  const input = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  if (input) input.value = '';
  if (sortSelect) sortSelect.value = 'all';
  handleSearchInput();
  renderCategoryTabs();
  renderProducts();
}

function renderProducts() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const grid = document.getElementById('productsGrid');
  const emptyState = document.getElementById('emptyProducts');
  if (!grid || !emptyState) return;

  const query = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const sortBy = document.getElementById('sortSelect')?.value || 'all';

  let filtered = SNEAKERS.filter(item => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      !query ||
      item.nameAr.toLowerCase().includes(query) ||
      item.nameEn.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'best-seller') {
    filtered = filtered.filter(item => String(item.badgeEn || '').toLowerCase() === 'best seller' || String(item.badgeAr || '').includes('الأكثر مبيعاً'));
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(product => {
    const name = currentLang === 'ar' ? product.nameAr : product.nameEn;
    const badge = currentLang === 'ar' ? product.badgeAr : product.badgeEn;
    const isSoldOut = getTotalStock(product) <= 0;
    const fallback = createSneakerSvgDataUri(product.nameEn || 'KAVO', '#F6F4EB', '#234224');

    return `
      <div class="group bg-white rounded-3xl border border-kavo-green/12 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 smooth-transition flex flex-col justify-between h-full">
        <div>
          <div onclick="openProductModal('${product.id}')" class="relative h-64 bg-kavo-cream overflow-hidden cursor-pointer">
            <img src="${product.image}" alt="${name}" onerror="this.onerror=null;this.src='${fallback}';" class="w-full h-full object-cover group-hover:scale-105 smooth-transition" />
            ${badge ? `<span class="absolute top-3.5 start-3.5 px-3 py-1 rounded-full bg-kavo-green text-kavo-cream text-[11px] font-bold">${badge}</span>` : ''}
            ${isSoldOut ? `<span class="absolute top-3.5 end-3.5 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold">${t.soldOutBadge}</span>` : ''}
          </div>
          <div class="p-6 text-center">
            <h3 onclick="openProductModal('${product.id}')" class="font-extrabold text-kavo-green text-lg hover:text-kavo-sage cursor-pointer">${name}</h3>
          </div>
        </div>
        <div class="px-6 pb-6 pt-4 border-t border-kavo-green/10 flex flex-col items-center gap-3">
          <div class="flex items-baseline justify-center gap-2.5">
            ${product.oldPrice ? `<span class="text-sm font-bold text-gray-400 line-through">${formatEnNumber(product.oldPrice)} ${t.currency}</span>` : ''}
            <span class="font-extrabold text-kavo-charcoal text-xl">${formatEnNumber(product.price)} <span class="text-xs text-kavo-green">${t.currency}</span></span>
          </div>
          <button
            type="button"
            onclick="openProductModal('${product.id}')"
            ${isSoldOut ? 'disabled' : ''}
            class="w-full py-3 px-5 rounded-full font-bold text-xs sm:text-sm ${
              isSoldOut
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-kavo-green hover:bg-kavo-greenHover text-kavo-cream cursor-pointer'
            }"
          >
            ${isSoldOut ? t.unavailableBtn : `${t.addToCartBtn} (${t.selectSizeQuick})`}
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

function openProductModal(productId) {
  const product = SNEAKERS.find(p => p.id === productId);
  if (!product) return;

  activeProductForModal = product;
  selectedSizeInModal = null;
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const modalImg = document.getElementById('modalImg');
  if (modalImg) {
    modalImg.src = product.image;
    modalImg.alt = currentLang === 'ar' ? product.nameAr : product.nameEn;
  }

  document.getElementById('modalTitle').textContent = currentLang === 'ar' ? product.nameAr : product.nameEn;
  document.getElementById('modalCategory').textContent = product.category.toUpperCase();
  document.getElementById('modalPrice').innerHTML = `<span class="text-2xl font-extrabold text-kavo-green">${formatEnNumber(product.price)} ${t.currency}</span>`;
  document.getElementById('sizeErrorMsg')?.classList.add('hidden');

  renderModalSizes();
  const modal = document.getElementById('productModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (window.lucide) lucide.createIcons();
}

function renderModalSizes() {
  if (!activeProductForModal) return;
  const grid = document.getElementById('modalSizesGrid');
  if (!grid) return;

  grid.innerHTML = activeProductForModal.sizes.map(size => {
    const qty = getSizeStock(activeProductForModal, size);
    const isOut = qty <= 0;
    const isSelected = selectedSizeInModal === size && !isOut;
    const cls = isOut
      ? 'bg-gray-100 text-gray-400 border-gray-200 line-through cursor-not-allowed'
      : isSelected
        ? 'bg-kavo-green text-kavo-cream border-kavo-green cursor-pointer'
        : 'bg-kavo-creamLight text-kavo-charcoal border-kavo-green/20 hover:border-kavo-green cursor-pointer';

    return `<button type="button" ${isOut ? 'disabled' : `onclick="selectModalSize(${size})"`} class="py-2.5 px-1 rounded-xl border text-xs font-extrabold ${cls}">${toEnglishDigits(size)}</button>`;
  }).join('');
}

function selectModalSize(size) {
  if (!activeProductForModal || getSizeStock(activeProductForModal, size) <= 0) return;
  selectedSizeInModal = size;
  document.getElementById('sizeErrorMsg')?.classList.add('hidden');
  renderModalSizes();
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  activeProductForModal = null;
  selectedSizeInModal = null;
}

function confirmAddToCartFromModal() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  if (!activeProductForModal || getTotalStock(activeProductForModal) <= 0) return;

  if (!selectedSizeInModal) {
    document.getElementById('sizeErrorMsg')?.classList.remove('hidden');
    return;
  }

  const maxQty = getSizeStock(activeProductForModal, selectedSizeInModal);
  const existing = cart.find(i => i.productId === activeProductForModal.id && i.size === selectedSizeInModal);
  const nextQty = (existing ? existing.qty : 0) + 1;

  if (nextQty > maxQty) {
    showToast(t.maxStockToast);
    return;
  }

  if (existing) existing.qty = nextQty;
  else cart.push({ productId: activeProductForModal.id, size: selectedSizeInModal, qty: 1 });

  localStorage.setItem('kavo_cart', JSON.stringify(cart));
  updateCartUI();
  closeProductModal();
  showToast(t.addedToast);
}

// 10. CART & CHECKOUT
function toggleCart(open) {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;
  if (open) {
    showCartStep();
    drawer.classList.remove('hidden');
    updateCartUI();
    if (window.lucide) lucide.createIcons();
  } else {
    drawer.classList.add('hidden');
  }
}

function showCartStep() {
  document.getElementById('cartItemsStep')?.classList.remove('hidden');
  document.getElementById('checkoutFormStep')?.classList.add('hidden');
  document.getElementById('proceedCheckoutBtn')?.classList.remove('hidden');
  const drawerTitle = document.getElementById('drawerTitle');
  if (drawerTitle) drawerTitle.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).drawerCartTitle;
  updateCartUI();
}

function showCheckoutStep() {
  if (cart.length === 0) return;
  document.getElementById('cartItemsStep')?.classList.add('hidden');
  document.getElementById('checkoutFormStep')?.classList.remove('hidden');
  document.getElementById('proceedCheckoutBtn')?.classList.add('hidden');
  const drawerTitle = document.getElementById('drawerTitle');
  if (drawerTitle) drawerTitle.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).drawerCheckoutTitle;
  updateCartUI();
}

function handleGovernorateChange() {
  const gov = document.getElementById('custGov')?.value || '';
  hasSelectedGovernorate = Boolean(gov);
  updateCartUI();
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const p = SNEAKERS.find(x => x.id === item.productId);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const gov = document.getElementById('custGov')?.value || '';
  const isCheckoutVisible = !document.getElementById('checkoutFormStep')?.classList.contains('hidden');
  const showShippingRow = isCheckoutVisible && hasSelectedGovernorate && Boolean(gov) && subtotal > 0;
  const shipping = showShippingRow ? (subtotal >= 2500 ? 0 : (SHIPPING_RATES[gov] ?? 100)) : 0;
  return { subtotal, shipping, showShippingRow, total: subtotal + shipping };
}

function updateCartUI() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = formatEnNumber(totalItems);

  const listEl = document.getElementById('cartItemsList');
  const emptyEl = document.getElementById('emptyCartState');
  const proceedBtn = document.getElementById('proceedCheckoutBtn');

  if (listEl && emptyEl && proceedBtn) {
    if (cart.length === 0) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      proceedBtn.disabled = true;
    } else {
      emptyEl.classList.add('hidden');
      proceedBtn.disabled = false;
      listEl.innerHTML = cart.map((item, idx) => {
        const p = SNEAKERS.find(x => x.id === item.productId);
        if (!p) return '';
        const name = currentLang === 'ar' ? p.nameAr : p.nameEn;
        return `
          <div class="bg-white p-3.5 rounded-2xl border border-kavo-green/12 flex items-center justify-between gap-3">
            <div>
              <h4 class="font-bold text-sm text-kavo-green">${name}</h4>
              <span class="text-xs text-kavo-charcoal/75">${t.sizeWord}: ${toEnglishDigits(item.size)} × ${formatEnNumber(item.qty)}</span>
            </div>
            <button type="button" onclick="removeCartItem(${idx})" class="text-xs font-bold text-red-600 cursor-pointer">Remove</button>
          </div>
        `;
      }).join('');
    }
  }

  const { subtotal, shipping, showShippingRow, total } = calculateTotals();
  const subtotalEl = document.getElementById('subtotalValue');
  const totalEl = document.getElementById('totalValue');
  const shippingRowEl = document.getElementById('shippingFeeRow');
  const shippingValEl = document.getElementById('shippingValue');

  if (subtotalEl) subtotalEl.textContent = `${formatEnNumber(subtotal)} ${t.currency}`;
  if (totalEl) totalEl.textContent = `${formatEnNumber(total)} ${t.currency}`;
  if (shippingRowEl && shippingValEl) {
    shippingRowEl.classList.toggle('hidden', !showShippingRow);
    shippingRowEl.classList.toggle('flex', showShippingRow);
    shippingValEl.textContent = shipping === 0 ? t.freeShipping : `${formatEnNumber(shipping)} ${t.currency}`;
  }
}

function removeCartItem(index) {
  cart.splice(index, 1);
  localStorage.setItem('kavo_cart', JSON.stringify(cart));
  updateCartUI();
}

function isValidEnglishName(v) {
  return /^[A-Za-z][A-Za-z\s.'-]{1,79}$/.test(String(v || '').trim());
}

function isValidEgyptianMobile(v) {
  return /^01[0125]\d{8}$/.test(toEnglishDigits(v).replace(/\D/g, ''));
}

function isValidEnglishEmail(v) {
  const s = String(v || '').trim();
  return !/[^\x20-\x7E]/.test(s) && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s);
}

async function submitOrder(event) {
  event.preventDefault();
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const name = (document.getElementById('custName')?.value || '').trim();
  const phone = toEnglishDigits(document.getElementById('custPhone')?.value || '').replace(/\D/g, '');
  const email = (document.getElementById('custEmail')?.value || '').trim();
  const gov = document.getElementById('custGov')?.value || '';
  const address = (document.getElementById('custAddress')?.value || '').trim();
  const notes = (document.getElementById('custNotes')?.value || '').trim();

  if (!isValidEnglishName(name)) return showToast(t.invalidNameToast);
  if (!isValidEgyptianMobile(phone)) return showToast(t.invalidPhoneToast);
  if (!isValidEnglishEmail(email)) return showToast(t.invalidEmailToast);
  if (!gov || !address || cart.length === 0) return;

  const { subtotal, shipping, total } = calculateTotals();
  const orderId = `KAVO-${toEnglishDigits(Math.floor(100000 + Math.random() * 900000))}`;

  const itemsDetailed = cart.map(item => {
    const p = SNEAKERS.find(x => x.id === item.productId);
    const nameEn = String(p ? p.nameEn : item.productId).trim();
    const description = String(p ? (p.descEn || p.descAr || '') : '').trim();
    return {
      name: nameEn,
      description,
      size: Number(item.size)
    };
  });

  if (supabaseClient) {
    try {
      await supabaseClient.from('orders').insert([{
        order_code: orderId,
        customer_name: name,
        customer_phone: phone,
        customer_email: email,
        governorate: gov,
        address,
        notes,
        items: itemsDetailed,
        subtotal,
        shipping,
        total,
        status: 'pending_deposit'
      }]);
    } catch (err) {
      console.error('Supabase order insert error:', err);
    }
  }

  cart = [];
  hasSelectedGovernorate = false;
  localStorage.setItem('kavo_cart', JSON.stringify(cart));
  updateCartUI();
  toggleCart(false);
  document.getElementById('checkoutFormStep')?.reset();

  const banner = document.getElementById('orderConfirmationBanner');
  if (banner) {
    banner.classList.remove('hidden');
    banner.classList.add('flex');
    clearTimeout(orderBannerTimeout);
    orderBannerTimeout = setTimeout(() => {
      banner.classList.add('hidden');
      banner.classList.remove('flex');
    }, 5000);
  }
  showToast(t.orderDoneToast);


function showTemporaryOrderStatus() {
  const banner = document.getElementById('orderConfirmationBanner');
  const titleEl = document.getElementById('orderConfirmationTitle');
  const textEl = document.getElementById('orderConfirmationText');
  if (!banner || !textEl) return;

  const isAr = typeof currentLang !== 'undefined' && currentLang === 'ar';
  if (titleEl) {
    titleEl.textContent = isAr ? 'الأوردر تحت التنفيذ' : 'Your order is in progress';
    titleEl.style.color = '#F6F4EB';
    titleEl.style.opacity = '1';
  }

  textEl.textContent = isAr
    ? 'سوف يتم التواصل معك على الواتساب لإتمام الأوردر'
    : 'You will be contacted on WhatsApp to complete the order';
  textEl.style.color = '#F6F4EB';
  textEl.style.opacity = '1';

  banner.classList.remove('hidden');
  banner.classList.add('flex');
  if (window.lucide) lucide.createIcons();

  if (typeof TRANSLATIONS !== 'undefined' && typeof showToast === 'function') {
    showToast(TRANSLATIONS[currentLang]?.orderDoneToast || textEl.textContent);
  }

  clearTimeout(orderBannerTimeout);
  orderBannerTimeout = setTimeout(() => {
    banner.classList.add('hidden');
    banner.classList.remove('flex');
  }, 5000);
}
}

function showToast(msg) {
  const toast = document.getElementById('toastBox');
  const text = document.getElementById('toastMessage');
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3500);
}

window.addEventListener('DOMContentLoaded', async () => {
  applyLanguage();
  renderCategoryTabs();
  renderProducts();
  await fetchProductsFromSupabase();
  renderProducts();
  updateCartUI();
  if (window.lucide) lucide.createIcons();
});