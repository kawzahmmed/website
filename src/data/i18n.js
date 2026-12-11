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
      eyebrow: 'Storyteller & Reader',
      title: 'Stories that stay, and the books that shaped them.',
      ledeHtml:
        'Welcome to Stable Night — a quiet space for essays, craft notes, and the novels and webnovels I’ve read while building toward my first book.',
      ctaBooks: 'Explore the bookshelf',
      ctaAbout: 'About Stable Night',
      statNovels: 'Books Read',
      statCollections: 'Novels',
      statPrize: 'Webnovels',
      quote: '“And, when you want something, all the universe conspires in helping you to achieve it.”',
      quoteCite: '— Paulo Coelho, The Alchemist',
      journalEyebrow: 'From the journal',
      journalTitle: 'Notes on craft & life',
      allEntries: 'All entries',
      aboutEyebrow: 'About',
      aboutP1Html:
        'Stable Night is an independent writer and avid reader gathering essays on storytelling, late-night drafts, and the books that inspire future worlds.',
      aboutP2Html:
        'I haven’t published a book of my own yet — for now, explore my <a href="./books.html">reading shelf</a> featuring works by Paulo Coelho, Guiltythree, Cuttlefish That Loves Diving, and Sally Rooney.',
      readBio: 'Read more about me',
    },
    booksPage: {
      eyebrow: 'Reading Shelf',
      title: 'Books I’ve Read',
      lede: 'I haven’t written a book of my own yet — so here are the novels and webnovels I’ve read, with authors, publication details, and notes.',
      allEyebrow: 'The shelf',
      allTitle: 'Titles & notes',
      empty: 'No books match this filter.',
      featured: 'Featured read',
      by: 'by',
      author: 'Author',
      published: 'Published',
      genre: 'Genre',
      publisher: 'Publisher',
      length: 'Length',
      filters: { all: 'All', novel: 'Novels', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Philosophical Fiction',
        'Dark Fantasy': 'Dark Fantasy',
        'Steampunk Mystery': 'Steampunk Mystery',
        'Literary Fiction': 'Literary Fiction',
      },
      statuses: {
        Completed: 'Completed',
        'Currently reading': 'Currently reading',
      },
      lengths: {
        'the-alchemist': '208 pages',
        'shadow-slave': 'Ongoing serial',
        'lord-of-mysteries': '1,432 chapters',
        'normal-people': '273 pages',
      },
      blurbs: {
        'the-alchemist':
          'An Andalusian shepherd boy named Santiago journeys from Spain to the Egyptian desert after a recurring dream, learning to read omens and listen to his heart.',
        'shadow-slave':
          'Raised in the bleak outskirts of a fractured world, Sunny awakens a treacherous shadow Aspect and must outwit the lethal trials of the Nightmare Spell.',
        'lord-of-mysteries':
          'Waking in a Victorian world of steam, fog, and hidden Beyonder pathways, Zhou Mingrui steps into Klein Moretti’s life and presides over secret gatherings above the Gray Fog.',
        'normal-people':
          'Connell and Marianne drift toward and away from one another from coastal Sligo to Trinity College Dublin, navigating class, silence, and the quiet ways two people change each other.',
      },
      notes: {
        'the-alchemist':
          'A timeless fable about setting out into the unknown and noticing how the journey itself reshapes the traveler.',
        'shadow-slave':
          'Relentless survival tension paired with rich lore, clever combat, and an unforgettable flawed protagonist.',
        'lord-of-mysteries':
          'Masterclass worldbuilding where every potion formula, tarot alias, and historical clue clicks together.',
        'normal-people':
          'Sharp, understated dialogue that captures everything left unsaid between two people growing up.',
      },
    },
    aboutPage: {
      eyebrow: 'About',
      lede: 'Storyteller in the making, essayist, and reader of literary fiction and sprawling serialized webnovels.',
      p1: 'Stable Night is a quiet literary home for essays on craft, late-night notes, and the stories that leave a lasting mark.',
      p2Html:
        'I haven’t written or published a book of my own yet. Instead, this site gathers my <a href="./journal.html">journal entries</a> and the <a href="./books.html">reading shelf</a> of favorites — from Paulo Coelho and Sally Rooney to webnovels like <em>Shadow Slave</em> and <em>Lord of Mysteries</em>.',
      p3: 'Whether it is a timeless desert allegory, a quiet contemporary portrait, or intricate dark fantasy worldbuilding, every story read becomes part of the craft.',
      p4Html:
        'Want to talk books, share a recommendation, or connect on another platform? Visit the <a href="./contact.html">contact page</a>.',
      timelineEyebrow: 'Shelf highlights',
      timelineTitle: 'Books that shaped my taste',
      t2019Html: 'Paulo Coelho’s classic fable of journeys, omens, and pursuing a Personal Legend.',
      t2021Html: 'Cuttlefish That Loves Diving’s Victorian steampunk mystery of Beyonder pathways and secret gatherings.',
      t2022Html: 'Sally Rooney’s intimate study of silence, class, and how two people reshape each other.',
      t2023Html: 'Guiltythree’s dark fantasy webnovel of survival, shadows, and relentless trials.',
      pressEyebrow: 'Lines that stayed',
      pressTitle: 'Passages from the shelf',
      q1: '“When you want something, all the universe conspires in helping you to achieve it.”',
      q2: '“Most people go through their whole lives, without ever really feeling that close with anyone.”',
      q3: '“Everything has a price, and everything is worth guarding.”',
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
      eyebrow: 'Narrativa y Lectura',
      title: 'Historias que perduran y los libros que las inspiran.',
      ledeHtml:
        'Bienvenido a Stable Night: un espacio sereno para ensayos, notas de oficio y las novelas y novelas web que he leído mientras doy forma a mi primer libro.',
      ctaBooks: 'Explorar lecturas',
      ctaAbout: 'Sobre Stable Night',
      statNovels: 'Libros leídos',
      statCollections: 'Novelas',
      statPrize: 'Novelas web',
      quote: '«Y, cuando quieres algo, todo el universo conspira para que realices tu deseo.»',
      quoteCite: '— Paulo Coelho, El Alquimista',
      journalEyebrow: 'Del diario',
      journalTitle: 'Notas sobre oficio y vida',
      allEntries: 'Todas las entradas',
      aboutEyebrow: 'Acerca de',
      aboutP1Html:
        'Stable Night es un proyecto de escritura y lectura dedicado a ensayos sobre narrativa, borradores nocturnos y los libros que inspiran mundos futuros.',
      aboutP2Html:
        'Aún no he publicado un libro propio; mientras tanto, explora mi <a href="./books.html">estantería de lecturas</a> con obras de Paulo Coelho, Guiltythree, Cuttlefish That Loves Diving y Sally Rooney.',
      readBio: 'Leer más sobre mí',
    },
    booksPage: {
      eyebrow: 'Estantería de lecturas',
      title: 'Libros que he leído',
      lede: 'Todavía no he escrito un libro propio, así que aquí reúno las novelas y novelas web que he leído, con sus autores, detalles y notas.',
      allEyebrow: 'La estantería',
      allTitle: 'Títulos y notas',
      empty: 'Ningún libro coincide con este filtro.',
      featured: 'Lectura destacada',
      by: 'por',
      author: 'Autor',
      published: 'Publicación',
      genre: 'Género',
      publisher: 'Editorial',
      length: 'Extensión',
      filters: { all: 'Todos', novel: 'Novelas', webnovel: 'Novelas web' },
      genres: {
        'Philosophical Fiction': 'Ficción filosófica',
        'Dark Fantasy': 'Fantasía oscura',
        'Steampunk Mystery': 'Misterio steampunk',
        'Literary Fiction': 'Ficción literaria',
      },
      statuses: {
        Completed: 'Completado',
        'Currently reading': 'Leyendo actualmente',
      },
      lengths: {
        'the-alchemist': '208 páginas',
        'shadow-slave': 'Serie en curso',
        'lord-of-mysteries': '1.432 capítulos',
        'normal-people': '273 páginas',
      },
      blurbs: {
        'the-alchemist':
          'Un joven pastor andaluz llamado Santiago viaja desde España hasta el desierto de Egipto tras un sueño recurrente, aprendiendo a leer señales y escuchar su corazón.',
        'shadow-slave':
          'Criado en los márgenes sombríos de un mundo fracturado, Sunny despierta un traicionero Aspecto de sombras y debe sobrevivir a las letales pruebas del Hechizo Pesadilla.',
        'lord-of-mysteries':
          'Al despertar en un mundo victoriano de vapor, niebla y senderos ocultos, Zhou Mingrui asume la vida de Klein Moretti y preside reuniones secretas sobre la Niebla Gris.',
        'normal-people':
          'Connell y Marianne se acercan y se alejan desde la costa de Sligo hasta el Trinity College de Dublín, atravesando clase, silencio e intimidad.',
      },
      notes: {
        'the-alchemist':
          'Una fábula atemporal sobre lanzarse a lo desconocido y descubrir cómo el viaje transforma al viajero.',
        'shadow-slave':
          'Tensión constante de supervivencia junto a una mitología rica, combates ingeniosos y un protagonista inolvidable.',
        'lord-of-mysteries':
          'Construcción de mundo magistral donde cada fórmula de poción, alias del tarot y pista encaja con precisión.',
        'normal-people':
          'Diálogos precisos y contenidos que capturan todo lo que queda sin decir mientras dos personas crecen.',
      },
    },
    aboutPage: {
      eyebrow: 'Acerca de',
      lede: 'Escritor en formación, ensayista y lector de ficción literaria y extensas novelas web.',
      p1: 'Stable Night es un hogar literario tranquilo para ensayos sobre el oficio de escribir, notas nocturnas y las historias que dejan huella.',
      p2Html:
        'Aún no he escrito ni publicado un libro propio. En su lugar, este sitio reúne mis <a href="./journal.html">entradas de diario</a> y mi <a href="./books.html">estantería de lecturas</a> — desde Paulo Coelho y Sally Rooney hasta <em>Shadow Slave</em> y <em>Lord of Mysteries</em>.',
      p3: 'Ya sea una alegoría en el desierto, un retrato contemporáneo íntimo o una fantasía oscura compleja, cada lectura forma parte del aprendizaje.',
      p4Html:
        '¿Quieres hablar de libros o conectar en otra plataforma? Visita la <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Lecturas clave',
      timelineTitle: 'Libros que moldearon mi gusto',
      t2019Html: 'La fábula clásica de Paulo Coelho sobre viajes, señales y seguir la Leyenda Personal.',
      t2021Html: 'El misterio steampunk victoriano de Cuttlefish That Loves Diving sobre senderos ocultos.',
      t2022Html: 'El estudio íntimo de Sally Rooney sobre el silencio, la clase social y el vínculo humano.',
      t2023Html: 'La novela web de fantasía oscura de Guiltythree sobre sombras, ingenio y supervivencia.',
      pressEyebrow: 'Frases que perduran',
      pressTitle: 'Pasajes de la estantería',
      q1: '«Cuando quieres algo, todo el universo conspira para que realices tu deseo.»',
      q2: '«La mayoría pasa toda su vida sin sentirse realmente tan cerca de nadie.»',
      q3: '«Todo tiene un precio, y todo merece ser protegido.»',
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
      eyebrow: 'গল্পকার ও পাঠক',
      title: 'যে গল্পগুলো থেকে যায়, আর যে বইগুলো আমাকে গড়েছে।',
      ledeHtml:
        'Stable Night-এ স্বাগতম — নিজের প্রথম বইয়ের দিকে এগিয়ে যাওয়ার পথে লেখালেখির নোট, প্রবন্ধ এবং আমার পড়া প্রিয় উপন্যাস ও ওয়েব-নভেলের এক শান্ত ঠিকানা।',
      ctaBooks: 'বইয়ের তাক দেখুন',
      ctaAbout: 'Stable Night সম্পর্কে',
      statNovels: 'পঠিত বই',
      statCollections: 'উপন্যাস',
      statPrize: 'ওয়েব-নভেল',
      quote: '“তুমি যখন মন থেকে কিছু চাও, পুরো মহাবিশ্ব তোমাকে তা পাইয়ে দিতে সাহায্য করে।”',
      quoteCite: '— পাওলো কোয়েলহো, দ্য আলকেমিস্ট',
      journalEyebrow: 'জার্নাল থেকে',
      journalTitle: 'লেখালেখি ও জীবনের নোট',
      allEntries: 'সব লেখা',
      aboutEyebrow: 'পরিচিতি',
      aboutP1Html:
        'Stable Night একজন স্বাধীন লেখক ও আগ্রহী পাঠক, যিনি গল্প বলা, গভীর রাতের খসড়া এবং ভবিষ্যতের কল্পনা গড়া বইগুলো নিয়ে প্রবন্ধ সংগ্রহ করেন।',
      aboutP2Html:
        'আমি এখনো নিজের কোনো বই প্রকাশ করিনি — আপাতত পাওলো কোয়েলহো, গিল্টিথ্রি, কাটলফিশ দ্যাট লাভস ডাইভিং এবং স্যালি রুনির বই নিয়ে সাজানো আমার <a href="./books.html">পঠিত বইয়ের তাক</a> ঘুরে দেখতে পারেন।',
      readBio: 'আমার সম্পর্কে আরও পড়ুন',
    },
    booksPage: {
      eyebrow: 'পঠিত বইয়ের তাক',
      title: 'আমার পড়া বইসমূহ',
      lede: 'আমি এখনো নিজের কোনো বই লিখিনি — তাই এখানে রইল আমার পড়া প্রিয় উপন্যাস ও ওয়েব-নভেলগুলো, লেখকের তথ্য ও পাঠ-নোটসহ।',
      allEyebrow: 'বইয়ের তালিকা',
      allTitle: 'বই ও পাঠ-নোট',
      empty: 'এই ফিল্টারে কোনো বই পাওয়া যায়নি।',
      featured: 'বিশেষ পাঠ',
      by: 'লেখক:',
      author: 'লেখক',
      published: 'প্রকাশকাল',
      genre: 'ধরন',
      publisher: 'প্রকাশক',
      length: 'দৈর্ঘ্য',
      filters: { all: 'সব', novel: 'উপন্যাস', webnovel: 'ওয়েব-নভেল' },
      genres: {
        'Philosophical Fiction': 'দার্শনিক কথাসাহিত্য',
        'Dark Fantasy': 'ডার্ক ফ্যান্টাসি',
        'Steampunk Mystery': 'স্টিমপাঙ্ক রহস্য',
        'Literary Fiction': 'সাহিত্যিক কথাসাহিত্য',
      },
      statuses: {
        Completed: 'পড়া সম্পন্ন',
        'Currently reading': 'এখনো পড়ছি',
      },
      lengths: {
        'the-alchemist': '২০৮ পৃষ্ঠা',
        'shadow-slave': 'চলমান ধারাবাহিক',
        'lord-of-mysteries': '১,৪৩২ অধ্যায়',
        'normal-people': '২৭৩ পৃষ্ঠা',
      },
      blurbs: {
        'the-alchemist':
          'আন্দালুসিয়ার এক মেষপালক বালক সান্তিয়াগো বারবার দেখা এক স্বপ্নের টানে স্পেন থেকে মিশরের মরুভূমিতে পাড়ি জমায়, যেখানে সে প্রকৃতির সংকেত ও হৃদয়ের ভাষা পড়তে শেখে।',
        'shadow-slave':
          'ভাঙা এক পৃথিবীর প্রান্তে বেড়ে ওঠা সানি ছায়া-শক্তির এক অদ্ভুত অ্যাসপেক্ট লাভ করে এবং নাইটমেয়ার স্পেলের মারাত্মক পরীক্ষাগুলোর মুখোমুখি হয়।',
        'lord-of-mysteries':
          'ভিক্টোরীয় ধাঁচের বাষ্প ও কুয়াশার এক শহরে চোখ মেলে ঝোউ মিংরুই ক্লিন মোরেত্তির পরিচয়ে প্রবেশ করে এবং ধূসর কুয়াশার ওপরে গোপন সভার নেতৃত্ব দেয়।',
        'normal-people':
          'আয়ারল্যান্ডের ছোট শহর স্লাইগো থেকে ডাবলিনের ট্রিনিটি কলেজ পর্যন্ত কনেল ও ম্যারিয়ানের নীরবতা, শ্রেণি-বৈষম্য এবং একে অপরকে বদলে দেওয়ার গল্প।',
      },
      notes: {
        'the-alchemist':
          'অজানার পথে বেরিয়ে পড়া এবং যাত্রা কীভাবে মানুষকে ভেতর থেকে বদলে দেয়—তার এক কালজয়ী রূপকথা।',
        'shadow-slave':
          'টিকে থাকার তীব্র উত্তেজনা, গভীর জগৎ-নির্মাণ এবং এক অবিস্মরণীয় চরিত্রের গল্প।',
        'lord-of-mysteries':
          'অসাধারণ বিশ্ব-নির্মাণ, যেখানে প্রতিটি রহস্য, পোশন ও ট্যারো সূত্র নিখুঁতভাবে মিলে যায়।',
        'normal-people':
          'সংযত কিন্তু তীক্ষ্ণ সংলাপ, যা দুজন মানুষের না-বলা অনুভূতিগুলো নিখুঁতভাবে ধরে রাখে।',
      },
    },
    aboutPage: {
      eyebrow: 'পরিচিতি',
      lede: 'হবু গল্পকার, প্রাবন্ধিক এবং সাহিত্যিক উপন্যাস ও দীর্ঘ ওয়েব-নভেলের নিয়মিত পাঠক।',
      p1: 'Stable Night হলো লেখালেখির কৌশল, নিশীথ রাতের নোট এবং মনে দাগ কেটে যাওয়া গল্পগুলো নিয়ে সাজানো একটি শান্ত পরিসর।',
      p2Html:
        'আমি এখনো নিজের কোনো বই লিখিনি বা প্রকাশ করিনি। বরং এখানে জমা আছে আমার <a href="./journal.html">জার্নাল নোট</a> এবং প্রিয় লেখকদের নিয়ে সাজানো <a href="./books.html">পঠিত বইয়ের তাক</a> — পাওলো কোয়েলহো ও স্যালি রুনি থেকে <em>Shadow Slave</em> ও <em>Lord of Mysteries</em> পর্যন্ত।',
      p3: 'মরুভূমির দার্শনিক রূপকথা হোক বা সমকালীন অন্তরঙ্গ গল্প কিংবা জটিল ডার্ক ফ্যান্টাসি—প্রতিটি পড়া গল্পই নিজের লেখাকে তৈরি করার অংশ।',
      p4Html:
        'বই নিয়ে আড্ডা দিতে, কোনো বইয়ের সুপারিশ করতে বা অন্যান্য প্ল্যাটফর্মে যুক্ত হতে <a href="./contact.html">যোগাযোগ পৃষ্ঠায়</a> আসুন।',
      timelineEyebrow: 'প্রিয় পাঠ',
      timelineTitle: 'যে বইগুলো আমার রুচি গড়েছে',
      t2019Html: 'যাত্রা, সংকেত এবং জীবনের লক্ষ্য খুঁজে পাওয়ার পাওলো কোয়েলহোর কালজয়ী রূপকথা।',
      t2021Html: 'ভিক্টোরীয় স্টিমপাঙ্ক ও গোপন বিয়ন্ডার পথ নিয়ে কাটলফিশের অসাধারণ রহস্যকাহিনি।',
      t2022Html: 'নীরবতা, শ্রেণি ও মানবিক সম্পর্কের সূক্ষ্ম টানাপোড়েন নিয়ে স্যালি রুনির উপন্যাস।',
      t2023Html: 'ছায়া, বেঁচে থাকার লড়াই ও নিরন্তর পরীক্ষা নিয়ে গিল্টিথ্রির ডার্ক ফ্যান্টাসি ওয়েব-নভেল।',
      pressEyebrow: 'মনে থেকে যাওয়া লাইন',
      pressTitle: 'বইয়ের পাতা থেকে উদ্ধৃতি',
      q1: '“তুমি যখন মন থেকে কিছু চাও, পুরো মহাবিশ্ব তোমাকে তা পাইয়ে দিতে সাহায্য করে।”',
      q2: '“বেশিরভাগ মানুষই কারও এতটা কাছাকাছি পৌঁছানোর অনুভূতি ছাড়াই পুরো জীবন কাটিয়ে দেয়।”',
      q3: '“সবকিছুরই একটি মূল্য আছে, আর সবকিছুই রক্ষা করার যোগ্য।”',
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
    nav: { home: 'ホーム', books: '本棚', about: 'プロフィール', journal: 'ジャーナル', contact: 'お問い合わせ' },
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
      eyebrow: '書き手・読み手',
      title: '心に残る物語と、私を形づくった本。',
      ledeHtml:
        'Stable Nightへようこそ。自分の最初の本を書き始めるまでの、創作の覚え書きやエッセイ、そしてこれまでに読んだ小説やウェブ小説を記録する静かな場所です。',
      ctaBooks: '本棚を見る',
      ctaAbout: 'Stable Nightについて',
      statNovels: '読んだ本',
      statCollections: '小説',
      statPrize: 'ウェブ小説',
      quote: '「おまえが何かを望むとき、宇宙全体が協力してそれを実現しようとしてくれる。」',
      quoteCite: '— パウロ・コエーリョ『アルケミスト』',
      journalEyebrow: 'ジャーナルより',
      journalTitle: '創作と暮らしの覚え書き',
      allEntries: 'すべての記事',
      aboutEyebrow: 'プロフィール',
      aboutP1Html:
        'Stable Nightは、物語の書き方や深夜の下書き、そして未来の作品にインスピレーションを与える本について綴る静かな個人サイトです。',
      aboutP2Html:
        'まだ自分の本は出版していませんが、パウロ・コエーリョ、Guiltythree、愛潜水的烏賊、サリー・ルーニーなどの作品を集めた<a href="./books.html">読書棚</a>をご覧ください。',
      readBio: '詳しいプロフィールを読む',
    },
    booksPage: {
      eyebrow: '読書棚',
      title: 'これまでに読んだ本',
      lede: 'まだ自分の著作はありませんが、これまでに読んだ小説とウェブ小説を著者情報や読書メモとともにまとめました。',
      allEyebrow: '本棚',
      allTitle: '作品と読書メモ',
      empty: '該当する作品がありません。',
      featured: '注目の一冊',
      by: '著:',
      author: '著者',
      published: '刊行年',
      genre: 'ジャンル',
      publisher: '出版社 / 媒体',
      length: 'ボリューム',
      filters: { all: 'すべて', novel: '小説', webnovel: 'ウェブ小説' },
      genres: {
        'Philosophical Fiction': '哲学小説',
        'Dark Fantasy': 'ダークファンタジー',
        'Steampunk Mystery': 'スチームパンク・ミステリー',
        'Literary Fiction': '純文学',
      },
      statuses: {
        Completed: '読了',
        'Currently reading': '読書中',
      },
      lengths: {
        'the-alchemist': '208ページ',
        'shadow-slave': '連載中',
        'lord-of-mysteries': '全1,432話',
        'normal-people': '273ページ',
      },
      blurbs: {
        'the-alchemist':
          'アンダルシアの羊飼いの少年サンチャゴが、繰り返し見た夢を追ってスペインからエジプトの砂漠へと旅立ち、前兆の読み方と心の声を学んでいく物語。',
        'shadow-slave':
          '荒廃した世界の片隅で育ったサニーは、危険な「影」の能力に目覚め、ナイトメア・スペルの過酷な試練を生き延びていく。',
        'lord-of-mysteries':
          '蒸気と霧、秘密の超越者たちが息づくヴィクトリア朝風の世界で目覚めた周明瑞は、クライン・モレッティとして灰色の霧の上で秘密の集会を主宰する。',
        'normal-people':
          'アイルランドの海辺の町スライゴーからダブリンの大学へ。コネルとマリアンが距離を縮めたり離れたりしながら、階級や沈黙の中で互いを変えていく。',
      },
      notes: {
        'the-alchemist':
          '未知へと踏み出すこと、そして旅そのものが旅人をどう変えていくかを描いた時代を超える寓話。',
        'shadow-slave':
          '息を呑むサバイバルの緊張感と緻密な設定、知略あふれる戦いが魅力のダークファンタジー。',
        'lord-of-mysteries':
          'ポーションの調合からタロットの暗号、歴史の伏線までが噛み合う圧巻の世界構築。',
        'normal-people':
          '大人になる過程で言葉にされなかったすべてをすくい上げる、静かで鋭い対話の物語。',
      },
    },
    aboutPage: {
      eyebrow: 'プロフィール',
      lede: '書き手を目指しながら、純文学や壮大なウェブ小説を読み続けるエッセイスト。',
      p1: 'Stable Nightは、物語の技法や深夜のノート、そして心に深く残った本についてのエッセイを集める静かな場所です。',
      p2Html:
        'まだ自分の本は書いていませんが、代わりに<a href="./journal.html">ジャーナル</a>と、パウロ・コエーリョやサリー・ルーニーから『Shadow Slave』『Lord of Mysteries』までを収めた<a href="./books.html">読書棚</a>を公開しています。',
      p3: '砂漠の寓話であれ、静かな現代小説であれ、緻密なダークファンタジーであれ、読んだ一冊一冊が自分の書く力の一部になります。',
      p4Html:
        '本のおすすめや感想、他のプラットフォームでの交流については<a href="./contact.html">お問い合わせページ</a>をご覧ください。',
      timelineEyebrow: '本棚のハイライト',
      timelineTitle: '私の感性を育てた本',
      t2019Html: '旅と前兆、そして自分の夢を追うことを描いたパウロ・コエーリョの不朽の寓話。',
      t2021Html: '超越者の経路と秘密結社が織りなす愛潜水的烏賊のヴィクトリア朝ミステリー。',
      t2022Html: '沈黙と階級、そして二人の親密さを繊細に描いたサリー・ルーニーの現代小説。',
      t2023Html: '影の力と苛烈な試練に挑むGuiltythreeのダークファンタジー・ウェブ小説。',
      pressEyebrow: '心に残った言葉',
      pressTitle: '本棚からの一節',
      q1: '「おまえが何かを望むとき、宇宙全体が協力してそれを実現しようとしてくれる。」',
      q2: '「ほとんどの人は、誰かとこれほどまでに近く感じることのないまま一生を終える。」',
      q3: '「すべてのものには代償があり、すべてのものには守る価値がある。」',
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
      eyebrow: 'Plume & Lectures',
      title: 'Les récits qui restent, et les livres qui m’ont façonné.',
      ledeHtml:
        'Bienvenue sur Stable Night — un espace calme dédié aux essais, aux notes d’écriture et aux romans et webnovels que j’ai lus avant d’écrire mon premier livre.',
      ctaBooks: 'Explorer la bibliothèque',
      ctaAbout: 'À propos de Stable Night',
      statNovels: 'Livres lus',
      statCollections: 'Romans',
      statPrize: 'Webnovels',
      quote: '« Tout l’univers conspire à permettre à celui qui désire quelque chose de le réaliser. »',
      quoteCite: '— Paulo Coelho, L’Alchimiste',
      journalEyebrow: 'Du journal',
      journalTitle: 'Notes sur le métier et la vie',
      allEntries: 'Tous les textes',
      aboutEyebrow: 'À propos',
      aboutP1Html:
        'Stable Night est un projet d’écriture et de lecture réunissant des essais sur la narration, des brouillons nocturnes et les livres qui nourrissent de futurs mondes.',
      aboutP2Html:
        'Je n’ai pas encore publié mon propre livre — découvrez pour l’instant ma <a href="./books.html">bibliothèque de lectures</a> autour de Paulo Coelho, Guiltythree, Cuttlefish That Loves Diving et Sally Rooney.',
      readBio: 'En savoir plus',
    },
    booksPage: {
      eyebrow: 'Bibliothèque',
      title: 'Mes lectures',
      lede: 'Je n’ai pas encore écrit mon propre livre — voici donc les romans et webnovels que j’ai lus, avec leurs auteurs, détails et notes.',
      allEyebrow: 'La sélection',
      allTitle: 'Titres & notes',
      empty: 'Aucun livre ne correspond à ce filtre.',
      featured: 'Lecture du moment',
      by: 'par',
      author: 'Auteur',
      published: 'Parution',
      genre: 'Genre',
      publisher: 'Éditeur',
      length: 'Format',
      filters: { all: 'Tous', novel: 'Romans', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Fiction philosophique',
        'Dark Fantasy': 'Dark Fantasy',
        'Steampunk Mystery': 'Mystère steampunk',
        'Literary Fiction': 'Fiction littéraire',
      },
      statuses: {
        Completed: 'Terminé',
        'Currently reading': 'Lecture en cours',
      },
      lengths: {
        'the-alchemist': '208 pages',
        'shadow-slave': 'Série en cours',
        'lord-of-mysteries': '1 432 chapitres',
        'normal-people': '273 pages',
      },
      blurbs: {
        'the-alchemist':
          'Un jeune berger andalou nommé Santiago quitte l’Espagne pour le désert d’Égypte à la suite d’un rêve récurrent, apprenant à lire les signes.',
        'shadow-slave':
          'Élevé dans les marges d’un monde brisé, Sunny éveille un Aspect d’ombre périlleux et doit survivre aux épreuves impitoyables du Sort de Cauchemar.',
        'lord-of-mysteries':
          'Réveillé dans un monde victorien de vapeur et de brume, Zhou Mingrui prend la place de Klein Moretti et préside des assemblées secrètes au-dessus du Brouillard Gris.',
        'normal-people':
          'Connell et Marianne s’attirent et s’éloignent de la côte de Sligo jusqu’à Trinity College à Dublin, entre silence, classe sociale et intimité.',
      },
      notes: {
        'the-alchemist':
          'Une fable intemporelle sur le départ vers l’inconnu et la manière dont le voyage transforme le voyageur.',
        'shadow-slave':
          'Une tension constante mêlée à un univers riche, des combats ingénieux et un protagoniste inoubliable.',
        'lord-of-mysteries':
          'Une construction d’univers magistrale où chaque formule de potion et indice s’emboîte parfaitement.',
        'normal-people':
          'Des dialogues justes et retenus qui disent tout ce qui demeure inexprimé.',
      },
    },
    aboutPage: {
      eyebrow: 'À propos',
      lede: 'Auteur en devenir, essayiste et lecteur passionné de fiction littéraire et de grands webnovels.',
      p1: 'Stable Night est un refuge littéraire discret pour des essais sur le métier d’écrire, des notes nocturnes et les récits qui marquent durablement.',
      p2Html:
        'Je n’ai pas encore écrit ni publié de livre. Ce site rassemble plutôt mes <a href="./journal.html">notes de journal</a> et ma <a href="./books.html">bibliothèque de lectures</a> — de Paulo Coelho et Sally Rooney à <em>Shadow Slave</em> et <em>Lord of Mysteries</em>.',
      p3: 'Qu’il s’agisse d’une allégorie du désert, d’un portrait contemporain intime ou d’une dark fantasy foisonnante, chaque lecture nourrit l’écriture.',
      p4Html:
        'Envie d’échanger autour des livres ou de me retrouver ailleurs en ligne ? Rendez-vous sur la <a href="./contact.html">page contact</a>.',
      timelineEyebrow: 'Lectures marquantes',
      timelineTitle: 'Les livres qui ont forgé mon regard',
      t2019Html: 'La fable classique de Paulo Coelho sur le voyage, les signes et la Légende Personnelle.',
      t2021Html: 'Le mystère steampunk victorien de Cuttlefish That Loves Diving entre brume et voies occultes.',
      t2022Html: 'L’étude intime de Sally Rooney sur le silence, la classe et le lien humain.',
      t2023Html: 'Le webnovel de dark fantasy de Guiltythree fait d’ombres, de ruse et de survie.',
      pressEyebrow: 'Lignes retenues',
      pressTitle: 'Passages de la bibliothèque',
      q1: '« Tout l’univers conspire à permettre à celui qui désire quelque chose de le réaliser. »',
      q2: '« La plupart des gens traversent leur vie entière sans jamais se sentir aussi proches de quelqu’un. »',
      q3: '« Tout a un prix, et tout mérite d’être protégé. »',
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
      eyebrow: 'Schreiben & Lesen',
      title: 'Geschichten, die bleiben — und die Bücher, die mich prägen.',
      ledeHtml:
        'Willkommen bei Stable Night — ein ruhiger Ort für Essays, Notizen zum Schreiben und die Romane und Webnovels, die ich auf dem Weg zu meinem ersten eigenen Buch gelesen habe.',
      ctaBooks: 'Leseregal entdecken',
      ctaAbout: 'Über Stable Night',
      statNovels: 'Gelesene Bücher',
      statCollections: 'Romane',
      statPrize: 'Webnovels',
      quote: '„Wenn du etwas wirklich willst, dann wirkt das ganze Universum darauf hin, dass du es erreichst.“',
      quoteCite: '— Paulo Coelho, Der Alchimist',
      journalEyebrow: 'Aus dem Journal',
      journalTitle: 'Notizen zu Handwerk & Leben',
      allEntries: 'Alle Einträge',
      aboutEyebrow: 'Über',
      aboutP1Html:
        'Stable Night ist ein unabhängiges Schreib- und Leseprojekt für Essays übers Geschichtenerzählen, späte Entwürfe und inspirierende Bücher.',
      aboutP2Html:
        'Ich habe noch kein eigenes Buch veröffentlicht — entdecke bis dahin mein <a href="./books.html">Leseregal</a> mit Werken von Paulo Coelho, Guiltythree, Cuttlefish That Loves Diving und Sally Rooney.',
      readBio: 'Mehr über mich',
    },
    booksPage: {
      eyebrow: 'Leseregal',
      title: 'Gelesene Bücher',
      lede: 'Ich habe noch kein eigenes Buch geschrieben — hier sind stattdessen die Romane und Webnovels, die ich gelesen habe, samt Autoren und Notizen.',
      allEyebrow: 'Das Regal',
      allTitle: 'Titel & Notizen',
      empty: 'Keine Bücher passen zu diesem Filter.',
      featured: 'Besondere Empfehlung',
      by: 'von',
      author: 'Autor',
      published: 'Erschienen',
      genre: 'Genre',
      publisher: 'Verlag / Plattform',
      length: 'Umfang',
      filters: { all: 'Alle', novel: 'Romane', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Philosophischer Roman',
        'Dark Fantasy': 'Dark Fantasy',
        'Steampunk Mystery': 'Steampunk-Mystery',
        'Literary Fiction': 'Literarische Fiktion',
      },
      statuses: {
        Completed: 'Gelesen',
        'Currently reading': 'Lese ich aktuell',
      },
      lengths: {
        'the-alchemist': '208 Seiten',
        'shadow-slave': 'Laufende Serie',
        'lord-of-mysteries': '1.432 Kapitel',
        'normal-people': '273 Seiten',
      },
      blurbs: {
        'the-alchemist':
          'Der andalusische Hirte Santiago bricht nach einem wiederkehrenden Traum aus Spanien in die ägyptische Wüste auf und lernt, Zeichen zu deuten.',
        'shadow-slave':
          'Aufgewachsen am Rand einer zerbrochenen Welt, erwacht Sunny mit einem gefährlichen Schatten-Aspekt und muss den tödlichen Prüfungen des Nightmare Spell trotzen.',
        'lord-of-mysteries':
          'In einer viktorianischen Welt aus Dampf, Nebel und geheimen Pfaden erwacht Zhou Mingrui als Klein Moretti und leitet geheime Treffen über dem Grauen Nebel.',
        'normal-people':
          'Connell und Marianne finden zwischen der Küste Sligos und dem Trinity College in Dublin immer wieder zueinander — zwischen Schweigen, Klasse und Nähe.',
      },
      notes: {
        'the-alchemist':
          'Eine zeitlose Parabel über den Aufbruch ins Unbekannte und darüber, wie die Reise den Reisenden verwandelt.',
        'shadow-slave':
          'Packende Überlebensspannung, reiche Mythologie, kluge Kämpfe und ein unvergesslicher Protagonist.',
        'lord-of-mysteries':
          'Meisterhaftes Worldbuilding, in dem jede Trankformel und jeder Hinweis nahtlos ineinandergreift.',
        'normal-people':
          'Präzise, leise Dialoge, die alles einfangen, was zwischen zwei Menschen ungesagt bleibt.',
      },
    },
    aboutPage: {
      eyebrow: 'Über',
      lede: 'Angehender Erzähler, Essayist und Leser literarischer Romane sowie epischer Webnovels.',
      p1: 'Stable Night ist ein ruhiger literarischer Raum für Essays übers Handwerk, nächtliche Notizen und Geschichten, die bleiben.',
      p2Html:
        'Ich habe noch kein eigenes Buch geschrieben oder veröffentlicht. Stattdessen sammelt diese Seite meine <a href="./journal.html">Journaleinträge</a> und mein <a href="./books.html">Leseregal</a> — von Paulo Coelho und Sally Rooney bis hin zu <em>Shadow Slave</em> und <em>Lord of Mysteries</em>.',
      p3: 'Ob zeitlose Wüstenparabel, leises Gegenwartsporträt oder komplexe Dark Fantasy — jedes gelesene Buch formt das eigene Schreiben mit.',
      p4Html:
        'Lust auf Austausch über Bücher oder eine Empfehlung? Schau auf der <a href="./contact.html">Kontaktseite</a> vorbei.',
      timelineEyebrow: 'Lese-Highlights',
      timelineTitle: 'Bücher, die meinen Geschmack geprägt haben',
      t2019Html: 'Paulo Coelhos klassische Parabel über Aufbruch, Zeichen und den eigenen Lebensweg.',
      t2021Html: 'Cuttlefish That Loves Divings viktorianisches Steampunk-Mysterium um verborgene Pfade.',
      t2022Html: 'Sally Rooneys feinfühlige Studie über Schweigen, Herkunft und menschliche Nähe.',
      t2023Html: 'Guiltythrees Dark-Fantasy-Webnovel über Schatten, Überleben und unerbittliche Prüfungen.',
      pressEyebrow: 'Sätze, die blieben',
      pressTitle: 'Zitate aus dem Regal',
      q1: '„Wenn du etwas wirklich willst, wirkt das ganze Universum darauf hin, dass du es erreichst.“',
      q2: '„Die meisten Menschen verbringen ihr ganzes Leben, ohne sich je jemandem so nahe zu fühlen.“',
      q3: '„Alles hat seinen Preis, und alles ist es wert, beschützt zu werden.“',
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
      eyebrow: 'Escrita & Leituras',
      title: 'Histórias que ficam, e os livros que as moldam.',
      ledeHtml:
        'Bem-vindo ao Stable Night — um espaço tranquilo para ensaios, notas de escrita e os romances e webnovels que li enquanto caminho para o meu primeiro livro.',
      ctaBooks: 'Explorar estante',
      ctaAbout: 'Sobre Stable Night',
      statNovels: 'Livros lidos',
      statCollections: 'Romances',
      statPrize: 'Webnovels',
      quote: '“Quando você quer alguma coisa, todo o universo conspira para que você realize o seu desejo.”',
      quoteCite: '— Paulo Coelho, O Alquimista',
      journalEyebrow: 'Do diário',
      journalTitle: 'Notas sobre escrita e vida',
      allEntries: 'Todos os textos',
      aboutEyebrow: 'Sobre',
      aboutP1Html:
        'Stable Night é um espaço independente de escrita e leitura dedicado a ensaios sobre narrativa, rascunhos noturnos e livros que inspiram novos mundos.',
      aboutP2Html:
        'Ainda não publiquei nenhum livro meu — por enquanto, explore a minha <a href="./books.html">estante de leituras</a> com obras de Paulo Coelho, Guiltythree, Cuttlefish That Loves Diving e Sally Rooney.',
      readBio: 'Ler mais sobre mim',
    },
    booksPage: {
      eyebrow: 'Estante de leituras',
      title: 'Livros que li',
      lede: 'Ainda não escrevi um livro meu — aqui ficam os romances e webnovels que li, com informações sobre os autores e notas pessoais.',
      allEyebrow: 'A estante',
      allTitle: 'Títulos & notas',
      empty: 'Nenhum livro corresponde a este filtro.',
      featured: 'Leitura em destaque',
      by: 'por',
      author: 'Autor',
      published: 'Publicado',
      genre: 'Género',
      publisher: 'Editora',
      length: 'Extensão',
      filters: { all: 'Todos', novel: 'Romances', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Ficção Filosófica',
        'Dark Fantasy': 'Fantasia Sombria',
        'Steampunk Mystery': 'Mistério Steampunk',
        'Literary Fiction': 'Ficção Literária',
      },
      statuses: {
        Completed: 'Concluído',
        'Currently reading': 'A ler agora',
      },
      lengths: {
        'the-alchemist': '208 páginas',
        'shadow-slave': 'Série em curso',
        'lord-of-mysteries': '1.432 capítulos',
        'normal-people': '273 páginas',
      },
      blurbs: {
        'the-alchemist':
          'Um jovem pastor andaluz chamado Santiago viaja de Espanha até ao deserto do Egito após um sonho recorrente, aprendendo a ler os sinais e a ouvir o coração.',
        'shadow-slave':
          'Crescido nos subúrbios sombrios de um mundo partido, Sunny desperta um perigoso Aspeto de sombras e precisa de sobreviver às provações letais do Nightmare Spell.',
        'lord-of-mysteries':
          'Acordando num mundo vitoriano de vapor, nevoeiro e caminhos ocultos, Zhou Mingrui assume a vida de Klein Moretti e preside a reuniões secretas acima da Névoa Cinzenta.',
        'normal-people':
          'Connell e Marianne aproximam-se e afastam-se entre a costa de Sligo e o Trinity College de Dublin, atravessando classe, silêncio e intimidade.',
      },
      notes: {
        'the-alchemist':
          'Uma fábula intemporal sobre partir para o desconhecido e perceber como a viagem transforma o viajante.',
        'shadow-slave':
          'Tensão constante de sobrevivência aliada a um universo rico, combates inteligentes e um protagonista marcante.',
        'lord-of-mysteries':
          'Construção de mundo magistral onde cada fórmula de poção e pista histórica encaixa na perfeição.',
        'normal-people':
          'Diálogos precisos e contidos que captam tudo o que fica por dizer entre duas pessoas.',
      },
    },
    aboutPage: {
      eyebrow: 'Sobre',
      lede: 'Contador de histórias em formação, ensaísta e leitor de ficção literária e longas webnovels.',
      p1: 'Stable Night é um refúgio literário sereno para ensaios sobre o ofício, notas noturnas e histórias que deixam marca.',
      p2Html:
        'Ainda não escrevi nem publiquei nenhum livro meu. Em vez disso, este espaço reúne as minhas <a href="./journal.html">notas do diário</a> e a <a href="./books.html">estante de leituras</a> — de Paulo Coelho e Sally Rooney a <em>Shadow Slave</em> e <em>Lord of Mysteries</em>.',
      p3: 'Seja uma fábula no deserto, um retrato contemporâneo íntimo ou fantasia sombria complexa, cada livro lido passa a fazer parte da escrita.',
      p4Html:
        'Quer conversar sobre livros ou ligar-se noutra plataforma? Visite a <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Destaques da estante',
      timelineTitle: 'Livros que moldaram o meu gosto',
      t2019Html: 'A fábula clássica de Paulo Coelho sobre jornadas, sinais e seguir uma Lenda Pessoal.',
      t2021Html: 'O mistério steampunk vitoriano de Cuttlefish That Loves Diving entre névoa e caminhos ocultos.',
      t2022Html: 'O estudo íntimo de Sally Rooney sobre silêncio, classe social e proximidade humana.',
      t2023Html: 'A webnovel de fantasia sombria de Guiltythree feita de sombras, engenho e sobrevivência.',
      pressEyebrow: 'Frases que ficaram',
      pressTitle: 'Passagens da estante',
      q1: '“Quando você quer alguma coisa, todo o universo conspira para que você realize o seu desejo.”',
      q2: '“A maioria das pessoas passa a vida inteira sem nunca se sentir realmente tão próxima de alguém.”',
      q3: '“Tudo tem um preço, e tudo merece ser protegido.”',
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
