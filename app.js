document.addEventListener('DOMContentLoaded', () => {
    // ---- STATE MANAGEMENT ----
    let cart = JSON.parse(localStorage.getItem('agridirect_cart')) || [];
    let currentLang = localStorage.getItem('agridirect_lang') || 'en';
    
    // Global Elements
    const cartCountEl = document.getElementById('cart-count');
    const toast = document.getElementById('toast');

    // Update Cart Count in Navbar
    function updateCartCount() {
        if (cartCountEl) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountEl.textContent = totalItems;
        }
    }
    updateCartCount();

    function saveCart() {
        localStorage.setItem('agridirect_cart', JSON.stringify(cart));
        updateCartCount();
    }

    function showToast(message) {
        if(!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // ---- TRANSLATIONS ----
    const translations = {
        en: {
            nav_home: "Home",
            nav_how: "How It Works",
            nav_market: "Marketplace",
            nav_login: "Login",
            nav_cart: "Cart",
            hero_badge: "100% Zero Brokerage",
            hero_title: "Fresh Produce,<br>Direct from the Soil.",
            hero_sub: "Connect directly with local farmers. Get fresh, organic food delivered to your door while farmers get 100% of the profits.",
            hero_shop: "Shop Now",
            hero_learn: "Learn More",
            stats_farmers: "Happy Farmers",
            stats_del: "Fresh Deliveries",
            stats_qual: "Quality Guaranteed",
            how_title: "Why Choose AgriDirect?",
            how_sub: "We've eliminated the middlemen to create a fairer system for everyone.",
            step1_title: "1. Farmers List Produce",
            step1_sub: "Farmers set their own prices and list their freshly harvested goods on our platform.",
            step2_title: "2. You Order Directly",
            step2_sub: "Browse through farm-fresh items and place your order directly with the grower.",
            step3_title: "3. Delivered to You",
            step3_sub: "Get fresh produce delivered to your doorstep within 24 hours of harvest.",
            market_title: "Fresh from the Farm",
            market_sub: "Explore seasonal produce directly from local growers.",
            filter_all: "All",
            filter_veg: "Vegetables",
            filter_fruit: "Fruits",
            contact_farmer: "Contact Farmer",
            fert_lbl: "Fertilizer:",
            inv_lbl: "Investment:",
            loc_lbl: "Location:",
            dist_lbl: "Distance:",
            var_lbl: "Variety:"
        },
        hi: {
            nav_home: "मुख्य पृष्ठ",
            nav_how: "कैसे काम करता है",
            nav_market: "बाज़ार",
            nav_login: "लॉग इन",
            nav_cart: "कार्ट",
            hero_badge: "100% शून्य ब्रोकरेज",
            hero_title: "ताजा उपज,<br>सीधे खेत से।",
            hero_sub: "स्थानीय किसानों से सीधे जुड़ें। घर बैठे ताजा जैविक भोजन प्राप्त करें और किसानों को उनका 100% लाभ दें।",
            hero_shop: "अभी खरीदें",
            hero_learn: "अधिक जानें",
            stats_farmers: "खुश किसान",
            stats_del: "ताजी डिलीवरी",
            stats_qual: "गुणवत्ता की गारंटी",
            how_title: "AgriDirect क्यों चुनें?",
            how_sub: "हमने सभी के लिए एक निष्पक्ष प्रणाली बनाने के लिए बिचौलियों को खत्म कर दिया है।",
            step1_title: "1. किसान उपज सूचीबद्ध करते हैं",
            step1_sub: "किसान अपनी कीमतें खुद तय करते हैं और हमारी वेबसाइट पर अपनी ताजी फसल सूचीबद्ध करते हैं।",
            step2_title: "2. आप सीधे ऑर्डर करें",
            step2_sub: "ताजे खेतों के उत्पादों को ब्राउज़ करें और सीधे किसान को अपना ऑर्डर दें।",
            step3_title: "3. आप तक डिलीवरी",
            step3_sub: "फसल कटाई के 24 घंटों के भीतर ताजा उपज आपके दरवाजे पर प्राप्त करें।",
            market_title: "खेत से ताज़ा",
            market_sub: "स्थानीय किसानों से सीधे मौसमी उपज का अन्वेषण करें।",
            filter_all: "सभी",
            filter_veg: "सब्जियां",
            filter_fruit: "फल",
            contact_farmer: "किसान से संपर्क करें",
            fert_lbl: "खाद:",
            inv_lbl: "निवेश:",
            loc_lbl: "स्थान:",
            dist_lbl: "दूरी:",
            var_lbl: "किस्म:"
        }
    };

    function applyTranslations(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if(translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
    }

    const langToggle = document.getElementById('lang-toggle');
    if(langToggle) {
        langToggle.value = currentLang;
        langToggle.addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('agridirect_lang', currentLang);
            applyTranslations(currentLang);
            if(document.getElementById('product-grid')) {
                // Re-render products to apply translated labels
                const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
                renderProducts(activeFilter); 
            }
        });
    }
    // Apply on load
    applyTranslations(currentLang);

    // ---- PRODUCT DATA ----
    const products = [
        { 
            id: 1, 
            name: "Organic Red Tomatoes", name_hi: "जैविक लाल टमाटर",
            category: "vegetables", 
            price: 45.00, 
            unit: "kg", unit_hi: "किलो",
            image: "assets/tomatoes.png", 
            farmer: "Ramesh Singh", 
            farmerImg: "assets/farmer_avatar.png",
            fertilizer: "100% Organic Compost", fertilizer_hi: "100% जैविक खाद",
            investment: "₹32,000 / acre", investment_hi: "₹32,000 / एकड़",
            location: "Pune, Maharashtra", location_hi: "पुणे, महाराष्ट्र",
            distance: "15 km", distance_hi: "15 किमी",
            variety: "Heirloom Tomatoes", variety_hi: "देसी टमाटर"
        },
        { 
            id: 3, 
            name: "Crispy Carrots", name_hi: "कुरकुरी गाजर",
            category: "vegetables", 
            price: 35.00, 
            unit: "kg", unit_hi: "किलो",
            image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=1000&auto=format&fit=crop", 
            farmer: "Suresh Patil", 
            farmerImg: "assets/farmer_avatar.png",
            fertilizer: "Natural Manure", fertilizer_hi: "प्राकृतिक खाद",
            investment: "₹24,000 / acre", investment_hi: "₹24,000 / एकड़",
            location: "Nashik, Maharashtra", location_hi: "नासिक, महाराष्ट्र",
            distance: "112 km", distance_hi: "112 किमी",
            variety: "Nantes Carrots", variety_hi: "नान्टेस गाजर"
        },
        { 
            id: 4, 
            name: "Sweet Strawberries", name_hi: "मीठी स्ट्रॉबेरी",
            category: "fruits", 
            price: 150.00, 
            unit: "box", unit_hi: "डिब्बा",
            image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=1000&auto=format&fit=crop", 
            farmer: "Anand Farms", 
            farmerImg: "assets/farmer_avatar.png",
            fertilizer: "Bio-Fertilizer & Mulch", fertilizer_hi: "जैव-उर्वरक",
            investment: "₹65,000 / acre", investment_hi: "₹65,000 / एकड़",
            location: "Mahabaleshwar, MH", location_hi: "महाबलेश्वर, महाराष्ट्र",
            distance: "95 km", distance_hi: "95 किमी",
            variety: "Chandler Strawberries", variety_hi: "चांडलर स्ट्रॉबेरी"
        },
        { 
            id: 6, 
            name: "Fresh Spinach", name_hi: "ताजा पालक",
            category: "vegetables", 
            price: 25.00, 
            unit: "bunch", unit_hi: "गुच्छा",
            image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=1000&auto=format&fit=crop", 
            farmer: "Vijay Kumar", 
            farmerImg: "assets/farmer_avatar.png",
            fertilizer: "Nitrogen-rich Organic Mix", fertilizer_hi: "जैविक मिश्रण",
            investment: "₹20,000 / acre", investment_hi: "₹20,000 / एकड़",
            location: "Surat, Gujarat", location_hi: "सूरत, गुजरात",
            distance: "210 km", distance_hi: "210 किमी",
            variety: "Savoy Spinach", variety_hi: "सेवॉय पालक"
        }
    ];

    // ---- MARKETPLACE LOGIC ----
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        const filterBtns = document.querySelectorAll('.filter-btn');

        window.renderProducts = function(category = 'all') {
            productGrid.innerHTML = '';
            const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

            if(filteredProducts.length === 0) {
                productGrid.innerHTML = currentLang === 'hi' ? '<p>इस श्रेणी में कोई उत्पाद नहीं मिला।</p>' : '<p>No products found in this category.</p>';
                return;
            }

            // Sort products by distance (nearest first)
            filteredProducts.sort((a, b) => {
                const distA = parseFloat(a.distance) || 0;
                const distB = parseFloat(b.distance) || 0;
                return distA - distB;
            });

            const fertLbl = translations[currentLang].fert_lbl;
            const invLbl = translations[currentLang].inv_lbl;
            const locLbl = translations[currentLang].loc_lbl;
            const distLbl = translations[currentLang].dist_lbl;
            const varLbl = translations[currentLang].var_lbl;
            const contactLbl = translations[currentLang].contact_farmer;

            filteredProducts.forEach(product => {
                const pName = currentLang === 'hi' && product.name_hi ? product.name_hi : product.name;
                const pFert = currentLang === 'hi' && product.fertilizer_hi ? product.fertilizer_hi : product.fertilizer;
                const pInv = currentLang === 'hi' && product.investment_hi ? product.investment_hi : product.investment;
                const pUnit = currentLang === 'hi' && product.unit_hi ? product.unit_hi : product.unit;
                const pLoc = currentLang === 'hi' && product.location_hi ? product.location_hi : product.location;
                const pDist = currentLang === 'hi' && product.distance_hi ? product.distance_hi : product.distance;
                const pVar = currentLang === 'hi' && product.variety_hi ? product.variety_hi : product.variety;

                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <img src="${product.image}" alt="${pName}" class="product-img">
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-title">${pName}</h3>
                        <div class="product-farmer">
                            <img src="${product.farmerImg}" alt="${product.farmer}" class="farmer-avatar">
                            <span>${product.farmer}</span>
                        </div>
                        <div class="product-details" style="margin-bottom: 1rem; font-size: 0.85rem; background: #f5f5f5; padding: 0.8rem; border-radius: 8px; display: flex; flex-direction: column; gap: 0.3rem;">
                            <div><strong style="color: var(--primary-dark);">${varLbl}</strong> ${pVar}</div>
                            <div><strong style="color: var(--primary-dark);">${locLbl}</strong> ${pLoc}</div>
                            <div><strong style="color: var(--primary-dark);">${distLbl}</strong> ${pDist}</div>
                            <div><strong style="color: var(--primary-dark);">${fertLbl}</strong> ${pFert}</div>
                        </div>
                        <button class="contact-farmer-btn" data-farmer="${product.farmer}" data-img="${product.farmerImg}">
                            <i class="ri-chat-3-line"></i> ${contactLbl}
                        </button>
                        <div class="product-bottom">
                            <div class="product-price">
                                ₹${product.price.toFixed(2)} <span>/ ${pUnit}</span>
                            </div>
                            <button class="add-cart-btn" data-id="${product.id}" title="Add to Cart">
                                <i class="ri-add-line"></i>
                            </button>
                        </div>
                    </div>
                `;
                productGrid.appendChild(card);
            });

            // Add to Cart Listeners
            document.querySelectorAll('.add-cart-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(btn.dataset.id);
                    const product = products.find(p => p.id === id);
                    
                    const existingItem = cart.find(item => item.id === id);
                    if(existingItem) {
                        existingItem.quantity += 1;
                    } else {
                        cart.push({...product, quantity: 1});
                    }
                    
                    saveCart();
                    showToast(currentLang === 'hi' ? 'कार्ट में जोड़ा गया!' : 'Item added to cart!');
                    
                    btn.style.transform = 'scale(0.9)';
                    setTimeout(() => { btn.style.transform = ''; }, 150);
                });
            });

            // Contact Farmer Listeners
            document.querySelectorAll('.contact-farmer-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const name = btn.dataset.farmer;
                    const img = btn.dataset.img;
                    openContactModal(name, img);
                });
            });
        }

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderProducts(btn.dataset.filter);
            });
        });

        renderProducts();
    }

    // ---- CONTACT MODAL LOGIC ----
    const contactModal = document.getElementById('contact-modal');
    if (contactModal) {
        const closeModal = document.querySelector('.close-modal');
        const modalFarmerName = document.getElementById('modal-farmer-name');
        const modalFarmerImg = document.getElementById('modal-farmer-img');
        const chatInput = document.querySelector('.chat-input');
        const sendBtn = document.querySelector('.chat-input-area .btn-icon');
        const chatArea = document.querySelector('.chat-area');

        window.openContactModal = (farmerName, farmerImg) => {
            modalFarmerName.textContent = farmerName;
            modalFarmerImg.src = farmerImg;
            chatArea.innerHTML = `<div class="chat-bubble received">${currentLang==='hi' ? 'नमस्ते! मैंने यह ताजी उपज उगाई है। मैं आपकी कैसे मदद कर सकता हूँ?' : 'Hi! I grew this fresh produce. How can I help you?'}</div>`;
            contactModal.classList.add('show');
        };

        closeModal.addEventListener('click', () => {
            contactModal.classList.remove('show');
        });

        window.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                contactModal.classList.remove('show');
            }
        });

        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') sendMessage();
        });

        function sendMessage() {
            const text = chatInput.value.trim();
            if(!text) return;
            
            chatArea.innerHTML += `<div class="chat-bubble sent">${text}</div>`;
            chatInput.value = '';
            chatArea.scrollTop = chatArea.scrollHeight;

            // Simulate reply
            setTimeout(() => {
                chatArea.innerHTML += `<div class="chat-bubble received">${currentLang==='hi' ? 'संपर्क करने के लिए धन्यवाद! मैं जल्द ही आपसे वापस संपर्क करूँगा।' : 'Thanks for reaching out! I\'ll get back to you shortly.'}</div>`;
                chatArea.scrollTop = chatArea.scrollHeight;
            }, 1000);
        }
    }

    // ---- CART PAGE LOGIC ----
    const cartContainer = document.getElementById('cart-items-container');
    if (cartContainer) {
        const itemsCountEl = document.getElementById('cart-items-count');
        const subtotalEl = document.getElementById('cart-subtotal');
        const totalEl = document.getElementById('cart-total');
        const checkoutBtn = document.getElementById('checkout-btn');

        function renderCart() {
            cartContainer.innerHTML = '';
            
            if(cart.length === 0) {
                cartContainer.innerHTML = currentLang === 'hi' ? '<p style="padding: 2rem 0; color: #666;">आपकी कार्ट खाली है। <a href="marketplace.html" style="color:var(--primary); font-weight:600;">अभी खरीदें</a>.</p>' : '<p style="padding: 2rem 0; color: #666;">Your cart is empty. <a href="marketplace.html" style="color:var(--primary); font-weight:600;">Shop now</a>.</p>';
                itemsCountEl.textContent = '0 items';
                subtotalEl.textContent = '₹0.00';
                totalEl.textContent = '₹0.00';
                checkoutBtn.disabled = true;
                checkoutBtn.style.opacity = '0.5';
                return;
            }

            checkoutBtn.disabled = false;
            checkoutBtn.style.opacity = '1';

            let subtotal = 0;
            let totalItems = 0;

            cart.forEach((item, index) => {
                subtotal += item.price * item.quantity;
                totalItems += item.quantity;
                
                const pName = currentLang === 'hi' && item.name_hi ? item.name_hi : item.name;

                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${pName}" class="cart-item-img">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${pName}</div>
                        <div class="cart-item-farmer">${currentLang === 'hi' ? 'विक्रेता' : 'Sold by'} ${item.farmer}</div>
                        <div class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="qty-control">
                            <button class="qty-btn minus" data-index="${index}">-</button>
                            <input type="text" class="qty-input" value="${item.quantity}" readonly>
                            <button class="qty-btn plus" data-index="${index}">+</button>
                        </div>
                        <button class="remove-btn" data-index="${index}"><i class="ri-delete-bin-line"></i> ${currentLang === 'hi' ? 'हटाएं' : 'Remove'}</button>
                    </div>
                `;
                cartContainer.appendChild(itemEl);
            });

            itemsCountEl.textContent = `${totalItems} ${currentLang === 'hi' ? 'आइटम' : 'items in your cart'}`;
            subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
            const delivery = 40.00;
            const tip = 20.00;
            totalEl.textContent = `₹${(subtotal + delivery + tip).toFixed(2)}`;

            // Attach Listeners
            document.querySelectorAll('.qty-btn.plus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(btn.dataset.index);
                    cart[idx].quantity += 1;
                    saveCart();
                    renderCart();
                });
            });

            document.querySelectorAll('.qty-btn.minus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(btn.dataset.index);
                    if(cart[idx].quantity > 1) {
                        cart[idx].quantity -= 1;
                        saveCart();
                        renderCart();
                    }
                });
            });

            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(btn.dataset.index);
                    cart.splice(idx, 1);
                    saveCart();
                    renderCart();
                });
            });
        }

        renderCart();

        // Listen for language change to re-render cart
        if(langToggle) {
            langToggle.addEventListener('change', () => {
                renderCart();
            });
        }

        checkoutBtn.addEventListener('click', () => {
            if(cart.length > 0) {
                alert(currentLang === 'hi' ? "चेकआउट के लिए आगे बढ़ रहे हैं! (Mock Action)" : "Proceeding to secure checkout! (Mock Action)");
                cart = [];
                saveCart();
                renderCart();
            }
        });
    }

    // ---- SMOOTH SCROLL ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
