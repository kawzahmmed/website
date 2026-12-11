/* ============================================================
   i18n.js — multi-language dictionary & translation helpers
   Supported: en, es, bn, ja, fr, de, pt
   ============================================================ */

export const LANG_KEY = 'sn-lang';

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', locale: 'en-GB' },
  { code: 'es', label: 'Español', short: 'ES', locale: 'es-ES' },
  { code: 'bn', label: 'বাংলা', short: 'BN', locale: 'bn-BD' },
  { code: 'ja', label: '日本語', short: 'JA', locale: 'ja-JP' },
  { code: 'fr', label: 'Français', short: 'FR', locale: 'fr-FR' },
  { code: 'de', label: 'Deutsch', short: 'DE', locale: 'de-DE' },
  { code: 'pt', label: 'Português', short: 'PT', locale: 'pt-PT' },
];

export const TRANSLATIONS = {
  en: {
    skip: 'Skip to content',
    nav: { home: 'Home', books: 'Books', about: 'About', journal: 'Journal', contact: 'Contact' },
    langLabel: 'Select language',
    menuLabel: 'Menu',
    footer: {
      tag: 'Novelist. Essayist. Occasional letter-writer.',
      explore: 'Explore',
      newsletter: 'A letter when something new appears.',
      subscribe: 'Subscribe',
      elsewhere: 'Elsewhere',
      rights: 'Stable Night. All rights reserved.',
      built: 'Built with care.',
    },
    form: {
      invalidEmail: 'Please enter a valid email address.',
      sent: 'Thank you — your message is on its way. (Static demo: connect a form service to go live.)',
    },
    home: {
      eyebrow: 'Novelist & Essayist',
      title: 'Stories about the places that keep us.',
      ledeHtml:
        'Stable Night writes literary fiction and essays about coastlines, inheritance, and the small hours. Her fourth novel, <em>A Field Guide to Leaving</em>, arrives in spring 2026.',
      ctaBooks: 'Explore the books',
      ctaAbout: 'About Stable Night',
      statNovels: 'Novels',
      statCollections: 'Collections',
      statPrize: 'Wren Prize',
      quote: '“A writer of rare quiet force.”',
      quoteCite: '— The Wren Review',
      journalEyebrow: 'From the journal',
      journalTitle: 'Notes on craft & life',
      allEntries: 'All entries',
      aboutEyebrow: 'About',
      aboutP1Html:
        'Stable Night grew up on the North Yorkshire coast and now lives between Whitby and Edinburgh. Her fiction has appeared in <em>The Wren Review</em>, <em>Granta</em>, and <em>The Paris Review</em>.',
      aboutP2Html:
        'Her 2021 novel <em>The Cartographer’s Wife</em> won the Wren Prize for Fiction and was a <em>Sunday Times</em> bestseller. She teaches fiction at the University of Edinburgh.',
      readBio: 'Read the full biography',
    },
    booksPage: {
      eyebrow: 'Bibliography',
      title: 'Books',
      lede: 'Novels, essay collections, and short stories — from 2019 to the forthcoming novel arriving in spring 2026.',
      allEyebrow: 'All titles',
      allTitle: 'The complete works',
      empty: 'No books match this filter.',
      featured: 'Featured',
      published: 'Published',
      genre: 'Genre',
      publisher: 'Publisher',
      pages: 'Pages',
      filters: { all: 'All', novel: 'Novels', essays: 'Essays', stories: 'Short stories' },
      genres: {
        'Literary Fiction': 'Literary Fiction',
        'Historical Fiction': 'Historical Fiction',
        Essays: 'Essays',
        'Short Stories': 'Short Stories',
      },
      statuses: {
        'Available now': 'Available now',
        'Forthcoming — Spring 2026': 'Forthcoming — Spring 2026',
      },
      blurbs: {
        'salt-and-sorrow':
          "A lighthouse keeper's daughter returns to the coast after thirty years and finds the town still keeping her father's secret.",
        'cartographers-wife':
          'In 1891 a mapmaker vanishes in the Alps, and his wife redraws the world in order to find him.',
        'small-hours':
          'Fourteen essays on insomnia, rivers, and the ordinary hours that hold a life together.',
        'what-the-river-kept':
          'Two sisters, one flood, and the summer that divided a valley.',
        'nine-rooms':
          'Nine stories, each set in a single room, each about someone deciding whether to stay.',
        'field-guide-to-leaving':
          'A naturalist catalogues the ways people disappear, and discovers her own name in the index.',
      },
    },
    aboutPage: {
      eyebrow: 'About',
      lede: 'Novelist, essayist, and teacher. Writing about coastlines, inheritance, and the small hours since 2019.',
      p1: 'Stable Night grew up on the North Yorkshire coast, in a house that looked at the sea from the wrong side of the road. She now lives between Whitby and Edinburgh with a large, opinionated dog.',
      p2Html:
        'Her fiction has appeared in <em>The Wren Review</em>, <em>Granta</em>, and <em>The Paris Review</em>. Her 2021 novel <em>The Cartographer’s Wife</em> won the Wren Prize for Fiction and was a <em>Sunday Times</em> bestseller. Her essays have been collected in <em>Small Hours</em> (2023).',
      p3: 'She teaches fiction at the University of Edinburgh, where she is currently at work on her fifth novel.',
      p4Html:
        'She is represented by Mira Okonkwo at Bellweather Literary. For rights and permissions, please see the <a href="./contact.html">contact page</a>.',
      timelineEyebrow: 'Timeline',
      timelineTitle: 'A writing life',
      t2019Html: 'Debut novel <em>What the River Kept</em> published by Harrow &amp; Vale.',
      t2021Html: '<em>The Cartographer’s Wife</em> published; wins the Wren Prize for Fiction.',
      t2022Html: '<em>Nine Rooms</em>, a short story collection, published by Field Notes Press.',
      t2023Html: 'Essay collection <em>Small Hours</em> published; begins teaching at Edinburgh.',
      t2024Html: '<em>Salt &amp; Sorrow</em> published to critical acclaim.',
      t2026Html: 'Forthcoming novel <em>A Field Guide to Leaving</em>, from Harrow &amp; Vale.',
      pressEyebrow: 'Press',
      pressTitle: 'What people are saying',
      q1: '“A writer of rare quiet force.”',
      q2: '“Stable Night writes the sea better than anyone alive.”',
      q3: '“Fiction with the patience of a tide.”',
    },
    journalPage: {
      eyebrow: 'Journal',
      title: 'Notes & essays',
      lede: 'Occasional writing on craft, reading, and the quiet architecture of a writing life. Filter by subject, or expand any entry to read it in place.',
      empty: 'No entries under this filter yet.',
      read: 'Read',
      close: 'Close',
      filters: { all: 'All', Craft: 'Craft', Life: 'Life' },
      tags: { Craft: 'Craft', Life: 'Life' },
      posts: {
        'writing-the-middle': {
          title: 'On writing the middle',
          readTime: '6 min',
          excerpt:
            'Beginnings are a party. Endings are a relief. The middle is where you find out whether you actually have a book.',
        },
        'notes-from-a-residency': {
          title: 'Notes from a residency',
          readTime: '4 min',
          excerpt:
            'Six weeks, one desk, no internet. What actually changed, and what I’d do differently next time.',
        },
        'reading-like-a-writer': {
          title: 'Reading like a writer',
          readTime: '5 min',
          excerpt:
            'You cannot read the same way once you start writing. Here is how I make that a gift instead of a curse.',
        },
        'the-book-that-found-me': {
          title: 'The book that found me',
          readTime: '4 min',
          excerpt:
            'I did not choose the subject of my third novel. It chose me, in a charity shop in Whitby, for two pounds.',
        },
        'drafting-in-the-dark': {
          title: 'Drafting in the dark',
          readTime: '7 min',
          excerpt:
            'A practical argument for not knowing what your book is about until you have finished it.',
        },
        'letters-to-a-younger-self': {
          title: 'Letters to a younger self',
          readTime: '3 min',
          excerpt:
            'Three things I wish someone had told me at twenty-four, standing in a bookshop with a rejection letter in my pocket.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Get in touch',
      lede: 'For speaking invitations, rights enquiries, or a note about the work — the form below reaches Stable Night directly.',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      send: 'Send message',
      general: 'General enquiries',
      rights: 'Rights & permissions',
      agent: 'Literary agent',
      based: 'Based in',
      location: 'Whitby & Edinburgh',
      elsewhere: 'Elsewhere',
      elsewhereTitle: 'Across the web',
    },
    notFound: {
      title: 'This page has wandered off.',
      body: 'Like several of Stable Night’s characters, it may be on the coast somewhere. Try the home page, or find your way via the books.',
      cta: 'Back to home',
    },
  },

  es: {
    skip: 'Ir al contenido',
    nav: { home: 'Inicio', books: 'Libros', about: 'Acerca de', journal: 'Diario', contact: 'Contacto' },
    langLabel: 'Seleccionar idioma',
    menuLabel: 'Menú',
    footer: {
      tag: 'Novelista. Ensayista. Autora de cartas ocasionales.',
      explore: 'Explorar',
      newsletter: 'Una carta cuando aparezca algo nuevo.',
      subscribe: 'Suscribirse',
      elsewhere: 'En otras plataformas',
      rights: 'Stable Night. Todos los derechos reservados.',
      built: 'Hecho con cuidado.',
    },
    form: {
      invalidEmail: 'Por favor, introduce una dirección de correo válida.',
      sent: 'Gracias — tu mensaje está en camino. (Demo estática: conecta un servicio de formularios para activarlo.)',
    },
    home: {
      eyebrow: 'Novelista y ensayista',
      title: 'Historias sobre los lugares que nos guardan.',
      ledeHtml:
        'Stable Night escribe ficción literaria y ensayos sobre costas, herencia y las pequeñas horas. Su cuarta novela, <em>A Field Guide to Leaving</em>, llegará en la primavera de 2026.',
      ctaBooks: 'Explorar los libros',
      ctaAbout: 'Sobre Stable Night',
      statNovels: 'Novelas',
      statCollections: 'Colecciones',
      statPrize: 'Premio Wren',
      quote: '“Una escritora de una fuerza serena y poco común.”',
      quoteCite: '— The Wren Review',
      journalEyebrow: 'Del diario',
      journalTitle: 'Notas sobre oficio y vida',
      allEntries: 'Todas las entradas',
      aboutEyebrow: 'Acerca de',
      aboutP1Html:
        'Stable Night creció en la costa de Yorkshire del Norte y ahora vive entre Whitby y Edimburgo. Su ficción ha aparecido en <em>The Wren Review</em>, <em>Granta</em> y <em>The Paris Review</em>.',
      aboutP2Html:
        'Su novela de 2021 <em>The Cartographer’s Wife</em> ganó el Premio Wren de Ficción y fue un éxito de ventas del <em>Sunday Times</em>. Enseña narrativa en la Universidad de Edimburgo.',
      readBio: 'Leer la biografía completa',
    },
    booksPage: {
      eyebrow: 'Bibliografía',
      title: 'Libros',
      lede: 'Novelas, colecciones de ensayos y relatos cortos — desde 2019 hasta la próxima novela que llega en primavera de 2026.',
      allEyebrow: 'Todos los títulos',
      allTitle: 'Obra completa',
      empty: 'Ningún libro coincide con este filtro.',
      featured: 'Destacado',
      published: 'Publicado',
      genre: 'Género',
      publisher: 'Editorial',
      pages: 'Páginas',
      filters: { all: 'Todos', novel: 'Novelas', essays: 'Ensayos', stories: 'Relatos cortos' },
      genres: {
        'Literary Fiction': 'Ficción literaria',
        'Historical Fiction': 'Ficción histórica',
        Essays: 'Ensayos',
        'Short Stories': 'Relatos cortos',
      },
      statuses: {
        'Available now': 'Disponible ahora',
        'Forthcoming — Spring 2026': 'Próximamente — Primavera 2026',
      },
      blurbs: {
        'salt-and-sorrow':
          'La hija de un farero regresa a la costa tras treinta años y descubre que el pueblo aún guarda el secreto de su padre.',
        'cartographers-wife':
          'En 1891 un cartógrafo desaparece en los Alpes, y su esposa vuelve a dibujar el mundo para encontrarlo.',
        'small-hours':
          'Catorce ensayos sobre el insomnio, los ríos y las horas cotidianas que sostienen una vida.',
        'what-the-river-kept':
          'Dos hermanas, una crecida y el verano que dividió un valle.',
        'nine-rooms':
          'Nueve relatos, cada uno ambientado en una sola habitación, sobre alguien que decide si quedarse.',
        'field-guide-to-leaving':
          'Una naturalista cataloga las formas en que la gente desaparece y descubre su propio nombre en el índice.',
      },
    },
    aboutPage: {
      eyebrow: 'Acerca de',
      lede: 'Novelista, ensayista y profesora. Escribiendo sobre costas, herencia y la madrugada desde 2019.',
      p1: 'Stable Night creció en la costa de Yorkshire del Norte, en una casa que miraba al mar desde el otro lado de la carretera. Ahora vive entre Whitby y Edimburgo con un perro grande y decidido.',
      p2Html:
        'Su ficción ha aparecido en <em>The Wren Review</em>, <em>Granta</em> y <em>The Paris Review</em>. Su novela de 2021 <em>The Cartographer’s Wife</em> ganó el Premio Wren de Ficción y fue un éxito del <em>Sunday Times</em>. Sus ensayos se reunieron en <em>Small Hours</em> (2023).',
      p3: 'Enseña ficción en la Universidad de Edimburgo, donde trabaja actualmente en su quinta novela.',
      p4Html:
        'Está representada por Mira Okonkwo en Bellweather Literary. Para derechos y permisos, consulta la <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Cronología',
      timelineTitle: 'Una vida escrita',
      t2019Html: 'Publica su primera novela, <em>What the River Kept</em>, con Harrow &amp; Vale.',
      t2021Html: 'Publica <em>The Cartographer’s Wife</em>; gana el Premio Wren de Ficción.',
      t2022Html: 'Publica la colección de relatos <em>Nine Rooms</em> en Field Notes Press.',
      t2023Html: 'Publica el libro de ensayos <em>Small Hours</em>; comienza a enseñar en Edimburgo.',
      t2024Html: 'Publica <em>Salt &amp; Sorrow</em> con gran acogida crítica.',
      t2026Html: 'Próxima novela <em>A Field Guide to Leaving</em>, en Harrow &amp; Vale.',
      pressEyebrow: 'Prensa',
      pressTitle: 'Lo que dice la crítica',
      q1: '“Una escritora de una fuerza serena y poco común.”',
      q2: '“Stable Night escribe sobre el mar mejor que nadie hoy.”',
      q3: '“Ficción con la paciencia de una marea.”',
    },
    journalPage: {
      eyebrow: 'Diario',
      title: 'Notas y ensayos',
      lede: 'Escritos ocasionales sobre el oficio, la lectura y la arquitectura silenciosa de la escritura. Filtra por tema o abre cualquier entrada aquí mismo.',
      empty: 'Todavía no hay entradas con este filtro.',
      read: 'Leer',
      close: 'Cerrar',
      filters: { all: 'Todo', Craft: 'Oficio', Life: 'Vida' },
      tags: { Craft: 'Oficio', Life: 'Vida' },
      posts: {
        'writing-the-middle': {
          title: 'Sobre escribir la mitad',
          readTime: '6 min',
          excerpt:
            'Los comienzos son una fiesta. Los finales, un alivio. La mitad es donde descubres si realmente tienes un libro.',
        },
        'notes-from-a-residency': {
          title: 'Notas de una residencia',
          readTime: '4 min',
          excerpt:
            'Seis semanas, un escritorio, sin internet. Qué cambió de verdad y qué haría distinto la próxima vez.',
        },
        'reading-like-a-writer': {
          title: 'Leer como escritora',
          readTime: '5 min',
          excerpt:
            'No puedes volver a leer igual cuando empiezas a escribir. Así convierto eso en un regalo en vez de una condena.',
        },
        'the-book-that-found-me': {
          title: 'El libro que me encontró',
          readTime: '4 min',
          excerpt:
            'No elegí el tema de mi tercera novela. Me eligió en una tienda de segunda mano en Whitby por dos libras.',
        },
        'drafting-in-the-dark': {
          title: 'Escribir a oscuras',
          readTime: '7 min',
          excerpt:
            'Un argumento práctico para no saber de qué trata tu libro hasta haberlo terminado.',
        },
        'letters-to-a-younger-self': {
          title: 'Cartas a mi yo más joven',
          readTime: '3 min',
          excerpt:
            'Tres cosas que me habría gustado escuchar a los veinticuatro años, de pie en una librería con una carta de rechazo.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contacto',
      title: 'Ponte en contacto',
      lede: 'Para invitaciones, consultas de derechos o una nota sobre la obra — el formulario llega directamente a Stable Night.',
      name: 'Nombre',
      email: 'Correo electrónico',
      subject: 'Asunto',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      general: 'Consultas generales',
      rights: 'Derechos y permisos',
      agent: 'Agente literaria',
      based: 'Residencia',
      location: 'Whitby y Edimburgo',
      elsewhere: 'En otras plataformas',
      elsewhereTitle: 'En la red',
    },
    notFound: {
      title: 'Esta página se ha extraviado.',
      body: 'Como varios personajes de Stable Night, quizá ande por la costa. Prueba la página de inicio o explora los libros.',
      cta: 'Volver al inicio',
    },
  },

  bn: {
    skip: 'মূল অংশে যান',
    nav: { home: 'হোম', books: 'বইসমূহ', about: 'পরিচিতি', journal: 'জার্নাল', contact: 'যোগাযোগ' },
    langLabel: 'ভাষা নির্বাচন করুন',
    menuLabel: 'মেনু',
    footer: {
      tag: 'ঔপন্যাসিক। প্রাবন্ধিক। মাঝে মাঝে পত্রলেখক।',
      explore: 'অন্বেষণ করুন',
      newsletter: 'নতুন কিছু প্রকাশিত হলেই একটি চিঠি।',
      subscribe: 'সাবস্ক্রাইব',
      elsewhere: 'অন্যান্য প্ল্যাটফর্মে',
      rights: 'Stable Night. সর্বস্বত্ব সংরক্ষিত।',
      built: 'যত্নের সাথে নির্মিত।',
    },
    form: {
      invalidEmail: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।',
      sent: 'ধন্যবাদ — আপনার বার্তা পাঠানো হয়েছে। (স্ট্যাটিক ডেমো: লাইভ করতে একটি ফর্ম সার্ভিস যুক্ত করুন।)',
    },
    home: {
      eyebrow: 'ঔপন্যাসিক ও প্রাবন্ধিক',
      title: 'সেইসব স্থানের গল্প যা আমাদের ধরে রাখে।',
      ledeHtml:
        'Stable Night উপকূল, উত্তরাধিকার এবং গভীর রাতের প্রহর নিয়ে সাহিত্যিক কথাসাহিত্য ও প্রবন্ধ লেখেন। তাঁর চতুর্থ উপন্যাস <em>A Field Guide to Leaving</em> ২০২৬ সালের বসন্তে প্রকাশিত হবে।',
      ctaBooks: 'বইগুলো দেখুন',
      ctaAbout: 'Stable Night সম্পর্কে',
      statNovels: 'উপন্যাস',
      statCollections: 'সংকলন',
      statPrize: 'রেন পুরস্কার',
      quote: '“বিরল শান্ত শক্তির এক লেখক।”',
      quoteCite: '— দ্য রেন রিভিউ',
      journalEyebrow: 'জার্নাল থেকে',
      journalTitle: 'লেখালেখি ও জীবনের নোট',
      allEntries: 'সব লেখা',
      aboutEyebrow: 'পরিচিতি',
      aboutP1Html:
        'Stable Night উত্তর ইয়র্কশায়ার উপকূলে বেড়ে উঠেছেন এবং এখন হুইটবি ও এডিনবরার মধ্যে বসবাস করেন। তাঁর লেখা প্রকাশিত হয়েছে <em>The Wren Review</em>, <em>Granta</em> এবং <em>The Paris Review</em>-এ।',
      aboutP2Html:
        'তাঁর ২০২১ সালের উপন্যাস <em>The Cartographer’s Wife</em> ফিকশনের জন্য রেন পুরস্কার জয় করে এবং <em>Sunday Times</em> বেস্টসেলার ছিল। তিনি এডিনবরা বিশ্ববিদ্যালয়ে কথাসাহিত্য পড়ান।',
      readBio: 'সম্পূর্ণ জীবনী পড়ুন',
    },
    booksPage: {
      eyebrow: 'গ্রন্থপঞ্জি',
      title: 'বইসমূহ',
      lede: 'উপন্যাস, প্রবন্ধ সংকলন এবং ছোটগল্প — ২০১৯ থেকে ২০২৬ সালের বসন্তে আগত নতুন উপন্যাস পর্যন্ত।',
      allEyebrow: 'সব শিরোনাম',
      allTitle: 'সম্পূর্ণ রচনাবলি',
      empty: 'এই ফিল্টারে কোনো বই পাওয়া যায়নি।',
      featured: 'বিশেষ বই',
      published: 'প্রকাশকাল',
      genre: 'ধরন',
      publisher: 'প্রকাশক',
      pages: 'পৃষ্ঠা',
      filters: { all: 'সব', novel: 'উপন্যাস', essays: 'প্রবন্ধ', stories: 'ছোটগল্প' },
      genres: {
        'Literary Fiction': 'সাহিত্যিক কথাসাহিত্য',
        'Historical Fiction': 'ঐতিহাসিক কথাসাহিত্য',
        Essays: 'প্রবন্ধ',
        'Short Stories': 'ছোটগল্প',
      },
      statuses: {
        'Available now': 'এখন পাওয়া যাচ্ছে',
        'Forthcoming — Spring 2026': 'আসছে — বসন্ত ২০২৬',
      },
      blurbs: {
        'salt-and-sorrow':
          'তিরিশ বছর পর এক বাতিঘর রক্ষকের মেয়ে উপকূলে ফিরে দেখে শহরটি আজও তার বাবার গোপন কথা আগলে রেখেছে।',
        'cartographers-wife':
          '১৮৯১ সালে এক মানচিত্রকার আল্পসে নিখোঁজ হন, আর তাঁকে খুঁজে পেতে তাঁর স্ত্রী নতুন করে পৃথিবী আঁকেন।',
        'small-hours':
          'অনিদ্রা, নদী এবং জীবনকে একসাথে ধরে রাখা সাধারণ প্রহরগুলো নিয়ে চৌদ্দটি প্রবন্ধ।',
        'what-the-river-kept':
          'দুই বোন, একটি বন্যা, এবং সেই গ্রীষ্ম যা একটি উপত্যকাকে ভাগ করে দিয়েছিল।',
        'nine-rooms':
          'নয়টি গল্প, প্রতিটি একটিমাত্র কক্ষে স্থাপিত, যেখানে কেউ থেকে যাওয়ার সিদ্ধান্ত নিচ্ছে।',
        'field-guide-to-leaving':
          'একজন প্রকৃতিবিদ মানুষের হারিয়ে যাওয়ার ধরনগুলো নথিভুক্ত করতে গিয়ে সূচিপত্রে নিজের নাম খুঁজে পান।',
      },
    },
    aboutPage: {
      eyebrow: 'পরিচিতি',
      lede: 'ঔপন্যাসিক, প্রাবন্ধিক ও শিক্ষক। ২০১৯ সাল থেকে উপকূল, উত্তরাধিকার ও নিশীথ প্রহর নিয়ে লিখছেন।',
      p1: 'Stable Night উত্তর ইয়র্কশায়ার উপকূলে বেড়ে উঠেছেন, রাস্তার উল্টো দিক থেকে সমুদ্র দেখা যেত এমন এক বাড়িতে। তিনি এখন হুইটবি ও এডিনবরার মধ্যে একটি বড় কুকুরের সাথে থাকেন।',
      p2Html:
        'তাঁর কথাসাহিত্য <em>The Wren Review</em>, <em>Granta</em> ও <em>The Paris Review</em>-এ প্রকাশিত হয়েছে। ২০২১ সালের উপন্যাস <em>The Cartographer’s Wife</em> রেন পুরস্কার জেতে। তাঁর প্রবন্ধ সংকলন <em>Small Hours</em> (২০২৩)-এ প্রকাশিত হয়েছে।',
      p3: 'তিনি এডিনবরা বিশ্ববিদ্যালয়ে কথাসাহিত্য পড়ান এবং বর্তমানে তাঁর পঞ্চম উপন্যাসের কাজ করছেন।',
      p4Html:
        'বেলওয়েদার লিটারারির মিরা ওকঙ্কও তাঁর সাহিত্য প্রতিনিধি। স্বত্ব ও অনুমতির জন্য <a href="./contact.html">যোগাযোগ পৃষ্ঠা</a> দেখুন।',
      timelineEyebrow: 'সময়রেখা',
      timelineTitle: 'লেখালেখির জীবন',
      t2019Html: 'প্রথম উপন্যাস <em>What the River Kept</em> হ্যারো অ্যান্ড ভেল থেকে প্রকাশিত।',
      t2021Html: '<em>The Cartographer’s Wife</em> প্রকাশিত; রেন পুরস্কার অর্জন।',
      t2022Html: 'ছোটগল্প সংকলন <em>Nine Rooms</em> ফিল্ড নোটস প্রেস থেকে প্রকাশিত।',
      t2023Html: 'প্রবন্ধ সংকলন <em>Small Hours</em> প্রকাশিত; এডিনবরায় অধ্যাপনা শুরু।',
      t2024Html: '<em>Salt &amp; Sorrow</em> প্রকাশিত ও সমাদৃত।',
      t2026Html: 'আসন্ন উপন্যাস <em>A Field Guide to Leaving</em>, হ্যারো অ্যান্ড ভেল থেকে।',
      pressEyebrow: 'সংবাদ ও সমালোচনা',
      pressTitle: 'পাঠক ও সমালোচকদের কথা',
      q1: '“বিরল শান্ত শক্তির এক লেখক।”',
      q2: '“সমুদ্রের কথা Stable Night-এর মতো জীবন্ত আর কেউ লিখতে পারেন না।”',
      q3: '“জোয়ারের মতো ধৈর্যশীল কথাসাহিত্য।”',
    },
    journalPage: {
      eyebrow: 'জার্নাল',
      title: 'নোট ও প্রবন্ধ',
      lede: 'লেখালেখির কৌশল, পাঠাভ্যাস এবং লেখক-জীবনের নীরব স্থাপত্য নিয়ে মাঝে মাঝে লেখা। বিষয় অনুযায়ী ফিল্টার করুন বা এখানেই পড়ুন।',
      empty: 'এই ফিল্টারে এখনো কোনো লেখা নেই।',
      read: 'পড়ুন',
      close: 'বন্ধ করুন',
      filters: { all: 'সব', Craft: 'শিল্পকলা', Life: 'জীবন' },
      tags: { Craft: 'শিল্পকলা', Life: 'জীবন' },
      posts: {
        'writing-the-middle': {
          title: 'মাঝের অংশ লেখা প্রসঙ্গে',
          readTime: '৬ মিনিট',
          excerpt:
            'শুরুটা উৎসবের মতো, শেষটা স্বস্তির। কিন্তু মাঝের অংশেই বোঝা যায় আপনার কাছে সত্যিই একটি বই আছে কি না।',
        },
        'notes-from-a-residency': {
          title: 'একটি রেসিডেন্সির নোট',
          readTime: '৪ মিনিট',
          excerpt:
            'ছয় সপ্তাহ, একটি ডেস্ক, ইন্টারনেটহীন। কী সত্যিই বদলেছিল, আর পরের বার কী ভিন্নভাবে করতাম।',
        },
        'reading-like-a-writer': {
          title: 'লেখকের মতো পড়া',
          readTime: '৫ মিনিট',
          excerpt:
            'লেখা শুরু করার পর আর আগের মতো পড়া যায় না। কীভাবে সেটিকে অভিশাপের বদলে উপহার বানানো যায়।',
        },
        'the-book-that-found-me': {
          title: 'যে বইটি আমাকে খুঁজে পেয়েছিল',
          readTime: '৪ মিনিট',
          excerpt:
            'তৃতীয় উপন্যাসের বিষয় আমি বেছে নিইনি। হুইটবির এক পুরনো বইয়ের দোকানে দুই পাউন্ডে সেটি আমাকে বেছে নিয়েছিল।',
        },
        'drafting-in-the-dark': {
          title: 'অন্ধকারে খসড়া লেখা',
          readTime: '৭ মিনিট',
          excerpt:
            'বই শেষ না হওয়া পর্যন্ত বইটি আসলে কী নিয়ে—তা না জানার পক্ষে একটি বাস্তব যুক্তি।',
        },
        'letters-to-a-younger-self': {
          title: 'তরুণ বয়সের আমাকে লেখা চিঠি',
          readTime: '৩ মিনিট',
          excerpt:
            'চব্বিশ বছর বয়সে পকেটে প্রত্যাখ্যানপত্র নিয়ে বইয়ের দোকানে দাঁড়িয়ে যে তিনটি কথা শুনতে চাইতাম।',
        },
      },
    },
    contactPage: {
      eyebrow: 'যোগাযোগ',
      title: 'যোগাযোগ করুন',
      lede: 'বক্তৃতার আমন্ত্রণ, স্বত্ব সংক্রান্ত প্রশ্ন বা লেখা নিয়ে কোনো বার্তার জন্য নিচের ফর্মটি সরাসরি Stable Night-এর কাছে পৌঁছাবে।',
      name: 'নাম',
      email: 'ইমেইল',
      subject: 'বিষয়',
      message: 'বার্তা',
      send: 'বার্তা পাঠান',
      general: 'সাধারণ জিজ্ঞাসা',
      rights: 'স্বত্ব ও অনুমতি',
      agent: 'সাহিত্য প্রতিনিধি',
      based: 'অবস্থান',
      location: 'হুইটবি ও এডিনবরা',
      elsewhere: 'অন্যান্য প্ল্যাটফর্মে',
      elsewhereTitle: 'অনলাইনে অন্যান্য ঠিকানা',
    },
    notFound: {
      title: 'এই পৃষ্ঠাটি হারিয়ে গেছে।',
      body: 'Stable Night-এর অনেক চরিত্রের মতো এটিও হয়তো উপকূলের কোথাও ঘুরছে। হোম পেজে ফিরে যান অথবা বইগুলো দেখুন।',
      cta: 'হোমে ফিরে যান',
    },
  },

  ja: {
    skip: '本文へ移動',
    nav: { home: 'ホーム', books: '著作', about: 'プロフィール', journal: 'ジャーナル', contact: 'お問い合わせ' },
    langLabel: '言語を選択',
    menuLabel: 'メニュー',
    footer: {
      tag: '小説家・エッセイスト。ときどき手紙を書く人。',
      explore: 'ページ',
      newsletter: '新しい作品が届いたときにお手紙を。',
      subscribe: '登録する',
      elsewhere: 'その他のプラットフォーム',
      rights: 'Stable Night. All rights reserved.',
      built: '丁寧に作られました。',
    },
    form: {
      invalidEmail: '有効なメールアドレスを入力してください。',
      sent: 'ありがとうございます。メッセージは送信されました。（静的デモです）',
    },
    home: {
      eyebrow: '小説家・エッセイスト',
      title: '私たちをつなぎとめる場所の物語。',
      ledeHtml:
        'Stable Nightは海辺、受け継がれる記憶、そして深夜の静かな時間について小説とエッセイを書いています。4作目の長編 <em>A Field Guide to Leaving</em> は2026年春刊行予定です。',
      ctaBooks: '著作を見る',
      ctaAbout: 'Stable Nightについて',
      statNovels: '長編小説',
      statCollections: '作品集',
      statPrize: 'レン文学賞',
      quote: '「稀有な静けさと力強さを持つ作家。」',
      quoteCite: '— The Wren Review',
      journalEyebrow: 'ジャーナルより',
      journalTitle: '創作と暮らしの覚え書き',
      allEntries: 'すべての記事',
      aboutEyebrow: 'プロフィール',
      aboutP1Html:
        'Stable Nightはノース・ヨークシャーの海辺で育ち、現在はウィットビーとエディンバラを行き来しながら暮らしています。作品は <em>The Wren Review</em>、<em>Granta</em>、<em>The Paris Review</em> に掲載されています。',
      aboutP2Html:
        '2021年の長編 <em>The Cartographer’s Wife</em> でレン文学賞を受賞し、<em>Sunday Times</em> のベストセラーとなりました。エディンバラ大学で創作を教えています。',
      readBio: '詳しい経歴を読む',
    },
    booksPage: {
      eyebrow: '作品目録',
      title: '著作',
      lede: '2019年のデビュー作から2026年春刊行予定の新作まで、小説・エッセイ集・短編集の一覧です。',
      allEyebrow: '全作品',
      allTitle: '作品一覧',
      empty: '該当する作品がありません。',
      featured: '注目作品',
      published: '刊行年',
      genre: 'ジャンル',
      publisher: '出版社',
      pages: 'ページ数',
      filters: { all: 'すべて', novel: '長編小説', essays: 'エッセイ', stories: '短編集' },
      genres: {
        'Literary Fiction': '純文学',
        'Historical Fiction': '歴史小説',
        Essays: 'エッセイ',
        'Short Stories': '短編集',
      },
      statuses: {
        'Available now': '好評発売中',
        'Forthcoming — Spring 2026': '2026年春 刊行予定',
      },
      blurbs: {
        'salt-and-sorrow':
          '灯台守の娘が30年ぶりに海辺の町へ戻り、町が今も父の秘密を守り続けていることを知る。',
        'cartographers-wife':
          '1891年、アルプスで姿を消した地図製作者を探すため、妻は世界をもう一度描き直す。',
        'small-hours':
          '眠れない夜、川、そして人生を静かに支える何気ない時間を綴った14篇のエッセイ。',
        'what-the-river-kept':
          '二人の姉妹、ひとつの洪水、そして谷を分断した夏の記憶。',
        'nine-rooms':
          'それぞれ一つの部屋を舞台に、留まるべきか迷う人々を描いた9つの短編。',
        'field-guide-to-leaving':
          '人々が姿を消す方法を記録していた博物学者が、索引の中に自分の名前を見つける。',
      },
    },
    aboutPage: {
      eyebrow: 'プロフィール',
      lede: '小説家・エッセイスト・講師。2019年より海辺と記憶、夜の時間をテーマに執筆。',
      p1: 'Stable Nightはノース・ヨークシャーの海辺で育ち、道路の向こうに海を望む家で幼少期を過ごしました。現在はウィットビーとエディンバラで、大きな犬と暮らしています。',
      p2Html:
        '作品は <em>The Wren Review</em>、<em>Granta</em>、<em>The Paris Review</em> に寄稿。2021年の <em>The Cartographer’s Wife</em> でレン文学賞を受賞しました。エッセイ集 <em>Small Hours</em>（2023年）も刊行されています。',
      p3: 'エディンバラ大学で創作を教えながら、現在5作目の長編を執筆中です。',
      p4Html:
        '代理人はBellweather LiteraryのMira Okonkwoです。版権・許諾については<a href="./contact.html">お問い合わせページ</a>をご覧ください。',
      timelineEyebrow: '年譜',
      timelineTitle: '執筆の歩み',
      t2019Html: 'デビュー長編 <em>What the River Kept</em> をHarrow &amp; Valeより刊行。',
      t2021Html: '<em>The Cartographer’s Wife</em> を刊行し、レン文学賞を受賞。',
      t2022Html: '短編集 <em>Nine Rooms</em> をField Notes Pressより刊行。',
      t2023Html: 'エッセイ集 <em>Small Hours</em> を刊行。エディンバラ大学で教鞭を執る。',
      t2024Html: '<em>Salt &amp; Sorrow</em> を刊行し高い評価を得る。',
      t2026Html: '新作長編 <em>A Field Guide to Leaving</em> をHarrow &amp; Valeより刊行予定。',
      pressEyebrow: '書評',
      pressTitle: 'メディアの評価',
      q1: '「稀有な静けさと力強さを持つ作家。」',
      q2: '「現代で最も深く海を描ける書き手。」',
      q3: '「満ち引きのように忍耐強い物語。」',
    },
    journalPage: {
      eyebrow: 'ジャーナル',
      title: 'エッセイと覚え書き',
      lede: '創作術や読書、書く日々の静かな構造についての随想。テーマで絞り込んだり、その場で開いて読んだりできます。',
      empty: 'この条件に一致する記事はまだありません。',
      read: '読む',
      close: '閉じる',
      filters: { all: 'すべて', Craft: '創作', Life: '暮らし' },
      tags: { Craft: '創作', Life: '暮らし' },
      posts: {
        'writing-the-middle': {
          title: '中盤を書くことについて',
          readTime: '6分',
          excerpt:
            '書き出しは祝祭で、結末は安堵。本当に一冊の本になるかどうかが試されるのは中盤だ。',
        },
        'notes-from-a-residency': {
          title: '滞在制作のノート',
          readTime: '4分',
          excerpt:
            '6週間、机ひとつ、インターネットなし。本当に変わったことと、次回変えたいこと。',
        },
        'reading-like-a-writer': {
          title: '作家のように読む',
          readTime: '5分',
          excerpt:
            '書き始めると、もう以前と同じようには読めなくなる。それを呪いではなく贈り物にする方法。',
        },
        'the-book-that-found-me': {
          title: '私を見つけた本',
          readTime: '4分',
          excerpt:
            '3作目の主題は自分で選んだのではない。ウィットビーの古書店で2ポンドの本が私を選んだのだ。',
        },
        'drafting-in-the-dark': {
          title: '暗闇の中で下書きする',
          readTime: '7分',
          excerpt:
            '書き終えるまで自分の本が何についての物語か知らなくてよい、という実践的な提案。',
        },
        'letters-to-a-younger-self': {
          title: '若い頃の自分への手紙',
          readTime: '3分',
          excerpt:
            '不採用通知をポケットに書店の前に立っていた24歳の私に伝えたかった3つのこと。',
        },
      },
    },
    contactPage: {
      eyebrow: 'お問い合わせ',
      title: 'ご連絡',
      lede: '講演のご依頼、版権のお問い合わせ、作品へのご感想など、以下のフォームよりStable Nightへ直接お送りいただけます。',
      name: 'お名前',
      email: 'メールアドレス',
      subject: '件名',
      message: 'メッセージ',
      send: '送信する',
      general: '一般的なお問い合わせ',
      rights: '版権・許諾',
      agent: '文学エージェント',
      based: '拠点',
      location: 'ウィットビー & エディンバラ',
      elsewhere: 'その他のプラットフォーム',
      elsewhereTitle: '公式リンク一覧',
    },
    notFound: {
      title: 'このページは迷子になりました。',
      body: 'Stable Nightの登場人物のように、海辺のどこかにいるのかもしれません。ホームに戻るか、著作一覧をご覧ください。',
      cta: 'ホームへ戻る',
    },
  },

  fr: {
    skip: 'Aller au contenu',
    nav: { home: 'Accueil', books: 'Livres', about: 'À propos', journal: 'Journal', contact: 'Contact' },
    langLabel: 'Choisir la langue',
    menuLabel: 'Menu',
    footer: {
      tag: 'Romancière. Essayiste. Épistolière occasionnelle.',
      explore: 'Explorer',
      newsletter: 'Une lettre lorsque paraît quelque chose de nouveau.',
      subscribe: 'S’abonner',
      elsewhere: 'Ailleurs en ligne',
      rights: 'Stable Night. Tous droits réservés.',
      built: 'Conçu avec soin.',
    },
    form: {
      invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
      sent: 'Merci — votre message est en route. (Démo statique.)',
    },
    home: {
      eyebrow: 'Romancière & Essayiste',
      title: 'Des récits sur les lieux qui nous retiennent.',
      ledeHtml:
        'Stable Night écrit de la fiction littéraire et des essais sur les littoraux, l’héritage et les petites heures. Son quatrième roman, <em>A Field Guide to Leaving</em>, paraîtra au printemps 2026.',
      ctaBooks: 'Découvrir les livres',
      ctaAbout: 'À propos de Stable Night',
      statNovels: 'Romans',
      statCollections: 'Recueils',
      statPrize: 'Prix Wren',
      quote: '« Une écrivaine d’une rare force tranquille. »',
      quoteCite: '— The Wren Review',
      journalEyebrow: 'Du journal',
      journalTitle: 'Notes sur le métier et la vie',
      allEntries: 'Tous les textes',
      aboutEyebrow: 'À propos',
      aboutP1Html:
        'Stable Night a grandi sur la côte du Yorkshire du Nord et vit aujourd’hui entre Whitby et Édimbourg. Ses textes ont paru dans <em>The Wren Review</em>, <em>Granta</em> et <em>The Paris Review</em>.',
      aboutP2Html:
        'Son roman <em>The Cartographer’s Wife</em> (2021) a remporté le prix Wren de fiction. Elle enseigne l’écriture romanesque à l’Université d’Édimbourg.',
      readBio: 'Lire la biographie complète',
    },
    booksPage: {
      eyebrow: 'Bibliographie',
      title: 'Livres',
      lede: 'Romans, recueils d’essais et nouvelles — de 2019 au prochain roman attendu au printemps 2026.',
      allEyebrow: 'Tous les titres',
      allTitle: 'L’œuvre complète',
      empty: 'Aucun livre ne correspond à ce filtre.',
      featured: 'À la une',
      published: 'Parution',
      genre: 'Genre',
      publisher: 'Éditeur',
      pages: 'Pages',
      filters: { all: 'Tous', novel: 'Romans', essays: 'Essais', stories: 'Nouvelles' },
      genres: {
        'Literary Fiction': 'Fiction littéraire',
        'Historical Fiction': 'Fiction historique',
        Essays: 'Essais',
        'Short Stories': 'Nouvelles',
      },
      statuses: {
        'Available now': 'Disponible',
        'Forthcoming — Spring 2026': 'À paraître — Printemps 2026',
      },
      blurbs: {
        'salt-and-sorrow':
          'La fille d’un gardien de phare revient sur la côte après trente ans et découvre que la ville garde toujours le secret de son père.',
        'cartographers-wife':
          'En 1891, un cartographe disparaît dans les Alpes, et sa femme redessine le monde pour le retrouver.',
        'small-hours':
          'Quatorze essais sur l’insomnie, les rivières et ces heures ordinaires qui tiennent une vie debout.',
        'what-the-river-kept':
          'Deux sœurs, une crue et l’été qui a divisé toute une vallée.',
        'nine-rooms':
          'Neuf nouvelles, chacune située dans une seule pièce, où quelqu’un décide s’il faut rester.',
        'field-guide-to-leaving':
          'Une naturaliste répertorie les façons dont les gens disparaissent et découvre son propre nom dans l’index.',
      },
    },
    aboutPage: {
      eyebrow: 'À propos',
      lede: 'Romancière, essayiste et enseignante. Elle écrit sur les rivages, l’héritage et la nuit depuis 2019.',
      p1: 'Stable Night a grandi sur la côte du Yorkshire du Nord, dans une maison qui regardait la mer depuis le mauvais côté de la route. Elle vit aujourd’hui entre Whitby et Édimbourg avec un grand chien plein d’esprit.',
      p2Html:
        'Ses récits ont été publiés dans <em>The Wren Review</em>, <em>Granta</em> et <em>The Paris Review</em>. <em>The Cartographer’s Wife</em> a remporté le prix Wren de fiction. Ses essais sont réunis dans <em>Small Hours</em> (2023).',
      p3: 'Elle enseigne la fiction à l’Université d’Édimbourg et travaille à son cinquième roman.',
      p4Html:
        'Elle est représentée par Mira Okonkwo chez Bellweather Literary. Pour les droits, rendez-vous sur la <a href="./contact.html">page contact</a>.',
      timelineEyebrow: 'Chronologie',
      timelineTitle: 'Une vie d’écriture',
      t2019Html: 'Premier roman <em>What the River Kept</em> publié chez Harrow &amp; Vale.',
      t2021Html: 'Parution de <em>The Cartographer’s Wife</em> ; lauréat du prix Wren.',
      t2022Html: 'Recueil de nouvelles <em>Nine Rooms</em> chez Field Notes Press.',
      t2023Html: 'Recueil d’essais <em>Small Hours</em> ; début de l’enseignement à Édimbourg.',
      t2024Html: 'Parution saluée de <em>Salt &amp; Sorrow</em>.',
      t2026Html: 'Nouveau roman à paraître, <em>A Field Guide to Leaving</em>.',
      pressEyebrow: 'Presse',
      pressTitle: 'Ce qu’en dit la critique',
      q1: '« Une écrivaine d’une rare force tranquille. »',
      q2: '« Stable Night écrit la mer mieux que quiconque aujourd’hui. »',
      q3: '« Une fiction qui a la patience d’une marée. »',
    },
    journalPage: {
      eyebrow: 'Journal',
      title: 'Notes & essais',
      lede: 'Textes ponctuels sur le métier d’écrire, la lecture et l’architecture discrète d’une vie littéraire.',
      empty: 'Aucune entrée sous ce filtre pour l’instant.',
      read: 'Lire',
      close: 'Fermer',
      filters: { all: 'Tout', Craft: 'Métier', Life: 'Vie' },
      tags: { Craft: 'Métier', Life: 'Vie' },
      posts: {
        'writing-the-middle': {
          title: 'Écrire le milieu d’un livre',
          readTime: '6 min',
          excerpt:
            'Les débuts sont une fête. Les fins, un soulagement. C’est au milieu que l’on découvre si l’on tient vraiment un livre.',
        },
        'notes-from-a-residency': {
          title: 'Notes d’une résidence',
          readTime: '4 min',
          excerpt:
            'Six semaines, un bureau, sans internet. Ce qui a vraiment changé, et ce que je ferais autrement.',
        },
        'reading-like-a-writer': {
          title: 'Lire en écrivaine',
          readTime: '5 min',
          excerpt:
            'On ne lit plus jamais de la même façon dès qu’on commence à écrire. Voici comment en faire un don.',
        },
        'the-book-that-found-me': {
          title: 'Le livre qui m’a trouvée',
          readTime: '4 min',
          excerpt:
            'Je n’ai pas choisi le sujet de mon troisième roman. Il m’a choisie chez un bouquiniste de Whitby.',
        },
        'drafting-in-the-dark': {
          title: 'Écrire dans l’obscurité',
          readTime: '7 min',
          excerpt:
            'Un plaidoyer pratique pour ne pas savoir de quoi parle son livre avant de l’avoir achevé.',
        },
        'letters-to-a-younger-self': {
          title: 'Lettres à moi-même plus jeune',
          readTime: '3 min',
          excerpt:
            'Trois choses que j’aurais aimé entendre à vingt-quatre ans devant une librairie.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Prendre contact',
      lede: 'Pour les invitations, demandes de droits ou un mot sur les livres — ce formulaire s’adresse directement à Stable Night.',
      name: 'Nom',
      email: 'E-mail',
      subject: 'Objet',
      message: 'Message',
      send: 'Envoyer le message',
      general: 'Demandes générales',
      rights: 'Droits & autorisations',
      agent: 'Agent littéraire',
      based: 'Basée à',
      location: 'Whitby & Édimbourg',
      elsewhere: 'Ailleurs en ligne',
      elsewhereTitle: 'Sur le web',
    },
    notFound: {
      title: 'Cette page s’est égarée.',
      body: 'Comme plusieurs personnages de Stable Night, elle est peut-être quelque part sur la côte.',
      cta: 'Retour à l’accueil',
    },
  },

  de: {
    skip: 'Zum Inhalt springen',
    nav: { home: 'Start', books: 'Bücher', about: 'Über', journal: 'Journal', contact: 'Kontakt' },
    langLabel: 'Sprache wählen',
    menuLabel: 'Menü',
    footer: {
      tag: 'Romanautorin. Essayistin. Gelegentliche Briefeschreiberin.',
      explore: 'Entdecken',
      newsletter: 'Ein Brief, sobald etwas Neues erscheint.',
      subscribe: 'Abonnieren',
      elsewhere: 'Weitere Plattformen',
      rights: 'Stable Night. Alle Rechte vorbehalten.',
      built: 'Mit Sorgfalt gestaltet.',
    },
    form: {
      invalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      sent: 'Vielen Dank — deine Nachricht ist unterwegs. (Statische Demo.)',
    },
    home: {
      eyebrow: 'Romanautorin & Essayistin',
      title: 'Geschichten über die Orte, die uns festhalten.',
      ledeHtml:
        'Stable Night schreibt literarische Prosa und Essays über Küsten, Herkunft und die stillen Stunden der Nacht. Ihr vierter Roman <em>A Field Guide to Leaving</em> erscheint im Frühjahr 2026.',
      ctaBooks: 'Bücher entdecken',
      ctaAbout: 'Über Stable Night',
      statNovels: 'Romane',
      statCollections: 'Bände',
      statPrize: 'Wren-Preis',
      quote: '„Eine Autorin von seltener, stiller Kraft.“',
      quoteCite: '— The Wren Review',
      journalEyebrow: 'Aus dem Journal',
      journalTitle: 'Notizen zu Handwerk & Leben',
      allEntries: 'Alle Einträge',
      aboutEyebrow: 'Über',
      aboutP1Html:
        'Stable Night wuchs an der Küste von North Yorkshire auf und lebt heute zwischen Whitby und Edinburgh. Ihre Texte erschienen in <em>The Wren Review</em>, <em>Granta</em> und <em>The Paris Review</em>.',
      aboutP2Html:
        'Ihr Roman <em>The Cartographer’s Wife</em> (2021) gewann den Wren Prize for Fiction. Sie lehrt literarisches Schreiben an der Universität Edinburgh.',
      readBio: 'Vollständige Biografie lesen',
    },
    booksPage: {
      eyebrow: 'Bibliografie',
      title: 'Bücher',
      lede: 'Romane, Essaybände und Erzählungen — von 2019 bis zum kommenden Roman im Frühjahr 2026.',
      allEyebrow: 'Alle Titel',
      allTitle: 'Gesamtwerk',
      empty: 'Keine Bücher passen zu diesem Filter.',
      featured: 'Empfohlen',
      published: 'Erschienen',
      genre: 'Genre',
      publisher: 'Verlag',
      pages: 'Seiten',
      filters: { all: 'Alle', novel: 'Romane', essays: 'Essays', stories: 'Kurzgeschichten' },
      genres: {
        'Literary Fiction': 'Literarische Fiktion',
        'Historical Fiction': 'Historischer Roman',
        Essays: 'Essays',
        'Short Stories': 'Kurzgeschichten',
      },
      statuses: {
        'Available now': 'Jetzt erhältlich',
        'Forthcoming — Spring 2026': 'Erscheint — Frühjahr 2026',
      },
      blurbs: {
        'salt-and-sorrow':
          'Die Tochter eines Leuchtturmwärters kehrt nach dreißig Jahren an die Küste zurück und entdeckt, dass die Stadt noch immer das Geheimnis ihres Vaters hütet.',
        'cartographers-wife':
          '1891 verschwindet ein Kartograf in den Alpen, und seine Frau zeichnet die Welt neu, um ihn zu finden.',
        'small-hours':
          'Vierzehn Essays über Schlaflosigkeit, Flüsse und jene gewöhnlichen Stunden, die ein Leben zusammenhalten.',
        'what-the-river-kept':
          'Zwei Schwestern, eine Flut und der Sommer, der ein ganzes Tal entzweite.',
        'nine-rooms':
          'Neun Erzählungen, jede in einem einzigen Raum angesiedelt, über Menschen vor der Entscheidung zu bleiben.',
        'field-guide-to-leaving':
          'Eine Naturforscherin katalogisiert die Arten des Verschwindens und findet im Register ihren eigenen Namen.',
      },
    },
    aboutPage: {
      eyebrow: 'Über',
      lede: 'Autorin, Essayistin und Dozentin. Seit 2019 schreibt sie über Küsten, Herkunft und die kleinen Stunden.',
      p1: 'Stable Night wuchs an der Küste von North Yorkshire auf. Heute lebt sie zwischen Whitby und Edinburgh mit einem großen, eigenwilligen Hund.',
      p2Html:
        'Ihre Prosa erschien in <em>The Wren Review</em>, <em>Granta</em> und <em>The Paris Review</em>. <em>The Cartographer’s Wife</em> gewann den Wren Prize. Ihre Essays erschienen in <em>Small Hours</em> (2023).',
      p3: 'Sie unterrichtet Kreatives Schreiben an der Universität Edinburgh und arbeitet an ihrem fünften Roman.',
      p4Html:
        'Vertreten wird sie von Mira Okonkwo bei Bellweather Literary. Für Rechte besuchen Sie bitte die <a href="./contact.html">Kontaktseite</a>.',
      timelineEyebrow: 'Zeitleiste',
      timelineTitle: 'Ein Leben mit Büchern',
      t2019Html: 'Debütroman <em>What the River Kept</em> bei Harrow &amp; Vale erschienen.',
      t2021Html: '<em>The Cartographer’s Wife</em> erscheint und gewinnt den Wren Prize.',
      t2022Html: 'Erzählband <em>Nine Rooms</em> erscheint bei Field Notes Press.',
      t2023Html: 'Essayband <em>Small Hours</em> erscheint; Lehrtätigkeit in Edinburgh.',
      t2024Html: '<em>Salt &amp; Sorrow</em> erscheint und wird von der Kritik gefeiert.',
      t2026Html: 'Angekündigter Roman <em>A Field Guide to Leaving</em>.',
      pressEyebrow: 'Presse',
      pressTitle: 'Pressestimmen',
      q1: '„Eine Autorin von seltener, stiller Kraft.“',
      q2: '„Niemand beschreibt das Meer heute eindringlicher als Stable Night.“',
      q3: '„Literatur mit der Geduld der Gezeiten.“',
    },
    journalPage: {
      eyebrow: 'Journal',
      title: 'Notizen & Essays',
      lede: 'Gelegentliche Gedanken über Handwerk, Lesen und das leise Gefüge eines Schreiballtags.',
      empty: 'Noch keine Einträge für diesen Filter.',
      read: 'Lesen',
      close: 'Schließen',
      filters: { all: 'Alle', Craft: 'Handwerk', Life: 'Leben' },
      tags: { Craft: 'Handwerk', Life: 'Leben' },
      posts: {
        'writing-the-middle': {
          title: 'Über das Schreiben der Mitte',
          readTime: '6 Min.',
          excerpt:
            'Anfänge sind ein Fest. Enden eine Erleichterung. In der Mitte zeigt sich, ob man wirklich ein Buch hat.',
        },
        'notes-from-a-residency': {
          title: 'Notizen aus einem Stipendium',
          readTime: '4 Min.',
          excerpt:
            'Sechs Wochen, ein Schreibtisch, kein Internet. Was sich wirklich verändert hat.',
        },
        'reading-like-a-writer': {
          title: 'Lesen wie eine Autorin',
          readTime: '5 Min.',
          excerpt:
            'Sobald man schreibt, liest man nicht mehr wie früher. Wie man daraus eine Gabe macht.',
        },
        'the-book-that-found-me': {
          title: 'Das Buch, das mich fand',
          readTime: '4 Min.',
          excerpt:
            'Das Thema meines dritten Romans habe ich nicht gesucht — es fand mich in Whitby für zwei Pfund.',
        },
        'drafting-in-the-dark': {
          title: 'Entwerfen im Dunkeln',
          readTime: '7 Min.',
          excerpt:
            'Ein praktisches Plädoyer dafür, sein Buch erst am Ende ganz zu verstehen.',
        },
        'letters-to-a-younger-self': {
          title: 'Briefe an mein jüngeres Ich',
          readTime: '3 Min.',
          excerpt:
            'Drei Dinge, die ich mit vierundzwanzig gern gehört hätte.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Kontakt',
      title: 'Kontakt aufnehmen',
      lede: 'Für Lesungsanfragen, Rechte oder eine Nachricht zum Werk — dieses Formular erreicht Stable Night direkt.',
      name: 'Name',
      email: 'E-Mail',
      subject: 'Betreff',
      message: 'Nachricht',
      send: 'Nachricht senden',
      general: 'Allgemeine Anfragen',
      rights: 'Rechte & Lizenzen',
      agent: 'Literaturagentin',
      based: 'Standort',
      location: 'Whitby & Edinburgh',
      elsewhere: 'Weitere Plattformen',
      elsewhereTitle: 'Im Netz',
    },
    notFound: {
      title: 'Diese Seite ist verschwunden.',
      body: 'Wie einige Figuren von Stable Night treibt sie sich wohl an der Küste herum.',
      cta: 'Zurück zur Startseite',
    },
  },

  pt: {
    skip: 'Ir para o conteúdo',
    nav: { home: 'Início', books: 'Livros', about: 'Sobre', journal: 'Diário', contact: 'Contacto' },
    langLabel: 'Selecionar idioma',
    menuLabel: 'Menu',
    footer: {
      tag: 'Romancista. Ensaísta. Escritora de cartas ocasionais.',
      explore: 'Explorar',
      newsletter: 'Uma carta sempre que surgir algo novo.',
      subscribe: 'Subscrever',
      elsewhere: 'Noutras plataformas',
      rights: 'Stable Night. Todos os direitos reservados.',
      built: 'Feito com cuidado.',
    },
    form: {
      invalidEmail: 'Por favor, introduza um endereço de e-mail válido.',
      sent: 'Obrigado — a sua mensagem está a caminho. (Demonstração estática.)',
    },
    home: {
      eyebrow: 'Romancista & Ensaísta',
      title: 'Histórias sobre os lugares que nos guardam.',
      ledeHtml:
        'Stable Night escreve ficção literária e ensaios sobre litorais, herança e as pequenas horas. O seu quarto romance, <em>A Field Guide to Leaving</em>, chega na primavera de 2026.',
      ctaBooks: 'Explorar os livros',
      ctaAbout: 'Sobre Stable Night',
      statNovels: 'Romances',
      statCollections: 'Coletâneas',
      statPrize: 'Prémio Wren',
      quote: '“Uma escritora de rara força serena.”',
      quoteCite: '— The Wren Review',
      journalEyebrow: 'Do diário',
      journalTitle: 'Notas sobre escrita e vida',
      allEntries: 'Todos os textos',
      aboutEyebrow: 'Sobre',
      aboutP1Html:
        'Stable Night cresceu na costa de North Yorkshire e vive hoje entre Whitby e Edimburgo. A sua ficção foi publicada na <em>The Wren Review</em>, <em>Granta</em> e <em>The Paris Review</em>.',
      aboutP2Html:
        'O seu romance de 2021 <em>The Cartographer’s Wife</em> venceu o Prémio Wren de Ficção. Ensina escrita criativa na Universidade de Edimburgo.',
      readBio: 'Ler a biografia completa',
    },
    booksPage: {
      eyebrow: 'Bibliografia',
      title: 'Livros',
      lede: 'Romances, ensaios e contos — de 2019 até ao próximo romance previsto para a primavera de 2026.',
      allEyebrow: 'Todos os títulos',
      allTitle: 'Obra completa',
      empty: 'Nenhum livro corresponde a este filtro.',
      featured: 'Em destaque',
      published: 'Publicado',
      genre: 'Género',
      publisher: 'Editora',
      pages: 'Páginas',
      filters: { all: 'Todos', novel: 'Romances', essays: 'Ensaios', stories: 'Contos' },
      genres: {
        'Literary Fiction': 'Ficção Literária',
        'Historical Fiction': 'Ficção Histórica',
        Essays: 'Ensaios',
        'Short Stories': 'Contos',
      },
      statuses: {
        'Available now': 'Disponível agora',
        'Forthcoming — Spring 2026': 'Em breve — Primavera 2026',
      },
      blurbs: {
        'salt-and-sorrow':
          'A filha de um faroleiro regressa à costa após trinta anos e descobre que a vila ainda guarda o segredo do pai.',
        'cartographers-wife':
          'Em 1891 um cartógrafo desaparece nos Alpes, e a sua mulher redesenha o mundo para o encontrar.',
        'small-hours':
          'Catorze ensaios sobre a insónia, os rios e as horas comuns que sustentam uma vida.',
        'what-the-river-kept':
          'Duas irmãs, uma cheia e o verão que dividiu todo um vale.',
        'nine-rooms':
          'Nove contos, cada um passado num único quarto, sobre alguém que decide se deve ficar.',
        'field-guide-to-leaving':
          'Uma naturalista cataloga as formas como as pessoas desaparecem e descobre o seu próprio nome no índice.',
      },
    },
    aboutPage: {
      eyebrow: 'Sobre',
      lede: 'Romancista, ensaísta e professora. A escrever sobre litorais, herança e a madrugada desde 2019.',
      p1: 'Stable Night cresceu na costa de North Yorkshire e vive hoje entre Whitby e Edimburgo com um cão grande e teimoso.',
      p2Html:
        'A sua ficção apareceu na <em>The Wren Review</em>, <em>Granta</em> e <em>The Paris Review</em>. <em>The Cartographer’s Wife</em> venceu o Prémio Wren. Os seus ensaios foram reunidos em <em>Small Hours</em> (2023).',
      p3: 'Ensina ficção na Universidade de Edimburgo, onde trabalha no seu quinto romance.',
      p4Html:
        'É representada por Mira Okonkwo na Bellweather Literary. Para direitos, consulte a <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Cronologia',
      timelineTitle: 'Uma vida escrita',
      t2019Html: 'Romance de estreia <em>What the River Kept</em> publicado pela Harrow &amp; Vale.',
      t2021Html: '<em>The Cartographer’s Wife</em> publicado; vence o Prémio Wren.',
      t2022Html: 'Coletânea de contos <em>Nine Rooms</em> pela Field Notes Press.',
      t2023Html: 'Ensaios <em>Small Hours</em> publicados; começa a lecionar em Edimburgo.',
      t2024Html: '<em>Salt &amp; Sorrow</em> aclamado pela crítica.',
      t2026Html: 'Próximo romance <em>A Field Guide to Leaving</em>.',
      pressEyebrow: 'Imprensa',
      pressTitle: 'O que diz a crítica',
      q1: '“Uma escritora de rara força serena.”',
      q2: '“Ninguém escreve sobre o mar melhor do que Stable Night.”',
      q3: '“Ficção com a paciência de uma maré.”',
    },
    journalPage: {
      eyebrow: 'Diário',
      title: 'Notas & ensaios',
      lede: 'Escritos ocasionais sobre o ofício, a leitura e a arquitetura silenciosa da escrita.',
      empty: 'Ainda não há entradas neste filtro.',
      read: 'Ler',
      close: 'Fechar',
      filters: { all: 'Tudo', Craft: 'Ofício', Life: 'Vida' },
      tags: { Craft: 'Ofício', Life: 'Vida' },
      posts: {
        'writing-the-middle': {
          title: 'Sobre escrever o meio',
          readTime: '6 min',
          excerpt:
            'Os começos são uma festa. Os finais, um alívio. É no meio que se descobre se há mesmo um livro.',
        },
        'notes-from-a-residency': {
          title: 'Notas de uma residência',
          readTime: '4 min',
          excerpt:
            'Seis semanas, uma secretária, sem internet. O que mudou de verdade e o que faria diferente.',
        },
        'reading-like-a-writer': {
          title: 'Ler como escritora',
          readTime: '5 min',
          excerpt:
            'Não se volta a ler da mesma forma depois de começar a escrever.',
        },
        'the-book-that-found-me': {
          title: 'O livro que me encontrou',
          readTime: '4 min',
          excerpt:
            'Não escolhi o tema do meu terceiro romance. Ele encontrou-me em Whitby por duas libras.',
        },
        'drafting-in-the-dark': {
          title: 'Escrever às escuras',
          readTime: '7 min',
          excerpt:
            'Um argumento prático para não saber do que trata o livro até o terminar.',
        },
        'letters-to-a-younger-self': {
          title: 'Cartas ao meu eu mais jovem',
          readTime: '3 min',
          excerpt:
            'Três coisas que gostaria de ter ouvido aos vinte e quatro anos.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contacto',
      title: 'Entre em contacto',
      lede: 'Para convites, pedidos de direitos ou uma nota sobre a obra — o formulário chega diretamente a Stable Night.',
      name: 'Nome',
      email: 'E-mail',
      subject: 'Assunto',
      message: 'Mensagem',
      send: 'Enviar mensagem',
      general: 'Assuntos gerais',
      rights: 'Direitos & permissões',
      agent: 'Agente literária',
      based: 'Baseada em',
      location: 'Whitby & Edimburgo',
      elsewhere: 'Noutras plataformas',
      elsewhereTitle: 'Pela web',
    },
    notFound: {
      title: 'Esta página perdeu-se.',
      body: 'Como várias personagens de Stable Night, talvez ande algures pela costa.',
      cta: 'Voltar ao início',
    },
  },
};

export function getLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch (_) {}
  return 'en';
}

export function getLocale(lang = getLang()) {
  const found = LANGUAGES.find((l) => l.code === lang);
  return found ? found.locale : 'en-GB';
}

export function getDict(lang = getLang()) {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
