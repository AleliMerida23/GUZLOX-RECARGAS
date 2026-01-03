// Configuración
const config = {
    whatsappNumero: "59165381139",
    whatsappMensaje: "¡Hola GUZLOX! Me gustaría realizar una compra:"
};

// Estado de la aplicación
const state = {
    carrito: [],
    operadoras: ['Entel', 'Viva', 'Tigo'],
    juegos: [],
    total: 0
};

// Datos de juegos
const juegosData = [
    {
        id: 1,
        nombre: "ROBLOX",
        categoria: "popular pc mobile",
        icono: "roblox.jpeg",
        opciones: [
            { id: 1, cantidad: "80 Robux", precio: 8 },
            { id: 2, cantidad: "400 Robux", precio: 35, popular: true },
            { id: 3, cantidad: "800 Robux", precio: 65 },
            { id: 4, cantidad: "2000 Robux", precio: 150 },
            { id: 5, cantidad: "4500 Robux", precio: 320 }
        ]
    },
    {
        id: 2,
        nombre: "Free Fire",
        categoria: "popular mobile",
        icono: "free fire.jpeg",
        opciones: [
            { id: 1, cantidad: "70 Diamonds", precio: 7 },
            { id: 2, cantidad: "140 Diamonds", precio: 14 },
            { id: 3, cantidad: "210 Diamonds", precio: 20, popular: true },
            { id: 4, cantidad: "720 Diamonds", precio: 65 }
        ]
    },
    {
        id: 3,
        nombre: "Clash Royale",
        categoria: "popular mobile",
        icono: "Clash Royale.jpeg",
        opciones: [
            { id: 1, cantidad: "80 Gems", precio: 7 },
            { id: 2, cantidad: "500 Gems", precio: 40 },
            { id: 3, cantidad: "1200 Gems", precio: 90, popular: true },
            { id: 4, cantidad: "2500 Gems", precio: 180 }
        ]
    },
    {
        id: 4,
        nombre: "Steam",
        categoria: "popular pc",
        icono: "STEAM.jpeg",
        opciones: [
            { id: 1, cantidad: "$5 USD", precio: 35 },
            { id: 2, cantidad: "$10 USD", precio: 68, popular: true },
            { id: 3, cantidad: "$20 USD", precio: 135 },
            { id: 4, cantidad: "$50 USD", precio: 330 }
        ]
    },
    {
        id: 5,
        nombre: "Mobile Legends",
        categoria: "popular mobile",
        icono: "mobile legends.jpeg",
        opciones: [
            { id: 1, cantidad: "28 Diamonds", precio: 8 },
            { id: 2, cantidad: "70 Diamonds", precio: 18 },
            { id: 3, cantidad: "140 Diamonds", precio: 35, popular: true },
            { id: 4, cantidad: "355 Diamonds", precio: 80 }
        ]
    },
    {
        id: 6,
        nombre: "Fortnite",
        categoria: "popular pc console",
        icono: "fortnite.jpeg",
        opciones: [
            { id: 1, cantidad: "1,000 V-Bucks", precio: 35 },
            { id: 2, cantidad: "2,800 V-Bucks", precio: 90, popular: true },
            { id: 3, cantidad: "5,000 V-Bucks", precio: 150 },
            { id: 4, cantidad: "27,500 V-Bucks", precio: 750 }
        ]
    },
    {
        id: 7,
        nombre: "Clash of Clans",
        categoria: "mobile",
        icono: "CLASH OF CLASH.jpeg",
        opciones: [
            { id: 1, cantidad: "80 Gems", precio: 7 },
            { id: 2, cantidad: "500 Gems", precio: 40 },
            { id: 3, cantidad: "1200 Gems", precio: 90, popular: true },
            { id: 4, cantidad: "2500 Gems", precio: 180 }
        ]
    },
    {
        id: 8,
        nombre: "Brawl Stars",
        categoria: "mobile",
        icono: "brawl stars.jpeg",
        opciones: [
            { id: 1, cantidad: "80 Gems", precio: 7 },
            { id: 2, cantidad: "170 Gems", precio: 14, popular: true }
        ]
    }
];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupEventListeners();
    animateCounters();
});

// Inicializar aplicación
function initApp() {
    state.juegos = juegosData;
    loadGames();
    updateCart();
    setupOperadoras();
}

// Cargar juegos en la cuadrícula
function loadGames() {
    const gamesGrid = document.querySelector('.games-grid');
    if (!gamesGrid) return;

    gamesGrid.innerHTML = '';

    state.juegos.forEach(juego => {
        const gameCard = createGameCard(juego);
        gamesGrid.appendChild(gameCard);
    });

    // Configurar eventos de opciones
    document.querySelectorAll('.game-option').forEach(option => {
        option.addEventListener('click', function() {
            const gameId = parseInt(this.dataset.gameId);
            const optionId = parseInt(this.dataset.optionId);
            selectGameOption(gameId, optionId, this);
        });
    });

    // Configurar botones de agregar al carrito
    document.querySelectorAll('.btn-game-cart').forEach(button => {
        button.addEventListener('click', function() {
            const gameId = parseInt(this.dataset.gameId);
            const selectedOption = this.parentElement.querySelector('.game-option.selected');
            
            if (selectedOption) {
                const optionId = parseInt(selectedOption.dataset.optionId);
                addToCart(gameId, optionId, 'game');
            }
        });
    });
}

// Crear tarjeta de juego
function createGameCard(juego) {
    const div = document.createElement('div');
    div.className = `game-card ${juego.categoria.includes('popular') ? 'popular' : ''}`;
    div.dataset.category = juego.categoria;
    
    let optionsHTML = '';
    juego.opciones.forEach(opcion => {
        const popularClass = opcion.popular ? 'popular' : '';
        const popularBadge = opcion.popular ? '<span class="popular-badge">Popular</span>' : '';
        optionsHTML += `
            <div class="game-option ${popularClass}" data-game-id="${juego.id}" data-option-id="${opcion.id}" data-price="${opcion.precio}">
                <span class="amount">${opcion.cantidad}</span>
                <span class="price">Bs ${opcion.precio}</span>
                ${popularBadge}
            </div>
        `;
    });

    div.innerHTML = `
        <div class="game-card-header">
            <div class="game-icon">
                <img src="${juego.icono}" alt="${juego.nombre}" onerror="this.src='https://via.placeholder.com/70?text=G'">
            </div>
            <div class="game-info">
                <h3>${juego.nombre}</h3>
                <p class="game-category">${juego.categoria.replace('popular ', '').replace(' ', ', ')}</p>
            </div>
        </div>
        <div class="game-options">
            ${optionsHTML}
        </div>
        <button class="btn-game-cart gamer-btn" data-game-id="${juego.id}" disabled>
            <i class="fas fa-shopping-cart"></i>
            Selecciona una opción
        </button>
    `;

    return div;
}

// Configurar operadoras
function setupOperadoras() {
    // Eventos para opciones de monto
    document.querySelectorAll('.amount-option').forEach(option => {
        option.addEventListener('click', function() {
            const amount = this.dataset.amount;
            const operator = this.closest('.operator-card').querySelector('.btn-operator').dataset.operator;
            
            // Remover selección de otras opciones
            this.parentElement.querySelectorAll('.amount-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Seleccionar esta opción
            this.classList.add('selected');
            
            // Actualizar botón
            const button = this.closest('.operator-card').querySelector('.btn-operator');
            button.innerHTML = `<i class="fas fa-mobile-alt"></i> Recargar ${operator} - Bs ${amount}`;
            button.dataset.amount = amount;
        });
    });

    // Eventos para botones de operadora
    document.querySelectorAll('.btn-operator').forEach(button => {
        button.addEventListener('click', function() {
            const operator = this.dataset.operator;
            const amount = this.dataset.amount || '10';
            
            if (!this.dataset.amount) {
                showNotification('Por favor selecciona un monto', 'warning');
                return;
            }
            
            addToCart(null, null, 'mobile', { operator, amount });
        });
    });

    // Eventos para cantidades personalizadas
    document.querySelectorAll('.btn-custom').forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const amount = parseInt(input.value);
            const operator = this.closest('.operator-card').querySelector('.btn-operator').dataset.operator;
            
            if (amount < 5 || amount > 500) {
                showNotification('El monto debe estar entre Bs 5 y Bs 500', 'warning');
                return;
            }
            
            addToCart(null, null, 'mobile', { operator, amount });
            input.value = '';
        });
    });
}

// Seleccionar opción de juego
function selectGameOption(gameId, optionId, element) {
    // Remover selección de otras opciones del mismo juego
    const gameCard = element.closest('.game-card');
    gameCard.querySelectorAll('.game-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Agregar selección
    element.classList.add('selected');
    
    // Habilitar botón de agregar al carrito
    const button = gameCard.querySelector('.btn-game-cart');
    button.disabled = false;
    
    const juego = state.juegos.find(g => g.id === gameId);
    const opcion = juego.opciones.find(o => o.id === optionId);
    
    button.innerHTML = `<i class="fas fa-shopping-cart"></i> Agregar - Bs ${opcion.precio}`;
}

// Agregar al carrito
function addToCart(gameId, optionId, type, data = null) {
    let item;
    
    if (type === 'game') {
        const juego = state.juegos.find(g => g.id === gameId);
        const opcion = juego.opciones.find(o => o.id === optionId);
        
        item = {
            id: `${type}-${gameId}-${optionId}`,
            type: 'game',
            nombre: juego.nombre,
            descripcion: opcion.cantidad,
            precio: opcion.precio,
            cantidad: 1,
            icono: juego.icono
        };
    } else if (type === 'mobile') {
        item = {
            id: `${type}-${data.operator}-${Date.now()}`,
            type: 'mobile',
            nombre: `Recarga ${data.operator}`,
            descripcion: `Monto: Bs ${data.amount}`,
            precio: parseInt(data.amount),
            cantidad: 1,
            icono: getOperatorIcon(data.operator)
        };
    }
    
    // Verificar si ya existe
    const existingItem = state.carrito.find(i => i.id === item.id);
    if (existingItem) {
        existingItem.cantidad++;
    } else {
        state.carrito.push(item);
    }
    
    updateCart();
    showNotification(`${item.nombre} agregado al carrito`, 'success');
    
    // Efecto visual
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.classList.add('bounce');
    setTimeout(() => cartBtn.classList.remove('bounce'), 300);
}

// Actualizar carrito
function updateCart() {
    // Actualizar contador
    const totalItems = state.carrito.reduce((sum, item) => sum + item.cantidad, 0);
    document.querySelector('.cart-count').textContent = totalItems;
    
    // Actualizar lista
    const cartItems = document.querySelector('.cart-items');
    const emptyCart = document.querySelector('.empty-cart');
    const totalPrice = document.querySelector('.total-price');
    
    if (state.carrito.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-gamepad"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        totalPrice.textContent = 'Bs 0';
        return;
    }
    
    // Calcular total
    state.total = state.carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    // Generar lista de items
    let itemsHTML = '';
    state.carrito.forEach((item, index) => {
        itemsHTML += `
            <div class="cart-item">
                <div class="cart-item-icon">
                    <img src="${item.icono}" alt="${item.nombre}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.nombre}</div>
                    <div class="cart-item-desc">${item.descripcion}</div>
                    <div class="cart-item-qty">Cantidad: ${item.cantidad}</div>
                </div>
                <div class="cart-item-price">Bs ${item.precio * item.cantidad}</div>
                <button class="remove-item" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartItems.innerHTML = itemsHTML;
    totalPrice.textContent = `Bs ${state.total}`;
    
    // Agregar eventos a botones de eliminar
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            removeFromCart(index);
        });
    });
}

// Eliminar del carrito
function removeFromCart(index) {
    state.carrito.splice(index, 1);
    updateCart();
    showNotification('Producto eliminado del carrito', 'info');
}

// Completar compra
function checkout() {
    if (state.carrito.length === 0) {
        showNotification('Tu carrito está vacío', 'warning');
        return;
    }
    
    // Crear mensaje para WhatsApp
    let mensaje = `${config.whatsappMensaje}\n\n`;
    mensaje += "📋 **DETALLE DE MI COMPRA:**\n\n";
    
    state.carrito.forEach(item => {
        mensaje += `• ${item.nombre} - ${item.descripcion}\n`;
        mensaje += `  Cantidad: ${item.cantidad} - Total: Bs ${item.precio * item.cantidad}\n\n`;
    });
    
    mensaje += `💰 *TOTAL A PAGAR: Bs ${state.total}**\n\n`;
    mensaje += "📱 *Mi información de contacto:**\n";
    mensaje += "Nombre: _________\n";
    mensaje += "Número de teléfono: _________\n";
    mensaje += "Operadora: _________\n\n";
    mensaje += "Por favor confirmar disponibilidad y método de pago.";
    
    // Codificar mensaje
    const mensajeCodificado = encodeURIComponent(mensaje);
    const urlWhatsApp = `https://wa.me/${config.whatsappNumero}?text=${mensajeCodificado}`;
    
    // Abrir WhatsApp
    window.open(urlWhatsApp, '_blank');
    
    // Vaciar carrito
    state.carrito = [];
    updateCart();
    
    showNotification('¡Redirigiendo a WhatsApp!', 'success');
}

// Configurar event listeners
function setupEventListeners() {
    // Navegación móvil
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic en enlaces
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Filtros de juegos
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            // Remover active de todos los botones
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Agregar active al botón clickeado
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const gameCards = document.querySelectorAll('.game-card');
            
            gameCards.forEach(card => {
                const categories = card.dataset.category;
                
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Carrito
    const cartBtn = document.querySelector('.cart-btn');
    const cartDropdown = document.querySelector('.cart-dropdown');
    const closeCart = document.querySelector('.close-cart');
    
    cartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        cartDropdown.style.display = cartDropdown.style.display === 'block' ? 'none' : 'block';
    });
    
    closeCart.addEventListener('click', () => {
        cartDropdown.style.display = 'none';
    });
    
    // Cerrar carrito al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.cart-container')) {
            cartDropdown.style.display = 'none';
        }
    });
    
    // Botón de checkout
    document.querySelector('.btn-checkout').addEventListener('click', checkout);
    
    // Scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Servicios adicionales
    document.querySelectorAll('.btn-service').forEach(button => {
        button.addEventListener('click', function() {
            const service = this.closest('.service-card').querySelector('h3').textContent;
            showNotification(`Servicio ${service} seleccionado`, 'info');
        });
    });
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Estilos
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: getNotificationColor(type),
        color: 'white',
        padding: '15px 25px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
        zIndex: '9999',
        animation: 'slideIn 0.3s ease'
    });
    
    // Agregar al documento
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
    
    // Agregar animaciones CSS si no existen
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            @keyframes bounce {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
            .bounce { animation: bounce 0.3s ease; }
        `;
        document.head.appendChild(style);
    }
}

// Obtener icono de notificación
function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Obtener color de notificación
function getNotificationColor(type) {
    const colors = {
        success: 'linear-gradient(45deg, #00ff88, #00cc6a)',
        error: 'linear-gradient(45deg, #ff2d55, #cc2244)',
        warning: 'linear-gradient(45deg, #ffcc00, #cc9900)',
        info: 'linear-gradient(45deg, #7b61ff, #5a45cc)'
    };
    return colors[type] || colors.info;
}

// Obtener ícono de operadora
function getOperatorIcon(operator) {
    const icons = {
        'Entel': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Entel_logo.svg/2560px-Entel_logo.svg.png',
        'Viva': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Viva_logo.svg/2560px-Viva_logo.svg.png',
        'Tigo': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Tigo_logo.svg/2560px-Tigo_logo.svg.png'
    };
    return icons[operator] || 'https://via.placeholder.com/50?text=M';
}

// Animar contadores
function animateCounters() {
    const counter = document.querySelector('.stat-number[data-count]');
    if (!counter) return;
    
    const target = parseInt(counter.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        counter.textContent = Math.floor(current) + '+';
    }, 16);
}

// Cambiar header al hacer scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.gamer-header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 10, 15, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'rgba(10, 10, 15, 0.9)';
    }
});

// Efectos gamer adicionales
document.addEventListener('DOMContentLoaded', () => {
    // Efecto hover en tarjetas
    document.querySelectorAll('.game-card, .operator-card, .service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Efecto en botones
    document.querySelectorAll('.gamer-btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            const glow = this.querySelector('.btn-glow');
            if (glow) {
                glow.style.left = '100%';
                setTimeout(() => {
                    glow.style.left = '-100%';
                }, 500);
            }
        });
    });
});
