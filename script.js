document.addEventListener('DOMContentLoaded', () => {

    const productGrid = document.getElementById('product-grid');
    const categoryFilter = document.getElementById('filter-category');
    const priceFilter = document.getElementById('filter-price');
    const searchFilter = document.getElementById('filter-search');
    const cartCountSpans = document.querySelectorAll('#cart-count');
    const themeToggle = document.getElementById('theme-toggle');

    let allProducts = [];
    let cart = JSON.parse(localStorage.getItem('reconciliaCart')) || [];

    const productsData = [
        { id: 1, name: "Colar Coração de Prata", price: 289.90, category: "ciumes", img: "https://images.unsplash.com/photo-1599330293140-2d8c47a3e2b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBoZWFydCUyMG5lY2tsYWNlfGVufDB8fHx8MTY3ODg4MzYyMQ&ixlib=rb-4.0.3&q=80&w=400" },
        { id: 2, name: "Buquê 'Desculpas Sinceras'", price: 179.00, category: "esquecimento", img: "https://images.unsplash.com/photo-1529636798458-92182e662485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxib3VxdWV0JTIwb2YlMjByZWRfcm9zZXN8ZW58MHx8fHwxNjc4ODgzNjIx&ixlib=rb-4.0.3&q=80&w=400" },
        { id: 3, name: "Kit Vinhos e Queijos", price: 349.90, category: "teimosia", img: "https://images.unsplash.com/photo-1594212699903-ec8a3e4902b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHx3aW5lJTIwYW5kJTIwY2hlZXNlJTIwZ2lmdHxlbnwwfHx8fDE2Nzg4ODM2MjE&ixlib=rb-4.0.3&q=80&w=400" },
        { id: 4, name: "Caixa de Chocolates Finos", price: 99.00, category: "teimosia", img: "https://images.unsplash.com/photo-1571115167104-f310f8369528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxnT3VybWV0JTIwY2hvY29sYXRlJTIwYm94fGVufDB8fHx8MTY3ODg4MzYyMQ&ixlib=rb-4.0.3&q=80&w=400" },
        { id: 5, name: "Relógio Clássico Masculino", price: 499.00, category: "financeiro", img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwbWVucyUyMHdhdGNofGVufDB8fHx8MTY3ODg4MzYyMQ&ixlib=rb-4.0.3&q=80&w=400" },
        { id: 6, name: "Perfume Importado 'Nouveau'", price: 389.50, category: "ciumes", img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lfGVufDB8fHx8MTY3ODg4MzYyMQ&ixlib=rb-4.0.3&q=80&w=400" },
        { id: 7, name: "Jantar Romântico (Voucher)", price: 450.00, category: "esquecimento", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGRpbm5lcnxlbnwwfHx8fDE2Nzg4ODM2MjE&ixib=rb-4.0.3&q=80&w=400" },
        { id: 8, name: "Spa Day para Dois", price: 600.00, category: "teimosia", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxzcGFJTIwZGF5JTIwY291cGxlfGVufDB8fHx8MTY3ODg4MzYyMQ&ixlib=rb-4.0.3&q=80&w=400" },
        { id: 9, name: "Fone de Ouvido 'Peace'", price: 250.00, category: "financeiro", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMDUzMDJ8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzfGVufDB8fHx8MTY3ODg4MzYyMQ&ixlib=rb-4.0.3&q=80&w=400" }
    ];
    
    function generateProducts(num) {
        let generated = [];
        for (let i = 0; i < num; i++) {
            productsData.forEach(p => {
                let newId = (i * productsData.length) + p.id;
                generated.push({ ...p, id: newId, name: `${p.name} #${i + 1}` });
            });
        }
        return generated.slice(0, 102);
    }
    
    allProducts = generateProducts(12);

    function formatCurrency(value) {
        return value.toLocaleString('pt-br', { style: 'currency', currency: 'BRL' });
    }

    function getCategoryName(key) {
        const names = {
            ciumes: "Ciúmes",
            esquecimento: "Esquecimento",
            teimosia: "Teimosia",
            financeiro: "Financeiro"
        };
        return names[key] || "Geral";
    }

    function displayProducts(products) {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        if (products.length === 0) {
            productGrid.innerHTML = '<p>Nenhum produto encontrado.</p>';
            return;
        }
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.img}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <span class="product-category">${getCategoryName(product.category)}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${formatCurrency(product.price)}</p>
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">Adicionar ao Carrinho</button>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    function filterProducts() {
        let filtered = [...allProducts];
        const category = categoryFilter.value;
        const price = priceFilter.value;
        const search = searchFilter.value.toLowerCase();

        if (category !== 'todos') {
            filtered = filtered.filter(p => p.category === category);
        }

        if (price !== 'todos') {
            const maxPrice = parseInt(price);
            if (maxPrice === 100) {
                filtered = filtered.filter(p => p.price <= 100);
            } else if (maxPrice === 300) {
                filtered = filtered.filter(p => p.price <= 300);
            } else if (maxPrice === 500) {
                filtered = filtered.filter(p => p.price > 300);
            }
        }

        if (search) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(search));
        }

        displayProducts(filtered);
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpans.forEach(span => {
            span.textContent = totalItems;
        });
    }

    function saveCart() {
        localStorage.setItem('reconciliaCart', JSON.stringify(cart));
        updateCartCount();
    }

    function addToCart(e) {
        if (!e.target.classList.contains('add-to-cart-btn')) return;

        const id = parseInt(e.target.dataset.id);
        const product = allProducts.find(p => p.id === id);
        const cartItem = cart.find(item => item.id === id);

        if (cartItem) {
            cartItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        saveCart();
        
        e.target.textContent = 'Adicionado!';
        e.target.style.backgroundColor = '#4CAF50';
        setTimeout(() => {
            e.target.textContent = 'Adicionar ao Carrinho';
            e.target.style.backgroundColor = '';
        }, 1500);
    }

    function displayCartItems() {
        const cartItemsContainer = document.getElementById('cart-items');
        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p id="cart-empty-msg">Seu carrinho de reconciliação está vazio.</p>';
            updateCartSummary();
            return;
        }

        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <span class="cart-item-price">${formatCurrency(item.price)}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-item-quantity">
                        <label for="qty-${item.id}" class="sr-only">Qtd:</label>
                        <input type="number" id="qty-${item.id}" value="${item.quantity}" min="1" class="item-qty-input" data-id="${item.id}">
                    </div>
                    <button class="remove-item-btn" data-id="${item.id}">Remover</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    function updateCartSummary() {
        const subtotalEl = document.getElementById('summary-subtotal');
        const totalEl = document.getElementById('summary-total');
        
        if(!subtotalEl || !totalEl) return;

        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        subtotalEl.textContent = formatCurrency(subtotal);
        totalEl.textContent = formatCurrency(subtotal);
    }

    function updateQuantity(id, newQuantity) {
        const cartItem = cart.find(item => item.id === id);
        if (cartItem) {
            cartItem.quantity = Math.max(1, newQuantity);
            saveCart();
            displayCartItems();
            updateCartSummary();
        }
    }

    function removeItem(id) {
        cart = cart.filter(item => item.id !== id);
        saveCart();
        displayCartItems();
        updateCartSummary();
    }

    function handleCartPageEvents(e) {
        if (e.target.classList.contains('item-qty-input')) {
            const id = parseInt(e.target.dataset.id);
            const qty = parseInt(e.target.value);
            updateQuantity(id, qty);
        }
        if (e.target.classList.contains('remove-item-btn')) {
            const id = parseInt(e.target.dataset.id);
            removeItem(id);
        }
    }

    function setupThemeSwitcher() {
        const prefersLove = localStorage.getItem('reconciliaTheme') === 'love';
        if (prefersLove) {
            document.body.classList.add('love-theme');
            if(themeToggle) themeToggle.checked = true;
        }

        if(themeToggle) {
            themeToggle.addEventListener('change', () => {
                if (themeToggle.checked) {
                    document.body.classList.add('love-theme');
                    localStorage.setItem('reconciliaTheme', 'love');
                } else {
                    document.body.classList.remove('love-theme');
                    localStorage.setItem('reconciliaTheme', 'default');
                }
            });
        }
    }

    function setupLoginPage() {
        const showRegister = document.getElementById('show-register');
        const showLogin = document.getElementById('show-login');
        const loginForm = document.querySelector('.login-form-wrapper');
        const registerForm = document.querySelector('.register-form-wrapper');

        if (!showRegister || !showLogin || !loginForm || !registerForm) return;

        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });

        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
        
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const userInput = document.getElementById('login-email').value;
            const passInput = document.getElementById('login-password').value;
            
            if (userInput === 'admin' && passInput === 'admin') {
                alert('Login como admin realizado com sucesso! (Isto é um protótipo).');
                window.location.href = 'index.html';
            } else {
                alert('Usuário ou senha incorretos. Tente "admin" e "admin" para este protótipo.');
            }
        });
        
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Cadastro simulado com sucesso! (Isto é um protótipo).');
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        });
    }

    if (productGrid) {
        displayProducts(allProducts);
        categoryFilter.addEventListener('change', filterProducts);
        priceFilter.addEventListener('change', filterProducts);
        searchFilter.addEventListener('keyup', filterProducts);
        productGrid.addEventListener('click', addToCart);
    }

    if (document.body.classList.contains('cart-page')) {
        displayCartItems();
        updateCartSummary();
        document.getElementById('cart-items').addEventListener('change', handleCartPageEvents);
        document.getElementById('cart-items').addEventListener('click', handleCartPageEvents);
    }
    
    if (document.body.classList.contains('login-page')) {
        setupLoginPage();
    }

    setupThemeSwitcher();
    updateCartCount();
});