/* =============================================================
   CUMIN BRUNCH & CAFÉ — main.js
   Vanilla JS · No frameworks
   Handles: nav hero-mode, hamburger, i18n, menu render,
            scroll reveal (Intersection Observer)
   ============================================================= */

'use strict';


/* =============================================================
   1. TRANSLATIONS — UI TEXT
   ============================================================= */

const t = {
  es: {
    'langbar.label':        'Elige tu idioma',
    'nav.home':             'Inicio',
    'nav.about':            'Nosotros',
    'nav.menu':             'Menú',
    'nav.gallery':          'Galería',
    'nav.contact':          'Contacto',
    'nav.call':             'Llámanos',
    'hero.eyebrow':         'Brunch · Café · Barcelona',
    'hero.title':           'Cumin<br><em>Brunch &amp; Café</em>',
    'hero.tagline':         'El rincón del Eixample donde cada mañana sabe mejor',
    'hero.cta':             'Llámanos',
    'hero.cta2':            'Ver el menú',
    'about.eyebrow':        'Nuestra historia',
    'about.title':          'Un rincón donde<br>el tiempo se detiene',
    'about.badge':          'Barcelona',
    'about.p1':             'En Cumin creemos que el mejor momento del día merece la mejor comida. Nuestros desayunos y brunchs están hechos con ingredientes de temporada y de proximidad, cocinados cada mañana con dedicación y sin prisa.',
    'about.p2':             'Desde 2019, el Eixample tiene un lugar donde el café de especialidad, los huevos benedictinos y los pancakes caseros son la excusa perfecta para reunirse, compartir y tomarse el día con calma.',
    'about.link':           'Descubrir el menú',
    'menu.eyebrow':         'De la cocina',
    'menu.title':           'Nuestro Menú',
    'menu.subtitle':        'Productos frescos y de proximidad · Preparados cada mañana con cariño',
    'menu.cat.brunch':      'Brunch',
    'menu.cat.bagel':       'Bagel',
    'menu.cat.sweet':       'Algo Dulce',
    'menu.cat.toast':       'French Toast Clásico',
    'menu.cat.extras':      'Extras',
    'menu.note.gf':         '(GF) = opción sin gluten disponible bajo petición',
    'gallery.eyebrow':      'Nuestro espacio',
    'gallery.title':        'Galería',
    'gallery.cap.1':        'El rincón favorito',
    'gallery.cap.2':        'Te esperamos',
    'gallery.cap.3':        'English Breakfast',
    'gallery.cap.4':        'Algo dulce',
    'gallery.cap.5':        'Buenos días',
    'gallery.cap.6':        'Matcha con amor',
    'gallery.cap.7':        'El clásico',
    'gallery.cap.8':        'Antojo de postre',
    'gallery.cap.9':        'Ven a vernos',
    'gallery.cap.10':       'Pancakes perfectos',
    'gallery.cap.11':       'Café de especialidad',
    'gallery.cap.12':       'Siempre fresco',
    'res.eyebrow':          'Te esperamos',
    'res.title':            'Reserva tu mesa',
    'res.text':             'Llámanos o escríbenos por WhatsApp.<br>Sin reserva también puedes venir — atendemos por orden de llegada.',
    'res.cta.phone':        '+34 602 05 74 83',
    'res.cta.wa':           'WhatsApp',
    'loc.eyebrow':          'Encuéntranos',
    'loc.title':            'Horarios &amp; Ubicación',
    'loc.hours.title':      'Horario',
    'loc.hours.everyday':   'Lunes — Domingo',
    'loc.hours.note':       'El horario puede variar en festivos',
    'loc.address.title':    'Dirección',
    'loc.address.metro':    'Metro: Sagrada Família (L2 / L5)',
    'loc.contact.title':    'Contacto',
    'footer.tagline':       'Brunch &amp; café en el corazón del Eixample.<br>Barcelona, desde 2019.',
    'footer.nav.title':     'Páginas',
    'footer.contact.title': 'Contacto',
    'footer.rights':        'Todos los derechos reservados.',
  },

  ca: {
    'langbar.label':        'Tria el teu idioma',
    'nav.home':             'Inici',
    'nav.about':            'Nosaltres',
    'nav.menu':             'Menú',
    'nav.gallery':          'Galeria',
    'nav.contact':          'Contacte',
    'nav.call':             'Truca\'ns',
    'hero.eyebrow':         'Brunch · Cafè · Barcelona',
    'hero.title':           'Cumin<br><em>Brunch &amp; Cafè</em>',
    'hero.tagline':         'El racó de l\'Eixample on cada matí sap millor',
    'hero.cta':             'Truca\'ns',
    'hero.cta2':            'Veure el menú',
    'about.eyebrow':        'La nostra història',
    'about.title':          'Un racó on<br>el temps s\'atura',
    'about.badge':          'Barcelona',
    'about.p1':             'A Cumin creiem que el millor moment del dia mereix el millor menjar. Els nostres esmorzars i brunchs estan fets amb ingredients de temporada i de proximitat, cuinats cada matí amb dedicació i sense pressa.',
    'about.p2':             'Des de 2019, l\'Eixample té un lloc on el cafè d\'especialitat, els ous benedictins i els pancakes casolans són l\'excusa perfecta per reunir-se, compartir i prendre\'s el dia amb calma.',
    'about.link':           'Descobrir el menú',
    'menu.eyebrow':         'De la cuina',
    'menu.title':           'El nostre Menú',
    'menu.subtitle':        'Productes frescos i de proximitat · Preparats cada matí amb estima',
    'menu.cat.brunch':      'Brunch',
    'menu.cat.bagel':       'Bagel',
    'menu.cat.sweet':       'Quelcom Dolç',
    'menu.cat.toast':       'French Toast Clàssic',
    'menu.cat.extras':      'Extres',
    'menu.note.gf':         '(GF) = opció sense gluten disponible sota petició',
    'gallery.eyebrow':      'El nostre espai',
    'gallery.title':        'Galeria',
    'gallery.cap.1':        'El racó favorit',
    'gallery.cap.2':        'T\'esperem',
    'gallery.cap.3':        'Esmorzar anglès',
    'gallery.cap.4':        'Una mica dolça',
    'gallery.cap.5':        'Bon dia',
    'gallery.cap.6':        'Matcha amb amor',
    'gallery.cap.7':        'El clàssic',
    'gallery.cap.8':        'Ganes de postres',
    'gallery.cap.9':        'Vine a veure\'ns',
    'gallery.cap.10':       'Pancakes perfectes',
    'gallery.cap.11':       'Cafè d\'especialitat',
    'gallery.cap.12':       'Sempre fresc',
    'res.eyebrow':          'T\'esperem',
    'res.title':            'Reserva la teva taula',
    'res.text':             'Truca\'ns o escriu-nos per WhatsApp.<br>Sense reserva també pots venir — atenem per ordre d\'arribada.',
    'res.cta.phone':        '+34 602 05 74 83',
    'res.cta.wa':           'WhatsApp',
    'loc.eyebrow':          'Troba\'ns',
    'loc.title':            'Horaris &amp; Ubicació',
    'loc.hours.title':      'Horari',
    'loc.hours.everyday':   'Dilluns — Diumenge',
    'loc.hours.note':       'L\'horari pot variar en festius',
    'loc.address.title':    'Adreça',
    'loc.address.metro':    'Metro: Sagrada Família (L2 / L5)',
    'loc.contact.title':    'Contacte',
    'footer.tagline':       'Brunch &amp; cafè al cor de l\'Eixample.<br>Barcelona, des de 2019.',
    'footer.nav.title':     'Pàgines',
    'footer.contact.title': 'Contacte',
    'footer.rights':        'Tots els drets reservats.',
  },

  en: {
    'langbar.label':        'Choose your language',
    'nav.home':             'Home',
    'nav.about':            'About',
    'nav.menu':             'Menu',
    'nav.gallery':          'Gallery',
    'nav.contact':          'Contact',
    'nav.call':             'Call us',
    'hero.eyebrow':         'Brunch · Café · Barcelona',
    'hero.title':           'Cumin<br><em>Brunch &amp; Café</em>',
    'hero.tagline':         'Eixample\'s corner where every morning tastes better',
    'hero.cta':             'Call us',
    'hero.cta2':            'View the menu',
    'about.eyebrow':        'Our story',
    'about.title':          'A corner where<br>time slows down',
    'about.badge':          'Barcelona',
    'about.p1':             'At Cumin we believe the best moment of the day deserves the best food. Our breakfasts and brunches are made with seasonal, locally-sourced ingredients, cooked each morning with care and without rush.',
    'about.p2':             'Since 2019, Eixample has had a place where specialty coffee, eggs benedict and homemade pancakes are the perfect excuse to gather, share and take the day at your own pace.',
    'about.link':           'Discover the menu',
    'menu.eyebrow':         'From the kitchen',
    'menu.title':           'Our Menu',
    'menu.subtitle':        'Fresh, local produce · Prepared every morning with love',
    'menu.cat.brunch':      'Brunch',
    'menu.cat.bagel':       'Bagel',
    'menu.cat.sweet':       'Something Sweet',
    'menu.cat.toast':       'Classic French Toast',
    'menu.cat.extras':      'Extras',
    'menu.note.gf':         '(GF) = gluten-free option available on request',
    'gallery.eyebrow':      'Our space',
    'gallery.title':        'Gallery',
    'gallery.cap.1':        'The favourite corner',
    'gallery.cap.2':        'We\'re waiting for you',
    'gallery.cap.3':        'English Breakfast',
    'gallery.cap.4':        'Something sweet',
    'gallery.cap.5':        'Good morning',
    'gallery.cap.6':        'Matcha with love',
    'gallery.cap.7':        'The classic',
    'gallery.cap.8':        'Dessert craving',
    'gallery.cap.9':        'Come see us',
    'gallery.cap.10':       'Perfect pancakes',
    'gallery.cap.11':       'Specialty coffee',
    'gallery.cap.12':       'Always fresh',
    'res.eyebrow':          'We\'re waiting for you',
    'res.title':            'Book your table',
    'res.text':             'Call or message us on WhatsApp.<br>Walk-ins welcome too — first come, first served.',
    'res.cta.phone':        '+34 602 05 74 83',
    'res.cta.wa':           'WhatsApp',
    'loc.eyebrow':          'Find us',
    'loc.title':            'Hours &amp; Location',
    'loc.hours.title':      'Opening hours',
    'loc.hours.everyday':   'Monday — Sunday',
    'loc.hours.note':       'Hours may vary on public holidays',
    'loc.address.title':    'Address',
    'loc.address.metro':    'Metro: Sagrada Família (L2 / L5)',
    'loc.contact.title':    'Contact',
    'footer.tagline':       'Brunch &amp; café in the heart of Eixample.<br>Barcelona, since 2019.',
    'footer.nav.title':     'Pages',
    'footer.contact.title': 'Contact',
    'footer.rights':        'All rights reserved.',
  },
};


/* =============================================================
   2. MENU DATA
   ============================================================= */

const menu = [
  {
    id:    'brunch',
    items: [
      {
        name:  { es: 'Tortilla Francesa',              ca: 'Truita Francesa',              en: 'Omelette' },
        price: '9.50€',
        gf:    true,
      },
      {
        name:  { es: 'Tortilla Superfood',             ca: 'Truita Superfood',             en: 'Superfood Omelette' },
        price: '9.50€',
        gf:    true,
      },
      {
        name:  { es: 'Huevos Benedictinos con Bacon',  ca: 'Ous Benedictins amb Bacon',    en: 'Eggs Benedict with Bacon' },
        price: '12.50€',
        gf:    false,
      },
      {
        name:  { es: 'Huevos Benedictinos con Salmón Ahumado', ca: 'Ous Benedictins amb Salmó Fumat', en: 'Eggs Benedict with Smoked Salmon' },
        price: '14.50€',
        gf:    false,
      },
      {
        name:  { es: 'Huevos Benedictinos con Aguacate', ca: 'Ous Benedictins amb Alvocat', en: 'Eggs Benedict with Avocado' },
        price: '14.50€',
        gf:    false,
      },
      {
        name:  { es: '2 Huevos Fritos',                ca: '2 Ous Ferrats',                en: '2 Fried Eggs' },
        price: '5.50€',
        gf:    true,
      },
      {
        name:  { es: 'Tortilla de Patata',             ca: 'Truita de Patata',             en: 'Potato Omelette' },
        price: '5.50€',
        gf:    true,
      },
      {
        name:  { es: 'American Maxi',                  ca: 'American Maxi',                en: 'American Maxi' },
        price: '17.50€',
        gf:    false,
      },
      {
        name:  { es: 'Shakshuka',                      ca: 'Shakshuka',                    en: 'Shakshuka' },
        price: '9.00€',
        gf:    true,
      },
      {
        name:  { es: 'Tajín de Verduras',              ca: 'Tajín de Verdures',            en: 'Vegetable Tagine' },
        price: '9.00€',
        gf:    true,
      },
      {
        name:  { es: 'Desayuno Inglés Clásico',        ca: 'Esmorzar Anglès Clàssic',      en: 'Classic English Breakfast' },
        price: '13.50€',
        gf:    false,
      },
    ],
  },
  {
    id:    'bagel',
    items: [
      {
        name:  { es: 'Bagel Salmón Ahumado & Queso Crema de Patata', ca: 'Bagel Salmó Fumat & Crema de Formatge de Patata', en: 'Smoked Salmon & Potato Cream Cheese' },
        price: '14.50€',
        gf:    false,
      },
      {
        name:  { es: 'Bagel Bacon Queso Crema',        ca: 'Bagel Bacon Crema de Formatge', en: 'Bacon Cream Cheese Bagel' },
        price: '13.50€',
        gf:    false,
      },
      {
        name:  { es: 'Bagel Aguacate Queso Crema',     ca: 'Bagel Alvocat Crema de Formatge', en: 'Avocado Cream Cheese Bagel' },
        price: '14.50€',
        gf:    false,
      },
      {
        name:  { es: 'Tostada de Aguacate',            ca: 'Torrada d\'Alvocat',           en: 'Avocado Toast' },
        price: '7.20€',
        gf:    false,
      },
      {
        name:  { es: 'Tostada de Aguacate con Semillas', ca: 'Torrada d\'Alvocat amb Llavors', en: 'Avocado Toast with Seeds' },
        price: '7.20€',
        gf:    false,
      },
      {
        name:  { es: 'Bowl de Açaí',                   ca: 'Bowl d\'Açaí',                 en: 'Açaí Bowl' },
        price: '7.50€',
        gf:    true,
      },
    ],
  },
  {
    id:    'sweet',
    items: [
      {
        name:  { es: 'Pancakes Clásicos',              ca: 'Pancakes Clàssics',            en: 'Classic Pancakes' },
        price: '9.00€',
        gf:    false,
      },
      {
        name:  { es: 'Nourish it con Plátano',         ca: 'Nourish it amb Plàtan',        en: 'Nourish it and Banana' },
        price: '9.50€',
        gf:    false,
      },
      {
        name:  { es: 'Dulce de Leche con Plátano',     ca: 'Dulce de Leche amb Plàtan',    en: 'Dulce Leche Cream and Banana' },
        price: '9.50€',
        gf:    false,
      },
      {
        name:  { es: 'Pancake Chocolate Negro y Fresa', ca: 'Pancake Xocolata Negra i Maduixa', en: 'Dark Chocolate and Strawberry Pancake' },
        price: '9.50€',
        gf:    false,
      },
      {
        name:  { es: 'Pancakes Sirope de Arce y Fruta', ca: 'Pancakes Xarop d\'Auró i Fruita', en: 'Maple Syrup and Fruit Pancakes' },
        price: '9.50€',
        gf:    false,
      },
    ],
  },
  {
    id:    'toast',
    items: [
      {
        name:  { es: 'Clásica con Crema, Plátano y Frutos Rojos', ca: 'Clàssica amb Crema, Plàtan i Fruits Vermells', en: 'Classic with Cream, Banana and Red Fruits' },
        price: '7.50€',
        gf:    false,
      },
      {
        name:  { es: 'French Toast Nutella y Plátano', ca: 'French Toast Nutella i Plàtan', en: 'Nutella and Banana French Toast' },
        price: '7.50€',
        gf:    false,
      },
      {
        name:  { es: 'Yogur Orgánico con Plátano y Granola de Miel', ca: 'Iogurt Orgànic amb Plàtan i Granola de Mel', en: 'Organic Yoghurt with Banana and Honey Granola' },
        price: '4.20€',
        gf:    true,
      },
    ],
  },
  {
    id:    'extras',
    items: [
      { name: { es: 'Pan con Tomate',    ca: 'Pa amb Tomàquet', en: 'Bread with Tomato' }, price: '3.50€', gf: false },
      { name: { es: 'Bacon',             ca: 'Bacon',           en: 'Bacon'             }, price: '3.00€', gf: true  },
      { name: { es: 'Salchicha',         ca: 'Salsitxa',        en: 'Sausage'           }, price: '3.00€', gf: true  },
      { name: { es: 'Salmón Ahumado',    ca: 'Salmó Fumat',     en: 'Smoked Salmon'     }, price: '3.50€', gf: true  },
      { name: { es: 'Aguacate',          ca: 'Alvocat',         en: 'Avocado'           }, price: '3.50€', gf: true  },
      { name: { es: 'Champiñones',       ca: 'Bolets',          en: 'Mushrooms'         }, price: '3.00€', gf: true  },
      { name: { es: 'Patata',            ca: 'Patata',          en: 'Potato'            }, price: '2.50€', gf: true  },
      { name: { es: 'Huevo',             ca: 'Ou',              en: 'Egg'               }, price: '1.50€', gf: true  },
    ],
  },
];


/* =============================================================
   3. STATE
   ============================================================= */

let lang = 'es';


/* =============================================================
   4. i18n — APPLY TRANSLATIONS
   ============================================================= */

function applyLang(l) {
  lang = l;
  const strings = t[l] || t.es;

  document.documentElement.setAttribute('lang', l);

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    if (strings[key] !== undefined) {
      el.innerHTML = strings[key];
    }
  });

  renderMenu();
}


/* =============================================================
   5. LANGUAGE SWITCHER
   ============================================================= */

function initLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const selected = btn.getAttribute('data-lang');
      if (selected === lang) return;

      document.querySelectorAll('.lang-btn').forEach(function (b) {
        const isActive = b.getAttribute('data-lang') === selected;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      applyLang(selected);
    });
  });
}


/* =============================================================
   6. MENU — RENDER
   ============================================================= */

function renderMenu() {
  const container = document.getElementById('menu-body');
  const footnotes  = document.getElementById('menu-footnotes');
  if (!container) return;

  const strings = t[lang] || t.es;
  let html = '';
  let hasGF = false;

  menu.forEach(function (cat) {
    const catKey   = 'menu.cat.' + cat.id;
    const catLabel = strings[catKey] || cat.id;
    const isExtras = cat.id === 'extras';

    html += '<div class="menu-category' + (isExtras ? ' menu-category--extras' : '') + '">';
    html += '  <div class="menu-cat-header">';
    html += '    <span class="menu-cat-label">' + catLabel + '</span>';
    html += '    <span class="menu-cat-rule" aria-hidden="true"></span>';
    html += '  </div>';
    html += '  <ul class="menu-items-list" role="list">';

    cat.items.forEach(function (item) {
      const name = item.name[lang] || item.name.es;
      if (item.gf) hasGF = true;
      const gfBadge = item.gf ? ' <span class="gf-badge" aria-label="opción sin gluten">GF</span>' : '';

      html += '<li class="menu-row">';
      html += '  <span class="menu-row-name">' + name + gfBadge + '</span>';
      html += '  <span class="menu-row-dots" aria-hidden="true"></span>';
      html += '  <span class="menu-row-price">' + item.price + '</span>';
      html += '</li>';
    });

    html += '  </ul>';
    html += '</div>';
  });

  container.innerHTML = html;

  // Footnote
  if (footnotes) {
    footnotes.innerHTML = hasGF
      ? '<p>' + (strings['menu.note.gf'] || '(GF) = gluten-free option on request') + '</p>'
      : '';
  }

  // Observe new elements
  container.querySelectorAll('.menu-category').forEach(function (el) {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
}


/* =============================================================
   7. HAMBURGER NAV
   ============================================================= */

function initHamburger() {
  const toggle   = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggle || !navLinks) return;

  function open() {
    toggle.classList.add('open');
    navLinks.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', function () {
    toggle.classList.contains('open') ? close() : open();
  });

  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', close);
  });

  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { close(); toggle.focus(); }
  });
}


/* =============================================================
   8. NAV SCROLL BEHAVIOUR
   ============================================================= */

function initNavScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  function update() {
    header.classList.toggle('elevated', window.scrollY > 20);
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}


/* =============================================================
   9. HERO BG SCALE TRIGGER
   ============================================================= */

function initHeroBg() {
  const bg = document.querySelector('.hero-bg');
  if (!bg) return;
  requestAnimationFrame(function () {
    bg.classList.add('loaded');
  });
}


/* =============================================================
   10. SCROLL REVEAL — INTERSECTION OBSERVER
   ============================================================= */

const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

function initReveal() {
  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });
}


/* =============================================================
   11. SMOOTH SCROLL — OFFSET FOR FIXED NAV
   ============================================================= */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset  = document.getElementById('site-header').offsetHeight + 8;
      const top     = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
}


/* =============================================================
   12. FOOTER YEAR
   ============================================================= */

function setYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}


/* =============================================================
   13. INIT
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initLangSwitcher();
  initHamburger();
  initNavScroll();
  initHeroBg();
  initSmoothScroll();
  setYear();

  // Render menu (default ES)
  renderMenu();

  // Start observing all static .reveal elements
  // (menu categories are added inside renderMenu)
  initReveal();
});
