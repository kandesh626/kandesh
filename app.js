document.addEventListener('DOMContentLoaded', () => {
    // 🔑 کلیلەکانی سوپابەیسی تایبەت بە کاندێش
    const SUPABASE_URL = "https://wmkbvnaktkiyahlanfxk.supabase.co";
    const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indta2J2bmFrdGtpeWFobGFuZnhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NTQ3NDgsImV4cCI6MjA5NDUzMDc0OH0.1ifbSbiDg3r2mre1yK9Xmvxd2JD5BnhSAZreYTYAB0U";

    const searchInput = document.getElementById('searchInput');
    const brandsFilter = document.getElementById('brandsFilter');
    const productGrid = document.querySelector('.products-container');
    
    const productModal = document.getElementById('productModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    const modalImg = document.getElementById('modalImg');
    const modalPrice = document.getElementById('modalPrice');
    const modalTitle = document.getElementById('modalTitle');
    const modalBrand = document.getElementById('modalBrand');
    const modalStorage = document.getElementById('modalStorage');
    const modalColor = document.getElementById('modalColor');
    const modalCondition = document.getElementById('modalCondition');
    const modalCity = document.getElementById('modalCity');
    const modalNote = document.getElementById('modalNote');
    const modalPhoneDisplay = document.getElementById('modalPhoneDisplay');
    const phoneLink = document.getElementById('phoneLink');
    const whatsappLink = document.getElementById('whatsappLink');
    
    const openAddPostBtn = document.getElementById('openAddPostBtn');
    const sellerModal = document.getElementById('sellerModal');
    const closeSellerModalBtn = document.getElementById('closeSellerModalBtn');
    const addPostForm = document.getElementById('addPostForm');
    const phoneImageInput = document.getElementById('phoneImage');
    const receiptImageInput = document.getElementById('receiptImage');
    const phoneImgPreview = document.getElementById('phoneImgPreview');
    const receiptImgPreview = document.getElementById('receiptImgPreview');

    let livePosts = []; 
    let activeBrand = 'all';

    // 📱 داتابەیسی ٧ براندەکە
    const brandDependentData = {
        "Apple": {
            models: ["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 17", "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13 mini", "iPhone 13", "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12 mini", "iPhone 12", "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11", "iPhone XS Max", "iPhone XS", "iPhone XR", "iPhone X", "iPhone 8 Plus", "iPhone 8", "iPhone 7 Plus", "iPhone 7", "iPhone SE"],
            storage: ["32 GB", "64 GB", "128 GB", "256 GB", "512 GB", "1 TB"],
            colors: ["تیتانیۆمی سروشتی", "تیتانیۆمی سپی", "ڕەشی گەردوونی", "زێڕینی", "زیوی", "شین", "سەوز", "سوور", "مۆر"]
        },
        "Samsung": {
            models: ["Galaxy S26 Ultra", "Galaxy S26+", "Galaxy S26", "Galaxy S25 Ultra", "Galaxy S25+", "Galaxy S25", "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23", "Galaxy S22 Ultra", "Galaxy S22+", "Galaxy S22", "Galaxy S21 Ultra", "Galaxy S21+", "Galaxy S21", "Galaxy S20 Ultra", "Galaxy Note 20 Ultra", "Galaxy Note 10+", "Galaxy Z Fold6", "Galaxy Z Flip6", "Galaxy Z Fold5", "Galaxy Z Flip5", "Galaxy A55 5G", "Galaxy A35 5G", "Galaxy A25 5G", "Galaxy A15", "Galaxy A54 5G", "Galaxy A34 5G", "Galaxy A73 5G", "Galaxy A53 5G"],
            storage: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"],
            colors: ["ڕەشی فانتۆم", "خۆڵەمێشی تیتانیۆم", "سپی کریستاڵی", "شینی ئاسمانی", "زەردی تیتانیۆم", "سەوز"]
        },
        "Infinix": {
            models: ["Infinix GT 20 Pro", "Infinix GT 10 Pro", "Infinix Note 40 Pro", "Infinix Note 40", "Infinix Note 30 Pro", "Infinix Note 30", "Infinix Note 12 Pro", "Infinix Note 11 Pro", "Infinix Note 10 Pro", "Infinix Zero 40 5G", "Infinix Zero 30 5G", "Infinix Zero Ultra", "Infinix Hot 50 Pro", "Infinix Hot 40 Pro", "Infinix Hot 30", "Infinix Hot 20", "Infinix Hot 12"],
            storage: ["64 GB", "128 GB", "256 GB", "512 GB"],
            colors: ["ڕەشی سایبەر", "بێجی مۆدێرن", "شینی گەردوونی", "زێڕینی تایبەت", "سەوزی کریستاڵی"]
        },
        "Xiaomi": {
            models: ["Xiaomi 14 Ultra", "Xiaomi 14 Pro", "Xiaomi 14", "Xiaomi 13 Ultra", "Xiaomi 13 Pro", "Xiaomi 13", "Redmi Note 13 Pro+", "Redmi Note 13 Pro", "Redmi Note 13", "Redmi Note 12 Pro+", "Redmi Note 12 Pro", "Redmi Note 12", "Redmi Note 11 Pro", "Redmi Note 10 Pro", "Redmi Note 9 Pro", "POCO F6 Pro", "POCO X6 Pro", "POCO F5 Pro", "POCO X5 Pro"],
            storage: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"],
            colors: ["ڕەشی کلاسیک", "سپی گەشاوە", "سەوزی سروشتی", "خۆڵەمێشی", "شینی تێر"]
        },
        "Honor": {
            models: ["Honor Magic6 Pro", "Honor Magic5 Pro", "Honor Magic4 Pro", "Honor 200 Pro", "Honor 200", "Honor 90", "Honor 70", "Honor X9b 5G", "Honor X8b", "Honor X7b", "Honor X9a 5G", "Honor X8a", "Honor X7a", "Honor 50"],
            storage: ["128 GB", "256 GB", "512 GB"],
            colors: ["سەوزی زێڕینی", "ڕەشی مات", "سپی مرواری", "زیوی درەوشاوە", "شینی ئۆقیانووسی"]
        },
        "Realme": {
            models: ["Realme GT 6", "Realme GT 5 Pro", "Realme GT Neo 6", "Realme 13 Pro+", "Realme 13 Pro", "Realme 12 Pro+", "Realme 12 Pro", "Realme 11 Pro+", "Realme 11 Pro", "Realme 10 Pro+", "Realme 9 Pro+", "Realme C67", "Realme C55", "Realme C53", "Realme C35"],
            storage: ["64 GB", "128 GB", "256 GB", "512 GB"],
            colors: ["زێڕینی بیابان", "ڕەشی ڕووناك", "سەوزی تاریك", "سپی مۆدێرن", "شینی ئاسمانی"]
        },
        "Huawei": {
            models: ["Huawei Pura 70 Ultra", "Huawei Pura 70 Pro", "Huawei Pura 70", "Huawei Mate 60 Pro+", "Huawei Mate 60 Pro", "Huawei Mate 50 Pro", "Huawei P60 Pro", "Huawei P50 Pro", "Huawei P40 Pro", "Huawei P30 Pro", "Huawei Nova 12 Pro", "Huawei Nova 11 Pro", "Huawei Nova 10 Pro", "Huawei Nova 9"],
            storage: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"],
            colors: ["ڕەشی شاهانە", "سەوزی سروشتی", "سپی مرواری", "زێڕینی گەشاوە", "خۆڵەمێشی کلاسیک"]
        }
    };

    // 🚀 هێنانی داتاکان ڕاستەوخۆ لە Supabaseەوە
    async function fetchApprovedPosts() {
        try {
            const response = await fetch(`${SUPABASE_URL}/rest/v1/posts?select=*`, {
                method: "GET",
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": `Bearer ${SUPABASE_KEY}`
                }
            });
            livePosts = await response.json();
            renderProductCards(livePosts);
        } catch (error) {
            console.error('Error fetching from Supabase:', error);
        }
    }

    function renderProductCards(posts) {
        if (!productGrid) return;
        productGrid.innerHTML = ''; 

        if (!posts || posts.length === 0) {
            productGrid.innerHTML = `<div class="col-span-full text-center text-gray-400 py-12" style="width: 100%; grid-column: 1/-1;">📦 هیچ مۆبایلێک لایڤ نییە ئێستا.</div>`;
            return;
        }

        posts.forEach(post => {
            const card = document.createElement('div');
            card.className = "product-card";
            card.setAttribute('data-id', post.id);
            card.setAttribute('data-brand', post.brand);
            
            let cityKurdish = post.city === "Erbil" ? "هەولێر" : post.city === "Sulaymaniyah" ? "سلێمانی" : post.city === "Duhok" ? "دهۆک" : post.city === "Kirkuk" ? "کەرکوک" : "هەڵەبجە";

            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${post.phoneImage}" alt="${post.model}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${post.model}</h3>
                    <div class="product-meta">
                        <span>📍 ${cityKurdish}</span>
                        <span>✨ دۆخ: ${post.condition}</span>
                    </div>
                    <div class="product-price">${post.price}</div>
                </div>
            `;

            card.addEventListener('click', () => openProductModal(post));
            productGrid.appendChild(card);
        });
    }

    function openProductModal(data) {
        modalImg.src = data.phoneImage; 
        modalTitle.textContent = data.model; 
        modalPrice.textContent = data.price;
        modalBrand.textContent = data.brand; 
        modalStorage.textContent = data.storage; 
        modalColor.textContent = data.color;
        modalCondition.textContent = data.condition; 
        modalCity.textContent = data.city === "Erbil" ? "هەولێر" : data.city === "Sulaymaniyah" ? "سلێمانی" : data.city === "Duhok" ? "دهۆک" : data.city === "Kirkuk" ? "کەرکوک" : "هەڵەبجە"; 
        modalNote.textContent = data.note || 'تێبینی نییە.';
        modalPhoneDisplay.textContent = data.sellerPhone;
        
        phoneLink.href = `tel:${data.sellerPhone}`;
        let fPhone = data.sellerPhone.trim().startsWith('0') ? '964' + data.sellerPhone.trim().substring(1) : data.sellerPhone.trim();
        whatsappLink.href = `https://wa.me/${fPhone}?text=${encodeURIComponent('سڵاو، من پۆستی مۆبایلی ('+data.model+')م بینی لەسەر سایتی Mobile IQ، هێشتا ماوە؟')}`;
        
        productModal.style.display = 'block'; 
        document.body.style.overflow = 'hidden';
    }

    if(closeModalBtn) {
        closeModalBtn.addEventListener('click', () => { productModal.style.display = 'none'; document.body.style.overflow = 'auto'; });
    }

    // فلتەر و سێرچ
    if(brandsFilter) {
        brandsFilter.addEventListener('click', (e) => {
            const chip = e.target.closest('.brand-chip');
            if (!chip) return;
            document.querySelector('.brand-chip.active').classList.remove('active');
            chip.classList.add('active');
            activeBrand = chip.getAttribute('data-brand');
            filterProducts();
        });
    }

    if(searchInput) searchInput.addEventListener('input', filterProducts);

    function filterProducts() {
        const searchText = searchInput.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.product-card');
        
        cards.forEach(card => {
            const title = card.querySelector('.product-title').textContent.toLowerCase();
            const brand = card.getAttribute('data-brand');
            const matchesBrand = (activeBrand === 'all' || brand.toLowerCase() === activeBrand.toLowerCase());
            const matchesSearch = title.includes(searchText);
            card.style.display = (matchesBrand && matchesSearch) ? 'block' : 'none';
        });
    }

    // پڕکردنەوەی براندەکان
    const brandDropdownOptionsBox = document.querySelector('#brandDropdown .select-options-box');
    if (brandDropdownOptionsBox) {
        brandDropdownOptionsBox.innerHTML = ''; 
        Object.keys(brandDependentData).forEach(brand => {
            const opt = document.createElement('div');
            opt.className = 'option-item';
            opt.setAttribute('data-value', brand);
            opt.textContent = brand;
            brandDropdownOptionsBox.appendChild(opt);
        });
    }

    function setupCustomDropdown(containerId, onSelectCallback) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const trigger = container.querySelector('.select-trigger');
        const optionsBox = container.querySelector('.select-options-box');
        const hiddenInput = container.querySelector('input[type="hidden"]');

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (container.classList.contains('disabled')) return;
            document.querySelectorAll('.custom-select-container').forEach(el => {
                if (el !== container) el.classList.remove('open');
            });
            container.classList.toggle('open');
        });

        optionsBox.addEventListener('click', (e) => {
            const item = e.target.closest('.option-item');
            if (!item) return;

            const value = item.getAttribute('data-value');
            const text = item.textContent;

            trigger.textContent = text;
            hiddenInput.value = value; 
            
            optionsBox.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
            item.classList.add('selected');
            container.classList.remove('open');

            if (onSelectCallback) onSelectCallback(value);
        });
    }

    setupCustomDropdown('brandDropdown', (brand) => {
        const data = brandDependentData[brand];
        resetDropdown('modelDropdown', 'مۆدێلی مۆبایلەکە هەڵبژێره...');
        resetDropdown('storageDropdown', 'قەبارەی بیرگە هەڵبژێره...');
        resetDropdown('colorDropdown', 'ڕەنگی مۆبایلەکە هەڵبژێره...');

        if (data) {
            populateOptions('modelDropdown', data.models);
            populateOptions('storageDropdown', data.storage);
            populateOptions('colorDropdown', data.colors);
        }
    });

    setupCustomDropdown('modelDropdown');
    setupCustomDropdown('storageDropdown');
    setupCustomDropdown('colorDropdown');
    setupCustomDropdown('cityDropdown');

    function resetDropdown(id, placeholder) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('disabled');
        el.querySelector('.select-trigger').textContent = placeholder;
        el.querySelector('input[type="hidden"]').value = '';
        el.querySelector('.select-options-box').innerHTML = '';
    }

    function populateOptions(id, array) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('disabled');
        const box = el.querySelector('.select-options-box');
        box.innerHTML = '';
        
        array.forEach(val => {
            const item = document.createElement('div');
            item.className = 'option-item';
            item.setAttribute('data-value', val);
            item.textContent = val;
            box.appendChild(item);
        });
    }

    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-select-container').forEach(el => el.classList.remove('open'));
    });

    // گۆڕینی وێنە بۆ دەق (Base64) بۆ پاشەکەوتکردن بەخۆڕایی
    function toBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }

    if(phoneImageInput) {
        phoneImageInput.addEventListener('change', () => {
            if (phoneImageInput.files.length > 0) { phoneImgPreview.textContent = `📸 هەڵبژێردرا: ${phoneImageInput.files[0].name}`; }
        });
    }
    if(receiptImageInput) {
        receiptImageInput.addEventListener('change', () => {
            if (receiptImageInput.files.length > 0) { receiptImgPreview.textContent = `🧾 هەڵبژێردرا: ${receiptImageInput.files[0].name}`; }
        });
    }

    if(openAddPostBtn) {
        openAddPostBtn.addEventListener('click', () => { sellerModal.style.display = 'block'; document.body.style.overflow = 'hidden'; });
    }
    if(closeSellerModalBtn) {
        closeSellerModalBtn.addEventListener('click', () => { sellerModal.style.display = 'none'; document.body.style.overflow = 'auto'; });
    }

    // 📤 ناردنی پۆستی نوێ بۆ Supabase
    if(addPostForm) {
        addPostForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            try {
                let phoneBase64 = "";
                let receiptBase64 = "";

                if(phoneImageInput.files[0]) phoneBase64 = await toBase64(phoneImageInput.files[0]);
                if(receiptImageInput.files[0]) receiptBase64 = await toBase64(receiptImageInput.files[0]);

                const postData = {
                    sellerName: document.getElementById('sellerName').value,
                    sellerPhone: document.getElementById('sellerPhone').value,
                    brand: document.getElementById('brandSelect').value,
                    model: document.getElementById('phoneModelSelect').value, 
                    price: document.getElementById('phonePrice').value,
                    storage: document.getElementById('storageSelect').value,
                    color: document.getElementById('colorSelect').value,
                    condition: document.getElementById('phoneCondition').value,
                    city: document.getElementById('citySelect').value,
                    note: document.getElementById('phoneNote').value,
                    phoneImage: phoneBase64,
                    receiptImage: receiptBase64
                };

                const response = await fetch(`${SUPABASE_URL}/rest/v1/posts`, {
                    method: 'POST',
                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Authorization": `Bearer ${SUPABASE_KEY}`,
                        "Content-Type": "application/json",
                        "Prefer": "return=minimal"
                    },
                    body: JSON.stringify(postData)
                });

                if (response.ok) {
                    alert("🎉 پۆستەکەت بە سەرکەوتوویی تۆمارکرا!");
                    sellerModal.style.display = 'none'; 
                    document.body.style.overflow = 'auto';
                    addPostForm.reset();
                    fetchApprovedPosts(); 
                } else {
                    alert(`⚠️ کێشەیەک هەیە لە ناردنی داتا`);
                }
            } catch (error) {
                alert('❌ خەتا لە پەیوەندی داتابەیس!');
            }
        });
    }

    fetchApprovedPosts();
});
