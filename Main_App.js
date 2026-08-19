const products = [
    { id: 1, cat: 'Aires Acondicionados', name: 'Pisocielo', desc: 'Capacidad de 36000 BTU.', price: '$1965', image: "imgs/Ai1.png" },
    { id: 2, cat: 'Aires Acondicionados', name: 'Mini Split', desc: 'Capacidad de 18000 BTU.', price: '$685', image: "imgs/Ai2.png" },
    { id: 3, cat: 'Aires Acondicionados', name: 'Cassette', desc: 'Capacidad de 36000 BTU.', price: '$995', image: "imgs/A3.jpg" },
    { id: 4, cat: 'Aires Acondicionados', name: 'Portátil', desc: 'Capacidad de 12000 BTU.', price: '$585', image: "imgs/A4.jpg" },
    { id: 5, cat: 'Aires Acondicionados', name: 'Industrial', desc: 'Capacidad de 600.000 BTU.', price: '$15565', image: "imgs/A5.jpg" },
    { id: 6, cat: 'Camaras', name: 'Camara PTZ', desc: ' IP 8 megapixels.', price: '$1325', image: "imgs/C1.jpg" },
    { id: 7, cat: 'Camaras', name: 'Camara Bullet', desc: ' IP 2 megapixels.', price: '$78', image: "imgs/C2.jpg" },
    { id: 8, cat: 'Camaras', name: 'Camara Domo', desc: ' IP 2 megapixels.', price: '$78', image: "imgs/C3.jpg" },
    { id: 9, cat: 'Camaras', name: 'Kit camaras analogas', desc: ' HD 2 megapixels.', price: '$630', image: "imgs/C4.jpg" },
    { id: 10, cat: 'Camaras', name: 'Kit camaras WIFI', desc: ' IP 2 megapixels.', price: '$665', image: "imgs/C5.jpg" },
    { id: 11, cat: 'Alarmas', name: 'Kit Basico Alarma PARADOX', desc: ' Panel, Bateria, 1 control, 3 sensores de movimiento, 1 modulo IP, 1 teclado LCD, 1 sirena.', price: '$840', image: "imgs/AL1.jpg" },
    { id: 12, cat: 'Alarmas', name: 'Kit Basico AJAX', desc: ' Panel, Bateria, 1 control, 3 sensores de movimiento, 1 modulo IP, 1 sirena.', price: '$930', image: "imgs/AL2.jpg" },
    { id: 13, cat: 'Alarmas', name: 'Kit Basico HIKVISION', desc: ' Panel, Bateria, 1 sensor de movimiento, 1 modulo IP, 1 sirena.', price: '$710', image: "imgs/AL3.jpg" },
    { id: 14, cat: 'Alarmas', name: 'Kit Panel de Alarma y Cerco Electrico', desc: ' 1 panel, 1 control, 1 sirena, 1 bateria, 3 sensores, 5 lineas electricas de 200 MTRS.', price: '$3970', image: "imgs/AL4.jpg" },
    { id: 15, cat: 'Alarmas', name: 'Alarma contra incendios', desc: ' 3 luces STROB, 3 sirenas, 2 estaciones manuales, 4 sensores de humo, 2 sensores de temperatura, 1 panel.', price: '$7715', image: "imgs/AL5.jpg" },
    { id: 16, cat: 'Sensores', name: 'Sensor de movimiento', desc: ' Con Camara.', price: '$386', image: "imgs/S1.jpg" },
    { id: 17, cat: 'Sensores', name: 'Sensor PARADOX', desc: ' De movimiento AntiMascota.', price: '$45', image: "imgs/S2.jpg" },
    { id: 18, cat: 'Sensores', name: 'Sensor PARADOX', desc: ' Magnetico de Puerta.', price: '$15', image: "imgs/S3.jpg" },
    { id: 19, cat: 'Sensores', name: 'Sensor PARADOX', desc: ' Magnetico para Cortina.', price: '$35', image: "imgs/Sn4.png" },
    { id: 20, cat: 'Sensores', name: 'Sensor PARADOX', desc: ' Lineales FotoElectricos 60 MTS.', price: '$135', image: "imgs/S5.jpg" },
];

// Función para abrir detalle del producto (opcional por ahora)
// Variable global para rastrear el producto seleccionado en el modal
let currentProductInModal = null;
let cart = [];

// Función para abrir detalle del producto
function openProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    // Guardamos el producto actual
    currentProductInModal = product;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div class="modal-top-content">
            <div class="modal-product-icon">
                ${product.image ? `<img src="${product.image}" alt="${product.name}">` : `<i class="ti ti-package"></i>`}
            </div>
            <div class="modal-info">
                <h4 class="modal-product-name">${product.name}</h4>
                <span class="modal-product-cat">${product.cat.toUpperCase()}</span>
                <p class="modal-product-desc">${product.desc || 'Sin descripción disponible actualmente.'}</p>
            </div>
        </div>
        
        <table class="modal-info-table">
            <tr>
                <td>Precio producto</td>
                <td class="highlight-orange">${product.price}</td>
            </tr>
            <tr>
                <td>Instalación</td>
                <td>Consultar</td>
            </tr>
            <tr>
                <td>Cubrimos</td>
                <td>Todo el país</td>
            </tr>
        </table>
        
        <p class="modal-disclaimer">* Precio mostrado es solo del producto, sin instalación eléctrica. Consulta por el costo de instalación.</p>
        
        <div class="modal-actions">
            <button class="btn-close-modal" onclick="closeProductModal()">Cerrar</button>
            <button class="btn-cart-modal" onclick="addToCartCurrentProduct()">
                <i class="ti ti-shopping-cart-plus"></i> Añadir
            </button>
            <button class="btn-quote-modal" onclick="sendWhatsApp()">
                Cotizar <i class="ti ti-arrow-up-right"></i>
            </button>
        </div>
    `;

    modal.style.display = 'flex';
}

// Función para agregar al carrito desde el modal
function addToCartCurrentProduct() {
    if (!currentProductInModal) return;

    cart.push(currentProductInModal);
    updateCartBadge();
    alert(`¡${currentProductInModal.name} se ha agregado al carrito!`);
    closeProductModal(); // Opcional: cierra el modal tras añadir
}

function sendWhatsApp() {
    if (!currentProductInModal) return;

    // 1. Reemplaza esto con el número de tu empresa (Debe incluir el código de país sin el signo +)
    // Ejemplo para Costa Rica (506), México (52), Colombia (57), etc.
    const phone = "50684903560";

    // 2. Creamos el texto personalizado de forma limpia y legible
    const message = `Hola, estoy interesad@ en cotizar el siguiente producto:\n\n` +
        `Producto: ${currentProductInModal.name}\n` +
        `Categoría: ${currentProductInModal.cat}\n` +
        `Precio: ${currentProductInModal.price}\n\n` +
        `¿Me podrían brindar más información?`;

    // 3. Codificamos el texto para que sea válido dentro de una URL de navegador
    const encodedMessage = encodeURIComponent(message);

    // 4. Construimos el enlace definitivo de la API de WhatsApp
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

    // 5. Abre el chat de WhatsApp en una pestaña nueva (funciona en PC y Celulares)
    window.open(whatsappUrl, '_blank');
}

// Función para cerrar el modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Opcional: Cerrar el modal haciendo clic fuera de la caja contenedora
window.onclick = function (event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

function requestGeneralInstallation() {
    // 1. Usa el mismo número de tu empresa (código de país + número, sin el signo +)
    const phone = "50684903560";

    // 2. Mensaje predeterminado para el servicio técnico general
    const message = "Hola, me gustaría solicitar más información sobre su servicio de instalación profesional y asistencia técnica.";

    // 3. Codificamos el texto para la URL
    const encodedMessage = encodeURIComponent(message);

    // 4. Creamos el enlace directo
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

    // 5. Abrimos el chat en una pestaña nueva
    window.open(whatsappUrl, '_blank');
}

function addToCartCurrentProduct() {
    if (!currentProductInModal) return;

    cart.push(currentProductInModal);
    updateCartBadge();
    closeProductModal(); // Opcional: cierra el modal tras añadir
}

// Función para actualizar el número del badge en la barra superior
function updateCartBadge() {
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.innerText = cart.length;
    }
}

// Abre y cierra el panel lateral
function toggleCartModal() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');

    if (!sidebar || !overlay) return;

    const isOpen = sidebar.classList.contains('open');

    if (isOpen) {
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
    } else {
        renderCartItems(); // Renderiza la lista antes de abrir
        sidebar.classList.add('open');
        overlay.style.display = 'block';
    }
}

// Renderiza los productos en el carrito lateral
function renderCartItems() {
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotalAmount');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<p class="cart-empty-msg">Tu carrito está vacío.</p>`;
        if (totalEl) totalEl.innerText = "$0";
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach((product, index) => {
        // Limpiamos el signo de dólar del precio para sumar numéricamente
        const numericPrice = parseFloat(product.price.replace(/[^0-9.-]+/g, "")) || 0;
        total += numericPrice;

        html += `
            <div class="cart-item">
                <img src="${product.image || 'imgs/TP.png'}" alt="${product.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">${product.price}</div>
                </div>
                <button class="btn-remove-item" onclick="removeFromCart(${index})" title="Quitar producto">
                    <i class="ti ti-trash"></i>
                </button>
            </div>
        `;
    });

    container.innerHTML = html;
    if (totalEl) totalEl.innerText = `$${total.toLocaleString()}`;
}

// Elimina un producto individual según su posición en el arreglo
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartBadge();
    renderCartItems();
}

// Envía la lista de todos los productos del carrito por WhatsApp
function sendWhatsAppCart() {
    if (cart.length === 0) {
        alert("Agrega al menos un producto antes de cotizar.");
        return;
    }

    const phone = "50684903560";

    let productListText = "";
    let total = 0;

    cart.forEach((prod, i) => {
        const numericPrice = parseFloat(prod.price.replace(/[^0-9.-]+/g, "")) || 0;
        total += numericPrice;
        productListText += `• ${prod.name} (${prod.price})\n`;
    });

    const message = `Hola, me gustaría cotizar los siguientes productos de mi carrito:\n\n` +
        `${productListText}\n` +
        `Total estimado: $${total.toLocaleString()}\n\n` +
        `¿Me podrían indicar disponibilidad y costo de envío/instalación?`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
}
renderProducts('all');