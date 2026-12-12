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
      tag: 'Storyteller. Essayist. Occasional letter-writer.',
      explore: 'Explore',
      newsletter: 'A letter when something new appears.',
      subscribe: 'Subscribe',
      elsewhere: 'Elsewhere',
      rights: 'Stable Night. All rights reserved.',
      built: 'Built with care.',
    },
    form: {
      invalidEmail: 'Please enter a valid email address.',
      missingRequired: 'Please fill in all required fields.',
      sending: 'Sending message…',
      contactSent: 'Thank you — your message has been sent.',
      contactError: 'Something went wrong. Please try again or email tales@stablenight.com.',
      sent: 'Thank you — your message is on its way. (Static demo: connect a form service to go live.)',
    },
    home: {
      eyebrow: 'Storyteller & Essayist',
      title: 'The quiet hours where a story learns to stay.',
      ledeHtml:
        'People arrive at <em>stablenight.com</em> looking for the person behind the name. This website is Stable Night’s open notebook — an unhurried home for his story, his essays, and the craft taking shape after midnight.',
      ctaStory: 'Read his story',
      ctaAbout: 'About Stable Night',
      quote: '“Every lasting story begins long before its first line is bound.”',
      quoteCite: '— Stable Night',
      storyEyebrow: 'The Story',
      storyHeading: 'Who is Stable Night, and why this corner exists.',
      storyCaption:
        'Scroll through four chapters to understand the person behind the handle, the origin of the name, and what unfolds across these pages.',
      ch1Nav: 'Why this place exists',
      ch2Nav: 'Behind the name',
      ch3Nav: 'Inside these pages',
      ch4Nav: 'The road ahead',
      ch1Kicker: 'Origin',
      ch1Title: 'A home built outside the noise',
      ch1P1: 'Most corners of the internet are designed for speed — quick reactions, vanishing timelines, and thoughts forgotten before morning. Stable Night was built to move at the opposite pace: a deliberate, quiet room on the open web where writing can breathe and a reader can arrive without haste.',
      ch1P2: 'When someone types stablenight.com into a browser, they usually want to know the person behind the handle — not a storefront, not a pitch, just an honest account of who he is, what he cares about, and why he keeps coming back to the blank page.',
      ch2Kicker: 'The Name',
      ch2Title: 'Why “Stable Night”',
      ch2P1: 'Every writer has an hour when the static finally drops out of the air. For him, that hour comes late at night — after conversations fade, screens dim, and the mind stops performing for anyone else.',
      ch2P2: '“Stable Night” is a tribute to that steady darkness: not lonely or bleak, but grounded and clear. It is the stretch of hours where stray questions, half-heard dialogue, and stubborn curiosity settle long enough to become real sentences.',
      ch3Kicker: 'The Website',
      ch3Title: 'What lives inside this space',
      ch3P1Html:
        'This site brings together the threads of a creative life in progress. In the <a href="./journal.html">Journal</a>, you’ll find essays on patience, drafts, and learning how stories hold together. On the <a href="./about.html">About</a> page, you can trace the milestones and convictions shaping his voice.',
      ch3P2Html:
        'Every page is meant to be comfortable to spend time in — offered across seven languages, tuned for both warm daylight and dark late-night reading, and paired with a direct line on the <a href="./contact.html">Contact</a> page for real conversations.',
      ch4Kicker: 'Looking Ahead',
      ch4Title: 'Still in the making',
      ch4P1: 'Stable Night is still at the start of his larger writing journey. Rather than waiting until everything feels polished and finished behind closed doors, this website keeps the light on while the work is still growing — note by note, essay by essay, scene by scene.',
      ch4P2: 'Whether you arrived out of curiosity, found a link from another platform, or simply wanted a quiet place to read for a few minutes, you’re welcome here.',
      storyCtaJournal: 'Explore the journal',
      storyCtaContact: 'Write a note',
      journalEyebrow: 'From the journal',
      journalTitle: 'Notes on craft & life',
      allEntries: 'All entries',
      aboutEyebrow: 'Behind the Desk',
      aboutP1Html:
        'Stable Night is a storyteller, essayist, and patient reader who believes that good work grows slowly — in late-night notebooks, honest drafts, and careful attention to ordinary life.',
      aboutP2Html:
        'This website gathers his ongoing notes on craft, the story of how he began writing, and an open invitation to stay connected as new chapters take shape.',
      readBio: 'Read the full story',
    },
    booksPage: {
      eyebrow: 'Reading Shelf',
      title: 'Books I’ve Read',
      lede: 'I haven’t written a book of my own yet — so this shelf holds the novels and webnovels that shaped how I think about storytelling, with authors, details, and personal reading notes.',
      allEyebrow: 'The shelf',
      allTitle: 'Novels & webnovels',
      empty: 'No books match this filter.',
      featured: 'Spotlight Read',
      byPrefix: 'by',
      authorLabel: 'Author',
      published: 'First published',
      genre: 'Genre',
      lengthLabel: 'Length',
      filters: { all: 'All', novel: 'Novels', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Philosophical Fiction',
        'Dark Fantasy': 'Dark Fantasy',
        'Steampunk Mystery': 'Steampunk Mystery',
        'Literary Fiction': 'Literary Fiction',
      },
      lengths: {
        '208 pages': '208 pages',
        'Ongoing serial': 'Ongoing serial',
        '1,432 chapters': '1,432 chapters',
        '273 pages': '273 pages',
      },
      statuses: {
        Completed: 'Completed',
        'Currently reading': 'Currently reading',
      },
      blurbs: {
        'the-alchemist':
          'An Andalusian shepherd boy named Santiago journeys from Spain to the Egyptian desert after a recurring dream, learning to read omens and listen to his heart.',
        'shadow-slave':
          'Raised in the bleak outskirts of a fractured world, Sunny awakens a treacherous shadow Aspect and must outwit the lethal trials of the Nightmare Spell.',
        'lord-of-mysteries':
          'Waking in a Victorian world of steam, fog, and hidden Beyonder pathways, Zhou Mingrui steps into Klein Moretti’s life and presides over secret gatherings above the Gray Fog.',
        'normal-people':
          'Connell and Marianne drift toward and away from one another from coastal Sligo to Trinity College Dublin, navigating class, silence, and the quiet ways two people reshape each other.',
      },
      notes: {
        'the-alchemist':
          'A quiet reminder that setting out into the unknown changes the traveler far more than whatever treasure waits at the end.',
        'shadow-slave':
          'Relentless survival tension paired with rich lore, sharp pacing, and an unforgettable flawed protagonist.',
        'lord-of-mysteries':
          'Masterclass worldbuilding where every potion formula, tarot alias, and historical clue clicks into place.',
        'normal-people':
          'Understated dialogue that captures everything left unsaid between two people growing up.',
      },
    },
    aboutPage: {
      eyebrow: 'About',
      lede: 'Storyteller, essayist, and patient reader. Building a quiet corner on the web for craft notes, reflections, and the road toward a first book.',
      p1: 'Stable Night began in late-night notebooks — the hours after midnight when daily noise settles down and half-formed thoughts finally stay still long enough to become sentences.',
      p2Html:
        'I haven’t published a book of my own yet. Instead, this website is an honest record of getting there: essays on how stories work in the <a href="./journal.html">journal</a>, the novels and webnovels I’ve read on my <a href="./books.html">reading shelf</a>, and fragments of ideas still finding their shape.',
      p3: 'Whether through quiet literary fiction or sweeping serials, what draws me to writing is patience — worlds that earn their weight and characters who stay with you long after the chapter ends.',
      p4Html:
        'If you’d like to trade reading recommendations, share a thought, or simply say hello, you can reach me directly via the <a href="./contact.html">contact page</a>.',
      timelineEyebrow: 'Milestones',
      timelineTitle: 'The story so far',
      m1Label: 'Early hours',
      m1Text: 'Began keeping late-night notebooks — collecting fragments, character sketches, and questions worth sitting with.',
      m2Label: 'Deep reading',
      m2TextHtml:
        'Studied how different traditions build wonder — from Paulo Coelho and Sally Rooney to serials like <em>Shadow Slave</em> and <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Launched stablenight.com as an unhurried home on the open web for essays, craft notes, and readers worldwide.',
      m4Label: 'Ahead',
      m4Text: 'Continuing to draft in the quiet hours, sharing essays along the way while working patiently toward original fiction.',
      pressEyebrow: 'Convictions',
      pressTitle: 'Words I keep close',
      q1: '“Read widely, notice what lingers, and never hurry a page before it is ready.”',
      q1Cite: '— Notebook entry',
      q2: '“A website should feel like a quiet desk, not a crowded feed.”',
      q2Cite: '— On Stable Night',
      q3: '“Every finished story starts as stubborn curiosity after midnight.”',
      q3Cite: '— Craft note',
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
            'Beginnings are a party. Endings are a relief. The middle is where you find out whether you actually have a story.',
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
            'Sometimes you do not choose the story that stays with you — it finds you in a second-hand bookshop when you least expect it.',
        },
        'drafting-in-the-dark': {
          title: 'Drafting in the dark',
          readTime: '7 min',
          excerpt:
            'A practical argument for not knowing what your draft is about until you have finished it.',
        },
        'letters-to-a-younger-self': {
          title: 'Letters to a younger self',
          readTime: '3 min',
          excerpt:
            'Three things I wish someone had told me earlier about patience, notebooks, and finishing what you start.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Get in touch',
      lede: 'For reader notes, book recommendations, or collaborations — the form below reaches Stable Night directly.',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      send: 'Send message',
      general: 'General enquiries',
      rights: 'Notes & recommendations',
      agent: 'Writing desk',
      deskValue: 'Essays, craft notes & early drafts',
      based: 'Quiet hours',
      location: 'After midnight',
    },
    notFound: {
      title: 'This page has wandered off.',
      body: 'Even the quietest pages wander off now and then. Head back to the home page to read the story, or explore the journal.',
      cta: 'Back to home',
    },
  },

  es: {
    skip: 'Ir al contenido',
    nav: { home: 'Inicio', books: 'Libros', about: 'Acerca de', journal: 'Diario', contact: 'Contacto' },
    langLabel: 'Seleccionar idioma',
    menuLabel: 'Menú',
    footer: {
      tag: 'Narrador. Ensayista. Autor de cartas ocasionales.',
      explore: 'Explorar',
      newsletter: 'Una carta cuando aparezca algo nuevo.',
      subscribe: 'Suscribirse',
      elsewhere: 'En otras plataformas',
      rights: 'Stable Night. Todos los derechos reservados.',
      built: 'Hecho con cuidado.',
    },
    form: {
      invalidEmail: 'Por favor, introduce una dirección de correo válida.',
      missingRequired: 'Por favor, completa todos los campos obligatorios.',
      sending: 'Enviando mensaje…',
      contactSent: 'Gracias — tu mensaje ha sido enviado.',
      contactError: 'Algo salió mal. Inténtalo de nuevo o escribe a tales@stablenight.com.',
      sent: 'Gracias — tu mensaje está en camino. (Demo estática: conecta un servicio de formularios para activarlo.)',
    },
    home: {
      eyebrow: 'Narrador y ensayista',
      title: 'Las horas serenas donde una historia aprende a quedarse.',
      ledeHtml:
        'La gente llega a <em>stablenight.com</em> buscando a la persona detrás del nombre. Esta web es el cuaderno abierto de Stable Night: un hogar tranquilo para su historia, sus ensayos y el oficio que toma forma después de medianoche.',
      ctaStory: 'Leer su historia',
      ctaAbout: 'Sobre Stable Night',
      quote: '“Toda historia duradera empieza mucho antes de que se imprima su primera línea.”',
      quoteCite: '— Stable Night',
      storyEyebrow: 'La historia',
      storyHeading: 'Quién es Stable Night y por qué existe este rincón.',
      storyCaption:
        'Recorre cuatro capítulos para conocer a la persona detrás del nombre, el origen de Stable Night y lo que habita en estas páginas.',
      ch1Nav: 'Por qué existe este lugar',
      ch2Nav: 'Detrás del nombre',
      ch3Nav: 'Qué hay en estas páginas',
      ch4Nav: 'El camino por delante',
      ch1Kicker: 'Origen',
      ch1Title: 'Un hogar lejos del ruido',
      ch1P1: 'Casi todo internet está hecho para la prisa: reacciones rápidas, muros fugaces e ideas olvidadas antes del amanecer. Stable Night nació para moverse al ritmo contrario: una sala tranquila en la web abierta donde la escritura respira sin urgencias.',
      ch1P2: 'Cuando alguien escribe stablenight.com en su navegador, busca conocer a quien está detrás del nombre: no un escaparate ni un catálogo, sino un relato honesto de quién es, qué le importa y por qué vuelve siempre a la página en blanco.',
      ch2Kicker: 'El nombre',
      ch2Title: 'Por qué “Stable Night”',
      ch2P1: 'Todo escritor tiene una hora en que el ruido del día por fin se apaga. Para él, esa hora llega tarde en la noche, cuando las conversaciones descansan y la mente deja de actuar para nadie más.',
      ch2P2: '“Stable Night” celebra esa oscuridad serena: ni solitaria ni sombría, sino firme y clara. Es el tramo de horas en que las preguntas sueltas y la curiosidad terca se asientan hasta convertirse en frases reales.',
      ch3Kicker: 'La web',
      ch3Title: 'Qué vive dentro de este espacio',
      ch3P1Html:
        'Este sitio reúne los hilos de una vida creativa en marcha. En el <a href="./journal.html">Diario</a> encontrarás ensayos sobre la paciencia, los borradores y cómo se sostienen las historias. En <a href="./about.html">Acerca de</a> puedes seguir los hitos y convicciones que dan forma a su voz.',
      ch3P2Html:
        'Cada página está pensada para leer con calma: disponible en siete idiomas, adaptada tanto al día cálido como a la lectura nocturna, y acompañada de una vía directa en <a href="./contact.html">Contacto</a> para conversar de verdad.',
      ch4Kicker: 'Mirando adelante',
      ch4Title: 'Aún en construcción',
      ch4P1: 'Stable Night está todavía al comienzo de su camino literario. En lugar de esperar a que todo parezca terminado a puerta cerrada, esta web mantiene la luz encendida mientras la obra crece: nota a nota, ensayo a ensayo, escena a escena.',
      ch4P2: 'Hayas llegado por curiosidad, desde otra plataforma o buscando unos minutos de lectura tranquila, eres bienvenido aquí.',
      storyCtaJournal: 'Explorar el diario',
      storyCtaContact: 'Escribir una nota',
      journalEyebrow: 'Del diario',
      journalTitle: 'Notas sobre oficio y vida',
      allEntries: 'Todas las entradas',
      aboutEyebrow: 'Tras el escritorio',
      aboutP1Html:
        'Stable Night es un narrador, ensayista y lector paciente que cree que las buenas historias crecen despacio, entre cuadernos nocturnos, borradores sinceros y atención a la vida cotidiana.',
      aboutP2Html:
        'Esta web reúne sus notas sobre el oficio, el relato de cómo empezó a escribir y una invitación abierta a seguir cerca mientras toman forma nuevos capítulos.',
      readBio: 'Leer la historia completa',
    },
    booksPage: {
      eyebrow: 'Estantería personal',
      title: 'Libros que he leído',
      lede: 'Todavía no he escrito ningún libro propio — así que esta estantería reúne las novelas y webnovels que han marcado mi forma de entender la narrativa, con autores, datos y notas de lectura.',
      allEyebrow: 'La estantería',
      allTitle: 'Novelas y webnovels',
      empty: 'Ningún libro coincide con este filtro.',
      featured: 'Lectura destacada',
      byPrefix: 'por',
      authorLabel: 'Autor',
      published: 'Primera edición',
      genre: 'Género',
      lengthLabel: 'Extensión',
      filters: { all: 'Todos', novel: 'Novelas', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Ficción filosófica',
        'Dark Fantasy': 'Fantasía oscura',
        'Steampunk Mystery': 'Misterio steampunk',
        'Literary Fiction': 'Ficción literaria',
      },
      lengths: {
        '208 pages': '208 páginas',
        'Ongoing serial': 'Serie en curso',
        '1,432 chapters': '1.432 capítulos',
        '273 pages': '273 páginas',
      },
      statuses: {
        Completed: 'Completado',
        'Currently reading': 'Leyendo actualmente',
      },
      blurbs: {
        'the-alchemist':
          'Un joven pastor andaluz llamado Santiago viaja desde España hasta el desierto egipcio tras un sueño recurrente, aprendiendo a leer las señales y escuchar a su corazón.',
        'shadow-slave':
          'Criado en las afueras sombrías de un mundo fracturado, Sunny despierta un Aspecto de sombra traicionero y debe sobrevivir a las pruebas letales del Hechizo de Pesadilla.',
        'lord-of-mysteries':
          'Al despertar en un mundo victoriano de vapor, niebla y senderos ocultos de Beyonder, Zhou Mingrui ocupa la vida de Klein Moretti y preside reuniones secretas sobre la Niebla Gris.',
        'normal-people':
          'Connell y Marianne se acercan y se alejan desde la costa de Sligo hasta el Trinity College de Dublín, atravesando la clase social, el silencio y las formas sutiles en que dos personas se transforman.',
      },
      notes: {
        'the-alchemist':
          'Un recordatorio sereno de que lanzarse a lo desconocido transforma al viajero mucho más que cualquier tesoro al final del camino.',
        'shadow-slave':
          'Tensión constante de supervivencia combinada con un lore profundo, ritmo afilado y un protagonista inolvidable lleno de aristas.',
        'lord-of-mysteries':
          'Una clase magistral de construcción de mundos donde cada fórmula de poción, alias del tarot y pista histórica encaja con precisión.',
        'normal-people':
          'Diálogos contenidos que capturan todo lo que queda sin decir entre dos personas mientras crecen.',
      },
    },
    aboutPage: {
      eyebrow: 'Acerca de',
      lede: 'Narrador, ensayista y lector paciente. Construyendo un rincón tranquilo en la web para notas de oficio y el camino hacia un primer libro.',
      p1: 'Stable Night empezó en cuadernos nocturnos — esas horas pasada la medianoche en que el ruido del día cesa y las ideas a medio formar permanecen quietas el tiempo suficiente para volverse frases.',
      p2Html:
        'Todavía no he publicado ningún libro propio. En cambio, esta web es un registro honesto del camino: ensayos sobre cómo funcionan las historias en el <a href="./journal.html">diario</a>, las obras que he leído en mi <a href="./books.html">estantería</a> e ideas que siguen tomando forma.',
      p3: 'Ya sea en la ficción literaria más íntima o en seriales extensos, lo que me atrae de escribir es la paciencia: mundos que se ganan su peso y personajes que permanecen mucho después de cerrar el capítulo.',
      p4Html:
        'Si quieres intercambiar recomendaciones, compartir una reflexión o simplemente saludar, puedes escribirme directamente desde la <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Hitos',
      timelineTitle: 'La historia hasta ahora',
      m1Label: 'Primeras horas',
      m1Text: 'Comenzó a llevar cuadernos nocturnos con fragmentos, bocetos de personajes y preguntas con las que convivir.',
      m2Label: 'Lectura profunda',
      m2TextHtml:
        'Exploró distintas tradiciones narrativas — desde Paulo Coelho y Sally Rooney hasta seriales como <em>Shadow Slave</em> y <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Lanzó stablenight.com como un hogar pausado en la web abierta para ensayos, notas y lectores de todo el mundo.',
      m4Label: 'Hacia delante',
      m4Text: 'Sigue escribiendo en las horas serenas, compartiendo ensayos mientras avanza con paciencia hacia ficción original.',
      pressEyebrow: 'Convicciones',
      pressTitle: 'Ideas que guardo cerca',
      q1: '“Lee con amplitud, observa qué permanece y no apresures ninguna página antes de tiempo.”',
      q1Cite: '— Apunte de cuaderno',
      q2: '“Una web debería sentirse como un escritorio tranquilo, no como un muro ruidoso.”',
      q2Cite: '— Sobre Stable Night',
      q3: '“Toda historia acabada comienza como una curiosidad terca pasada la medianoche.”',
      q3Cite: '— Nota de oficio',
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
            'Los comienzos son una fiesta. Los finales, un alivio. La mitad es donde descubres si realmente tienes una historia.',
        },
        'notes-from-a-residency': {
          title: 'Notas de una residencia',
          readTime: '4 min',
          excerpt:
            'Seis semanas, un escritorio, sin internet. Qué cambió de verdad y qué haría distinto la próxima vez.',
        },
        'reading-like-a-writer': {
          title: 'Leer como escritor',
          readTime: '5 min',
          excerpt:
            'No puedes volver a leer igual cuando empiezas a escribir. Así convierto eso en un regalo en vez de una condena.',
        },
        'the-book-that-found-me': {
          title: 'El libro que me encontró',
          readTime: '4 min',
          excerpt:
            'A veces no eliges la historia que te acompaña: te encuentra en una librería de segunda mano cuando menos lo esperas.',
        },
        'drafting-in-the-dark': {
          title: 'Escribir a oscuras',
          readTime: '7 min',
          excerpt:
            'Un argumento práctico para no saber de qué trata tu borrador hasta haberlo terminado.',
        },
        'letters-to-a-younger-self': {
          title: 'Cartas a mi yo más joven',
          readTime: '3 min',
          excerpt:
            'Tres cosas que me habría gustado escuchar antes sobre la paciencia, los cuadernos y terminar lo que empiezas.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contacto',
      title: 'Ponte en contacto',
      lede: 'Para notas de lectores, recomendaciones o colaboraciones — el formulario llega directamente a Stable Night.',
      name: 'Nombre',
      email: 'Correo electrónico',
      subject: 'Asunto',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      general: 'Consultas generales',
      rights: 'Notas y recomendaciones',
      agent: 'Escritorio',
      deskValue: 'Ensayos, notas y primeros borradores',
      based: 'Horas tranquilas',
      location: 'Pasada la medianoche',
    },
    notFound: {
      title: 'Esta página se ha extraviado.',
      body: 'Hasta las páginas más tranquilas se extravían a veces. Vuelve al inicio para leer la historia o explora el diario.',
      cta: 'Volver al inicio',
    },
  },

  bn: {
    skip: 'মূল অংশে যান',
    nav: { home: 'হোম', books: 'বইসমূহ', about: 'পরিচিতি', journal: 'জার্নাল', contact: 'যোগাযোগ' },
    langLabel: 'ভাষা নির্বাচন করুন',
    menuLabel: 'মেনু',
    footer: {
      tag: 'গল্পকার। প্রাবন্ধিক। মাঝে মাঝে পত্রলেখক।',
      explore: 'অন্বেষণ করুন',
      newsletter: 'নতুন কিছু প্রকাশিত হলেই একটি চিঠি।',
      subscribe: 'সাবস্ক্রাইব',
      elsewhere: 'অন্যান্য প্ল্যাটফর্মে',
      rights: 'Stable Night. সর্বস্বত্ব সংরক্ষিত।',
      built: 'যত্নের সাথে নির্মিত।',
    },
    form: {
      invalidEmail: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।',
      missingRequired: 'অনুগ্রহ করে প্রয়োজনীয় সব ঘর পূরণ করুন।',
      sending: 'বার্তা পাঠানো হচ্ছে…',
      contactSent: 'ধন্যবাদ — আপনার বার্তা পাঠানো হয়েছে।',
      contactError: 'কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন অথবা tales@stablenight.com-এ ইমেইল করুন।',
      sent: 'ধন্যবাদ — আপনার বার্তা পাঠানো হয়েছে। (স্ট্যাটিক ডেমো: লাইভ করতে একটি ফর্ম সার্ভিস যুক্ত করুন।)',
    },
    home: {
      eyebrow: 'গল্পকার ও প্রাবন্ধিক',
      title: 'রাতের নীরব প্রহর, যেখানে একটি গল্প স্থির হতে শেখে।',
      ledeHtml:
        'মানুষ <em>stablenight.com</em>-এ আসে এই নামের পেছনের মানুষটিকে জানতে। এই ওয়েবসাইট Stable Night-এর খোলা নোটবুক — তাঁর নিজের গল্প, প্রবন্ধ এবং মধ্যরাতের পর গড়ে ওঠা লেখালেখির এক শান্ত ঠিকানা।',
      ctaStory: 'তাঁর গল্প পড়ুন',
      ctaAbout: 'Stable Night সম্পর্কে',
      quote: '“প্রতিটি চিরস্থায়ী গল্পের জন্ম হয় প্রথম পাতা বাঁধাই হওয়ার অনেক আগে।”',
      quoteCite: '— Stable Night',
      storyEyebrow: 'গল্পের নেপথ্যে',
      storyHeading: 'Stable Night কে, আর এই ওয়েবসাইট কেন।',
      storyCaption:
        'এই নামের পেছনের মানুষটি, নামের উৎস এবং ওয়েবসাইটের প্রতিটি পাতার উদ্দেশ্য জানতে নিচের চারটি অধ্যায় পড়ুন।',
      ch1Nav: 'এই জায়গার জন্মকথা',
      ch2Nav: 'নামের পেছনের গল্প',
      ch3Nav: 'এই পাতায় যা আছে',
      ch4Nav: 'সামনের পথচলা',
      ch1Kicker: 'উৎস',
      ch1Title: 'কোলাহলের বাইরে একটি শান্ত ঘর',
      ch1P1: 'ইন্টারনেটের বেশিরভাগ জায়গাই তৈরি দ্রুততার জন্য — তাৎক্ষণিক প্রতিক্রিয়া, মুহূর্তে হারিয়ে যাওয়া টাইমলাইন আর সকাল হওয়ার আগেই ভুলে যাওয়া ভাবনা। Stable Night তৈরি হয়েছে ঠিক তার উল্টো ছন্দে: খোলা ওয়েবে এক ধীর, নীরব কক্ষ যেখানে লেখা শ্বাস নিতে পারে এবং পাঠক তাড়াহুড়ো ছাড়াই থামতে পারেন।',
      ch1P2: 'কেউ যখন ব্রাউজারে stablenight.com লেখেন, তখন তাঁরা সাধারণত কোনো পণ্যের দোকান নয়, বরং নামের পেছনের মানুষটিকে জানতে চান — তিনি কে, কী ভাবেন এবং কেন বারবার সাদা কাগজের কাছে ফিরে আসেন।',
      ch2Kicker: 'নামকরণ',
      ch2Title: 'কেন “Stable Night”',
      ch2P1: 'প্রতিটি লেখকেরই এমন একটি সময় থাকে যখন দিনের সব কোলাহল অবশেষে থেমে যায়। তাঁর কাছে সেই প্রহর আসে গভীর রাতে — কথাবার্তা শেষ হলে, পর্দার আলো কমে এলে, যখন মন আর কারো জন্য অভিনয় করে না।',
      ch2P2: '“Stable Night” সেই স্থির অন্ধকারের প্রতি শ্রদ্ধা: একাকী বা বিষণ্ণ নয়, বরং শান্ত ও স্বচ্ছ। এটি সেই সময় যখন এলোমেলো প্রশ্ন, অসম্পূর্ণ সংলাপ আর জেদি কৌতূহল স্থির হয়ে বাস্তব বাক্যে রূপ নেয়।',
      ch3Kicker: 'ওয়েবসাইট',
      ch3Title: 'এই পরিসরের ভেতরে যা বাস করে',
      ch3P1Html:
        'এই সাইটটি একটি চলমান সৃজনশীল জীবনের সুতাগুলোকে একসাথে ধরে রাখে। <a href="./journal.html">জার্নাল</a>-এ পাবেন ধৈর্য, খসড়া লেখা এবং গল্প কীভাবে দাঁড়ায় তা শেখার প্রবন্ধ। <a href="./about.html">পরিচিতি</a> পাতায় দেখতে পাবেন তাঁর পথচলার মাইলফলক ও ভাবনা।',
      ch3P2Html:
        'প্রতিটি পাতা এমনভাবে সাজানো যেন এখানে সময় কাটাতে স্বস্তি লাগে — সাতটি ভাষায় পাঠযোগ্য, উষ্ণ দিনের আলো এবং রাতের অন্ধকার দুই পরিবেশের জন্যই উপযোগী, আর সরাসরি কথা বলার জন্য রয়েছে <a href="./contact.html">যোগাযোগ</a> পাতা।',
      ch4Kicker: 'সামনে তাকানো',
      ch4Title: 'এখনো গড়ে ওঠার পথে',
      ch4P1: 'Stable Night এখনো তাঁর বৃহত্তর লেখালেখির যাত্রার শুরুতেই আছেন। সবকিছু নিখুঁত না হওয়া পর্যন্ত বন্ধ দরজার পেছনে অপেক্ষা না করে, এই ওয়েবসাইট কাজটি বেড়ে ওঠার সময়ই আলো জ্বালিয়ে রাখে — নোটের পর নোট, প্রবন্ধের পর প্রবন্ধ, দৃশ্যের পর দৃশ্য।',
      ch4P2: 'আপনি কৌতূহল থেকে আসুন, অন্য কোনো প্ল্যাটফর্মের লিংক ধরে আসুন বা কেবল কয়েক মিনিট নীরবে পড়তে চান — এখানে আপনাকে স্বাগতম।',
      storyCtaJournal: 'জার্নাল দেখুন',
      storyCtaContact: 'একটি চিঠি লিখুন',
      journalEyebrow: 'জার্নাল থেকে',
      journalTitle: 'লেখালেখি ও জীবনের নোট',
      allEntries: 'সব লেখা',
      aboutEyebrow: 'ডেস্কের পেছনে',
      aboutP1Html:
        'Stable Night একজন গল্পকার, প্রাবন্ধিক ও ধৈর্যশীল পাঠক যিনি বিশ্বাস করেন ভালো কাজ ধীরে ধীরে বাড়ে — গভীর রাতের নোটবুক, সৎ খসড়া আর সাধারণ জীবনের প্রতি গভীর মনোযোগে।',
      aboutP2Html:
        'এই ওয়েবসাইটে জমে আছে লেখালেখির নোট, তাঁর লেখার শুরুর গল্প এবং নতুন অধ্যায় গড়ে ওঠার সাথে সাথে যুক্ত থাকার এক খোলা আমন্ত্রণ।',
      readBio: 'সম্পূর্ণ গল্প পড়ুন',
    },
    booksPage: {
      eyebrow: 'পাঠতালিকা',
      title: 'আমার পড়া বইসমূহ',
      lede: 'আমি এখনো নিজের কোনো বই লিখিনি — তাই এই তাকটিতে সাজানো আছে সেই উপন্যাস ও ওয়েবনভেলগুলো যা গল্প বলার প্রতি আমার দৃষ্টিভঙ্গি গড়ে দিয়েছে, লেখকের তথ্য ও ব্যক্তিগত পাঠনোটসহ।',
      allEyebrow: 'বইয়ের তাক',
      allTitle: 'উপন্যাস ও ওয়েবনভেল',
      empty: 'এই ফিল্টারে কোনো বই পাওয়া যায়নি।',
      featured: 'বিশেষ পাঠ',
      byPrefix: 'লেখক:',
      authorLabel: 'লেখক',
      published: 'প্রথম প্রকাশ',
      genre: 'ধরন',
      lengthLabel: 'ব্যাপ্তি',
      filters: { all: 'সব', novel: 'উপন্যাস', webnovel: 'ওয়েবনভেল' },
      genres: {
        'Philosophical Fiction': 'দার্শনিক কথাসাহিত্য',
        'Dark Fantasy': 'ডার্ক ফ্যান্টাসি',
        'Steampunk Mystery': 'স্টিমপাঙ্ক রহস্য',
        'Literary Fiction': 'সাহিত্যিক কথাসাহিত্য',
      },
      lengths: {
        '208 pages': '২০৮ পৃষ্ঠা',
        'Ongoing serial': 'চলমান ধারাবাহিক',
        '1,432 chapters': '১,৪৩২ অধ্যায়',
        '273 pages': '২৭৩ পৃষ্ঠা',
      },
      statuses: {
        Completed: 'সমাপ্ত',
        'Currently reading': 'এখন পড়ছি',
      },
      blurbs: {
        'the-alchemist':
          'বারবার দেখা এক স্বপ্নের টানে সান্তিয়াগো নামের এক আন্দালুসিয়ান মেষপালক স্পেন থেকে মিশরের মরুভূমিতে যাত্রা করে, সংকেত পড়তে ও নিজের হৃদয়ের কথা শুনতে শেখে।',
        'shadow-slave':
          'ছিন্নভিন্ন এক জগতের অন্ধকার প্রান্তে বেড়ে ওঠা সানি এক বিপজ্জনক ছায়া অ্যাসপেক্ট লাভ করে এবং নাইটমেয়ার স্পেলের মারাত্মক পরীক্ষায় বুদ্ধিমত্তা দিয়ে টিকে থাকার লড়াই করে।',
        'lord-of-mysteries':
          'বাষ্প, কুয়াশা আর গোপন বিয়ন্ডার পথের এক ভিক্টোরিয়ান জগতে জেগে উঠে ঝৌ মিংরুই ক্লেইন মোরেত্তির জীবনে প্রবেশ করে এবং ধূসর কুয়াশার ওপরের গোপন সভার নেতৃত্ব দেয়।',
        'normal-people':
          'উপকূলীয় স্লাইগো থেকে ডাবলিনের ট্রিনিটি কলেজ পর্যন্ত কনেল ও ম্যারিয়ানের কাছে আসা ও দূরে সরে যাওয়া — শ্রেণি, নীরবতা এবং দুটি মানুষের পরস্পরকে বদলে দেওয়ার সূক্ষ্ম গল্প।',
      },
      notes: {
        'the-alchemist':
          'একটি শান্ত স্মরণীয় বার্তা যে অজানার পথে পা বাড়ানো শেষ গন্তব্যের যেকোনো ধনরত্নের চেয়েও ভ্রমণকারীকে বেশি বদলে দেয়।',
        'shadow-slave':
          'অবিরাম বেঁচে থাকার টানটান উত্তেজনার সাথে সমৃদ্ধ বিশ্বনির্মাণ, তীক্ষ্ণ গতি এবং অবিস্মরণীয় এক ত্রুটিপূর্ণ নায়ক।',
        'lord-of-mysteries':
          'বিশ্বনির্মাণের এক অনন্য মাস্টারক্লাস, যেখানে প্রতিটি পোশন ফর্মুলা, ট্যারো ছদ্মনাম ও ঐতিহাসিক সূত্র নিখুঁতভাবে মিলে যায়।',
        'normal-people':
          'সংযত সংলাপ, যা বেড়ে ওঠার পথে দুটি মানুষের না বলা সব অনুভূতিকে অসাধারণভাবে ধরে রাখে।',
      },
    },
    aboutPage: {
      eyebrow: 'পরিচিতি',
      lede: 'গল্পকার, প্রাবন্ধিক ও ধৈর্যশীল পাঠক। লেখালেখির নোট, ভাবনা এবং প্রথম বইয়ের পথচলার জন্য ওয়েবে একটি শান্ত ঠিকানা।',
      p1: 'Stable Night-এর শুরু গভীর রাতের নোটবুকে — মধ্যরাতের পরের সেই প্রহরে যখন প্রতিদিনের কোলাহল থামে এবং আধো-গড়া ভাবনাগুলো অবশেষে বাক্যে রূপ নেওয়ার মতো স্থির হয়।',
      p2Html:
        'আমি এখনো নিজের কোনো বই প্রকাশ করিনি। তার বদলে এই ওয়েবসাইট হলো সেই পথে পৌঁছানোর সৎ নথি: গল্প কীভাবে কাজ করে তা নিয়ে <a href="./journal.html">জার্নাল</a>-এর প্রবন্ধ, আমার <a href="./books.html">পাঠতালিকায়</a> পড়া উপন্যাস ও ওয়েবনভেল, এবং ধীরে ধীরে রূপ নেওয়া ভাবনার টুকরো।',
      p3: 'শান্ত সাহিত্যিক কথাসাহিত্য হোক বা বিশাল ধারাবাহিক, লেখালেখিতে আমাকে যা টানে তা হলো ধৈর্য — এমন জগৎ যা নিজের গুরুত্ব অর্জন করে এবং এমন চরিত্র যারা অধ্যায় শেষ হওয়ার পরও সাথে থেকে যায়।',
      p4Html:
        'বইয়ের পরামর্শ বিনিময় করতে, কোনো ভাবনা জানাতে অথবা কেবল হ্যালো বলতে চাইলে সরাসরি <a href="./contact.html">যোগাযোগ পাতায়</a> বার্তা পাঠাতে পারেন।',
      timelineEyebrow: 'মাইলফলক',
      timelineTitle: 'এখন পর্যন্ত পথচলা',
      m1Label: 'ভোররাতের প্রহর',
      m1Text: 'গভীর রাতের নোটবুকে টুকরো ভাবনা, চরিত্রের স্কেচ এবং ভেবে দেখার মতো প্রশ্ন জমানো শুরু।',
      m2Label: 'গভীর পাঠ',
      m2TextHtml:
        'বিভিন্ন ধারার গল্প বলার কৌশল অধ্যয়ন — পাওলো কোয়েলহো ও স্যালি রুনি থেকে <em>Shadow Slave</em> এবং <em>Lord of Mysteries</em> পর্যন্ত।',
      m3Label: 'Stable Night',
      m3Text: 'প্রবন্ধ, লেখালেখির নোট এবং বিশ্বজুড়ে পাঠকদের জন্য এক ধীরস্থির ঘর হিসেবে stablenight.com-এর যাত্রা শুরু।',
      m4Label: 'সামনের দিন',
      m4Text: 'নীরব প্রহরে খসড়া লেখা চালিয়ে যাওয়া, প্রবন্ধ ভাগ করে নেওয়া এবং মৌলিক কথাসাহিত্যের দিকে ধৈর্য নিয়ে এগিয়ে চলা।',
      pressEyebrow: 'বিশ্বাস',
      pressTitle: 'যে কথাগুলো কাছে রাখি',
      q1: '“বিস্তৃতভাবে পড়ো, কী মনে থেকে যায় তা লক্ষ করো, এবং প্রস্তুত হওয়ার আগে কোনো পাতা তাড়াহুড়ো করে শেষ কোরো না।”',
      q1Cite: '— নোটবুকের পাতা',
      q2: '“একটি ওয়েবসাইট যেন ভিড়ের টাইমলাইন নয়, একটি শান্ত পড়ার টেবিলের মতো অনুভূত হয়।”',
      q2Cite: '— Stable Night প্রসঙ্গে',
      q3: '“প্রতিটি সম্পূর্ণ গল্পের শুরু হয় মধ্যরাতের পর জেগে থাকা জেদি কৌতূহল থেকে।”',
      q3Cite: '— লেখালেখির নোট',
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
            'শুরুটা উৎসবের মতো, শেষটা স্বস্তির। কিন্তু মাঝের অংশেই বোঝা যায় আপনার কাছে সত্যিই একটি গল্প আছে কি না।',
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
            'কখনো কখনো আপনি গল্প বেছে নেন না — অপ্রত্যাশিত এক পুরনো বইয়ের দোকানে সেটিই আপনাকে খুঁজে নেয়।',
        },
        'drafting-in-the-dark': {
          title: 'অন্ধকারে খসড়া লেখা',
          readTime: '৭ মিনিট',
          excerpt:
            'খসড়া শেষ না হওয়া পর্যন্ত সেটি আসলে কী নিয়ে—তা না জানার পক্ষে একটি বাস্তব যুক্তি।',
        },
        'letters-to-a-younger-self': {
          title: 'তরুণ বয়সের আমাকে লেখা চিঠি',
          readTime: '৩ মিনিট',
          excerpt:
            'ধৈর্য, নোটবুক এবং শুরু করা কাজ শেষ করার বিষয়ে আগে জানলে ভালো হতো এমন তিনটি কথা।',
        },
      },
    },
    contactPage: {
      eyebrow: 'যোগাযোগ',
      title: 'যোগাযোগ করুন',
      lede: 'পাঠকের মন্তব্য, বইয়ের পরামর্শ বা যেকোনো সহযোগিতার জন্য নিচের ফর্মটি সরাসরি Stable Night-এর কাছে পৌঁছাবে।',
      name: 'নাম',
      email: 'ইমেইল',
      subject: 'বিষয়',
      message: 'বার্তা',
      send: 'বার্তা পাঠান',
      general: 'সাধারণ জিজ্ঞাসা',
      rights: 'নোট ও পরামর্শ',
      agent: 'লেখার ডেস্ক',
      deskValue: 'প্রবন্ধ, নোট ও প্রাথমিক খসড়া',
      based: 'নীরব প্রহর',
      location: 'মধ্যরাতের পর',
    },
    notFound: {
      title: 'এই পৃষ্ঠাটি হারিয়ে গেছে।',
      body: 'সবচেয়ে শান্ত পাতাটিও মাঝে মাঝে পথ হারায়। গল্পটি পড়তে হোম পেজে ফিরে যান অথবা জার্নাল ঘুরে দেখুন।',
      cta: 'হোমে ফিরে যান',
    },
  },

  ja: {
    skip: '本文へ移動',
    nav: { home: 'ホーム', books: '読書棚', about: 'プロフィール', journal: 'ジャーナル', contact: 'お問い合わせ' },
    langLabel: '言語を選択',
    menuLabel: 'メニュー',
    footer: {
      tag: '物語の書き手・エッセイスト。ときどき手紙を書く人。',
      explore: 'ページ',
      newsletter: '新しい言葉が届いたときにお手紙を。',
      subscribe: '登録する',
      elsewhere: 'その他のプラットフォーム',
      rights: 'Stable Night. All rights reserved.',
      built: '丁寧に作られました。',
    },
    form: {
      invalidEmail: '有効なメールアドレスを入力してください。',
      missingRequired: '必須項目をすべて入力してください。',
      sending: '送信中…',
      contactSent: 'ありがとうございます。メッセージが送信されました。',
      contactError: '送信できませんでした。もう一度お試しいただくか、tales@stablenight.com までご連絡ください。',
      sent: 'ありがとうございます。メッセージは送信されました。（静的デモです）',
    },
    home: {
      eyebrow: 'ストーリーテラー・エッセイスト',
      title: '物語が静かに根を下ろす、夜の時間。',
      ledeHtml:
        '人々が <em>stablenight.com</em> を訪れるのは、この名前の奥にいる人物を知るため。ここはStable Nightの開かれたノートブック——彼自身の物語、エッセイ、そして深夜に育ちつつある創作の記録です。',
      ctaStory: '彼の物語を読む',
      ctaAbout: 'Stable Nightについて',
      quote: '「長く残る物語はすべて、最初のページが綴じられるずっと前から始まっている。」',
      quoteCite: '— Stable Night',
      storyEyebrow: '物語の背景',
      storyHeading: 'Stable Nightとは何者か、なぜこの場所があるのか。',
      storyCaption:
        '4つの章をスクロールしながら、この名前に込められた意味と、ウェブサイト全体を流れる物語をたどってみてください。',
      ch1Nav: 'この場所がある理由',
      ch2Nav: '名前の由来',
      ch3Nav: 'このページの中身',
      ch4Nav: 'これからの道',
      ch1Kicker: '原点',
      ch1Title: '喧騒の外に建てた小さな部屋',
      ch1P1: 'インターネットのほとんどの場所は、速さのために作られています——即座の反応、消えていくタイムライン、朝には忘れられる言葉。Stable Nightはその逆の歩幅のために作られました。急かされずに言葉が呼吸できる、開かれたウェブ上の静かな部屋です。',
      ch1P2: '誰かがブラウザに stablenight.com と打ち込むとき、求めているのは売り込みではなく、この名前の向こうにいる人の姿。彼が何者で、何を大切にし、なぜ何度でも白いページに戻るのかという素直な記録です。',
      ch2Kicker: '名前について',
      ch2Title: 'なぜ「Stable Night」なのか',
      ch2P1: '書き手には誰しも、周囲の雑音がふっと消える時間帯があります。彼にとってそれは深夜——会話が静まり、画面の光が落ち、誰のためでもなく心が動き始める時間です。',
      ch2P2: '「Stable Night」という名前は、その落ち着いた暗闇への敬意です。孤独でも寂しさでもなく、揺るがない静けさ。散らばっていた問いや好奇心が落ち着き、確かな文章へと変わっていく時間そのものです。',
      ch3Kicker: 'ウェブサイト',
      ch3Title: 'ここに綴られているもの',
      ch3P1Html:
        'このサイトは、いま進行中の創作の日々をひとつに束ねています。<a href="./journal.html">ジャーナル</a>では、忍耐や下書き、物語がどう組み立てられるかを綴ったエッセイを。<a href="./about.html">プロフィール</a>では、これまでの歩みと信条をたどれます。',
      ch3P2Html:
        'どのページも心地よく過ごせるよう、7つの言語に対応し、昼の柔らかな光にも深夜の読書にも合う明暗モードを備え、<a href="./contact.html">お問い合わせ</a>から直接言葉を交わせるようになっています。',
      ch4Kicker: 'これから',
      ch4Title: 'まだ途中の物語',
      ch4P1: 'Stable Nightの創作の旅は、まだ始まったばかりです。すべてが完璧に仕上がるまで閉じた扉の奥に隠しておくのではなく、言葉が育っていく途中から灯りをともし続けます——メモひとつ、エッセイひとつ、場面ひとつずつ。',
      ch4P2: '好奇心からでも、他のプラットフォームのリンクからでも、ただ数分静かに読むためでも、ここへようこそ。',
      storyCtaJournal: 'ジャーナルを読む',
      storyCtaContact: 'メッセージを送る',
      journalEyebrow: 'ジャーナルより',
      journalTitle: '創作と暮らしの覚え書き',
      allEntries: 'すべての記事',
      aboutEyebrow: '机の向こう側',
      aboutP1Html:
        'Stable Nightは、深夜のノートブック、誠実な下書き、そして日常への細やかな眼差しから良い物語はゆっくり育つと信じる書き手であり、忍耐強い読者です。',
      aboutP2Html:
        'このウェブサイトには、創作についての継続的な覚え書きと、彼が書き始めた物語、そして新しい章が形になるのを共に見守るための開かれた扉があります。',
      readBio: '物語の全文を読む',
    },
    booksPage: {
      eyebrow: '読書棚',
      title: 'これまで読んだ本',
      lede: 'まだ自分自身の本は書いていません——そのためこの棚には、物語の語り方に影響を与えた小説やウェブ小説を、著者情報と読書ノートとともに並べています。',
      allEyebrow: '蔵書',
      allTitle: '小説 & ウェブ小説',
      empty: '該当する作品がありません。',
      featured: '注目の一冊',
      byPrefix: '著:',
      authorLabel: '著者',
      published: '初版年',
      genre: 'ジャンル',
      lengthLabel: 'ボリューム',
      filters: { all: 'すべて', novel: '小説', webnovel: 'ウェブ小説' },
      genres: {
        'Philosophical Fiction': '哲学小説',
        'Dark Fantasy': 'ダークファンタジー',
        'Steampunk Mystery': 'スチームパンク・ミステリー',
        'Literary Fiction': '純文学',
      },
      lengths: {
        '208 pages': '208ページ',
        'Ongoing serial': '連載中',
        '1,432 chapters': '全1,432話',
        '273 pages': '273ページ',
      },
      statuses: {
        Completed: '読了',
        'Currently reading': '読書中',
      },
      blurbs: {
        'the-alchemist':
          '繰り返す夢に導かれ、アンダルシアの羊飼いサンティアゴがスペインからエジプトの砂漠へと旅立ち、前兆の読み方と心の声に耳を澄ませることを学んでいく。',
        'shadow-slave':
          '荒廃した世界の辺境で育ったサニーが、危うい「影」の能力に目覚め、悪夢の試練を機転と意志で切り抜けていく物語。',
        'lord-of-mysteries':
          '蒸気と霧、そして隠された超越者の道が存在するヴィクトリア朝風の世界で目覚めた周明瑞が、クライン・モレッティとして灰色の霧の上で秘密の集会を主宰する。',
        'normal-people':
          'スライゴーの海辺からダブリンのトリニティ・カレッジへと、近づいては離れるコネルとマリアン——階級、沈黙、そして二人が互いを変えていく静かな軌跡。',
      },
      notes: {
        'the-alchemist':
          '未知へと踏み出すこと自体が、旅の終わりに待つどんな宝物よりも深く旅人を変えるという静かな気づき。',
        'shadow-slave':
          '息詰まるサバイバルの緊張感と重厚な設定、鋭いテンポ、そして忘れがたい人間味ある主人公。',
        'lord-of-mysteries':
          'すべての魔薬の調合式やタロットの偽名、歴史の手がかりが見事にかみ合う圧巻の世界構築。',
        'normal-people':
          '大人になっていく二人の間で言葉にされなかったすべてを捉える、抑制の効いた会話。',
      },
    },
    aboutPage: {
      eyebrow: 'プロフィール',
      lede: 'ストーリーテラー、エッセイスト、そして忍耐強い読者。創作ノートや思索、最初の物語へ向かう道のりを綴るウェブ上の静かな場所。',
      p1: 'Stable Nightは深夜のノートから始まりました——日付が変わって日々の雑音が静まり、まだ形にならない思いがようやく言葉になるまで落ち着いてくれる時間です。',
      p2Html:
        'まだ自身の著書は出版していません。その代わりこのサイトは、そこへ向かう正直な記録です。物語の仕組みを考える<a href="./journal.html">ジャーナル</a>のエッセイ、これまでに読んだ<a href="./books.html">読書棚</a>の作品、そして形を探し続ける断片が集まっています。',
      p3: '静かな純文学でも壮大な連載小説でも、創作に惹かれる理由は「忍耐」にあります——重みを獲得していく世界と、読み終えたあとも心に残る登場人物たち。',
      p4Html:
        'おすすめの本を共有したり、感想を届けたり、ちょっとした挨拶を送りたいときは、<a href="./contact.html">お問い合わせページ</a>から直接ご連絡ください。',
      timelineEyebrow: '歩み',
      timelineTitle: 'これまでの物語',
      m1Label: '深夜の始まり',
      m1Text: '深夜のノートに言葉の断片や登場人物のスケッチ、大切にしたい問いを書き溜め始める。',
      m2Label: '深い読書',
      m2TextHtml:
        'パウロ・コエーリョやサリー・ルーニーから『<em>Shadow Slave</em>』『<em>Lord of Mysteries</em>』まで、多様な物語作法に触れる。',
      m3Label: 'Stable Night',
      m3Text: 'エッセイや創作ノートを急がず届ける開かれた居場所として stablenight.com を開設。',
      m4Label: 'これから',
      m4Text: '静かな時間に下書きを重ね、エッセイを共有しながらオリジナル作品の完成へと歩み続けている。',
      pressEyebrow: '信条',
      pressTitle: '大切にしている言葉',
      q1: '「広く読み、何が残るかを見つめ、熟す前にページを急がないこと。」',
      q1Cite: '— ノートより',
      q2: '「ウェブサイトは騒がしいタイムラインではなく、静かな机のようであるべきだ。」',
      q2Cite: '— Stable Nightについて',
      q3: '「完成する物語はすべて、深夜のしぶとい好奇心から始まる。」',
      q3Cite: '— 創作メモ',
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
            '書き出しは祝祭で、結末は安堵。本当に物語になるかどうかが試されるのは中盤だ。',
        },
        'notes-from-a-residency': {
          title: '滞在制作のノート',
          readTime: '4分',
          excerpt:
            '6週間、机ひとつ、インターネットなし。本当に変わったことと、次回変えたいこと。',
        },
        'reading-like-a-writer': {
          title: '書き手のように読む',
          readTime: '5分',
          excerpt:
            '書き始めると、もう以前と同じようには読めなくなる。それを呪いではなく贈り物にする方法。',
        },
        'the-book-that-found-me': {
          title: '私を見つけた本',
          readTime: '4分',
          excerpt:
            '心に残る物語は自分で選ぶだけではない——思いがけない古書店で、向こうから見つけてくれることもある。',
        },
        'drafting-in-the-dark': {
          title: '暗闇の中で下書きする',
          readTime: '7分',
          excerpt:
            '書き終えるまで自分の下書きが何についての物語か知らなくてよい、という実践的な提案。',
        },
        'letters-to-a-younger-self': {
          title: '若い頃の自分への手紙',
          readTime: '3分',
          excerpt:
            '忍耐とノート、そして始めたことをやり遂げることについて、もっと早く知りたかった3つのこと。',
        },
      },
    },
    contactPage: {
      eyebrow: 'お問い合わせ',
      title: 'ご連絡',
      lede: '読後のご感想、おすすめの本、コラボレーションのご相談など、以下のフォームよりStable Nightへ直接お送りいただけます。',
      name: 'お名前',
      email: 'メールアドレス',
      subject: '件名',
      message: 'メッセージ',
      send: '送信する',
      general: '一般的なお問い合わせ',
      rights: 'ご感想・おすすめの本',
      agent: '執筆机より',
      deskValue: 'エッセイ、創作メモ、初期稿',
      based: '静かな時間',
      location: '深夜過ぎ',
    },
    notFound: {
      title: 'このページは迷子になりました。',
      body: 'どんなに静かなページも、ときには道に迷うもの。ホームに戻って物語を読むか、ジャーナルをご覧ください。',
      cta: 'ホームへ戻る',
    },
  },

  fr: {
    skip: 'Aller au contenu',
    nav: { home: 'Accueil', books: 'Livres', about: 'À propos', journal: 'Journal', contact: 'Contact' },
    langLabel: 'Choisir la langue',
    menuLabel: 'Menu',
    footer: {
      tag: 'Conteur. Essayiste. Épistolier occasionnel.',
      explore: 'Explorer',
      newsletter: 'Une lettre lorsque paraît quelque chose de nouveau.',
      subscribe: 'S’abonner',
      elsewhere: 'Ailleurs en ligne',
      rights: 'Stable Night. Tous droits réservés.',
      built: 'Conçu avec soin.',
    },
    form: {
      invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
      missingRequired: 'Veuillez remplir tous les champs obligatoires.',
      sending: 'Envoi en cours…',
      contactSent: 'Merci — votre message a bien été envoyé.',
      contactError: 'Une erreur est survenue. Veuillez réessayer ou écrire à tales@stablenight.com.',
      sent: 'Merci — votre message est en route. (Démo statique.)',
    },
    home: {
      eyebrow: 'Conteur & Essayiste',
      title: 'Les heures calmes où une histoire apprend à rester.',
      ledeHtml:
        'On arrive sur <em>stablenight.com</em> pour découvrir la personne derrière le nom. Ce site est le carnet ouvert de Stable Night — un lieu paisible pour son parcours, ses essais et son écriture après minuit.',
      ctaStory: 'Lire son histoire',
      ctaAbout: 'À propos de Stable Night',
      quote: '« Toute histoire durable commence bien avant que sa première page ne soit reliée. »',
      quoteCite: '— Stable Night',
      storyEyebrow: 'L’histoire',
      storyHeading: 'Qui est Stable Night, et pourquoi cet endroit existe.',
      storyCaption:
        'Parcourez quatre chapitres pour découvrir l’auteur derrière le pseudonyme, l’origine du nom et ce qui vit sur ces pages.',
      ch1Nav: 'Pourquoi ce lieu existe',
      ch2Nav: 'Derrière le nom',
      ch3Nav: 'Dans ces pages',
      ch4Nav: 'La suite du chemin',
      ch1Kicker: 'Origine',
      ch1Title: 'Une maison bâtie hors du vacarme',
      ch1P1: 'Presque tout sur internet est pensé pour la vitesse — réactions immédiates, fils éphémères et pensées oubliées avant le matin. Stable Night avance à contre-courant : un espace sobre sur le web ouvert où les mots peuvent respirer sans hâte.',
      ch1P2: 'Quand quelqu’un tape stablenight.com, il cherche d’abord à comprendre qui se cache derrière ce nom — pas une vitrine commerciale, mais le récit sincère d’un cheminement vers l’écriture.',
      ch2Kicker: 'Le Nom',
      ch2Title: 'Pourquoi « Stable Night »',
      ch2P1: 'Chaque écrivain connaît l’heure où le brouhaha retombe enfin. Pour lui, cette heure vient tard dans la nuit — quand les conversations s’éteignent et que l’esprit cesse de jouer un rôle.',
      ch2P2: '« Stable Night » rend hommage à cette obscurité apaisée : ni triste ni solitaire, mais lucide et constante. C’est l’intervalle où les idées dispersées s’apaisent assez longtemps pour devenir de vraies phrases.',
      ch3Kicker: 'Le Site',
      ch3Title: 'Ce qui habite cet espace',
      ch3P1Html:
        'Ce site rassemble les fils d’une vie créative en devenir. Dans le <a href="./journal.html">Journal</a>, vous trouverez des essais sur la patience et les brouillons. Sur la page <a href="./about.html">À propos</a>, vous découvrirez les étapes qui façonnent sa voix.',
      ch3P2Html:
        'Chaque page est pensée pour le confort de lecture — disponible en sept langues, adaptée au jour comme à la nuit, et reliée à la page <a href="./contact.html">Contact</a> pour de vrais échanges.',
      ch4Kicker: 'Perspective',
      ch4Title: 'Toujours en devenir',
      ch4P1: 'Stable Night est encore au début de son parcours d’écriture. Plutôt que d’attendre que tout soit achevé derrière des portes closes, ce site garde la lumière allumée pendant que l’œuvre grandit.',
      ch4P2: 'Que vous soyez venu par curiosité, depuis un autre réseau ou simplement pour quelques minutes de lecture calme, vous êtes ici chez vous.',
      storyCtaJournal: 'Explorer le journal',
      storyCtaContact: 'Écrire un mot',
      journalEyebrow: 'Du journal',
      journalTitle: 'Notes sur le métier et la vie',
      allEntries: 'Tous les textes',
      aboutEyebrow: 'À la table d’écriture',
      aboutP1Html:
        'Stable Night est un conteur, essayiste et lecteur attentif qui croit que les œuvres solides mûrissent lentement, au fil des carnets nocturnes et des brouillons sincères.',
      aboutP2Html:
        'Ce site réunit ses notes sur l’écriture, le récit de ses débuts et une invitation ouverte à suivre la suite du chemin.',
      readBio: 'Lire toute l’histoire',
    },
    booksPage: {
      eyebrow: 'Bibliothèque',
      title: 'Livres que j’ai lus',
      lede: 'Je n’ai pas encore écrit de livre moi-même — cette étagère rassemble donc les romans et webnovels qui ont façonné mon regard sur le récit, avec leurs auteurs et notes de lecture.',
      allEyebrow: 'L’étagère',
      allTitle: 'Romans & webnovels',
      empty: 'Aucun livre ne correspond à ce filtre.',
      featured: 'Lecture marquante',
      byPrefix: 'par',
      authorLabel: 'Auteur',
      published: 'Première parution',
      genre: 'Genre',
      lengthLabel: 'Format',
      filters: { all: 'Tous', novel: 'Romans', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Fiction philosophique',
        'Dark Fantasy': 'Dark Fantasy',
        'Steampunk Mystery': 'Mystère steampunk',
        'Literary Fiction': 'Fiction littéraire',
      },
      lengths: {
        '208 pages': '208 pages',
        'Ongoing serial': 'Série en cours',
        '1,432 chapters': '1 432 chapitres',
        '273 pages': '273 pages',
      },
      statuses: {
        Completed: 'Terminé',
        'Currently reading': 'Lecture en cours',
      },
      blurbs: {
        'the-alchemist':
          'Un jeune berger andalou nommé Santiago quitte l’Espagne pour le désert égyptien après un rêve récurrent, apprenant à lire les signes et à écouter son cœur.',
        'shadow-slave':
          'Élevé dans les marges sombres d’un monde brisé, Sunny éveille un Aspect d’ombre périlleux et doit déjouer les épreuves mortelles du Sort de Cauchemar.',
        'lord-of-mysteries':
          'Éveillé dans un monde victorien de vapeur, de brume et de voies secrètes, Zhou Mingrui entre dans la vie de Klein Moretti et préside des réunions occultes au-dessus du Brouillard Gris.',
        'normal-people':
          'Connell et Marianne se rapprochent et s’éloignent de la côte de Sligo à Trinity College Dublin, entre classe sociale, silence et transformation intime.',
      },
      notes: {
        'the-alchemist':
          'Un rappel discret que partir vers l’inconnu transforme le voyageur bien plus que n’importe quel trésor à l’arrivée.',
        'shadow-slave':
          'Une tension de survie implacable portée par un univers riche, un rythme vif et un protagoniste faillible inoubliable.',
        'lord-of-mysteries':
          'Une leçon magistrale de construction d’univers où chaque formule, pseudonyme du tarot et indice historique s’emboîte.',
        'normal-people':
          'Des dialogues retenus qui saisissent tout ce qui reste inexprimé entre deux êtres qui grandissent.',
      },
    },
    aboutPage: {
      eyebrow: 'À propos',
      lede: 'Conteur, essayiste et lecteur patient. Un espace calme sur le web pour des notes d’écriture et le chemin vers un premier livre.',
      p1: 'Stable Night est né dans des carnets nocturnes — ces heures après minuit où le bruit retombe et où les pensées trouvent enfin assez de calme pour devenir des phrases.',
      p2Html:
        'Je n’ai pas encore publié de livre. Ce site est plutôt le journal sincère du chemin : des essais dans le <a href="./journal.html">Journal</a>, les lectures de ma <a href="./books.html">bibliothèque</a> et des idées qui prennent forme.',
      p3: 'Qu’il s’agisse de fiction littéraire ou de grandes fresques sérielles, ce qui m’attire dans l’écriture est la patience : des mondes qui méritent leur poids et des personnages qui restent.',
      p4Html:
        'Pour échanger des lectures ou simplement dire bonjour, écrivez-moi directement via la <a href="./contact.html">page contact</a>.',
      timelineEyebrow: 'Repères',
      timelineTitle: 'Le chemin parcouru',
      m1Label: 'Premières heures',
      m1Text: 'Premiers carnets nocturnes remplis de fragments, d’esquisses de personnages et de questions.',
      m2Label: 'Lectures fondatrices',
      m2TextHtml:
        'Exploration de traditions variées — de Paulo Coelho et Sally Rooney à <em>Shadow Slave</em> et <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Lancement de stablenight.com comme refuge calme pour les essais, les notes et les lecteurs.',
      m4Label: 'À venir',
      m4Text: 'Poursuite de l’écriture dans le calme nocturne, en préparant patiemment des récits originaux.',
      pressEyebrow: 'Convictions',
      pressTitle: 'Ce que je garde près de moi',
      q1: '« Lire largement, noter ce qui demeure, et ne jamais presser une page avant qu’elle ne soit prête. »',
      q1Cite: '— Carnet de notes',
      q2: '« Un site web devrait ressembler à un bureau calme, pas à un fil surchargé. »',
      q2Cite: '— À propos de Stable Night',
      q3: '« Chaque histoire achevée commence par une curiosité obstinée après minuit. »',
      q3Cite: '— Note d’écriture',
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
          title: 'Écrire le milieu d’un récit',
          readTime: '6 min',
          excerpt:
            'Les débuts sont une fête. Les fins, un soulagement. C’est au milieu que l’on découvre si l’on tient vraiment une histoire.',
        },
        'notes-from-a-residency': {
          title: 'Notes d’une résidence',
          readTime: '4 min',
          excerpt:
            'Six semaines, un bureau, sans internet. Ce qui a vraiment changé, et ce que je ferais autrement.',
        },
        'reading-like-a-writer': {
          title: 'Lire en écrivain',
          readTime: '5 min',
          excerpt:
            'On ne lit plus jamais de la même façon dès qu’on commence à écrire. Voici comment en faire un don.',
        },
        'the-book-that-found-me': {
          title: 'Le livre qui m’a trouvé',
          readTime: '4 min',
          excerpt:
            'Parfois on ne choisit pas l’histoire qui reste avec soi — elle nous trouve chez un bouquiniste quand on s’y attend le moins.',
        },
        'drafting-in-the-dark': {
          title: 'Écrire dans l’obscurité',
          readTime: '7 min',
          excerpt:
            'Un plaidoyer pratique pour ne pas savoir de quoi parle son brouillon avant de l’avoir achevé.',
        },
        'letters-to-a-younger-self': {
          title: 'Lettres à moi-même plus jeune',
          readTime: '3 min',
          excerpt:
            'Trois choses que j’aurais aimé savoir plus tôt sur la patience, les carnets et l’art d’achever.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Prendre contact',
      lede: 'Pour les mots de lecteurs, recommandations ou collaborations — ce formulaire s’adresse directement à Stable Night.',
      name: 'Nom',
      email: 'E-mail',
      subject: 'Objet',
      message: 'Message',
      send: 'Envoyer le message',
      general: 'Demandes générales',
      rights: 'Notes & recommandations',
      agent: 'Bureau d’écriture',
      deskValue: 'Essais, notes & premiers jets',
      based: 'Heures calmes',
      location: 'Après minuit',
    },
    notFound: {
      title: 'Cette page s’est égarée.',
      body: 'Même les pages les plus calmes s’égarent parfois. Revenez à l’accueil pour lire l’histoire ou explorez le journal.',
      cta: 'Retour à l’accueil',
    },
  },

  de: {
    skip: 'Zum Inhalt springen',
    nav: { home: 'Start', books: 'Bücher', about: 'Über', journal: 'Journal', contact: 'Kontakt' },
    langLabel: 'Sprache wählen',
    menuLabel: 'Menü',
    footer: {
      tag: 'Erzähler. Essayist. Gelegentlicher Briefeschreiber.',
      explore: 'Entdecken',
      newsletter: 'Ein Brief, sobald etwas Neues erscheint.',
      subscribe: 'Abonnieren',
      elsewhere: 'Weitere Plattformen',
      rights: 'Stable Night. Alle Rechte vorbehalten.',
      built: 'Mit Sorgfalt gestaltet.',
    },
    form: {
      invalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      missingRequired: 'Bitte fülle alle Pflichtfelder aus.',
      sending: 'Nachricht wird gesendet…',
      contactSent: 'Vielen Dank — deine Nachricht wurde gesendet.',
      contactError: 'Etwas ist schiefgelaufen. Bitte versuche es erneut oder schreibe an tales@stablenight.com.',
      sent: 'Vielen Dank — deine Nachricht ist unterwegs. (Statische Demo.)',
    },
    home: {
      eyebrow: 'Erzähler & Essayist',
      title: 'Die stillen Stunden, in denen eine Geschichte zu bleiben lernt.',
      ledeHtml:
        'Menschen besuchen <em>stablenight.com</em>, um den Menschen hinter dem Namen kennenzulernen. Diese Website ist das offene Notizbuch von Stable Night — ein ruhiger Ort für seine Geschichte, seine Essays und das Handwerk nach Mitternacht.',
      ctaStory: 'Seine Geschichte lesen',
      ctaAbout: 'Über Stable Night',
      quote: '„Jede bleibende Geschichte beginnt lange bevor ihre erste Seite gebunden wird.“',
      quoteCite: '— Stable Night',
      storyEyebrow: 'Die Geschichte',
      storyHeading: 'Wer Stable Night ist und warum es diesen Ort gibt.',
      storyCaption:
        'Scrolle durch vier Kapitel, um den Menschen hinter dem Namen, den Ursprung von Stable Night und den Geist dieser Seiten kennenzulernen.',
      ch1Nav: 'Warum es diesen Ort gibt',
      ch2Nav: 'Hinter dem Namen',
      ch3Nav: 'In diesen Seiten',
      ch4Nav: 'Der Weg voraus',
      ch1Kicker: 'Ursprung',
      ch1Title: 'Ein Zuhause abseits des Lärms',
      ch1P1: 'Das meiste im Netz ist auf Tempo gebaut — schnelle Reaktionen, flüchtige Feeds und Gedanken, die bis zum Morgen vergessen sind. Stable Night geht bewusst das Gegentempo: ein ruhiger Raum im offenen Web, in dem Sätze atmen dürfen.',
      ch1P2: 'Wer stablenight.com eingibt, sucht den Menschen hinter dem Namen — kein Schaufenster, sondern eine ehrliche Erzählung darüber, wer er ist, woran ihm liegt und warum er immer wieder zur leeren Seite zurückkehrt.',
      ch2Kicker: 'Der Name',
      ch2Title: 'Warum „Stable Night“',
      ch2P1: 'Jeder Schreibende kennt die Stunde, in der das Grundrauschen des Tages endlich abebbt. Für ihn beginnt sie spät in der Nacht — wenn Gespräche verstummen und der Geist niemandem mehr etwas vorspielen muss.',
      ch2P2: '„Stable Night“ ist eine Hommage an diese ruhige Dunkelheit: nicht einsam, sondern klar und geerdet. Die Stunden, in denen lose Fragen lang genug stillhalten, um zu echten Sätzen zu werden.',
      ch3Kicker: 'Die Website',
      ch3Title: 'Was in diesem Raum lebt',
      ch3P1Html:
        'Diese Seite verbindet die Fäden eines wachsenden Schreiballtags. Im <a href="./journal.html">Journal</a> findest du Essays über Geduld und Entwürfe; auf der <a href="./about.html">Über</a>-Seite Stationen und Überzeugungen.',
      ch3P2Html:
        'Jede Seite lädt zum ruhigen Verweilen ein — in sieben Sprachen, im hellen wie im dunklen Lesemodus und mit einem direkten Draht über <a href="./contact.html">Kontakt</a>.',
      ch4Kicker: 'Ausblick',
      ch4Title: 'Noch im Entstehen',
      ch4P1: 'Stable Night steht noch am Anfang seines größeren Schreibwegs. Statt hinter verschlossenen Türen auf Perfektion zu warten, lässt diese Website das Licht brennen, während das Werk wächst.',
      ch4P2: 'Ob du aus Neugier hergefunden hast, über eine andere Plattform oder einfach für ein paar ruhige Minuten Lektüre — willkommen hier.',
      storyCtaJournal: 'Journal entdecken',
      storyCtaContact: 'Nachricht schreiben',
      journalEyebrow: 'Aus dem Journal',
      journalTitle: 'Notizen zu Handwerk & Leben',
      allEntries: 'Alle Einträge',
      aboutEyebrow: 'Am Schreibtisch',
      aboutP1Html:
        'Stable Night ist Erzähler, Essayist und geduldiger Leser, der glaubt, dass gute Arbeit langsam wächst — in späten Notizbüchern und ehrlichen Entwürfen.',
      aboutP2Html:
        'Diese Website versammelt seine Notizen zum Schreiben, die Geschichte seiner Anfänge und eine offene Einladung, den Weg weiter zu begleiten.',
      readBio: 'Die ganze Geschichte lesen',
    },
    booksPage: {
      eyebrow: 'Leseregal',
      title: 'Bücher, die ich gelesen habe',
      lede: 'Ich habe noch kein eigenes Buch geschrieben — deshalb sammelt dieses Regal die Romane und Webnovels, die mein Verständnis von Geschichten geprägt haben, samt Autoren und Lesenotizen.',
      allEyebrow: 'Das Regal',
      allTitle: 'Romane & Webnovels',
      empty: 'Keine Bücher passen zu diesem Filter.',
      featured: 'Besondere Lektüre',
      byPrefix: 'von',
      authorLabel: 'Autor',
      published: 'Erstveröffentlichung',
      genre: 'Genre',
      lengthLabel: 'Umfang',
      filters: { all: 'Alle', novel: 'Romane', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Philosophische Fiktion',
        'Dark Fantasy': 'Dark Fantasy',
        'Steampunk Mystery': 'Steampunk-Mystery',
        'Literary Fiction': 'Literarische Fiktion',
      },
      lengths: {
        '208 pages': '208 Seiten',
        'Ongoing serial': 'Laufende Serie',
        '1,432 chapters': '1.432 Kapitel',
        '273 pages': '273 Seiten',
      },
      statuses: {
        Completed: 'Abgeschlossen',
        'Currently reading': 'Lese ich gerade',
      },
      blurbs: {
        'the-alchemist':
          'Ein andalusischer Hirte namens Santiago reist nach einem wiederkehrenden Traum von Spanien in die ägyptische Wüste und lernt, Zeichen zu lesen und seinem Herzen zu folgen.',
        'shadow-slave':
          'Aufgewachsen am düsteren Rand einer zerbrochenen Welt erweckt Sunny einen tückischen Schatten-Aspekt und muss die tödlichen Prüfungen des Nightmare Spell überlisten.',
        'lord-of-mysteries':
          'In einer viktorianischen Welt voller Dampf, Nebel und verborgener Beyonder-Pfade schlüpft Zhou Mingrui in Klein Morettis Leben und leitet geheime Treffen über dem Grauen Nebel.',
        'normal-people':
          'Connell und Marianne finden zueinander und verlieren sich immer wieder zwischen der Küste Sligos und dem Trinity College in Dublin.',
      },
      notes: {
        'the-alchemist':
          'Eine stille Erinnerung daran, dass der Aufbruch ins Ungewisse den Reisenden stärker verändert als jeder Schatz am Ziel.',
        'shadow-slave':
          'Unerbittliche Überlebensspannung, dichtes Worldbuilding und ein unvergesslicher, gebrochener Protagonist.',
        'lord-of-mysteries':
          'Meisterhaftes Worldbuilding, bei dem jede Trankformel, jedes Tarot-Pseudonym und jeder historische Hinweis ineinandergreift.',
        'normal-people':
          'Zurückhaltende Dialoge, die alles einfangen, was zwischen zwei Menschen ungesagt bleibt.',
      },
    },
    aboutPage: {
      eyebrow: 'Über',
      lede: 'Erzähler, Essayist und geduldiger Leser. Ein ruhiger Ort im Web für Schreibnotizen, Gedanken und den Weg zum ersten Buch.',
      p1: 'Stable Night begann in nächtlichen Notizbüchern — in jenen Stunden nach Mitternacht, wenn der Alltag verstummt und halbe Gedanken endlich stillhalten, um zu Sätzen zu werden.',
      p2Html:
        'Ich habe noch kein eigenes Buch veröffentlicht. Stattdessen ist diese Website ein ehrliches Protokoll auf dem Weg dorthin: Essays im <a href="./journal.html">Journal</a>, gelesene Werke im <a href="./books.html">Leseregal</a> und wachsende Ideen.',
      p3: 'Ob leise literarische Prosa oder weitläufige Webnovels — was mich am Schreiben anzieht, ist Geduld: Welten mit Gewicht und Figuren, die bleiben.',
      p4Html:
        'Wenn du Leseempfehlungen teilen oder einfach Hallo sagen möchtest, erreichst du mich direkt über die <a href="./contact.html">Kontaktseite</a>.',
      timelineEyebrow: 'Stationen',
      timelineTitle: 'Die Geschichte bisher',
      m1Label: 'Späte Stunden',
      m1Text: 'Erste nächtliche Notizbücher mit Fragmenten, Figurenskizzen und Fragen.',
      m2Label: 'Tiefes Lesen',
      m2TextHtml:
        'Erkundete unterschiedliche Erzähltraditionen — von Paulo Coelho und Sally Rooney bis zu <em>Shadow Slave</em> und <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Gründete stablenight.com als unaufgeregtes Zuhause für Essays, Notizen und Leser weltweit.',
      m4Label: 'Voraus',
      m4Text: 'Schreibt weiter in den stillen Stunden und arbeitet geduldig auf eigene Erzählungen hin.',
      pressEyebrow: 'Überzeugungen',
      pressTitle: 'Sätze, die ich nah bei mir behalte',
      q1: '„Lies weit, merke dir, was bleibt, und dränge keine Seite vor ihrer Zeit.“',
      q1Cite: '— Notizbucheintrag',
      q2: '„Eine Website sollte sich anfühlen wie ein ruhiger Schreibtisch, nicht wie ein lauter Feed.“',
      q2Cite: '— Über Stable Night',
      q3: '„Jede fertige Geschichte beginnt mit hartnäckiger Neugier nach Mitternacht.“',
      q3Cite: '— Arbeitsnotiz',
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
            'Anfänge sind ein Fest. Enden eine Erleichterung. In der Mitte zeigt sich, ob man wirklich eine Geschichte hat.',
        },
        'notes-from-a-residency': {
          title: 'Notizen aus einem Stipendium',
          readTime: '4 Min.',
          excerpt:
            'Sechs Wochen, ein Schreibtisch, kein Internet. Was sich wirklich verändert hat.',
        },
        'reading-like-a-writer': {
          title: 'Lesen wie ein Autor',
          readTime: '5 Min.',
          excerpt:
            'Sobald man schreibt, liest man nicht mehr wie früher. Wie man daraus eine Gabe macht.',
        },
        'the-book-that-found-me': {
          title: 'Das Buch, das mich fand',
          readTime: '4 Min.',
          excerpt:
            'Manchmal wählt man die Geschichte nicht selbst — sie findet einen unerwartet in einem Antiquariat.',
        },
        'drafting-in-the-dark': {
          title: 'Entwerfen im Dunkeln',
          readTime: '7 Min.',
          excerpt:
            'Ein praktisches Plädoyer dafür, seinen Entwurf erst am Ende ganz zu verstehen.',
        },
        'letters-to-a-younger-self': {
          title: 'Briefe an mein jüngeres Ich',
          readTime: '3 Min.',
          excerpt:
            'Drei Dinge über Geduld und Notizbücher, die ich gern früher gewusst hätte.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Kontakt',
      title: 'Kontakt aufnehmen',
      lede: 'Für Nachrichten von Lesern, Buchempfehlungen oder Zusammenarbeit — dieses Formular erreicht Stable Night direkt.',
      name: 'Name',
      email: 'E-Mail',
      subject: 'Betreff',
      message: 'Nachricht',
      send: 'Nachricht senden',
      general: 'Allgemeine Anfragen',
      rights: 'Notizen & Empfehlungen',
      agent: 'Schreibtisch',
      deskValue: 'Essays, Notizen & frühe Entwürfe',
      based: 'Stille Stunden',
      location: 'Nach Mitternacht',
    },
    notFound: {
      title: 'Diese Seite ist verschwunden.',
      body: 'Selbst die ruhigsten Seiten verlaufen sich manchmal. Kehre zur Startseite zurück oder stöbere im Journal.',
      cta: 'Zurück zur Startseite',
    },
  },

  pt: {
    skip: 'Ir para o conteúdo',
    nav: { home: 'Início', books: 'Livros', about: 'Sobre', journal: 'Diário', contact: 'Contacto' },
    langLabel: 'Selecionar idioma',
    menuLabel: 'Menu',
    footer: {
      tag: 'Contador de histórias. Ensaísta. Escritor de cartas ocasionais.',
      explore: 'Explorar',
      newsletter: 'Uma carta sempre que surgir algo novo.',
      subscribe: 'Subscrever',
      elsewhere: 'Noutras plataformas',
      rights: 'Stable Night. Todos os direitos reservados.',
      built: 'Feito com cuidado.',
    },
    form: {
      invalidEmail: 'Por favor, introduza um endereço de e-mail válido.',
      missingRequired: 'Por favor, preencha todos os campos obrigatórios.',
      sending: 'A enviar mensagem…',
      contactSent: 'Obrigado — a sua mensagem foi enviada.',
      contactError: 'Algo correu mal. Tente novamente ou escreva para tales@stablenight.com.',
      sent: 'Obrigado — a sua mensagem está a caminho. (Demonstração estática.)',
    },
    home: {
      eyebrow: 'Narrador & Ensaísta',
      title: 'As horas tranquilas onde uma história aprende a ficar.',
      ledeHtml:
        'As pessoas chegam a <em>stablenight.com</em> para conhecer quem está por trás do nome. Este site é o caderno aberto de Stable Night — um lugar sereno para a sua história, os seus ensaios e o ofício que ganha forma depois da meia-noite.',
      ctaStory: 'Ler a sua história',
      ctaAbout: 'Sobre Stable Night',
      quote: '“Toda história duradoura começa muito antes de a primeira página ser encadernada.”',
      quoteCite: '— Stable Night',
      storyEyebrow: 'A história',
      storyHeading: 'Quem é Stable Night e porque existe este canto.',
      storyCaption:
        'Percorra quatro capítulos para conhecer quem está por trás do nome, a origem de Stable Night e o que habita nestas páginas.',
      ch1Nav: 'Porque existe este lugar',
      ch2Nav: 'Por trás do nome',
      ch3Nav: 'Nestas páginas',
      ch4Nav: 'O caminho à frente',
      ch1Kicker: 'Origem',
      ch1Title: 'Uma casa erguida fora do ruído',
      ch1P1: 'Quase toda a internet foi desenhada para a pressa — reações rápidas, murais passageiros e ideias esquecidas antes da manhã. Stable Night foi construído ao ritmo oposto: uma sala calma na web aberta onde a escrita pode respirar sem urgência.',
      ch1P2: 'Quando alguém escreve stablenight.com no navegador, procura conhecer a pessoa por trás do nome — não uma montra, mas um relato honesto de quem é, do que valoriza e de porque regressa sempre à página em branco.',
      ch2Kicker: 'O Nome',
      ch2Title: 'Porquê “Stable Night”',
      ch2P1: 'Todo escritor tem uma hora em que o ruído do dia finalmente abranda. Para ele, essa hora chega tarde na noite — quando as conversas descansam e a mente deixa de representar para os outros.',
      ch2P2: '“Stable Night” homenageia essa escuridão serena: nem sombria nem solitária, mas firme e límpida. São as horas em que perguntas soltas e curiosidade teimosa assentam até se tornarem frases reais.',
      ch3Kicker: 'O Site',
      ch3Title: 'O que vive dentro deste espaço',
      ch3P1Html:
        'Este site reúne os fios de uma vida criativa em progresso. No <a href="./journal.html">Diário</a> encontrará ensaios sobre paciência e rascunhos. Na página <a href="./about.html">Sobre</a> pode acompanhar os marcos que moldam a sua voz.',
      ch3P2Html:
        'Cada página foi pensada para ser confortável — disponível em sete idiomas, ajustada para leitura diurna ou noturna, e ligada à página <a href="./contact.html">Contacto</a> para conversas reais.',
      ch4Kicker: 'Em frente',
      ch4Title: 'Ainda em construção',
      ch4P1: 'Stable Night está ainda no início da sua jornada maior na escrita. Em vez de esperar até tudo parecer acabado atrás de portas fechadas, este site mantém a luz acesa enquanto o trabalho cresce.',
      ch4P2: 'Quer tenha chegado por curiosidade, por outra plataforma ou apenas para alguns minutos de leitura tranquila, seja bem-vindo.',
      storyCtaJournal: 'Explorar o diário',
      storyCtaContact: 'Escrever uma nota',
      journalEyebrow: 'Do diário',
      journalTitle: 'Notas sobre escrita e vida',
      allEntries: 'Todos os textos',
      aboutEyebrow: 'Atrás da secretária',
      aboutP1Html:
        'Stable Night é narrador, ensaísta e leitor paciente que acredita que o bom trabalho cresce devagar — em cadernos noturnos e rascunhos honestos.',
      aboutP2Html:
        'Este site reúne as suas notas sobre escrita, a história de como começou e um convite aberto para acompanhar novos capítulos.',
      readBio: 'Ler a história completa',
    },
    booksPage: {
      eyebrow: 'Estante de leitura',
      title: 'Livros que li',
      lede: 'Ainda não escrevi nenhum livro meu — por isso esta estante guarda os romances e webnovels que moldaram a minha forma de pensar as histórias, com autores e notas pessoais.',
      allEyebrow: 'A estante',
      allTitle: 'Romances & webnovels',
      empty: 'Nenhum livro corresponde a este filtro.',
      featured: 'Leitura em destaque',
      byPrefix: 'por',
      authorLabel: 'Autor',
      published: 'Primeira edição',
      genre: 'Género',
      lengthLabel: 'Extensão',
      filters: { all: 'Todos', novel: 'Romances', webnovel: 'Webnovels' },
      genres: {
        'Philosophical Fiction': 'Ficção Filosófica',
        'Dark Fantasy': 'Fantasia Sombria',
        'Steampunk Mystery': 'Mistério Steampunk',
        'Literary Fiction': 'Ficção Literária',
      },
      lengths: {
        '208 pages': '208 páginas',
        'Ongoing serial': 'Série em curso',
        '1,432 chapters': '1.432 capítulos',
        '273 pages': '273 páginas',
      },
      statuses: {
        Completed: 'Concluído',
        'Currently reading': 'A ler atualmente',
      },
      blurbs: {
        'the-alchemist':
          'Um jovem pastor andaluz chamado Santiago viaja de Espanha ao deserto egípcio após um sonho recorrente, aprendendo a ler sinais e ouvir o coração.',
        'shadow-slave':
          'Criado nos arredores sombrios de um mundo partido, Sunny desperta um Aspeto sombrio traiçoeiro e enfrenta as provas letais do Nightmare Spell.',
        'lord-of-mysteries':
          'Ao despertar num mundo vitoriano de vapor e nevoeiro, Zhou Mingrui assume a vida de Klein Moretti e preside a reuniões secretas acima do Nevoeiro Cinzento.',
        'normal-people':
          'Connell e Marianne aproximam-se e afastam-se entre a costa de Sligo e o Trinity College de Dublin, navegando classe e silêncio.',
      },
      notes: {
        'the-alchemist':
          'Um lembrete sereno de que partir para o desconhecido transforma o viajante muito mais do que qualquer tesouro no fim.',
        'shadow-slave':
          'Tensão implacável de sobrevivência aliada a um lore rico, ritmo preciso e um protagonista inesquecível.',
        'lord-of-mysteries':
          'Construção de mundo magistral onde cada fórmula de poção, alcunha do tarot e pista histórica encaixa na perfeição.',
        'normal-people':
          'Diálogos contidos que captam tudo o que fica por dizer entre duas pessoas a crescer.',
      },
    },
    aboutPage: {
      eyebrow: 'Sobre',
      lede: 'Narrador, ensaísta e leitor paciente. A construir um canto tranquilo na web para notas de ofício e o caminho até um primeiro livro.',
      p1: 'Stable Night começou em cadernos noturnos — aquelas horas depois da meia-noite em que o ruído diário abranda e ideias vagas ficam quietas tempo suficiente para se tornarem frases.',
      p2Html:
        'Ainda não publiquei nenhum livro. Em vez disso, este site é um registo honesto do caminho: ensaios no <a href="./journal.html">Diário</a>, leituras na minha <a href="./books.html">estante</a> e ideias ainda a ganhar forma.',
      p3: 'Seja na ficção literária ou em longas séries, o que me atrai na escrita é a paciência — mundos com peso e personagens que ficam connosco.',
      p4Html:
        'Para trocar recomendações de leitura ou apenas dizer olá, escreva-me diretamente pela <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Marcos',
      timelineTitle: 'A história até aqui',
      m1Label: 'Primeiras horas',
      m1Text: 'Começou a guardar cadernos noturnos com fragmentos, esboços de personagens e perguntas.',
      m2Label: 'Leitura profunda',
      m2TextHtml:
        'Estudou tradições narrativas diversas — de Paulo Coelho e Sally Rooney a <em>Shadow Slave</em> e <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Lançou stablenight.com como casa pausada na web aberta para ensaios, notas e leitores.',
      m4Label: 'Em frente',
      m4Text: 'Continua a escrever nas horas serenas, partilhando ensaios enquanto prepara ficção original.',
      pressEyebrow: 'Convicções',
      pressTitle: 'Palavras que guardo por perto',
      q1: '“Leia com amplitude, repare no que fica e nunca apresse uma página antes de estar pronta.”',
      q1Cite: '— Nota de caderno',
      q2: '“Um site deve parecer uma secretária tranquila, não um mural ruidoso.”',
      q2Cite: '— Sobre Stable Night',
      q3: '“Toda história acabada começa como curiosidade teimosa depois da meia-noite.”',
      q3Cite: '— Nota de ofício',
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
            'Os começos são uma festa. Os finais, um alívio. É no meio que se descobre se há mesmo uma história.',
        },
        'notes-from-a-residency': {
          title: 'Notas de uma residência',
          readTime: '4 min',
          excerpt:
            'Seis semanas, uma secretária, sem internet. O que mudou de verdade e o que faria diferente.',
        },
        'reading-like-a-writer': {
          title: 'Ler como escritor',
          readTime: '5 min',
          excerpt:
            'Não se volta a ler da mesma forma depois de começar a escrever.',
        },
        'the-book-that-found-me': {
          title: 'O livro que me encontrou',
          readTime: '4 min',
          excerpt:
            'Às vezes não escolhemos a história que fica connosco — ela encontra-nos num alfarrabista inesperado.',
        },
        'drafting-in-the-dark': {
          title: 'Escrever às escuras',
          readTime: '7 min',
          excerpt:
            'Um argumento prático para não saber do que trata o rascunho até o terminar.',
        },
        'letters-to-a-younger-self': {
          title: 'Cartas ao meu eu mais jovem',
          readTime: '3 min',
          excerpt:
            'Três coisas sobre paciência e cadernos que gostaria de ter ouvido mais cedo.',
        },
      },
    },
    contactPage: {
      eyebrow: 'Contacto',
      title: 'Entre em contacto',
      lede: 'Para notas de leitores, recomendações ou colaborações — o formulário chega diretamente a Stable Night.',
      name: 'Nome',
      email: 'E-mail',
      subject: 'Assunto',
      message: 'Mensagem',
      send: 'Enviar mensagem',
      general: 'Assuntos gerais',
      rights: 'Notas & recomendações',
      agent: 'Secretária de escrita',
      deskValue: 'Ensaios, notas & primeiros rascunhos',
      based: 'Horas tranquilas',
      location: 'Depois da meia-noite',
    },
    notFound: {
      title: 'Esta página perdeu-se.',
      body: 'Até as páginas mais calmas se perdem às vezes. Volte ao início para ler a história ou explore o diário.',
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
