document.addEventListener("DOMContentLoaded", () => {

    // --- 1. Mobile Menu Fix & Logic ---
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (mobileBtn && mobileMenu) {
        // Toggle menu on hamburger click
        mobileBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }

    // Auto-close mobile menu when clicking any navigation link
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
                mobileMenu.classList.add("hidden");
            }
        });
    });

    // --- 2. Database (LocalStorage) Setup ---
    const initDB = () => {
        if (!localStorage.getItem("dishes")) {
            const defaultDishes = [
                { id: 1, title: "Spicy Zinger Burger", description: "Crispy chicken fillet with spicy mayo and fresh lettuce.", services: "Dine-in, Takeaway", rating: 5, price: 650, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80", category: "Fast Food" },
                { id: 2, title: "Chicken Karahi", description: "Traditional peshawari style chicken karahi cooked in butter.", services: "Dine-in, Delivery", rating: 4.8, price: 1200, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=500&q=80", category: "Main Course" },
                { id: 3, title: "Hot & Sour Soup", description: "Authentic chinese hot and sour soup with chicken chunks.", services: "Dine-in", rating: 4.5, price: 400, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80", category: "Starters" },
                { id: 4, title: "Chocolate Fudge Brownie", description: "Warm fudge brownie served with vanilla ice cream.", services: "Dine-in, Takeaway", rating: 5, price: 450, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80", category: "Desserts" },
                { id: 5, title: "Mint Margarita", description: "Refreshing mint and lemon blended drink with crushed ice.", services: "Dine-in", rating: 4.2, price: 300, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80", category: "Beverages" }
            ];
            localStorage.setItem("dishes", JSON.stringify(defaultDishes));
        }
        if (!localStorage.getItem("messages")) {
            localStorage.setItem("messages", JSON.stringify([]));
        }
    };
    initDB();

    const categories = ["Starters", "Main Course", "Fast Food", "Desserts", "Beverages", "BBQ", "Salads", "Seafood", "Breakfast", "Kids Menu"];

    // --- 3. UI Generation Utilities ---
    const generateDishCard = (dish) => `
        <div class="food-card bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-full border border-gray-100">
            <div class="h-56 overflow-hidden relative group">
                <img src="${dish.image}" alt="${dish.title}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                <div class="absolute inset-0 bg-black bg-opacity-10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                <span class="absolute top-4 right-4 bg-white/95 backdrop-blur text-yellow-500 font-bold px-3 py-1 rounded-full shadow-lg text-sm flex items-center gap-1">
                    ★ ${dish.rating}
                </span>
            </div>
            <div class="p-6 flex-grow flex flex-col">
                <div class="flex justify-between items-start mb-2 gap-4">
                    <h3 class="text-xl font-bold text-gray-800 line-clamp-2">${dish.title}</h3>
                    <span class="text-red-600 font-bold text-xl whitespace-nowrap bg-red-50 px-2 py-1 rounded-md">Rs. ${dish.price}</span>
                </div>
                <span class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">${dish.category}</span>
                <p class="text-gray-600 mb-6 flex-grow text-sm leading-relaxed">${dish.description}</p>
                <div class="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <span class="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded">🍽️ ${dish.services}</span>
                    <a href="tel:0997391687" class="bg-red-600 text-white hover:bg-red-700 px-5 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm hover:shadow-md">Call Now</a>
                </div>
            </div>
        </div>
    `;

    // --- 4. Single Page App (SPA) Views ---
    const app = document.getElementById("app");

    const renderHome = () => {
        const dishes = JSON.parse(localStorage.getItem("dishes")).slice(0, 3);
        app.innerHTML = `
            <!-- Hero Section -->
            <section class="relative bg-gray-900 text-white min-h-[85vh] flex items-center">
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80" class="absolute inset-0 w-full h-full object-cover opacity-30">
                <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                <div class="relative z-10 max-w-7xl mx-auto px-4 text-center mt-10">
                    <h1 class="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold mb-6 drop-shadow-lg">Welcome to <span class="text-red-500">Food Hut</span></h1>
                    <p class="text-xl md:text-2xl mb-10 font-light text-gray-200 max-w-2xl mx-auto">Taste the passion in every bite. Your ultimate dining destination for an unforgettable experience.</p>
                    <a href="#menu" class="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 inline-block shadow-xl hover:shadow-red-600/30 text-lg">Explore Menu</a>
                </div>
            </section>
            
            <!-- About Section -->
            <section class="py-24 bg-white">
                <div class="max-w-7xl mx-auto px-4 text-center">
                    <h2 class="text-4xl md:text-5xl font-playfair font-bold mb-8 text-gray-800">Our Story</h2>
                    <div class="w-24 h-1 bg-red-600 mx-auto mb-8"></div>
                    <p class="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">Located in the heart of Mansehra, Food Hut brings you a fusion of traditional and modern culinary excellence. We pride ourselves on using farm-fresh ingredients and authentic heritage recipes to create dining experiences that linger in your memory.</p>
                </div>
            </section>

            <!-- Featured Menu Preview -->
            <section class="py-24 bg-gray-50">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-playfair font-bold mb-4 text-gray-800">Featured Dishes</h2>
                        <div class="w-24 h-1 bg-red-600 mx-auto"></div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        ${dishes.map(d => generateDishCard(d)).join('')}
                    </div>
                    <div class="text-center mt-16">
                        <a href="#menu" class="text-red-600 font-bold hover:text-red-700 text-lg flex items-center justify-center gap-2 transition-colors">
                            View Full Menu 
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </a>
                    </div>
                </div>
            </section>

            <!-- Map & Contact Info -->
            <section class="py-24 bg-white">
                <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="order-2 lg:order-1 h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-100">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2544.518699271479!2d73.20765127444689!3d34.314051103863044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38de3c73c07d42f7%3A0x5c775bd5bea9b1d4!2sFood%20Hut!5e1!3m2!1sen!2s!4v1774196484910!5m2!1sen!2s" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" class="grayscale hover:grayscale-0 transition-all duration-500"></iframe>
                    </div>
                    <div class="order-1 lg:order-2">
                        <h2 class="text-4xl md:text-5xl font-playfair font-bold mb-6 text-gray-800">Visit Us</h2>
                        <div class="w-16 h-1 bg-red-600 mb-8"></div>
                        
                        <div class="space-y-6 mb-10">
                            <div class="flex items-start gap-4 text-gray-600">
                                <span class="text-2xl mt-1"><i class="fas fa-map-marker-alt" style="color: #e65100;"></i></span>
                                <div>
                                    <h4 class="font-bold text-gray-800">Address</h4>
                                    <p class="text-lg">Ghazi Kot Township Opposite Galini Mart<br>Mansehra, Pakistan</p>
                                </div>
                            </div>
                            <div class="flex items-start gap-4 text-gray-600">
                                <span class="text-2xl mt-1"><i class="fas fa-phone-alt" style="color: #e65100;"></i></span>
                                <div>
                                    <h4 class="font-bold text-gray-800">Call Us</h4>
                                    <p class="text-lg">(0997) 391687, (0997) 391688</p>
                                </div>
                            </div>
                            <div class="flex items-start gap-4 text-gray-600">
                                <span class="text-2xl mt-1"><i class="fas fa-envelope" style="color: #e65100;"></i></span>
                                <div>
                                    <h4 class="font-bold text-gray-800">Email Us</h4>
                                    <p class="text-lg">kashitirmizi@hotmail.com</p>
                                </div>
                            </div>
                        </div>

                        <a href="#contact" class="inline-block bg-gray-900 text-white py-3 px-8 rounded-lg hover:bg-gray-800 transition shadow-md hover:shadow-lg font-medium">Send a Message</a>
                    </div>
                </div>
            </section>
        `;
    };

    const renderMenu = () => {
        app.innerHTML = `
            <section class="py-20 bg-gray-50 min-h-screen">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-playfair font-bold mb-4 text-gray-800">Our Menu</h2>
                        <div class="w-24 h-1 bg-red-600 mx-auto"></div>
                    </div>
                    
                    <!-- Interactive Categories -->
                    <div class="flex flex-wrap justify-center gap-3 mb-16" id="category-filters">
                        <button class="cat-pill active px-6 py-2.5 rounded-full border border-gray-200 text-gray-600 font-medium transition duration-300 hover:shadow-md cursor-pointer" data-cat="All">All</button>
                        ${categories.map(c => `<button class="cat-pill px-6 py-2.5 rounded-full border border-gray-200 text-gray-600 font-medium transition duration-300 bg-white hover:border-red-300 hover:shadow-md cursor-pointer" data-cat="${c}">${c}</button>`).join('')}
                    </div>

                    <!-- Menu Grid Container -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 transition-opacity duration-300" id="menu-grid">
                        <!-- Populated dynamically by JS -->
                    </div>
                </div>
            </section>
        `;

        const filterButtons = document.querySelectorAll('.cat-pill');
        const menuGrid = document.getElementById('menu-grid');
        const allDishes = JSON.parse(localStorage.getItem('dishes')) || [];

        const renderGrid = (category) => {
            // Simple fade effect during filter
            menuGrid.style.opacity = '0';

            setTimeout(() => {
                const filtered = category === 'All' ? allDishes : allDishes.filter(d => d.category === category);
                if (filtered.length === 0) {
                    menuGrid.innerHTML = `
                        <div class="col-span-full text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                            <span class="text-5xl block mb-4">🍽️</span>
                            <p class="text-gray-500 text-lg">No dishes available in the <span class="font-bold text-gray-700">${category}</span> category yet.</p>
                        </div>`;
                } else {
                    menuGrid.innerHTML = filtered.map(d => generateDishCard(d)).join('');
                }
                menuGrid.style.opacity = '1';
            }, 200);
        };

        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update UI state
                filterButtons.forEach(b => {
                    b.classList.remove('active');
                    b.classList.add('bg-white');
                });
                e.target.classList.add('active');
                e.target.classList.remove('bg-white');

                // Render corresponding items
                renderGrid(e.target.getAttribute('data-cat'));
            });
        });

        // Initial render
        renderGrid('All');
    };

    const renderGallery = () => {
        const images = [
            "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1498837167922-41cfa6bd536d?auto=format&fit=crop&w=800&q=80"
        ];

        app.innerHTML = `
            <section class="py-20 bg-white min-h-screen">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-playfair font-bold mb-4 text-gray-800">Gallery</h2>
                        <div class="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
                        <p class="text-gray-500 max-w-2xl mx-auto">Explore the vibrant ambiance and mouth-watering dishes crafted by our expert culinary team.</p>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        ${images.map(src => `
                            <div class="overflow-hidden rounded-xl shadow-sm cursor-pointer gallery-item group h-64 relative">
                                <img src="${src}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Food Hut Gallery Image">
                                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span class="text-white text-3xl"></span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;

        // Modern Lightbox functionality
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxClose = document.getElementById('lightbox-close');

        document.querySelectorAll('.gallery-item img').forEach(img => {
            img.addEventListener('click', (e) => {
                lightboxImg.src = e.target.src;
                lightbox.classList.remove('hidden');
                // Small delay to allow CSS display:flex to apply before transition opacity
                setTimeout(() => lightbox.classList.add('show'), 10);
                document.body.style.overflow = 'hidden'; // prevent background scrolling
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('show');
            setTimeout(() => {
                lightbox.classList.add('hidden');
                document.body.style.overflow = ''; // restore scrolling
            }, 300);
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    };

    const renderContact = () => {
        app.innerHTML = `
            <section class="py-20 bg-gray-50 min-h-screen flex items-center">
                <div class="max-w-4xl mx-auto px-4 w-full">
                    <div class="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
                        
                        <!-- Contact Info Side panel -->
                        <div class="bg-gray-900 text-white p-10 md:w-2/5 flex flex-col justify-center">
                            <h3 class="text-3xl font-playfair font-bold mb-6">Get in Touch</h3>
                            <p class="text-gray-400 mb-8">We would love to hear from you. Fill out the form and our team will get back to you shortly.</p>
                            
                            <div class="space-y-6">
                                <div class="flex items-center gap-4 text-gray-300">
                                    <span class="text-xl text-red-500">📍</span>
                                    <p class="text-sm">Ghazi Kot Township Opposite Galini Mart Mansehra, Pakistan</p>
                                </div>
                                <div class="flex items-center gap-4 text-gray-300">
                                    <span class="text-xl text-red-500">📞</span>
                                    <p class="text-sm">(0997) 391687, 391688</p>
                                </div>
                                <div class="flex items-center gap-4 text-gray-300">
                                    <span class="text-xl text-red-500">✉️</span>
                                    <p class="text-sm">kashitirmizi@hotmail.com</p>
                                </div>
                            </div>
                        </div>

                        <!-- Form Side panel -->
                        <div class="p-10 md:w-3/5">
                            <h2 class="text-2xl font-bold mb-6 text-gray-800">Send us a Message</h2>
                            
                            <div id="contact-alert" class="hidden mb-6 p-4 rounded-lg text-sm font-medium transition-all"></div>

                            <form id="contact-form" class="space-y-5">
                                <div>
                                    <label class="block text-gray-600 font-medium mb-1 text-sm">Full Name</label>
                                    <input type="text" id="c-name" required class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all">
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label class="block text-gray-600 font-medium mb-1 text-sm">Email</label>
                                        <input type="email" id="c-email" required class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all">
                                    </div>
                                    <div>
                                        <label class="block text-gray-600 font-medium mb-1 text-sm">Phone <span class="text-gray-400 font-normal">(03XX)</span></label>
                                        <input type="tel" id="c-phone" required pattern="^03[0-9]{2}[0-9]{7}$" placeholder="03XXXXXXXXX" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all">
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-gray-600 font-medium mb-1 text-sm">Message</label>
                                    <textarea id="c-msg" required rows="4" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all resize-none"></textarea>
                                </div>
                                <button type="submit" class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg hover:shadow-red-500/40 transform hover:-translate-y-1">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        `;

        // Form Submission Logic
        document.getElementById('contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('c-name').value;
            const email = document.getElementById('c-email').value;
            const phone = document.getElementById('c-phone').value;
            const msg = document.getElementById('c-msg').value;

            // Save to LocalStorage DB
            const messages = JSON.parse(localStorage.getItem('messages')) || [];
            messages.push({
                id: Date.now(),
                name, email, phone, message: msg,
                created_at: new Date().toLocaleString()
            });
            localStorage.setItem('messages', JSON.stringify(messages));

            // Show success alert
            const alertBox = document.getElementById('contact-alert');
            alertBox.className = 'mb-6 p-4 rounded-lg text-sm bg-green-50 text-green-700 border border-green-200 block';
            alertBox.innerHTML = `<strong>Success!</strong> Your message has been sent successfully.`;

            e.target.reset();

            // Auto hide alert
            setTimeout(() => {
                alertBox.classList.add('hidden');
            }, 4000);
        });
    };

    const renderAdmin = () => {
        const isLoggedIn = sessionStorage.getItem('admin_logged_in');

        // --- Login Screen ---
        if (!isLoggedIn) {
            app.innerHTML = `
                <section class="py-20 min-h-screen flex items-center justify-center bg-gray-100">
                    <div class="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-200">
                        <div class="text-center mb-8">
                            <span class="inline-block p-4 bg-red-50 text-red-600 rounded-full mb-4">
                                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            </span>
                            <h2 class="text-3xl font-playfair font-bold text-gray-800">Admin Area</h2>
                            <p class="text-gray-500 mt-2">Sign in to manage your restaurant</p>
                        </div>

                        <div id="login-error" class="hidden mb-6 p-4 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium text-center">Invalid credentials. Use admin / admin</div>
                        
                        <form id="login-form" class="space-y-5">
                            <div>
                                <label class="block text-gray-600 font-medium mb-1 text-sm">Username</label>
                                <input type="text" id="username" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition" required>
                            </div>
                            <div>
                                <label class="block text-gray-600 font-medium mb-1 text-sm">Password</label>
                                <input type="password" id="password" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition" required>
                            </div>
                            <button type="submit" class="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-black transition shadow-lg mt-4">Secure Login</button>
                        </form>
                    </div>
                </section>
            `;

            document.getElementById('login-form').addEventListener('submit', (e) => {
                e.preventDefault();
                if (document.getElementById('username').value === 'admin' && document.getElementById('password').value === 'admin') {
                    sessionStorage.setItem('admin_logged_in', 'true');
                    renderAdmin(); // Reload dashboard
                } else {
                    document.getElementById('login-error').classList.remove('hidden');
                }
            });
            return;
        }

        // --- Dashboard Screen ---
        app.innerHTML = `
            <section class="py-12 bg-gray-100 min-h-screen">
                <div class="max-w-[90rem] mx-auto px-4 sm:px-6">
                    <!-- Dashboard Header -->
                    <div class="flex flex-col md:flex-row justify-between items-center mb-10 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                        <div class="mb-4 md:mb-0">
                            <h2 class="text-3xl font-playfair font-bold text-gray-800">Admin Dashboard</h2>
                            <p class="text-gray-500">Manage your menu and customer messages</p>
                        </div>
                        <button id="logout-btn" class="bg-red-50 text-red-600 px-6 py-2.5 rounded-xl hover:bg-red-600 hover:text-white transition font-medium border border-red-100 flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                            Logout
                        </button>
                    </div>

                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        
                        <!-- LEFT COLUMN: Add Dish Form -->
                        <div class="xl:col-span-1">
                            <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 sticky top-28">
                                <h3 class="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                    <span class="bg-green-100 text-green-600 p-2 rounded-lg">➕</span> Add New Dish
                                </h3>
                                <form id="add-dish-form" class="space-y-4">
                                    <div>
                                        <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Title</label>
                                        <input type="text" id="d-title" placeholder="e.g. Zinger Burger" required class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition">
                                    </div>
                                    <div>
                                        <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Description</label>
                                        <textarea id="d-desc" placeholder="Dish details..." required rows="2" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition resize-none"></textarea>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Services</label>
                                        <input type="text" id="d-services" placeholder="e.g. Dine-in, Takeaway" required class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition">
                                    </div>
                                    
                                    <div class="grid grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Rating</label>
                                            <input type="number" id="d-rating" placeholder="1-5" step="0.1" min="1" max="5" required class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition">
                                        </div>
                                        <div>
                                            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Price (PKR)</label>
                                            <input type="number" id="d-price" placeholder="e.g. 500" required class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition">
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Category</label>
                                        <select id="d-cat" required class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition">
                                            <option value="">Select Category</option>
                                            ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Image URL</label>
                                        <input type="url" id="d-image" placeholder="https://..." required class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition">
                                    </div>
                                    
                                    <button type="submit" class="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition mt-2 shadow-lg shadow-green-600/30">
                                        Add to Menu
                                    </button>
                                </form>
                            </div>
                        </div>

                        <!-- RIGHT COLUMN: Manage Dishes & Messages -->
                        <div class="xl:col-span-2 space-y-8">
                            
                            <!-- Messages Table -->
                            <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                                <div class="flex justify-between items-center mb-6">
                                    <h3 class="text-xl font-bold flex items-center gap-2 text-gray-800">
                                        <span class="bg-blue-100 text-blue-600 p-2 rounded-lg">💬</span> Contact Messages
                                    </h3>
                                    <button id="export-btn" class="bg-blue-600 text-white px-4 py-2 text-sm rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2 shadow-sm">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                        Export Excel (CSV)
                                    </button>
                                </div>
                                <div class="overflow-x-auto border border-gray-100 rounded-xl">
                                    <div class="max-h-64 overflow-y-auto custom-scrollbar">
                                        <table class="w-full text-left border-collapse">
                                            <thead class="sticky top-0 bg-gray-50 text-gray-500 text-xs uppercase tracking-wider z-10">
                                                <tr>
                                                    <th class="p-4 font-semibold border-b border-gray-200">Date</th>
                                                    <th class="p-4 font-semibold border-b border-gray-200">Name</th>
                                                    <th class="p-4 font-semibold border-b border-gray-200">Phone</th>
                                                    <th class="p-4 font-semibold border-b border-gray-200">Message</th>
                                                </tr>
                                            </thead>
                                            <tbody id="messages-tbody" class="divide-y divide-gray-100"></tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            <!-- Dishes Table -->
                            <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                                <h3 class="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                    <span class="bg-orange-100 text-orange-600 p-2 rounded-lg">🍽️</span> Manage Menu
                                </h3>
                                <div class="overflow-x-auto border border-gray-100 rounded-xl">
                                    <div class="max-h-96 overflow-y-auto custom-scrollbar">
                                        <table class="w-full text-left border-collapse">
                                            <thead class="sticky top-0 bg-gray-50 text-gray-500 text-xs uppercase tracking-wider z-10">
                                                <tr>
                                                    <th class="p-4 font-semibold border-b border-gray-200">Dish Title</th>
                                                    <th class="p-4 font-semibold border-b border-gray-200">Category</th>
                                                    <th class="p-4 font-semibold border-b border-gray-200">Price</th>
                                                    <th class="p-4 font-semibold border-b border-gray-200 text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody id="dishes-tbody" class="divide-y divide-gray-100"></tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        `;

        // Logout Event
        document.getElementById('logout-btn').addEventListener('click', () => {
            sessionStorage.removeItem('admin_logged_in');
            renderAdmin();
        });

        // Load DB Data to Tables
        const refreshAdminData = () => {
            const dishes = JSON.parse(localStorage.getItem('dishes')) || [];
            const messages = JSON.parse(localStorage.getItem('messages')) || [];

            // Render Dishes
            const dishesHtml = dishes.map(d => `
                <tr class="text-sm hover:bg-gray-50 transition">
                    <td class="p-4 font-medium text-gray-800 flex items-center gap-3">
                        <img src="${d.image}" class="w-10 h-10 rounded object-cover shadow-sm">
                        ${d.title}
                    </td>
                    <td class="p-4 text-gray-500">
                        <span class="bg-gray-100 px-2 py-1 rounded-md text-xs font-semibold">${d.category}</span>
                    </td>
                    <td class="p-4 font-medium text-gray-700">Rs. ${d.price}</td>
                    <td class="p-4 text-right">
                        <button onclick="deleteDish(${d.id})" class="text-red-500 hover:text-white hover:bg-red-500 px-3 py-1.5 rounded transition font-medium text-xs border border-red-200 hover:border-red-500">Delete</button>
                    </td>
                </tr>
            `).join('');
            document.getElementById('dishes-tbody').innerHTML = dishesHtml || `<tr><td colspan="4" class="p-8 text-center text-gray-500">No dishes available. Add one above!</td></tr>`;

            // Render Messages
            const messagesHtml = messages.map(m => `
                <tr class="text-sm hover:bg-gray-50 transition">
                    <td class="p-4 text-gray-400 text-xs whitespace-nowrap">${m.created_at.split(',')[0]}</td>
                    <td class="p-4 font-medium text-gray-800">${m.name}</td>
                    <td class="p-4 text-gray-600 font-mono text-xs">${m.phone}</td>
                    <td class="p-4 text-gray-500 truncate max-w-[200px]" title="${m.message}">${m.message}</td>
                </tr>
            `).join('');
            document.getElementById('messages-tbody').innerHTML = messagesHtml || `<tr><td colspan="4" class="p-8 text-center text-gray-500">No contact messages yet.</td></tr>`;
        };

        refreshAdminData();

        // Make delete function global for inline HTML onclick usage
        window.deleteDish = (id) => {
            if (confirm("Are you sure you want to permanently delete this dish?")) {
                let dishes = JSON.parse(localStorage.getItem('dishes')) || [];
                dishes = dishes.filter(d => d.id !== id);
                localStorage.setItem('dishes', JSON.stringify(dishes));
                refreshAdminData(); // re-render table immediately
            }
        };

        // Add Dish Submission
        document.getElementById('add-dish-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const dishes = JSON.parse(localStorage.getItem('dishes')) || [];

            dishes.unshift({ // Add to top
                id: Date.now(),
                title: document.getElementById('d-title').value,
                description: document.getElementById('d-desc').value,
                services: document.getElementById('d-services').value,
                rating: parseFloat(document.getElementById('d-rating').value),
                price: parseInt(document.getElementById('d-price').value),
                category: document.getElementById('d-cat').value,
                image: document.getElementById('d-image').value
            });

            localStorage.setItem('dishes', JSON.stringify(dishes));
            e.target.reset(); // clear form
            refreshAdminData(); // update table

            alert("Dish added successfully!");
        });

        // Export Excel (Simulated CSV Download via JS)
        document.getElementById('export-btn').addEventListener('click', () => {
            const messages = JSON.parse(localStorage.getItem('messages')) || [];
            if (messages.length === 0) {
                alert("No messages to export.");
                return;
            }

            let csv = "ID,Name,Email,Phone,Message,Date\n";
            messages.forEach(m => {
                // Escape quotes and commas in strings
                const safeMsg = m.message.replace(/"/g, '""');
                const row = [m.id, `"${m.name}"`, `"${m.email}"`, `"${m.phone}"`, `"${safeMsg}"`, `"${m.created_at}"`];
                csv += row.join(",") + "\n";
            });

            const blob = new Blob([csv], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.setAttribute('hidden', '');
            a.setAttribute('href', url);
            a.setAttribute('download', 'foodhut_messages_export.csv');
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    };

    // --- 5. Hash Router ---
    const router = () => {
        const hash = window.location.hash || '#home';
        switch (hash) {
            case '#home': renderHome(); break;
            case '#menu': renderMenu(); break;
            case '#gallery': renderGallery(); break;
            case '#contact': renderContact(); break;
            case '#admin': renderAdmin(); break;
            default: renderHome();
        }

        // Scroll to top on route change
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update Active Nav Styles
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href') === hash) {
                link.classList.add('text-red-600');
                link.classList.remove('text-gray-600');
            } else if (link.getAttribute('href') !== '#home') { // skip brand logo text
                link.classList.remove('text-red-600');
                link.classList.add('text-gray-600');
            }
        });
    };

    // Listen for URL hash changes and trigger router
    window.addEventListener('hashchange', router);

    // Initial load
    router();
});