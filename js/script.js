// inicializar para los iconos de lucide //
         // testimonio activo del carrusel

document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});
  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');

// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');

/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');

  if (!toggleButton || !toggleText || !toggleIcon) return;

  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );

  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶️';
}

/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}

/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  video.pause();

  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }

  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}

// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');

  if (!video) return;

  // Estado inicial del botón.
  updateVideoButton(card, false);

  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });

  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });

  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }

  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});

//MENÚ// 

const menuSORA = [
  // Rollos especiales
  {
    id: 1,
    nombre: " Dragón Roll",
    categoria: "Rollos especiales",
    img: "img/1.jpg",
    etiqueta: "Rollos especiales",
    descripcion: "Rollo de camarón empanizado, aguacate, pepino y topping de anguila con salsa dulce.",
    precio: 185
  },

  {
    id: 2,
    nombre: "Rainbow Roll",
    categoria: "Rollos especiales",
    img:"img/2.jpg",
    etiqueta: "Rollos especiales",
    descripcion: "Rollo relleno de surimi y aguacate, cubierto con salmón, atún y aguacate.",
    precio: 195
  },


  {
    id: 3,
    nombre: "Philadelphia Sora",
    categoria: "Rollos especiales",
    img: "img/3.jpg",
    etiqueta: "Rollos especiales",
    descripcion: "Salmón , queso crema y aguacate.",
    precio: 175
  },
  {
    id: 4,
    nombre: "Ebi Crunch",
    categoria: "Rollos especiales",
    img: "img/4.jpg",
    etiqueta: "Rollos especiales",
    descripcion: "Camarón tempura, pepino, queso crema y salsa de la casa.",
    precio: 170
  },

  {
    id: 5,
    nombre: "Tropical Roll",
    categoria: "Rollos especiales",
    img: "img/ultimo.jpg",
    etiqueta: "Rollos especiales",
    descripcion: "Camarón, aguacate y pepino con una cubierta de mango fresco y salsa especial.",
    precio: 170
  },

  // ENTRADAS Y EXTRAS
  {
    id: 6,
    nombre: "Edamame",
    categoria: "Entradas y extras",
    img: "img/entradas.jpg",
    etiqueta: "Entradas y extras",
    descripcion: "Vainas de soya al vapor con sal de mar..",
    precio: 75
  },
  {
    id: 7,
    nombre: "Gyozas",
    categoria: "Entradas y extras",
    img: "img/6.jpg",
    etiqueta: "Entradas y extras",
    descripcion: "Empanadillas de carne de cerdo y pollo con vegetales, servidas con salsa de soya.",
    precio: 110
  },


  {
    id: 8,
    nombre: "Sopa Miso",
    categoria: "Entradas y extras",
    img: "img/7.jpg",
    etiqueta: "Entradas y extras",
    descripcion: "Sopa de soya con vegetales y tofu y algas.",
    precio: 85
  },
  {
    id: 9,
    nombre: "Wakame Salad",
    categoria: "Entradas y extras",
    img: "img/8.jpg",
    etiqueta: "Entradas y extras",
    descripcion: "Ensalada de alga wakame con ingredientes frescos y salsa de soya.",
    precio: 75
  },

  {
    id: 10,
    nombre: "Gohan",
    categoria: "Entradas y extras",
    img: "img/9.jpg",
    etiqueta: "Entradas y extras",
    descripcion: "Arroz blanco con vegetales y salsa de soya.",
    precio: 45
  },


   // KUSHIAGUES // 
    {
    id: 11,
    nombre: "Cheese Kushiage",
    categoria: "Kushiagues",
    img: "img/10.png",
    etiqueta: "Kushiagues",
    descripcion: "Brochetas de queso empanizado, doradas y crujientes por fuera.",
    precio: 75
  },

  {
    id: 12,
    nombre: "Ebi Kushiage",
    categoria: "Kushiagues",
    img: "img/11.jpg",
    etiqueta: "Kushiagues",
    descripcion: "Camarones empanizados al estilo japonés, acompañados de salsa tonkatsu.",
    precio: 125
  },


  {
    id: 13,
    nombre: "Chicken Kushiage",
    categoria: "Kushiagues",
    img: "img/12.jpg",
    etiqueta: "Kushiagues",
    descripcion: "Brochetas de pollo empanizado, doradas por fuera.",
    precio: 110
  },
  {
    id: 14,
    nombre: "Yasai Kushiage",
    categoria: "Kushiagues",
    img: "img/13.jpg",
    etiqueta: "Kushiagues",
    descripcion: "Brochetas de vegetales empanizadas, doradas y crujientes por fuera.",
    precio: 90
  },

  {
    id: 15,
    nombre: "Banana Sweet Kushiage",
    categoria: "Kushiagues",
    img: "img/15.jpg",
    etiqueta: "Kushiagues",
    descripcion: "Brochetas de platano con queso empanizadas, doradas y crujientes por fuera.",
    precio: 85
  },

   // BEBIDAS // 
    {
    id: 16,
    nombre: "Matcha Latte",
    categoria: "Bebidas",
    img: "img/16.jpg",
    etiqueta: "Bebidas",
    descripcion: "bebida de matcha con leche y azúcar.",
    precio: 75
  },

  {
    id: 17,
    nombre: "Ramune",
    categoria: "Bebidas",
    img: "img/17.jpg",
    etiqueta: "Bebidas",
    descripcion: "bebida refrescante de sabor a frutas citricas.",
    precio: 60
  },


  {
    id: 18,
    nombre: "Sakura",
    categoria: "Bebidas",
    img: "img/imagennn.jpg",
    etiqueta: "Bebidas",
    descripcion: "bebida alcoholica de frutos rojos.",
    precio: 110
  },
  


   
]; 



// filtro para seleccionar los alimentos //  
const gridProductos = document.getElementById("SORA-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-SORA");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? menuSORA
      : menuSORA.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
    
      const rutaImagen = producto.img || "img/entradas.jpg"; 


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = menuSORA.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.img || "img/entradas.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.img}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por tu pedido en SORA! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);