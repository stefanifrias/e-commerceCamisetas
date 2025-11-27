// Dados dos produtos
const products = [
    {
        id: 1,
        name: "Camiseta Nike Sport",
        brand: "nike",
        price: 129.90,
        size: "P",
        delivery: "full",
        image: "https://imgnike-a.akamaihd.net/768x768/00722615A2.jpg"
    },
    {
        id: 2,
        name: "Camiseta Adidas Classic",
        brand: "adidas",
        price: 89.90,
        size: "M",
        delivery: "normal",
        image: "https://static.netshoes.com.br/produtos/camiseta-adidas-casual-3-listras-masculina/28/FBA-4468-028/FBA-4468-028_zoom1.jpg?ts=1764040454&ims=1088x"
    },
    {
        id: 3,
        name: "Camiseta Puma Runner",
        brand: "puma",
        price: 79.90,
        size: "G",
        delivery: "full",
        image: "https://static.netshoes.com.br/produtos/camiseta-puma-small-poly-masculina/12/PI3-7371-012/PI3-7371-012_zoom1.jpg?ts=1764040683&ims=1088x"
    },
    {
        id: 4,
        name: "Camiseta Oakley Pro",
        brand: "oakley",
        price: 149.90,
        size: "GG",
        delivery: "normal",
        image: "https://assets2.oakley.com/cdn-record-files-pi/a336fde5-a593-4a3f-b42e-b34b0115515b/186bc66c-e0ef-40f8-9353-b34b01155410/FOA407474__68S_omfr1.png?impolicy=OO_heroxl"
    },
    {
        id: 5,
        name: "Camiseta Nike Dry-Fit",
        brand: "nike",
        price: 159.90,
        size: "M",
        delivery: "full",
        image: "https://imgnike-a.akamaihd.net/768x768/02393651A2.jpg"
    },
    {
        id: 6,
        name: "Camiseta Adidas Essentials",
        brand: "adidas",
        price: 69.90,
        size: "P",
        delivery: "normal",
        image: "https://static.netshoes.com.br/produtos/camiseta-adidas-treino-basica-masculina/06/FBA-7145-006/FBA-7145-006_zoom1.jpg?ts=1764068166&ims=1088x"
    },
    {
        id: 7,
        name: "Camiseta Puma Training",
        brand: "puma",
        price: 99.90,
        size: "G",
        delivery: "full",
        image: "https://images.puma.com/image/upload/f_auto,q_auto,w_600,b_rgb:FAFAFA/global/527628/70/mod01/fnd/BRA/fmt/png"
    },
    {
        id: 8,
        name: "Camiseta Oakley Performance",
        brand: "oakley",
        price: 169.90,
        size: "GG",
        delivery: "normal",
        image: "https://assets2.oakley.com/cdn-record-files-pi/621319d7-56b8-4796-9e59-b34b010ba732/62b4096d-7176-4457-84eb-b34b010bab4e/FOA407226__100_omfr1.png?impolicy=OO_heroxl"
    }
];

// Estado da aplicação
let cart = [];
let filters = {
    size: [],
    delivery: [],
    brand: []
};

// Elementos DOM
const productsGrid = document.getElementById('productsGrid');
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const closeModal = document.getElementById('closeModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearFiltersBtn = document.getElementById('clearFilters');
const filterCheckboxes = document.querySelectorAll('.filter-checkbox');

// Inicialização - CORREÇÃO AQUI
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada - iniciando renderização');
    renderProducts(products);
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    console.log('Configurando event listeners');
    
    // Filtros
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleFilterChange);
    });
    
    // Carrinho
    cartIcon.addEventListener('click', openCartModal);
    closeModal.addEventListener('click', closeCartModal);
    checkoutBtn.addEventListener('click', handleCheckout);
    clearFiltersBtn.addEventListener('click', clearFilters);
    
    // Fechar modal ao clicar fora
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            closeCartModal();
        }
    });
}

// Renderizar produtos - CORREÇÃO AQUI
function renderProducts(productsToRender) {
    console.log('Renderizando produtos:', productsToRender.length);
    
    if (!productsGrid) {
        console.error('Elemento productsGrid não encontrado!');
        return;
    }
    
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p class="empty-cart">Nenhum produto encontrado com os filtros selecionados.</p>';
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Criar card de produto - CORREÇÃO AQUI
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const brandNames = {
        nike: 'Nike',
        adidas: 'Adidas',
        puma: 'Puma',
        oakley: 'Oakley'
    };
    
    const deliveryTypes = {
        full: 'Full (2 dias)',
        normal: 'Normal (5-7 dias)'
    };
    
    // CORREÇÃO: Usando template string corretamente
    const imageHTML = product.image 
        ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
        : '<div class="placeholder">👕</div>';
    
    card.innerHTML = `
        <div class="product-image">
            ${imageHTML}
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-brand">${brandNames[product.brand]}</div>
            <div class="product-details">
                <span class="product-size">Tamanho: ${product.size}</span>
                <span class="product-delivery">${deliveryTypes[product.delivery]}</span>
            </div>
            <div class="product-price">R$ ${product.price.toFixed(2)}</div>
            <button class="add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
        </div>
    `;
    
    // Adicionar evento ao botão
    const addButton = card.querySelector('.add-to-cart');
    addButton.addEventListener('click', function() {
        addToCart(product);
    });
    
    return card;
}

// Restante das funções permanecem iguais...
function handleFilterChange() {
    updateFilters();
    filterProducts();
}

function updateFilters() {
    filters = {
        size: [],
        delivery: [],
        brand: []
    };
    
    filterCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            filters[checkbox.dataset.filter].push(checkbox.value);
        }
    });
}

function filterProducts() {
    let filteredProducts = products;
    
    if (filters.size.length > 0) {
        filteredProducts = filteredProducts.filter(product => 
            filters.size.includes(product.size)
        );
    }
    
    if (filters.delivery.length > 0) {
        filteredProducts = filteredProducts.filter(product => 
            filters.delivery.includes(product.delivery)
        );
    }
    
    if (filters.brand.length > 0) {
        filteredProducts = filteredProducts.filter(product => 
            filters.brand.includes(product.brand)
        );
    }
    
    renderProducts(filteredProducts);
}

function clearFilters() {
    filterCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    updateFilters();
    filterProducts();
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    
    // Feedback visual
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = '✓ Adicionado!';
    button.style.backgroundColor = '#2ecc71';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
    }, 1500);
}

function updateCartUI() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cartModal.style.display === 'block') {
        renderCartItems();
    }
}

function openCartModal() {
    renderCartItems();
    cartModal.style.display = 'block';
}

function closeCartModal() {
    cartModal.style.display = 'none';
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                ${item.image ? `<img src="${item.image}" alt="${item.name}">` : '<div class="placeholder">👕</div>'}
            </div>
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <div class="cart-item-details">
                    Tamanho: ${item.size} | Quantidade: ${item.quantity}
                </div>
                <div class="cart-item-price">
                    R$ ${itemTotal.toFixed(2)}
                </div>
            </div>
            <button class="remove-item" data-id="${item.id}">🗑️</button>
        `;
        
        const removeBtn = cartItem.querySelector('.remove-item');
        removeBtn.addEventListener('click', () => removeFromCart(item.id));
        
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = total.toFixed(2);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function handleCheckout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    alert(`Compra finalizada com sucesso!\nTotal: R$ ${total.toFixed(2)}\nObrigado pela preferência!`);
    
    cart = [];
    updateCartUI();
    closeCartModal();
}