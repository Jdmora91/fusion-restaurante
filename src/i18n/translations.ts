export type Language = 'es' | 'en' | 'fr'

export interface TranslationCopy {
  header: {
    homeLabel: string
    logoAlt: string
    navigationLabel: string
    openMenu: string
    closeMenu: string
    concept: string
    about: string
    gallery: string
    menu: string
    visit: string
    reserve: string
  }
  language: {
    selectorLabel: string
    availableLabel: string
  }
  hero: {
    kicker: string
    titleLead: string
    titleAccent: string
    description: string
    primaryAction: string
    secondaryAction: string
    status: string
    scrollLabel: string
    imageAlt: string
    badgeTop: string
    badgeBottom: string
  }
  experienceTicker: {
    label: string
    items: string[]
  }
  about: {
    kicker: string
    title: string
    lead: string
    description: string
    captionBrand: string
    captionConcept: string
    imageAlt: string
    detailImageAlt: string
    principles: Array<{
      number: string
      label: string
      description: string
    }>
  }
  whoWeAre: {
    kicker: string
    titleLead: string
    titleAccent: string
    lead: string
    description: string
    chefName: string
    chefRole: string
    portraitAlt: string
    kitchenAlt: string
    sushiAlt: string
    values: Array<{
      number: string
      label: string
      description: string
    }>
  }
  gallery: {
    kicker: string
    titleLead: string
    titleAccent: string
    description: string
    viewLabel: string
    closeLabel: string
    imageCounter: string
    openGalleryLabel: string
    closeGalleryLabel: string
    galleryOverlayTitle: string
    galleryOverlayDescription: string
    totalImagesLabel: string
    items: Array<{
      title: string
      category: string
      alt: string
    }>
  }
  visit: {
    kicker: string
    titleLead: string
    titleAccent: string
    description: string
    addressLabel: string
    address: string
    addressDetail: string
    hoursLabel: string
    hoursValue: string
    hoursNote: string
    phoneLabel: string
    phoneValue: string
    directionsAction: string
    callAction: string
    mapTitle: string
    aerialAlt: string
    exteriorAlt: string
    locationNote: string
  }
  menu: {
    previewKicker: string
    previewTitle: string
    previewDescription: string
    onlineAction: string
    downloadAction: string
    folioLabel: string
    pagesLabel: string
    pageKicker: string
    pageTitle: string
    pageDescription: string
    backHome: string
    previousPage: string
    nextPage: string
    pageLabel: string
    categories: string[]
  }
}

export const translations: Record<Language, TranslationCopy> = {
  es: {
    header: {
      homeLabel: 'Ir al inicio',
      logoAlt: 'Fusión Restaurante y Bar',
      navigationLabel: 'Navegación principal',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      concept: 'Concepto',
      about: 'Quiénes somos',
      gallery: 'Galería',
      menu: 'Menú',
      visit: 'Visítanos',
      reserve: 'Reservar',
    },
    language: {
      selectorLabel: 'Seleccionar idioma',
      availableLabel: 'Idiomas disponibles',
    },
    hero: {
      kicker: 'Restaurante · Bar · Cocina creativa',
      titleLead: 'Sabores que',
      titleAccent: 'cruzan fronteras.',
      description:
        'Una experiencia contemporánea donde la técnica, la creatividad y distintas culturas se encuentran en cada plato.',
      primaryAction: 'Descubrir la experiencia',
      secondaryAction: 'Explorar sabores',
      status: 'Propuesta visual · 2026',
      scrollLabel: 'Desliza para descubrir',
      imageAlt: 'Rolls de salmón preparados por Fusión Restaurante',
      badgeTop: 'Cocina',
      badgeBottom: 'sin límites',
    },
    experienceTicker: {
      label: 'Experiencias y servicios de Fusión Restaurante',
      items: [
        'Música en vivo',
        'Cervezas artesanales',
        'Promociones',
        'Cocina asiática',
        'Sushi',
        'Calidad y sabor',
        'Reservaciones',
        'Eventos privados',
        'Coctelería',
        'Ingredientes frescos',
      ],
    },
    about: {
      kicker: 'Nuestra esencia',
      title: 'La cocina cambia cuando las ideas se encuentran.',
      lead:
        'Conectamos técnicas asiáticas, ingredientes frescos y sabores que atraviesan culturas.',
      description:
        'Cada plato nace de la curiosidad: observar, experimentar y transformar ingredientes conocidos en algo inesperado.',
      captionBrand: 'Fusión Restaurante',
      captionConcept: 'Cocina creativa',
      imageAlt: 'Sushi flameado durante una preparación culinaria',
      detailImageAlt: 'Plato creativo de Fusión Restaurante',
      principles: [
        {
          number: '01',
          label: 'Técnica',
          description: 'Procesos precisos que respetan cada ingrediente.',
        },
        {
          number: '02',
          label: 'Creatividad',
          description: 'Combinaciones que despiertan curiosidad.',
        },
        {
          number: '03',
          label: 'Origen',
          description: 'Sabores inspirados en diferentes culturas.',
        },
      ],
    },
    whoWeAre: {
      kicker: 'El rostro detrás de Fusión',
      titleLead: 'Una visión personal.',
      titleAccent: 'Una cocina sin fronteras.',
      lead:
        'Steven Varela Jiménez transforma técnica, producto y memoria en experiencias que se sienten cercanas y, al mismo tiempo, inesperadas.',
      description:
        'Su cocina nace del respeto por el ingrediente y de una curiosidad constante por las culturas del mundo. En Fusión, cada detalle —desde el corte hasta el último gesto del emplatado— busca crear una conexión auténtica alrededor de la mesa.',
      chefName: 'Steven Varela Jiménez',
      chefRole: 'Chef · Fusión Restaurante',
      portraitAlt: 'El chef Steven Varela Jiménez preparando una selección de sushi',
      kitchenAlt: 'Steven Varela Jiménez trabajando en la cocina de Fusión Restaurante',
      sushiAlt: 'Steven Varela Jiménez presentando una selección de sushi',
      values: [
        {
          number: '01',
          label: 'Producto',
          description: 'Ingredientes elegidos por su frescura, carácter y origen.',
        },
        {
          number: '02',
          label: 'Precisión',
          description: 'Técnica disciplinada al servicio del sabor y la textura.',
        },
        {
          number: '03',
          label: 'Hospitalidad',
          description: 'Platos pensados para convertirse en momentos memorables.',
        },
      ],
    },
    gallery: {
      kicker: 'La experiencia en imágenes',
      titleLead: 'Primero entra',
      titleAccent: 'por los ojos.',
      description:
        'Texturas, color y técnica en una selección visual de la cocina de Fusión. Cada imagen captura un momento antes del primer bocado.',
      viewLabel: 'Ampliar plato',
      closeLabel: 'Cerrar imagen',
      imageCounter: 'Selección',
      openGalleryLabel: 'Ver galería completa',
      closeGalleryLabel: 'Cerrar galería',
      galleryOverlayTitle: 'La colección completa.',
      galleryOverlayDescription:
        'Una mirada más amplia a la cocina de Fusión. Selecciona cualquier plato para verlo en detalle.',
      totalImagesLabel: '16 imágenes · Selección completa',
      items: [
        { title: 'Poke Fusión', category: 'Fresco · Equilibrado', alt: 'Poke bowl con salmón, atún, edamame, aguacate y arroz' },
        { title: 'Corte crujiente', category: 'Técnica · Contraste', alt: 'Corte empanizado con arroz y ensalada fresca' },
        { title: 'Atún sellado', category: 'Producto · Precisión', alt: 'Atún sellado acompañado de ensalada fresca' },
        { title: 'Rolls de salmón', category: 'Sushi · Autor', alt: 'Rolls cubiertos de salmón con aguacate' },
        { title: 'Camarones tropicales', category: 'Parrilla · Frescura', alt: 'Brochetas de camarón con frutas y ensalada' },
        { title: 'Chalupas Fusión', category: 'Intenso · Artesanal', alt: 'Chalupas con carne, aguacate, queso y cebolla' },
        { title: 'Selección maki', category: 'Sushi · Creatividad', alt: 'Selección de makis presentada sobre tabla de madera' },
        { title: 'Gyozas', category: 'Japón · Tradición', alt: 'Gyozas servidas con salsa y cebollín' },
        { title: 'Nigiri mixto', category: 'Esencia · Producto', alt: 'Selección de nigiri de salmón, camarón, atún y pescado blanco' },
        { title: 'Salmón a la parrilla', category: 'Fuego · Producto', alt: 'Filetes de salmón a la parrilla con vegetales' },
        { title: 'Corte a la parrilla', category: 'Parrilla · Intensidad', alt: 'Corte a la parrilla con vegetales y salsa' },
        { title: 'Pescado entero', category: 'Mar · Carácter', alt: 'Pescado entero frito con ensalada fresca' },
        { title: 'Poke mixto', category: 'Fresco · Color', alt: 'Poke mixto con atún, salmón, arroz, edamame y vegetales' },
        { title: 'Brochetas tropicales', category: 'Dulce · Ahumado', alt: 'Brochetas a la parrilla con piña y ensalada' },
        { title: 'Pesca a la parrilla', category: 'Mar · Temporada', alt: 'Filete de pescado a la parrilla con vegetales y salsa' },
        { title: 'Tartar de atún', category: 'Crudo · Precisión', alt: 'Tartar de atún sobre aguacate con brotes y salsa picante' },
      ],
    },
    visit: {
      kicker: 'Ojochal · Costa Rica',
      titleLead: 'El destino',
      titleAccent: 'también es parte de la experiencia.',
      description:
        'Entre la selva y la costa del Pacífico Sur, Fusión te espera con cocina creativa, hospitalidad cercana y una mesa preparada para compartir.',
      addressLabel: 'Encuéntranos',
      address:
        '200 metros norte de Ferretería Materiales La Costa, sobre Costanera',
      addressDetail: 'Ojochal, Puntarenas 60502 · Costa Rica',
      hoursLabel: 'Horario',
      hoursValue: '12:00 p.m. — 9:00 p.m.',
      hoursNote: 'Miércoles a lunes · Cerrado martes',
      phoneLabel: 'Reservas y consultas',
      phoneValue: '+506 8519 3680',
      directionsAction: 'Cómo llegar',
      callAction: 'Llamar ahora',
      mapTitle: 'Ubicación de Restaurante y Bar Fusión en Ojochal',
      aerialAlt: 'Vista aérea de Restaurante y Bar Fusión junto a la Costanera en Ojochal',
      exteriorAlt: 'Fachada y jardines de Restaurante y Bar Fusión',
      locationNote: 'Pacífico Sur · 09°04′51″ N / 83°39′49″ W',
    },
    menu: {
      previewKicker: 'La carta · Edición actual',
      previewTitle: 'Una carta, múltiples fronteras.',
      previewDescription:
        'Recorre nuestra selección internacional y japonesa. Ocho páginas de cocina creativa, sushi, cortes y sabores para compartir.',
      onlineAction: 'Ver menú en línea',
      downloadAction: 'Descargar menú',
      folioLabel: 'Selección Fusión',
      pagesLabel: '8 páginas · Español / English',
      pageKicker: 'Fusión Restaurante · Carta digital',
      pageTitle: 'El menú completo.',
      pageDescription:
        'Navega cada página en alta resolución o descarga la carta para consultarla sin conexión.',
      backHome: 'Volver al inicio',
      previousPage: 'Página anterior',
      nextPage: 'Página siguiente',
      pageLabel: 'Página',
      categories: [
        'Entradas internacionales',
        'Platos fuertes',
        'Cortes y postres',
        'Ceviches, pastas y arroces',
        'Sushi rolls',
        'Cocina japonesa',
        'Bocas',
        'Entradas japonesas',
      ],
    },
  },
  en: {
    header: {
      homeLabel: 'Go to home',
      logoAlt: 'Fusión Restaurant and Bar',
      navigationLabel: 'Main navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      concept: 'Concept',
      about: 'About us',
      gallery: 'Gallery',
      menu: 'Menu',
      visit: 'Visit us',
      reserve: 'Book a table',
    },
    language: {
      selectorLabel: 'Select language',
      availableLabel: 'Available languages',
    },
    hero: {
      kicker: 'Restaurant · Bar · Creative cuisine',
      titleLead: 'Flavors that',
      titleAccent: 'cross borders.',
      description:
        'A contemporary experience where technique, creativity and different cultures meet on every plate.',
      primaryAction: 'Discover the experience',
      secondaryAction: 'Explore flavors',
      status: 'Visual concept · 2026',
      scrollLabel: 'Scroll to discover',
      imageAlt: 'Salmon rolls prepared by Fusión Restaurant',
      badgeTop: 'Cuisine',
      badgeBottom: 'without limits',
    },
    experienceTicker: {
      label: 'Experiences and services at Fusión Restaurant',
      items: [
        'Live music',
        'Craft beer',
        'Special offers',
        'Asian cuisine',
        'Sushi',
        'Quality and flavor',
        'Reservations',
        'Private events',
        'Cocktails',
        'Fresh ingredients',
      ],
    },
    about: {
      kicker: 'Our essence',
      title: 'Cuisine changes when ideas come together.',
      lead:
        'We connect Asian techniques, fresh ingredients and flavors that travel across cultures.',
      description:
        'Every plate begins with curiosity: observing, experimenting and turning familiar ingredients into something unexpected.',
      captionBrand: 'Fusión Restaurant',
      captionConcept: 'Creative cuisine',
      imageAlt: 'Flamed sushi during a culinary preparation',
      detailImageAlt: 'Creative dish from Fusión Restaurant',
      principles: [
        {
          number: '01',
          label: 'Technique',
          description: 'Precise processes that respect every ingredient.',
        },
        {
          number: '02',
          label: 'Creativity',
          description: 'Combinations designed to spark curiosity.',
        },
        {
          number: '03',
          label: 'Origin',
          description: 'Flavors inspired by different cultures.',
        },
      ],
    },
    whoWeAre: {
      kicker: 'The face behind Fusión',
      titleLead: 'A personal vision.',
      titleAccent: 'A cuisine without borders.',
      lead:
        'Steven Varela Jiménez turns technique, ingredients and memory into experiences that feel both familiar and unexpected.',
      description:
        'His cuisine begins with respect for the ingredient and an enduring curiosity for cultures around the world. At Fusión, every detail —from the first cut to the final touch on the plate— is designed to create a genuine connection around the table.',
      chefName: 'Steven Varela Jiménez',
      chefRole: 'Chef · Fusión Restaurant',
      portraitAlt: 'Chef Steven Varela Jiménez preparing a selection of sushi',
      kitchenAlt: 'Steven Varela Jiménez working in the kitchen at Fusión Restaurant',
      sushiAlt: 'Steven Varela Jiménez presenting a selection of sushi',
      values: [
        {
          number: '01',
          label: 'Ingredients',
          description: 'Selected for freshness, character and sense of place.',
        },
        {
          number: '02',
          label: 'Precision',
          description: 'Disciplined technique in service of flavor and texture.',
        },
        {
          number: '03',
          label: 'Hospitality',
          description: 'Dishes created to become memorable moments.',
        },
      ],
    },
    gallery: {
      kicker: 'The experience, captured',
      titleLead: 'A feast',
      titleAccent: 'for the eyes.',
      description:
        'Texture, color and technique come together in a visual selection of Fusión cuisine. Every frame captures the moment before the first bite.',
      viewLabel: 'View dish',
      closeLabel: 'Close image',
      imageCounter: 'Selection',
      openGalleryLabel: 'View full gallery',
      closeGalleryLabel: 'Close gallery',
      galleryOverlayTitle: 'The full collection.',
      galleryOverlayDescription:
        'A wider look at Fusión cuisine. Select any dish to explore it in detail.',
      totalImagesLabel: '16 images · Full selection',
      items: [
        { title: 'Fusión Poke', category: 'Fresh · Balanced', alt: 'Poke bowl with salmon, tuna, edamame, avocado and rice' },
        { title: 'Crispy cutlet', category: 'Technique · Contrast', alt: 'Crispy cutlet served with rice and fresh salad' },
        { title: 'Seared tuna', category: 'Ingredient · Precision', alt: 'Seared tuna served with a fresh salad' },
        { title: 'Salmon rolls', category: 'Sushi · Signature', alt: 'Salmon-topped rolls with avocado' },
        { title: 'Tropical shrimp', category: 'Grill · Freshness', alt: 'Grilled shrimp skewers with fruit and salad' },
        { title: 'Fusión chalupas', category: 'Bold · Handcrafted', alt: 'Chalupas with meat, avocado, cheese and onion' },
        { title: 'Maki selection', category: 'Sushi · Creativity', alt: 'A selection of maki presented on a wooden board' },
        { title: 'Gyozas', category: 'Japan · Tradition', alt: 'Gyozas served with sauce and scallions' },
        { title: 'Nigiri selection', category: 'Essence · Ingredient', alt: 'A selection of salmon, shrimp, tuna and white fish nigiri' },
        { title: 'Grilled salmon', category: 'Fire · Ingredient', alt: 'Grilled salmon fillets with vegetables' },
        { title: 'Grilled cut', category: 'Grill · Intensity', alt: 'Grilled cut served with vegetables and sauce' },
        { title: 'Whole fish', category: 'Sea · Character', alt: 'Whole fried fish with a fresh salad' },
        { title: 'Mixed poke', category: 'Fresh · Color', alt: 'Mixed poke with tuna, salmon, rice, edamame and vegetables' },
        { title: 'Tropical skewers', category: 'Sweet · Smoked', alt: 'Grilled skewers with pineapple and salad' },
        { title: 'Grilled catch', category: 'Sea · Seasonal', alt: 'Grilled fish fillet with vegetables and sauce' },
        { title: 'Tuna tartare', category: 'Raw · Precision', alt: 'Tuna tartare over avocado with sprouts and spicy sauce' },
      ],
    },
    visit: {
      kicker: 'Ojochal · Costa Rica',
      titleLead: 'The journey',
      titleAccent: 'is part of the experience.',
      description:
        'Between rainforest and Costa Rica’s South Pacific coast, Fusión welcomes you with creative cuisine, warm hospitality and a table made for sharing.',
      addressLabel: 'Find us',
      address:
        '200 meters north of Ferretería Materiales La Costa, on the Costanera highway',
      addressDetail: 'Ojochal, Puntarenas 60502 · Costa Rica',
      hoursLabel: 'Hours',
      hoursValue: '12:00 p.m. — 9:00 p.m.',
      hoursNote: 'Wednesday through Monday · Closed Tuesday',
      phoneLabel: 'Reservations and inquiries',
      phoneValue: '+506 8519 3680',
      directionsAction: 'Get directions',
      callAction: 'Call now',
      mapTitle: 'Location of Restaurante y Bar Fusión in Ojochal',
      aerialAlt: 'Aerial view of Restaurante y Bar Fusión beside the Costanera highway in Ojochal',
      exteriorAlt: 'Exterior and gardens of Restaurante y Bar Fusión',
      locationNote: 'South Pacific · 09°04′51″ N / 83°39′49″ W',
    },
    menu: {
      previewKicker: 'The menu · Current edition',
      previewTitle: 'One menu, many borders.',
      previewDescription:
        'Explore our international and Japanese selection. Eight pages of creative cuisine, sushi, premium cuts and flavors made to share.',
      onlineAction: 'View menu online',
      downloadAction: 'Download menu',
      folioLabel: 'Fusión selection',
      pagesLabel: '8 pages · Español / English',
      pageKicker: 'Fusión Restaurant · Digital menu',
      pageTitle: 'The complete menu.',
      pageDescription:
        'Browse every page in high resolution or download the menu for offline access.',
      backHome: 'Back to home',
      previousPage: 'Previous page',
      nextPage: 'Next page',
      pageLabel: 'Page',
      categories: [
        'International starters',
        'Main courses',
        'Premium cuts and desserts',
        'Ceviches, pasta and rice',
        'Sushi rolls',
        'Japanese cuisine',
        'Appetizers',
        'Japanese starters',
      ],
    },
  },
  fr: {
    header: {
      homeLabel: "Aller à l’accueil",
      logoAlt: 'Fusión Restaurant et Bar',
      navigationLabel: 'Navigation principale',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      concept: 'Concept',
      about: 'À propos',
      gallery: 'Galerie',
      menu: 'Menu',
      visit: 'Nous trouver',
      reserve: 'Réserver',
    },
    language: {
      selectorLabel: 'Choisir la langue',
      availableLabel: 'Langues disponibles',
    },
    hero: {
      kicker: 'Restaurant · Bar · Cuisine créative',
      titleLead: 'Des saveurs qui',
      titleAccent: 'franchissent les frontières.',
      description:
        'Une expérience contemporaine où la technique, la créativité et différentes cultures se rencontrent dans chaque assiette.',
      primaryAction: "Découvrir l’expérience",
      secondaryAction: 'Explorer les saveurs',
      status: 'Concept visuel · 2026',
      scrollLabel: 'Faites défiler pour découvrir',
      imageAlt: 'Rolls au saumon préparés par Fusión Restaurant',
      badgeTop: 'Cuisine',
      badgeBottom: 'sans limites',
    },
    experienceTicker: {
      label: 'Expériences et services du restaurant Fusión',
      items: [
        'Musique en direct',
        'Bières artisanales',
        'Offres spéciales',
        'Cuisine asiatique',
        'Sushi',
        'Qualité et saveurs',
        'Réservations',
        'Événements privés',
        'Cocktails',
        'Produits frais',
      ],
    },
    about: {
      kicker: 'Notre essence',
      title: 'La cuisine change lorsque les idées se rencontrent.',
      lead:
        'Nous réunissons techniques asiatiques, ingrédients frais et saveurs qui traversent les cultures.',
      description:
        'Chaque assiette naît de la curiosité : observer, expérimenter et transformer des ingrédients familiers en une création inattendue.',
      captionBrand: 'Fusión Restaurant',
      captionConcept: 'Cuisine créative',
      imageAlt: 'Sushi flambé pendant une préparation culinaire',
      detailImageAlt: 'Création culinaire de Fusión Restaurant',
      principles: [
        {
          number: '01',
          label: 'Technique',
          description: 'Des gestes précis qui respectent chaque ingrédient.',
        },
        {
          number: '02',
          label: 'Créativité',
          description: 'Des associations qui éveillent la curiosité.',
        },
        {
          number: '03',
          label: 'Origine',
          description: 'Des saveurs inspirées de différentes cultures.',
        },
      ],
    },
    whoWeAre: {
      kicker: 'Le visage derrière Fusión',
      titleLead: 'Une vision personnelle.',
      titleAccent: 'Une cuisine sans frontières.',
      lead:
        'Steven Varela Jiménez transforme technique, produit et mémoire en expériences à la fois familières et inattendues.',
      description:
        'Sa cuisine naît du respect du produit et d’une curiosité constante pour les cultures du monde. Chez Fusión, chaque détail —de la première découpe à la touche finale— cherche à créer une véritable connexion autour de la table.',
      chefName: 'Steven Varela Jiménez',
      chefRole: 'Chef · Fusión Restaurant',
      portraitAlt: 'Le chef Steven Varela Jiménez préparant une sélection de sushis',
      kitchenAlt: 'Steven Varela Jiménez dans la cuisine de Fusión Restaurant',
      sushiAlt: 'Steven Varela Jiménez présentant une sélection de sushis',
      values: [
        {
          number: '01',
          label: 'Produit',
          description: 'Des ingrédients choisis pour leur fraîcheur et leur caractère.',
        },
        {
          number: '02',
          label: 'Précision',
          description: 'Une technique maîtrisée au service du goût et des textures.',
        },
        {
          number: '03',
          label: 'Hospitalité',
          description: 'Des assiettes imaginées pour devenir des moments mémorables.',
        },
      ],
    },
    gallery: {
      kicker: 'L’expérience en images',
      titleLead: 'Un plaisir',
      titleAccent: 'pour les yeux.',
      description:
        'Textures, couleurs et technique se rencontrent dans une sélection visuelle de la cuisine Fusión. Chaque image capture l’instant avant la première bouchée.',
      viewLabel: 'Voir le plat',
      closeLabel: 'Fermer l’image',
      imageCounter: 'Sélection',
      openGalleryLabel: 'Voir toute la galerie',
      closeGalleryLabel: 'Fermer la galerie',
      galleryOverlayTitle: 'La collection complète.',
      galleryOverlayDescription:
        'Un regard plus large sur la cuisine Fusión. Sélectionnez un plat pour le découvrir en détail.',
      totalImagesLabel: '16 images · Sélection complète',
      items: [
        { title: 'Poke Fusión', category: 'Frais · Équilibré', alt: 'Poke bowl au saumon, thon, edamame, avocat et riz' },
        { title: 'Pièce croustillante', category: 'Technique · Contraste', alt: 'Pièce croustillante servie avec riz et salade fraîche' },
        { title: 'Thon snacké', category: 'Produit · Précision', alt: 'Thon snacké accompagné d’une salade fraîche' },
        { title: 'Rolls au saumon', category: 'Sushi · Signature', alt: 'Rolls couverts de saumon avec avocat' },
        { title: 'Crevettes tropicales', category: 'Grill · Fraîcheur', alt: 'Brochettes de crevettes grillées avec fruits et salade' },
        { title: 'Chalupas Fusión', category: 'Intense · Artisanal', alt: 'Chalupas avec viande, avocat, fromage et oignon' },
        { title: 'Sélection maki', category: 'Sushi · Créativité', alt: 'Sélection de makis présentée sur une planche en bois' },
        { title: 'Gyozas', category: 'Japon · Tradition', alt: 'Gyozas servis avec sauce et ciboule' },
        { title: 'Sélection nigiri', category: 'Essence · Produit', alt: 'Sélection de nigiri au saumon, crevette, thon et poisson blanc' },
        { title: 'Saumon grillé', category: 'Feu · Produit', alt: 'Filets de saumon grillés accompagnés de légumes' },
        { title: 'Pièce grillée', category: 'Grill · Intensité', alt: 'Pièce grillée servie avec légumes et sauce' },
        { title: 'Poisson entier', category: 'Mer · Caractère', alt: 'Poisson entier frit accompagné d’une salade fraîche' },
        { title: 'Poke mixte', category: 'Frais · Couleur', alt: 'Poke mixte au thon, saumon, riz, edamame et légumes' },
        { title: 'Brochettes tropicales', category: 'Doux · Fumé', alt: 'Brochettes grillées à l’ananas accompagnées de salade' },
        { title: 'Pêche grillée', category: 'Mer · Saison', alt: 'Filet de poisson grillé avec légumes et sauce' },
        { title: 'Tartare de thon', category: 'Cru · Précision', alt: 'Tartare de thon sur avocat, pousses et sauce épicée' },
      ],
    },
    visit: {
      kicker: 'Ojochal · Costa Rica',
      titleLead: 'Le voyage',
      titleAccent: 'fait partie de l’expérience.',
      description:
        'Entre forêt tropicale et côte sud-pacifique du Costa Rica, Fusión vous accueille avec une cuisine créative, une hospitalité chaleureuse et une table faite pour partager.',
      addressLabel: 'Nous trouver',
      address:
        '200 mètres au nord de Ferretería Materiales La Costa, sur la route Costanera',
      addressDetail: 'Ojochal, Puntarenas 60502 · Costa Rica',
      hoursLabel: 'Horaires',
      hoursValue: '12 h 00 — 21 h 00',
      hoursNote: 'Du mercredi au lundi · Fermé le mardi',
      phoneLabel: 'Réservations et renseignements',
      phoneValue: '+506 8519 3680',
      directionsAction: 'Itinéraire',
      callAction: 'Appeler',
      mapTitle: 'Emplacement de Restaurante y Bar Fusión à Ojochal',
      aerialAlt: 'Vue aérienne de Restaurante y Bar Fusión près de la route Costanera à Ojochal',
      exteriorAlt: 'Façade et jardins de Restaurante y Bar Fusión',
      locationNote: 'Pacifique Sud · 09°04′51″ N / 83°39′49″ W',
    },
    menu: {
      previewKicker: 'La carte · Édition actuelle',
      previewTitle: 'Une carte, plusieurs frontières.',
      previewDescription:
        'Découvrez notre sélection internationale et japonaise. Huit pages de cuisine créative, sushi, viandes et saveurs à partager.',
      onlineAction: 'Voir la carte en ligne',
      downloadAction: 'Télécharger la carte',
      folioLabel: 'Sélection Fusión',
      pagesLabel: '8 pages · Español / English',
      pageKicker: 'Fusión Restaurant · Carte numérique',
      pageTitle: 'La carte complète.',
      pageDescription:
        'Parcourez chaque page en haute résolution ou téléchargez la carte pour la consulter hors ligne.',
      backHome: "Retour à l'accueil",
      previousPage: 'Page précédente',
      nextPage: 'Page suivante',
      pageLabel: 'Page',
      categories: [
        'Entrées internationales',
        'Plats principaux',
        'Viandes et desserts',
        'Ceviches, pâtes et riz',
        'Sushi rolls',
        'Cuisine japonaise',
        'Bouchées',
        'Entrées japonaises',
      ],
    },
  },
}
