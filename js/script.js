 
    // 1. SUPABASE CONFIGURATION
    const SUPABASE_URL = 'https://zfldkwvecauzhsijenkn.supabase.co';
    const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_cUgHXBxZJHzoyg7iJPuqNw_c_zwQPvS';
    const KAVO_WHATSAPP_NUMBER = '201150370012';

    const supabaseClient = (window.supabase && SUPABASE_URL.startsWith('http'))
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
      : null;

    // Enforce English (Latin) digits (0-9) across all displayed numbers and text
    function toEnglishDigits(value) {
      return String(value ?? '')
        .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
        .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776));
    }

    function formatEnNumber(num) {
      const cleanNum = Number(num) || 0;
      return toEnglishDigits(cleanNum.toLocaleString('en-US'));
    }

    // Generate inline SVG data URLs for sneaker cards and hero showcase
    function createSneakerSvgDataUri(title, bgColor, accentColor) {
      const safeTitle = String(title || 'KAVO').replace(/[<>&"]/g, '');
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
          <rect width="800" height="560" rx="36" fill="${bgColor || '#F6F4EB'}"/>
          <circle cx="650" cy="110" r="140" fill="${accentColor || '#234224'}" opacity="0.08"/>
          <path d="M 160 355 C 210 345, 255 300, 305 245 C 335 215, 375 235, 420 275 C 470 315, 555 315, 625 320 C 652 322, 665 342, 660 368 L 155 375 Z" fill="${accentColor || '#234224'}" opacity="0.92"/>
          <rect x="150" y="368" width="515" height="28" rx="14" fill="#FFFFFF" stroke="${accentColor || '#234224'}" stroke-width="4"/>
          <path d="M 355 258 L 382 280 M 385 246 L 412 268 M 415 238 L 442 260" stroke="#F6F4EB" stroke-width="6" stroke-linecap="round"/>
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

    // 3. SNEAKERS CATALOG
    let SNEAKERS = [
      {
        id: 'kavo-01',
        category: 'Running',
        nameAr: 'Samba Silver',
        nameEn: 'Samba Silver',
        price: 800,
        oldPrice: 1050,
        badgeAr: 'الأكثر مبيعاً',
        badgeEn: 'Best Seller',
        stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
        sizes: [37, 38, 39, 40, 41],
        image: createSneakerSvgDataUri('SAMBA SILVER', '#F6F4EB', '#234224')
      },
      {
        id: 'kavo-02',
        category: 'Running',
        nameAr: 'Samba Black White',
        nameEn: 'Samba Black White',
        price: 800,
        oldPrice: 1050,
        badgeAr: null,
        badgeEn: null,
        stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
        sizes: [37, 38, 39, 40, 41],
        image: createSneakerSvgDataUri('SAMBA BLACK WHITE', '#F6F4EB', '#1E241E')
      },
      {
        id: 'kavo-03',
        category: 'limited',
        nameAr: 'Samba Leopard',
        nameEn: 'Samba Leopard',
        price: 800,
        oldPrice: 1100,
        badgeAr: 'إصدار مميز',
        badgeEn: 'Limited Drop',
        stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
        sizes: [37, 38, 39, 40, 41],
        image: createSneakerSvgDataUri('SAMBA LEOPARD', '#F6F4EB', '#4A6B4B')
      },
      {
        id: 'kavo-04',
        category: 'Running',
        nameAr: 'Samba Off-White Dark-Beige',
        nameEn: 'Samba Off-White Dark-Beige',
        price: 800,
        oldPrice: 1050,
        badgeAr: null,
        badgeEn: null,
        stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
        sizes: [37, 38, 39, 40, 41],
        image: createSneakerSvgDataUri('SAMBA DARK BEIGE', '#F6F4EB', '#234224')
      },
      {
        id: 'kavo-05',
        category: 'Running',
        nameAr: 'Samba White Black',
        nameEn: 'Samba White Black',
        price: 800,
        oldPrice: 1050,
        badgeAr: 'تريند',
        badgeEn: 'Trending',
        stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
        sizes: [37, 38, 39, 40, 41],
        image: createSneakerSvgDataUri('SAMBA WHITE BLACK', '#F6F4EB', '#234224')
      },
      {
        id: 'kavo-06',
        category: 'casual',
        nameAr: 'Adidas Campus Dark Green',
        nameEn: 'Adidas Campus Dark Green',
        price: 750,
        oldPrice: 980,
        badgeAr: 'لون الموسم',
        badgeEn: 'Top Pick',
        stock: { 37: 2, 38: 2, 39: 2, 40: 2 },
        sizes: [37, 38, 39, 40],
        image: createSneakerSvgDataUri('CAMPUS DARK GREEN', '#F6F4EB', '#234224')
      },
      {
        id: 'kavo-07',
        category: 'casual',
        nameAr: 'Adidas Campus Light Grey',
        nameEn: 'Adidas Campus Light Grey',
        price: 750,
        oldPrice: 980,
        badgeAr: null,
        badgeEn: null,
        stock: { 37: 2, 38: 2, 39: 2, 40: 2 },
        sizes: [37, 38, 39, 40],
        image: createSneakerSvgDataUri('CAMPUS LIGHT GREY', '#F6F4EB', '#4A6B4B')
      },
      {
        id: 'kavo-08',
        category: 'casual',
        nameAr: 'Nike Air Force 1 White',
        nameEn: 'Nike Air Force 1 White',
        price: 850,
        oldPrice: 1120,
        badgeAr: 'الأكثر مبيعاً',
        badgeEn: 'Best Seller',
        stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
        sizes: [37, 38, 39, 40, 41],
        image: createSneakerSvgDataUri('AIR FORCE 1 WHITE', '#F6F4EB', '#234224')
      },
      {
        id: 'kavo-09',
        category: 'casual',
        nameAr: 'Nike Air Force 1 Black',
        nameEn: 'Nike Air Force 1 Black',
        price: 850,
        oldPrice: 1120,
        badgeAr: null,
        badgeEn: null,
        stock: { 37: 2, 38: 2, 39: 2, 40: 2, 41: 2 },
        sizes: [37, 38, 39, 40, 41],
        image: createSneakerSvgDataUri('AIR FORCE 1 BLACK', '#F6F4EB', '#1E241E')
      }
    ];
    let isCatalogLoading = false;

    // 4. TRANSLATIONS DICTIONARY
    const TRANSLATIONS = {
      ar: {
        announcement: 'توصيل سريع لجميع أنحاء مصر | تسوّق الآن',
        langBtn: 'English',
        navCollection: 'الكولكشن',
        navFeatures: 'لماذا تختارنا؟',
        navContact: 'تواصل معنا',
        cartBtn: 'السلة',
        heroTitleLine1: 'تألّق في كل خطوة',
        heroSubtitle: 'تصميمات عصرية تجمع بين الراحة الفائقة والخامات المختارة بعناية لكل خطوة في يومك. اطلب الآن بسهولة وأمان.',
        heroCtaPrimary: 'تسوق الأسنيكرز الآن',
        servicesEyebrow: 'خدماتنا',
        statClients: 'عميل سعيد',
        statShipping: 'توصيل سريع',
        statExchange: 'استبدال المقاس',
        currency: 'ج.م',
        catalogEyebrow: 'تشكيلة الأسنيكرز',
        catalogTitle: 'اختر استايلك المفضل',
        searchPlaceholder: 'ابحث عن أسنيكر...',
        sortAllSneakers: 'كل الأسنيكرز',
        sortPriceAsc: 'سعر أقل',
        sortPriceDesc: 'سعر أعلى',
        sortBestSeller: 'أكثر مبيعاً',
        catAll: 'كل الأسنيكرز',
        catRunning: 'جري ورياضة',
        catCasual: 'كاجوال يومي',
        catLimited: 'إصدار محدود',
        noResultsTitle: 'لم نجد أسنيكرز مطابقة لبحثك',
        noResultsDesc: 'جرب البحث بكلمة أخرى أو تصفح كل الموديلات',
        resetFiltersBtn: 'عرض الكل',
        selectSizeQuick: 'Select Size',
        soldOutBadge: 'نفدت الكمية',
        unavailableBtn: 'غير متوفر',
        lowStockBadge: 'باقي {n} فقط',
        sizeLeftHint: 'متبقي {n}',
        featuresSub: 'نحن نركز ١٠٠٪ على الأسنيكرز لنقدم لك راحة فائقة وتصاميم أنيقة',
        feat1Title: 'توصيل حتى باب المنزل',
        feat1Desc: 'اطلب أونلاين في ثوانٍ واستلم أسنيكرز حتى باب المنزل.',
        feat2Title: 'معاينة واستبدال المقاس',
        feat2Desc: 'عاين الأسنيكر عند الاستلام، ولو احتجت مقاس مختلف نبدّله بسهولة.',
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
        emptyCartSub: 'اكتشف أحدث موديلات الأسنيكرز وأضف ما يناسبك',
        browseSneakersBtn: 'تصفح الأسنيكرز',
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
        settingsModalTitle: 'إعدادات استقبال الطلبات',
        settingsModalDesc: 'أدخل البريد الإلكتروني أو رابط Formspree لاستقبال الطلبات.',
        ownerEmailLabel: 'البريد الإلكتروني لاستقبال الطلبات',
        formspreeLabel: 'رابط Formspree Endpoint (اختياري)',
        ordersLogBtn: 'سجل الطلبات المستلمة',
        cancelBtn: 'إلغاء',
        saveSettingsBtn: 'حفظ الإعدادات',
        ordersLogTitle: 'سجل الطلبات الواردة',
        sizeWord: 'مقاس',
        addedToast: 'تمت إضافة الأسنيكرز إلى السلة!',
        maxStockToast: 'عذراً، هذه أقصى كمية متاحة في المخزون لهذا المقاس!',
        invalidPhoneToast: 'الرقم غير صحيح: أدخل 11 رقماً يبدأ بـ 010 أو 011 أو 012 أو 015 (مثال: 010xxxxxxxx)',
        invalidNameToast: 'يرجى إدخال الاسم بحروف إنجليزية فقط',
        invalidEmailToast: 'يرجى إدخال بريد إلكتروني صحيح بحروف إنجليزية فقط',
        orderDoneToast: 'الأوردر تحت التنفيذ وسوف يتم التواصل معك على الواتساب لإتمام الأوردر',
        settingsSavedToast: 'تم حفظ الإعدادات بنجاح!'
      },
      en: {
        announcement: 'FAST DELIVERY ACROSS EGYPT | SHOP KAVO',
        langBtn: 'العربية',
        navCollection: 'Collection',
        navFeatures: 'Why Kavo?',
        navContact: 'Contact Us',
        cartBtn: 'Cart',
        heroTitleLine1: 'STEP IN STYLE',
        heroSubtitle: 'Modern sneakers engineered for all-day comfort and standout street style. Order online in seconds with fast delivery across Egypt.',
        heroCtaPrimary: 'Shop Sneakers Now',
        servicesEyebrow: 'Our Services',
        statClients: 'Happy Customers',
        statShipping: 'Fast Delivery',
        statExchange: 'Easy Size Swap',
        currency: 'EGP',
        catalogEyebrow: 'Sneakers Catalog',
        catalogTitle: 'Find Your Perfect Pair',
        searchPlaceholder: 'Search sneakers...',
        sortAllSneakers: 'All Sneakers',
        sortPriceAsc: 'Low Price',
        sortPriceDesc: 'High Price',
        sortBestSeller: 'Best Seller',
        catAll: 'All Sneakers',
        catRunning: 'Running',
        catCasual: 'Casual',
        catLimited: 'Limited Drop',
        noResultsTitle: 'No sneakers matched your search',
        noResultsDesc: 'Try another keyword or browse all available sneakers.',
        resetFiltersBtn: 'Show All',
        selectSizeQuick: 'Select Size',
        soldOutBadge: 'Sold Out',
        unavailableBtn: 'Unavailable',
        lowStockBadge: 'Only {n} left',
        sizeLeftHint: '{n} left',
        featuresSub: 'We focus 100% on sneakers to deliver superior comfort, clean silhouettes.',
        feat1Title: 'Doorstep Delivery',
        feat1Desc: 'Place your order online in seconds and receive your sneakers straight to your doorstep.',
        feat2Title: 'Inspect & Easy Size Exchange',
        feat2Desc: 'Check your sneakers upon delivery. Need a different size? We swap it quickly with zero hassle.',
        feat3Title: '100% Sneakers Specialists',
        feat3Desc: 'Ergonomic cushioned soles and breathable uppers crafted for daily walking, running, and lifestyle wear.',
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
        settingsModalTitle: 'Order Notification Settings',
        settingsModalDesc: 'Configure store receiver email or Formspree endpoint.',
        ownerEmailLabel: 'Store Receiver Email',
        formspreeLabel: 'Formspree Endpoint URL (Optional)',
        ordersLogBtn: 'Received Orders Log',
        cancelBtn: 'Cancel',
        saveSettingsBtn: 'Save Settings',
        ordersLogTitle: 'Incoming Orders Log',
        sizeWord: 'Size',
        addedToast: 'Sneaker added to your cart!',
        maxStockToast: 'Sorry, maximum available stock reached for this size!',
        invalidPhoneToast: 'Invalid number: enter 11 digits starting with 010, 011, 012, or 015 (e.g. 010xxxxxxxx)',
        invalidNameToast: 'Please enter the full name in English letters only',
        invalidEmailToast: 'Please enter a valid email address in English letters only',
        orderDoneToast: 'Your order is in progress and you will be contacted on WhatsApp to complete the order',
        settingsSavedToast: 'Settings saved successfully!'
      }
    };

    // 5. APPLICATION STATE
    let currentLang = 'en';
    let selectedCategory = 'all';
    let cart = JSON.parse(localStorage.getItem('kavo_cart') || '[]');
    let activeProductForModal = null;
    let selectedSizeInModal = null;
    let hasSelectedGovernorate = false;
    let toastTimeout = null;
    let orderBannerTimeout = null;

    let ownerSettings = JSON.parse(localStorage.getItem('kavo_owner_settings') || 'null') || {
      email: 'orders@kavostore.com',
      formspreeUrl: ''
    };
    let ordersLog = JSON.parse(localStorage.getItem('kavo_orders_log') || '[]');

    // 6. INITIALIZATION & SUPABASE PRODUCTS FETCH + REALTIME
    window.addEventListener('DOMContentLoaded', async () => {
      try {
        const heroImg = document.getElementById('heroFeaturedImg');
        if (heroImg) {
          heroImg.src = 'images/kavo-Sb.jpeg';
        }

        applyLanguage();
        renderCategoryTabs();
        renderProducts();
        await fetchProductsFromSupabase();
        renderProducts();
        updateCartUI();
        initSupabaseRealtime();
        initSectionsAnimation();

        if (window.lucide) {
          lucide.createIcons();
        }

        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('admin') === '1') {
          openSettingsModal();
        }
      } catch (err) {
        console.error('Initialization error:', err);
      }
    });

    function initSectionsAnimation() {
      const sectionIds = ['features', 'contact'];
      const revealSection = (section) => {
        if (section) section.classList.add('is-visible');
      };

      try {
        const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
        if (!sections.length) return;

        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
          sections.forEach(revealSection);
          return;
        }

        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              revealSection(entry.target);
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });

        sections.forEach(sec => observer.observe(sec));
      } catch (err) {
        sectionIds.forEach(id => revealSection(document.getElementById(id)));
      }
    }

    async function fetchProductsFromSupabase() {
      if (!supabaseClient) return;
      try {
        const { data, error } = await supabaseClient
          .from('products')
          .select('*')
          .order('id', { ascending: true });

        if (error) {
          console.warn('Supabase products fetch error (keeping catalog):', error.message);
          return;
        }

        if (data && data.length > 0) {
          SNEAKERS = data.map(row => {
            const stockObj = row.stock || {};
            const parsedSizes = Object.keys(stockObj)
              .map(Number)
              .sort((a, b) => a - b);

            const displayName = row.name_en || row.name_ar || row.id;
            const fallbackCardImg = createSneakerSvgDataUri(displayName, '#F6F4EB', '#234224');
            const isLocalImagePath = typeof row.image === 'string' && row.image.startsWith('images/');
            const isMissingPlaceholder = typeof row.image === 'string' && row.image.includes('sneaker-placeholder.svg');

            return {
              id: row.id,
              category: row.category || 'Running',
              nameAr: row.name_ar || displayName,
              nameEn: row.name_en || displayName,
              descAr: row.desc_ar || row.description_ar || row.description || '',
              descEn: row.desc_en || row.description_en || row.description || '',
              price: Number(row.price) || 0,
              oldPrice: row.old_price ? Number(row.old_price) : null,
              badgeAr: row.badge_ar || null,
              badgeEn: row.badge_en || null,
              stock: stockObj,
              sizes: parsedSizes.length > 0 ? parsedSizes : [37, 38, 39, 40, 41],
              image: (!row.image || isLocalImagePath || isMissingPlaceholder) ? fallbackCardImg : row.image
            };
          });
        }
      } catch (err) {
        console.error('fetchProductsFromSupabase exception:', err);
      }
    }

    function initSupabaseRealtime() {
      if (!supabaseClient) return;
      try {
        supabaseClient
          .channel('kavo-products-realtime')
          .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'products' },
            async () => {
              await fetchProductsFromSupabase();
              renderProducts();
              if (activeProductForModal) {
                const refreshed = SNEAKERS.find(p => p.id === activeProductForModal.id);
                if (refreshed) {
                  activeProductForModal = refreshed;
                  renderModalSizes();
                  updateModalAddButtonState();
                }
              }
              updateCartUI();
            }
          )
          .subscribe();
      } catch (err) {
        console.error('Supabase Realtime subscription error:', err);
      }
    }

    function getTotalStock(product) {
      if (!product.stock || Object.keys(product.stock).length === 0) return 99;
      return Object.values(product.stock).reduce((sum, qty) => sum + Number(qty || 0), 0);
    }

    function getSizeStock(product, size) {
      if (!product.stock || Object.keys(product.stock).length === 0) return 99;
      return Number(product.stock[String(size)] ?? 0);
    }

    let logoClickCount = 0;
    let logoClickTimer = null;
    function handleLogoAdminTrigger(event) {
      logoClickCount += 1;
      clearTimeout(logoClickTimer);
      if (logoClickCount >= 5) {
        event.preventDefault();
        logoClickCount = 0;
        openSettingsModal();
        return;
      }
      logoClickTimer = setTimeout(() => {
        logoClickCount = 0;
      }, 1500);
    }

// 7. LANGUAGE SWITCHING (AR <-> EN) & MOBILE MENU
    function toggleMobileMenu() {
      const panel = document.getElementById('mobileMenuPanel');
      const btn = document.getElementById('mobileMenuBtn');
      const icon = document.getElementById('mobileMenuIcon');
      if (!panel) return;

      const isHidden = panel.classList.contains('hidden');
      if (isHidden) {
        panel.classList.remove('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.setAttribute('data-lucide', 'x');
      } else {
        panel.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (icon) icon.setAttribute('data-lucide', 'menu');
      }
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

    function toggleLanguage() {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage();
      renderCategoryTabs();
      renderProducts();
      updateModalAddButtonState();
      updateCartUI();
      if (window.lucide) lucide.createIcons();
    }

    function applyLanguage() {
      const t = TRANSLATIONS[currentLang];
      const htmlEl = document.documentElement;
      htmlEl.lang = currentLang;
      htmlEl.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

      document.getElementById('announcementText').textContent = t.announcement;
      document.getElementById('langToggleLabel').textContent = t.langBtn;
      const mobileLangLabel = document.getElementById('mobileLangToggleLabel');
      if (mobileLangLabel) mobileLangLabel.textContent = t.langBtn;
      document.getElementById('searchInput').placeholder = t.searchPlaceholder;
    }

    // 8. CATEGORY TABS & CATALOG RENDERING
    function renderCategoryTabs() {
      const t = TRANSLATIONS[currentLang];
      const categories = [
        { id: 'all', label: t.catAll },
        { id: 'Running', label: t.catRunning },
        { id: 'casual', label: t.catCasual },
        { id: 'limited', label: t.catLimited }
      ];

      const container = document.getElementById('categoryTabs');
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

    function resetFilters() {
      selectedCategory = 'all';
      document.getElementById('searchInput').value = '';
      document.getElementById('sortSelect').value = 'all';
      updateClearSearchButton();
      renderCategoryTabs();
      renderProducts();
    }

    function handleSearchInput() {
      updateClearSearchButton();
      renderProducts();
    }

    function clearSearchInput() {
      const input = document.getElementById('searchInput');
      input.value = '';
      updateClearSearchButton();
      renderProducts();
      input.focus();
    }

    function updateClearSearchButton() {
      const input = document.getElementById('searchInput');
      const clearBtn = document.getElementById('clearSearchBtn');
      if (!input || !clearBtn) return;
      if (input.value.trim().length > 0) {
        clearBtn.classList.remove('hidden');
        clearBtn.classList.add('flex');
      } else {
        clearBtn.classList.add('hidden');
        clearBtn.classList.remove('flex');
      }
    }

    function renderProducts() {
      const t = TRANSLATIONS[currentLang];
      const grid = document.getElementById('productsGrid');
      const emptyState = document.getElementById('emptyProducts');
      if (!grid || !emptyState) return;

      if (isCatalogLoading) {
        emptyState.classList.add('hidden');
        grid.innerHTML = Array.from({ length: 6 }).map(() => `
          <div class="bg-white rounded-3xl border border-kavo-green/12 overflow-hidden p-6 space-y-4 animate-pulse">
            <div class="h-56 rounded-2xl bg-kavo-cream"></div>
            <div class="h-5 w-2/3 mx-auto rounded-full bg-kavo-cream"></div>
            <div class="h-4 w-1/2 mx-auto rounded-full bg-kavo-cream"></div>
            <div class="h-10 w-full rounded-full bg-kavo-cream"></div>
          </div>
        `).join('');
        return;
      }

      const searchEl = document.getElementById('searchInput');
      const searchQuery = searchEl ? searchEl.value.trim().toLowerCase() : '';
      const sortBy = document.getElementById('sortSelect').value;

      const categoryKeywords = {
        running: 'running جري رياضة',
        casual: 'casual كاجوال يومي',
        Running: 'Running جري رياضة',
        limited: 'limited إصدار محدود leopard'
      };

      let filtered = SNEAKERS.filter(item => {
        const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
        const catText = categoryKeywords[item.category] || item.category;
        const matchesSearch =
          !searchQuery ||
          item.nameAr.toLowerCase().includes(searchQuery) ||
          item.nameEn.toLowerCase().includes(searchQuery) ||
          catText.toLowerCase().includes(searchQuery);
        return matchesCat && matchesSearch;
      });

      if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'best-seller') {
        filtered = filtered.filter(item => {
          const bAr = String(item.badgeAr || '').trim();
          const bEn = String(item.badgeEn || '').trim().toLowerCase();
          return bAr.includes('الأكثر مبيعاً') || bEn === 'best seller';
        });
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
        const desc = currentLang === 'ar'
              ? (product.descAr || product.descEn || '')
              : (product.descEn || product.descAr || '');
        const badge = currentLang === 'ar' ? product.badgeAr : product.badgeEn;
        const totalStock = getTotalStock(product);
        const isSoldOut = totalStock <= 0;
        const cardFallback = createSneakerSvgDataUri(product.nameEn || 'KAVO', '#F6F4EB', '#234224');

        let stockBadgeHtml = '';
        if (isSoldOut) {
          stockBadgeHtml = `<span class="absolute top-3.5 end-3.5 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold shadow-xs">${t.soldOutBadge}</span>`;
        }

     const sizePills = product.sizes.map(sz => {
          const szQty = getSizeStock(product, sz);
          const out = szQty <= 0;
          return `<span class="px-2 py-0.5 rounded-md border text-[11px] font-bold ${
            out
              ? 'bg-gray-100 border-gray-200 text-gray-400 line-through'
              : 'bg-kavo-creamLight border-kavo-green/15 text-kavo-charcoal'
          }">${toEnglishDigits(sz)}</span>`;
        }).join('');

        const descHtml = desc.trim()
          ? `<span class="mt-2 inline-flex items-center px-3 py-0.5 rounded-full bg-kavo-cream border border-kavo-green/15 text-xs font-extrabold text-kavo-green">${desc}</span>`
          : '';

        return `
          <div class="group bg-white rounded-3xl border border-kavo-green/12 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 smooth-transition flex flex-col justify-between h-full ${isSoldOut ? 'opacity-85' : ''}">
            <div>
              <div onclick="openProductModal('${product.id}')" class="relative h-64 bg-kavo-cream overflow-hidden cursor-pointer">
                <img
                  src="${product.image}"
                  alt="${name}"
                  onerror="this.onerror=null;this.src='${cardFallback}';"
                  class="w-full h-full object-cover group-hover:scale-105 smooth-transition ${isSoldOut ? 'grayscale' : ''}"
                />
                ${badge ? `<span class="absolute top-3.5 start-3.5 px-3 py-1 rounded-full bg-kavo-green text-kavo-cream text-[11px] font-bold shadow-xs">${badge}</span>` : ''}
                ${stockBadgeHtml}
              </div>

              <div class="p-6 text-center flex flex-col items-center">
                <h3 onclick="openProductModal('${product.id}')" class="font-extrabold text-kavo-green text-lg hover:text-kavo-sage cursor-pointer line-clamp-1">${name}</h3>
                ${descHtml}
                <div class="flex flex-wrap items-center justify-center gap-1.5 mt-4">
                  ${sizePills}
                </div>
              </div>
            </div>

            <div class="px-6 pb-6 pt-4 border-t border-kavo-green/10 flex flex-col items-center gap-3 text-center">
              <div class="flex items-baseline justify-center gap-2.5">
                ${product.oldPrice ? `<span class="text-sm font-bold text-gray-400 line-through decoration-red-500/70 decoration-2">${formatEnNumber(product.oldPrice)} ${t.currency}</span>` : ''}
                <span class="font-extrabold text-kavo-charcoal text-xl">${formatEnNumber(product.price)} <span class="text-xs text-kavo-green">${t.currency}</span></span>
              </div>

              <button
                type="button"
                onclick="openProductModal('${product.id}')"
                ${isSoldOut ? 'disabled' : ''}
                class="w-full py-3 px-5 rounded-full font-bold text-xs sm:text-sm smooth-transition flex items-center justify-center gap-2 shadow-xs ${
                  isSoldOut
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed pointer-events-none'
                    : 'bg-kavo-green hover:bg-kavo-greenHover text-kavo-cream cursor-pointer'
                }"
              >
                <i data-lucide="shopping-bag" class="w-4 h-4"></i>
<span>${isSoldOut ? t.unavailableBtn : (currentLang === 'ar' ? t.addToCartBtn : `${t.addToCartBtn} (${t.selectSizeQuick})`)}</span>              </button>
            </div>
          </div>
        `;
      }).join('');

      if (window.lucide) lucide.createIcons();
    }

    // 9. QUICK VIEW & SIZE SELECTION MODAL
    function openProductModal(productId) {
      const product = SNEAKERS.find(p => p.id === productId);
      if (!product) return;

      activeProductForModal = product;
      selectedSizeInModal = null;
      const t = TRANSLATIONS[currentLang];

      const modalImg = document.getElementById('modalImg');
      modalImg.onerror = function () {
        this.onerror = null;
        this.src = createSneakerSvgDataUri(product.nameEn || 'KAVO', '#F6F4EB', '#234224');
      };
      modalImg.src = product.image;
      modalImg.alt = currentLang === 'ar' ? product.nameAr : product.nameEn;

      document.getElementById('modalTitle').textContent = currentLang === 'ar' ? product.nameAr : product.nameEn;
      document.getElementById('modalCategory').textContent = product.category.toUpperCase();

      const modalPriceEl = document.getElementById('modalPrice');
      if (product.oldPrice) {
        modalPriceEl.innerHTML = `
          <span class="text-base font-bold text-gray-400 line-through decoration-red-500/70 decoration-2">${formatEnNumber(product.oldPrice)} ${t.currency}</span>
          <span class="text-2xl font-extrabold text-kavo-green">${formatEnNumber(product.price)} ${t.currency}</span>
        `;
      } else {
        modalPriceEl.innerHTML = `<span class="text-2xl font-extrabold text-kavo-charcoal">${formatEnNumber(product.price)} ${t.currency}</span>`;
      }
      
          const modalDescEl = document.getElementById('modalDesc');
      if (modalDescEl) {
        const desc = currentLang === 'ar'
          ? (product.descAr || product.descEn || '')
          : (product.descEn || product.descAr || '');

        if (desc.trim()) {
          modalDescEl.textContent = desc;
          modalDescEl.classList.remove('hidden');
        } else {
          modalDescEl.textContent = '';
          modalDescEl.classList.add('hidden');
        }
      }
      const badgeEl = document.getElementById('modalBadge');
      const badgeText = currentLang === 'ar' ? product.badgeAr : product.badgeEn;
      if (badgeText) {
        badgeEl.textContent = badgeText;
        badgeEl.classList.remove('hidden');
      } else {
        badgeEl.classList.add('hidden');
      }

      document.getElementById('sizeErrorMsg').classList.add('hidden');
      renderModalSizes();
      updateModalAddButtonState();

      const modal = document.getElementById('productModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }

    function updateModalAddButtonState() {
      const btn = document.getElementById('modalAddToCartBtn');
      const textEl = document.getElementById('modalAddToCartText');
      if (!btn || !textEl || !activeProductForModal) return;

      const t = TRANSLATIONS[currentLang];
      const isSoldOut = getTotalStock(activeProductForModal) <= 0;

      if (isSoldOut) {
        btn.disabled = true;
        btn.className = 'mt-6 w-full py-3.5 rounded-full bg-gray-300 text-gray-600 font-bold text-sm shadow-xs flex items-center justify-center gap-2 cursor-not-allowed pointer-events-none';
        textEl.textContent = t.unavailableBtn;
      } else {
        btn.disabled = false;
        btn.className = 'mt-6 w-full py-3.5 rounded-full bg-kavo-green hover:bg-kavo-greenHover text-kavo-cream font-bold text-sm shadow-md flex items-center justify-center gap-2 smooth-transition cursor-pointer';
        textEl.textContent = t.addToCartBtn;
      }
    }

    function renderModalSizes() {
      if (!activeProductForModal) return;
      const grid = document.getElementById('modalSizesGrid');

      grid.innerHTML = activeProductForModal.sizes.map(size => {
        const qty = getSizeStock(activeProductForModal, size);
        const isOut = qty <= 0;
        const isSelected = selectedSizeInModal === size && !isOut;

        let classes = '';
        if (isOut) {
          classes = 'bg-gray-100 text-gray-400 border-gray-200 line-through cursor-not-allowed opacity-60';
        } else if (isSelected) {
          classes = 'bg-kavo-green text-kavo-cream border-kavo-green shadow-md cursor-pointer';
        } else {
          classes = 'bg-kavo-creamLight text-kavo-charcoal border-kavo-green/20 hover:border-kavo-green cursor-pointer';
        }

        return `
          <button
            type="button"
            ${isOut ? 'disabled' : `onclick="selectModalSize(${size})"`}
            class="py-2.5 px-1 rounded-xl border text-center smooth-transition flex items-center justify-center ${classes}"
          >
            <span class="text-xs font-extrabold">${toEnglishDigits(size)}</span>
          </button>
        `;
      }).join('');
    }

    function selectModalSize(size) {
      if (!activeProductForModal) return;
      if (getSizeStock(activeProductForModal, size) <= 0) return;
      selectedSizeInModal = size;
      document.getElementById('sizeErrorMsg').classList.add('hidden');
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
      if (!activeProductForModal) return;
      if (getTotalStock(activeProductForModal) <= 0) return;

      if (!selectedSizeInModal) {
        document.getElementById('sizeErrorMsg').classList.remove('hidden');
        return;
      }

      const maxQty = getSizeStock(activeProductForModal, selectedSizeInModal);
      const existingIndex = cart.findIndex(
        item =>
          item.productId === activeProductForModal.id &&
          item.size === selectedSizeInModal
      );

      const currentInCart = existingIndex > -1 ? cart[existingIndex].qty : 0;
      if (currentInCart + 1 > maxQty) {
        showToast(TRANSLATIONS[currentLang].maxStockToast);
        return;
      }

      if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
      } else {
        cart.push({
          productId: activeProductForModal.id,
          size: selectedSizeInModal,
          qty: 1
        });
      }

      saveCart();
      updateCartUI();
      closeProductModal();
      showToast(TRANSLATIONS[currentLang].addedToast);
    }

    // 10. CART DRAWER & CHECKOUT LOGIC
    function toggleCart(open) {
      const drawer = document.getElementById('cartDrawer');
      if (open) {
        showCartStep();
        drawer.classList.remove('hidden');
        updateCartUI();
        if (window.lucide) lucide.createIcons();
      } else {
        drawer.classList.add('hidden');
      }
    }

    function browseSneakersFromCart() {
      toggleCart(false);
      const collectionEl = document.getElementById('collection');
      if (collectionEl) {
        collectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function showCartStep() {
      document.getElementById('cartItemsStep').classList.remove('hidden');
      document.getElementById('checkoutFormStep').classList.add('hidden');
      document.getElementById('proceedCheckoutBtn').classList.remove('hidden');
      document.getElementById('drawerTitle').textContent = TRANSLATIONS[currentLang].drawerCartTitle;
      updateCartUI();
    }

    function showCheckoutStep() {
      if (cart.length === 0) return;
      document.getElementById('cartItemsStep').classList.add('hidden');
      document.getElementById('checkoutFormStep').classList.remove('hidden');
      document.getElementById('proceedCheckoutBtn').classList.add('hidden');
      document.getElementById('drawerTitle').textContent = TRANSLATIONS[currentLang].drawerCheckoutTitle;
      updateCartUI();
      if (window.lucide) lucide.createIcons();
    }

    function handleGovernorateChange() {
      const govSelect = document.getElementById('custGov');
      hasSelectedGovernorate = Boolean(govSelect && govSelect.value);
      updateCartUI();
    }

    function handlePhoneInput(inputEl) {
      if (!inputEl) return;
      const cleaned = toEnglishDigits(inputEl.value).replace(/\D/g, '').slice(0, 11);
      if (inputEl.value !== cleaned) {
        inputEl.value = cleaned;
      }
      if (isValidEgyptianMobile(cleaned)) {
        setPhoneErrorMessage(false);
      }
    }

    function handleEnglishNameInput(inputEl) {
      if (!inputEl) return;
      const hasNonEnglish = /[^\x20-\x7E]/.test(inputEl.value);
      const cleaned = inputEl.value.replace(/[^\x20-\x7E]/g, '').replace(/[^A-Za-z\s.'-]/g, '');
      if (inputEl.value !== cleaned) {
        inputEl.value = cleaned;
      }
      if (hasNonEnglish) {
        const msg = currentLang === 'ar'
          ? 'الاسم يجب أن يكون بحروف إنجليزية فقط'
          : 'Full name must be in English letters only';
        setNameErrorMessage(true, msg);
      } else if (isValidEnglishName(cleaned)) {
        setNameErrorMessage(false);
      }
    }

    function handleEnglishEmailInput(inputEl) {
      if (!inputEl) return;
      const hasNonEnglish = /[^\x20-\x7E]/.test(inputEl.value);
      const cleaned = inputEl.value.replace(/[^\x20-\x7E]/g, '').replace(/\s+/g, '');
      if (inputEl.value !== cleaned) {
        inputEl.value = cleaned;
      }
      if (hasNonEnglish) {
        const msg = currentLang === 'ar'
          ? 'البريد الإلكتروني يجب أن يكون بحروف إنجليزية فقط'
          : 'Email must be in English letters only';
        setEmailErrorMessage(true, msg);
      } else if (isValidEnglishEmail(cleaned)) {
        setEmailErrorMessage(false);
      }
    }

    function isValidEnglishName(nameValue) {
      const trimmed = String(nameValue || '').trim();
      return /^[A-Za-z][A-Za-z\s.'-]{1,79}$/.test(trimmed);
    }

    function isValidEgyptianMobile(phoneValue) {
      const normalized = toEnglishDigits(phoneValue).replace(/\D/g, '');
      return /^01[0125]\d{8}$/.test(normalized);
    }

    function isValidEnglishEmail(emailValue) {
      const trimmed = String(emailValue || '').trim();
      if (/[^\x20-\x7E]/.test(trimmed)) return false;
      return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmed);
    }

    function updateCartQty(index, delta) {
      const item = cart[index];
      if (!item) return;

      const product = SNEAKERS.find(p => p.id === item.productId);
      const maxStock = product ? getSizeStock(product, item.size) : 99;
      const newQty = item.qty + delta;

      if (delta > 0 && newQty > maxStock) {
        showToast(TRANSLATIONS[currentLang].maxStockToast);
        return;
      }

      if (newQty <= 0) {
        cart.splice(index, 1);
      } else {
        item.qty = newQty;
      }
      saveCart();
      updateCartUI();
    }

    function removeCartItem(index) {
      cart.splice(index, 1);
      saveCart();
      updateCartUI();
    }

    function saveCart() {
      localStorage.setItem('kavo_cart', JSON.stringify(cart));
    }

    function calculateTotals() {
      const subtotal = cart.reduce((sum, item) => {
        const product = SNEAKERS.find(p => p.id === item.productId);
        return sum + (product ? product.price * item.qty : 0);
      }, 0);

      const govSelect = document.getElementById('custGov');
      const selectedGov = govSelect ? govSelect.value : '';
      const isCheckoutVisible = !document.getElementById('checkoutFormStep').classList.contains('hidden');
      const showShippingRow = isCheckoutVisible && hasSelectedGovernorate && Boolean(selectedGov) && subtotal > 0;

      let shipping = 0;
      if (showShippingRow) {
        shipping = subtotal >= 2500 ? 0 : (SHIPPING_RATES[selectedGov] ?? 100);
      }

      return { subtotal, shipping, showShippingRow, total: subtotal + shipping };
    }

    function updateCartUI() {
      const t = TRANSLATIONS[currentLang];
      const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('cartBadge').textContent = formatEnNumber(totalItems);

      const listEl = document.getElementById('cartItemsList');
      const emptyEl = document.getElementById('emptyCartState');
      const proceedBtn = document.getElementById('proceedCheckoutBtn');

      if (cart.length === 0) {
        listEl.innerHTML = '';
        emptyEl.classList.remove('hidden');
        proceedBtn.disabled = true;
        proceedBtn.classList.add('opacity-50', 'cursor-not-allowed');
      } else {
        emptyEl.classList.add('hidden');
        proceedBtn.disabled = false;
        proceedBtn.classList.remove('opacity-50', 'cursor-not-allowed');

        listEl.innerHTML = cart.map((item, idx) => {
          const product = SNEAKERS.find(p => p.id === item.productId);
          if (!product) return '';
          const name = currentLang === 'ar' ? product.nameAr : product.nameEn;
          const itemFallback = createSneakerSvgDataUri(product.nameEn || 'KAVO', '#F6F4EB', '#234224');

          return `
            <div class="bg-white p-3.5 rounded-2xl border border-kavo-green/12 flex items-center gap-3.5 shadow-2xs">
              <img src="${product.image}" alt="${name}" onerror="this.onerror=null;this.src='${itemFallback}';" class="w-16 h-16 rounded-xl object-cover bg-kavo-cream shrink-0" />
              <div class="flex-1 min-w-0">
                <h4 class="font-bold text-sm text-kavo-green truncate">${name}</h4>
                <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                  <span class="inline-block text-[11px] font-bold bg-kavo-cream text-kavo-charcoal px-2 py-0.5 rounded-md">
                    ${t.sizeWord}: ${toEnglishDigits(item.size)}
                  </span>
                </div>
                <p class="text-xs font-extrabold text-kavo-charcoal mt-1">${formatEnNumber(product.price * item.qty)} ${t.currency}</p>
              </div>
              <div class="flex flex-col items-end gap-2">
                <button type="button" onclick="removeCartItem(${idx})" class="text-gray-400 hover:text-red-500 cursor-pointer">
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
                <div class="flex items-center gap-1.5 bg-kavo-cream rounded-full px-2 py-0.5 border border-kavo-green/15">
                  <button type="button" onclick="updateCartQty(${idx}, -1)" class="w-5 h-5 rounded-full flex items-center justify-center text-kavo-green font-bold hover:bg-white cursor-pointer">-</button>
                  <span class="text-xs font-extrabold px-1">${formatEnNumber(item.qty)}</span>
                  <button type="button" onclick="updateCartQty(${idx}, 1)" class="w-5 h-5 rounded-full flex items-center justify-center text-kavo-green font-bold hover:bg-white cursor-pointer">+</button>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }

      const { subtotal, shipping, showShippingRow, total } = calculateTotals();
      document.getElementById('subtotalValue').textContent = `${formatEnNumber(subtotal)} ${t.currency}`;

      const shippingRowEl = document.getElementById('shippingFeeRow');
      if (showShippingRow) {
        shippingRowEl.classList.remove('hidden');
        shippingRowEl.classList.add('flex');
        document.getElementById('shippingValue').textContent = shipping === 0 ? t.freeShipping : `${formatEnNumber(shipping)} ${t.currency}`;
      } else {
        shippingRowEl.classList.add('hidden');
        shippingRowEl.classList.remove('flex');
      }

      document.getElementById('totalValue').textContent = `${formatEnNumber(total)} ${t.currency}`;

      if (window.lucide) lucide.createIcons();
    }

    // 11. ORDER SUBMISSION, SUPABASE PERSISTENCE & TEMPORARY STATUS MESSAGE
    function splitBilingual(value, preferArabic) {
      const str = String(value || '');
      if (!str.includes('/')) return str.trim();
      const parts = str.split('/').map(s => s.trim());
      return preferArabic ? (parts[0] || parts[1]) : (parts[1] || parts[0]);
    }

    function buildLocalizedOrderSummary(orderRecord, lang) {
      if (lang === 'ar') {
        const formatMoneyAr = (amount) => `${formatEnNumber(amount)} ج.م`;
        const shippingTextAr = orderRecord.shipping === 0 ? 'مجاني' : formatMoneyAr(orderRecord.shipping);

        const itemsLinesAr = orderRecord.items.flatMap((item, idx) => {
          const product = SNEAKERS.find(p => p.id === item.id);
          const itemNameAr = item.nameAr || (product ? product.nameAr : item.name);
          return [
            `${toEnglishDigits(idx + 1)}. ${itemNameAr}`,
            `   المقاس: ${toEnglishDigits(item.size)}`,
            `   الكمية: ${toEnglishDigits(item.qty)}`,
            `   السعر: ${formatMoneyAr(item.lineTotal)}`
          ];
        });

        return [
          `متجر كافو للأسنيكرز - طلب جديد`,
          `----------------------------------------`,
          `رقم الطلب: ${orderRecord.orderId}`,
          `الاسم: ${orderRecord.customerName}`,
          `الموبايل: ${orderRecord.phone}`,
          `البريد الإلكتروني: ${orderRecord.customerEmail}`,
          `المحافظة: ${splitBilingual(orderRecord.governorate, true)}`,
          `العنوان: ${orderRecord.address}`,
          orderRecord.notes ? `ملاحظات: ${orderRecord.notes}` : null,
          `----------------------------------------`,
          `المنتجات المطلوبة:`,
          ...itemsLinesAr,
          `----------------------------------------`,
          `المجموع الفرعي: ${formatMoneyAr(orderRecord.subtotal)}`,
          `مصاريف الشحن: ${shippingTextAr}`,
          `الإجمالي: ${formatMoneyAr(orderRecord.total)}`,
          `----------------------------------------`
        ].filter(Boolean).join('\n');
      }

      const formatMoneyEn = (amount) => `${formatEnNumber(amount)} EGP`;
      const shippingTextEn = orderRecord.shipping === 0 ? 'FREE' : formatMoneyEn(orderRecord.shipping);

      const itemsLinesEn = orderRecord.items.flatMap((item, idx) => {
        const cleanName = splitBilingual(item.name, false);
        return [
          `${toEnglishDigits(idx + 1)}. ${cleanName}`,
          `   Size: ${toEnglishDigits(item.size)}`,
          `   Qty: ${toEnglishDigits(item.qty)}`,
          `   Price: ${formatMoneyEn(item.lineTotal)}`
        ];
      });

      return [
        `KAVO SNEAKERS STORE - NEW ORDER`,
        `----------------------------------------`,
        `Order ID: ${orderRecord.orderId}`,
        `Name: ${orderRecord.customerName}`,
        `Phone: ${orderRecord.phone}`,
        `Email: ${orderRecord.customerEmail}`,
        `Governorate: ${splitBilingual(orderRecord.governorate, false)}`,
        `Address: ${orderRecord.address}`,
        orderRecord.notes ? `Notes: ${orderRecord.notes}` : null,
        `----------------------------------------`,
        `Items Ordered:`,
        ...itemsLinesEn,
        `----------------------------------------`,
        `Subtotal: ${formatMoneyEn(orderRecord.subtotal)}`,
        `Shipping: ${shippingTextEn}`,
        `Total: ${formatMoneyEn(orderRecord.total)}`,
        `----------------------------------------`
      ].filter(Boolean).join('\n');
    }

    function showTemporaryOrderStatus() {
      const banner = document.getElementById('orderConfirmationBanner');
      const titleEl = document.getElementById('orderConfirmationTitle');
      const textEl = document.getElementById('orderConfirmationText');
      if (!banner || !textEl) return;

      const isAr = currentLang === 'ar';
      if (titleEl) {
        titleEl.textContent = isAr
          ? 'الأوردر تحت التنفيذ'
          : 'Your order is in progress';
      }
      textEl.textContent = isAr
        ? 'سوف يتم التواصل معك على الواتساب لإتمام الأوردر'
        : 'You will be contacted on WhatsApp to complete the order';

      banner.classList.remove('hidden');
      banner.classList.add('flex');
      if (window.lucide) lucide.createIcons();

      clearTimeout(orderBannerTimeout);
      orderBannerTimeout = setTimeout(() => {
        banner.classList.add('hidden');
        banner.classList.remove('flex');
      }, 5000);
    }

    function setPhoneErrorMessage(show, message = '') {
      const errEl = document.getElementById('phoneErrorMsg');
      const inputEl = document.getElementById('custPhone');
      if (!errEl || !inputEl) return;

      if (show && message) {
        errEl.textContent = message;
        errEl.classList.remove('hidden');
        inputEl.classList.remove('border-kavo-green/20');
        inputEl.classList.add('border-red-500');
      } else {
        errEl.textContent = '';
        errEl.classList.add('hidden');
        inputEl.classList.remove('border-red-500');
        inputEl.classList.add('border-kavo-green/20');
      }
    }

    function setNameErrorMessage(show, message = '') {
      const errEl = document.getElementById('nameErrorMsg');
      const inputEl = document.getElementById('custName');
      if (!errEl || !inputEl) return;

      if (show && message) {
        errEl.textContent = message;
        errEl.classList.remove('hidden');
        inputEl.classList.remove('border-kavo-green/20');
        inputEl.classList.add('border-red-500');
      } else {
        errEl.textContent = '';
        errEl.classList.add('hidden');
        inputEl.classList.remove('border-red-500');
        inputEl.classList.add('border-kavo-green/20');
      }
    }

    function setEmailErrorMessage(show, message = '') {
      const errEl = document.getElementById('emailErrorMsg');
      const inputEl = document.getElementById('custEmail');
      if (!errEl || !inputEl) return;

      if (show && message) {
        errEl.textContent = message;
        errEl.classList.remove('hidden');
        inputEl.classList.remove('border-kavo-green/20');
        inputEl.classList.add('border-red-500');
      } else {
        errEl.textContent = '';
        errEl.classList.add('hidden');
        inputEl.classList.remove('border-red-500');
        inputEl.classList.add('border-kavo-green/20');
      }
    }

    async function submitOrder(event) {
      event.preventDefault();
      const t = TRANSLATIONS[currentLang];

      const nameInput = document.getElementById('custName');
      const phoneInput = document.getElementById('custPhone');
      const emailInput = document.getElementById('custEmail');
      const govSelect = document.getElementById('custGov');
      const addressInput = document.getElementById('custAddress');
      const notesInput = document.getElementById('custNotes');

      const name = nameInput.value.trim();
      const phone = toEnglishDigits(phoneInput.value).replace(/\D/g, '');
      const email = emailInput.value.trim();
      const gov = govSelect.value;
      const address = addressInput.value.trim();
      const notes = notesInput.value.trim();

      setPhoneErrorMessage(false);
      setNameErrorMessage(false);
      setEmailErrorMessage(false);

      if (!name || !phone || !email || !gov || !address) {
        if (!name || !isValidEnglishName(name)) {
          setNameErrorMessage(true, t.invalidNameToast);
        }
        if (!phone || !isValidEgyptianMobile(phone)) {
          setPhoneErrorMessage(true, t.invalidPhoneToast);
        }
        if (!email || !isValidEnglishEmail(email)) {
          setEmailErrorMessage(true, t.invalidEmailToast);
        }
        nameInput.reportValidity();
        phoneInput.reportValidity();
        emailInput.reportValidity();
        govSelect.reportValidity();
        addressInput.reportValidity();
        return;
      }

      if (!isValidEnglishName(name)) {
        nameInput.focus();
        setNameErrorMessage(true, t.invalidNameToast);
        showToast(t.invalidNameToast);
        return;
      }

      if (!isValidEgyptianMobile(phone)) {
        phoneInput.focus();
        setPhoneErrorMessage(true, t.invalidPhoneToast);
        showToast(t.invalidPhoneToast);
        return;
      }

      if (!isValidEnglishEmail(email)) {
        emailInput.focus();
        setEmailErrorMessage(true, t.invalidEmailToast);
        showToast(t.invalidEmailToast);
        return;
      }

      hasSelectedGovernorate = true;
      const { subtotal, shipping, total } = calculateTotals();
      const orderId = `KAVO-${toEnglishDigits(Math.floor(100000 + Math.random() * 900000))}`;

      const itemsDetailed = cart.map(item => {
        const lookupId = item.productId || item.id;
        const product = SNEAKERS.find(p => p.id === lookupId) || {};
        const name = currentLang === 'ar'
          ? (item.nameAr || product.nameAr || item.name || lookupId)
          : (item.nameEn || product.nameEn || item.name || lookupId);

        const description = currentLang === 'ar'
          ? (item.descAr || product.descAr || item.descEn || product.descEn || product.color || '')
          : (item.descEn || product.descEn || item.descAr || product.descAr || product.color || '');

        return {
          name,
          description: String(description).trim(),
          size: Number(item.size) || item.size
        };
      });

      const itemsForSupabase = itemsDetailed;
      const itemsForRecord = cart.map((item, idx) => {
        const lookupId = item.productId || item.id;
        const product = SNEAKERS.find(p => p.id === lookupId) || {};
        const unitPrice = Number(product.price) || 0;
        const qty = Number(item.qty) || 1;
        return {
          ...itemsDetailed[idx],
          id: lookupId,
          nameAr: product.nameAr || itemsDetailed[idx].name,
          qty,
          unitPrice,
          lineTotal: unitPrice * qty
        };
      });

      const orderRecord = {
        orderId,
        createdAt: new Date().toISOString(),
        customerName: name,
        phone,
        customerEmail: email,
        governorate: gov,
        address,
        notes,
        items: itemsForRecord,
        subtotal,
        shipping,
        total,
        status: 'pending_deposit'
      };

      let saved = false;
if (supabaseClient) {
  const { error } = await supabaseClient.from('orders').insert([{
    order_code: orderId,
    customer_name: name,
    customer_phone: phone,
    customer_email: email,
    governorate: gov,
    address,
    notes,
    items: itemsForSupabase,
    subtotal,
    shipping,
    total,
    status: 'pending_deposit'
  }]);
  if (error) console.error(error);
  saved = !error;
}
if (!saved) {
  showToast(currentLang === 'ar'
    ? 'حصلت مشكلة، جرب تاني أو كلمنا واتساب'
    : 'Something went wrong. Try again or contact us on WhatsApp');
  return;
}

      if (ownerSettings.formspreeUrl) {
        fetch(ownerSettings.formspreeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            orderId,
            customerName: name,
            phone,
            customerEmail: email,
            governorate: gov,
            address,
            notes,
            total,
            status: 'pending_deposit',
            summary: buildLocalizedOrderSummary(orderRecord, 'en')
          })
        }).catch(() => {});
      }

      ordersLog.unshift(orderRecord);
      localStorage.setItem('kavo_orders_log', JSON.stringify(ordersLog));

      cart = [];
      hasSelectedGovernorate = false;
      saveCart();
      updateCartUI();
      toggleCart(false);
      document.getElementById('checkoutFormStep').reset();

      showTemporaryOrderStatus();
    }

    // 12. OWNER SETTINGS & ORDERS LOG MODALS
    function openSettingsModal() {
      document.getElementById('ownerEmailInput').value = ownerSettings.email || '';
      document.getElementById('formspreeUrlInput').value = ownerSettings.formspreeUrl || '';
      const modal = document.getElementById('settingsModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }

    function closeSettingsModal() {
      const modal = document.getElementById('settingsModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function saveOwnerSettings() {
      ownerSettings = {
        email: document.getElementById('ownerEmailInput').value.trim(),
        formspreeUrl: document.getElementById('formspreeUrlInput').value.trim()
      };
      localStorage.setItem('kavo_owner_settings', JSON.stringify(ownerSettings));
      closeSettingsModal();
      showToast(TRANSLATIONS[currentLang].settingsSavedToast);
    }

    function openOrdersLogModal() {
      const listEl = document.getElementById('ordersLogList');
      if (ordersLog.length === 0) {
        listEl.innerHTML = `<p class="text-center text-sm text-gray-500 py-8">No orders recorded yet.</p>`;
      } else {
        listEl.innerHTML = ordersLog.map(ord => `
          <div class="p-4 rounded-2xl bg-kavo-creamLight border border-kavo-green/15 text-xs space-y-1.5">
            <div class="flex items-center justify-between font-extrabold text-kavo-green">
              <span>${ord.orderId}</span>
              <span>${formatEnNumber(ord.total)} EGP</span>
            </div>
            <p class="font-bold text-kavo-charcoal">${ord.customerName} — <span dir="ltr">${ord.phone}</span></p>
            <p class="text-kavo-charcoal/75">${ord.governorate} | ${ord.address}</p>
            <p class="text-kavo-sage font-semibold">
           ${ord.items.map(i => `${i.name} (${toEnglishDigits(i.size)}${i.qty ? ` x ${toEnglishDigits(i.qty)}` : ''})`).join(' | ')}   
           </p>
          </div>
        `).join('');
      }
      const modal = document.getElementById('ordersLogModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeOrdersLogModal() {
      const modal = document.getElementById('ordersLogModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function showToast(msg) {
      const toast = document.getElementById('toastBox');
      document.getElementById('toastMessage').textContent = msg;
      toast.classList.remove('hidden');
      toast.classList.add('flex');
      if (window.lucide) lucide.createIcons();

      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
      }, 3500);
    }

// الصقي هذا الكود في نهاية js/script.js (أو جربيه في Console) لفحص المفاتيح وتطبيق الترجمة
(function fixArabicTranslation() {
  if (typeof TRANSLATIONS === 'undefined') {
    console.warn('TRANSLATIONS غير معرّف');
    return;
  }

  const lang = typeof currentLang !== 'undefined' ? currentLang : document.documentElement.lang;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;

  // 1. فحص مفاتيح data-i18n غير الموجودة في القاموس
  const missingKeys = new Set();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key && !(key in dict)) {
      missingKeys.add(key);
    } else if (key && dict[key] != null) {
      el.textContent = dict[key];
    }
  });

  if (missingKeys.size > 0) {
    console.warn('مفاتيح data-i18n غير موجودة في TRANSLATIONS.' + lang + ':', Array.from(missingKeys));
  }

  // 2. تحديث placeholder البحث
  const searchInput = document.getElementById('searchInput');
  if (searchInput && dict.searchPlaceholder) {
    searchInput.placeholder = dict.searchPlaceholder;
  }

  // 3. تحديث خيارات الترتيب
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const map = {
      all: dict.sortAllSneakers,
      'price-asc': dict.sortPriceAsc,
      'price-desc': dict.sortPriceDesc,
      'best-seller': dict.sortBestSeller
    };
    Array.from(sortSelect.options).forEach(opt => {
      if (map[opt.value]) opt.textContent = map[opt.value];
    });
  }

  // 4. إعادة رسم التبويبات والمنتجات والسلة إن وُجدت دوالها
  if (typeof renderCategoryTabs === 'function') renderCategoryTabs();
  if (typeof renderProducts === 'function') renderProducts();
  if (typeof updateCartUI === 'function') updateCartUI();
})();//     function toggleMobileMenu(forceState) {
//   const drawer = document.getElementById('mobileDrawer');
//   const backdrop = document.getElementById('mobileMenuBackdrop');
//   const btn = document.getElementById('mobileMenuBtn');
//   if (!drawer || !backdrop) return;

//   const isCurrentlyOpen = drawer.dataset.open === 'true';
//   const shouldOpen = typeof forceState === 'boolean' ? forceState : !isCurrentlyOpen;

//   drawer.dataset.open = String(shouldOpen);
//   drawer.setAttribute('aria-hidden', String(!shouldOpen));
//   if (btn) btn.setAttribute('aria-expanded', String(shouldOpen));

//   if (shouldOpen) {
//     backdrop.classList.remove('opacity-0', 'pointer-events-none');
//     backdrop.classList.add('opacity-100');
//     drawer.classList.remove('-translate-x-full', 'rtl:translate-x-full');
//     drawer.classList.add('translate-x-0');
//     document.body.classList.add('overflow-hidden');
//   } else {
//     backdrop.classList.add('opacity-0', 'pointer-events-none');
//     backdrop.classList.remove('opacity-100');
//     drawer.classList.add('-translate-x-full', 'rtl:translate-x-full');
//     drawer.classList.remove('translate-x-0');
//     document.body.classList.remove('overflow-hidden');
//   }

//   if (window.lucide && typeof window.lucide.createIcons === 'function') {
//     window.lucide.createIcons();
//   }
// }

// document.addEventListener('keydown', (e) => {
//   if (e.key === 'Escape') {
//     toggleMobileMenu(false);
//   }
// });