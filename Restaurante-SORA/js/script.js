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
  // ENTRADAS
  {
    id: 1,
    nombre: "Gyozas de Cerdo & Jengibre",
    categoria: "entradas",
    img: "img/entrada.jpg",
    etiqueta: "Entradas",
    descripcion: "Seis empanadillas japonesas doradas a la plancha con cerdo marinado, cebollín y salsa ponzu cítrica.",
    precio: 135
  },
  {
    id: 2,
    nombre: "Edamames al Carbón y Sal Marina",
    categoria: "entradas",
    img:"img/entradas.jpg",
    etiqueta: "Entradas",
    descripcion: "Vainas de soya tiernas salteadas con aceite de ajonjolí tostado, sal de mar y toque de shichimi.",
    precio: 110
  },

  // ROLLOS Y SUSHI
  {
    id: 3,
    nombre: "Sora Signature Roll",
    categoria: "rollos",
    img: "img/rollo1.jpg",
    etiqueta: "Rollos",
    descripcion: "Camarón tempura, pepino y aguacate por dentro; coronado con salmón flameado, salsa anguila y ajonjolí negro.",
    precio: 195
  },
  {
    id: 4,
    nombre: "Spicy Tuna Crunch",
    categoria: "rollos",
    img: "img/rollo2.jpg",
    etiqueta: "Rollos",
    descripcion: "Atún fresco picante, queso crema y cebollín con cobertura crujiente de tempura y mayonesa sriracha.",
    precio: 180
  },

  // PLATOS FUERTES / RAMEN & BOWLS
  {
    id: 5,
    nombre: "Tonkotsu Ramen de la Casa",
    categoria: "platos-fuertes",
    img: "ramen.jpg",
    etiqueta: "Platos Fuertes",
    descripcion: "Caldo de cocción lenta de 18 horas, fideos artesanales, chashu de cerdo, huevo marinado ajitama y nori.",
    precio: 225
  },
  {
    id: 6,
    nombre: "Salmon Teriyaki Bowl",
    categoria: "platos-fuertes",
    img: "salmon.jpg",
    etiqueta: "Platos Fuertes",
    descripcion: "Filete de salmón glaseado al teriyaki sobre arroz gohan, vegetales asados y ajonjolí tostado.",
    precio: 215
  },

  // POSTRES Y BEBIDAS
  {
    id: 7,
    nombre: "Mochi Helado de Matcha",
    categoria: "postres",
    etiqueta: "Postres",
    descripcion: "Dos piezas de masa suave de arroz rellenas de helado artesanal de té verde matcha de Uji.",
    precio: 115
  },
  {
    id: 8,
    nombre: "Yuzu & Ginger Fizz",
    categoria: "bebidas",
    etiqueta: "Bebidas",
    descripcion: "Refrescante bebida burbujeante con cítrico yuzu, jarabe natural de jengibre y un toque de menta.",
    precio: 95
  }
];