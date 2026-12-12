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
      tag: 'Indie Fantasy Storyteller. Tales born after dark.',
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
      eyebrow: 'Indie Fantasy Storyteller',
      title: 'Night is the only language he knows how to speak.',
      ledeHtml:
        'Trapped inside the noise of this world, Stable Night turns to dark fantasy and the stillness after midnight. Almost everything he knows was learned from the night — and writing stories about nights is his only way out.',
      ctaStory: 'Read his story',
      ctaAbout: 'About Stable Night',
      quote: '“When the world feels like a cage, the night is the only door left unlocked.”',
      quoteCite: '— Stable Night',
      statusLabel: 'Current Status',
      statusStep: 'Step 01 of 03 — Learning',
      statusMinimize: 'Hide details',
      statusExpand: 'Show details',
      statusHeading: 'Currently at the Learning step',
      statusMessage:
        'Stable Night — I’m currently in the Learning stage, gathering night stories and refining my craft in the dark hours so I can soon release my first new story or book.',
      statusAction: 'Follow night notes',
      statusS1: 'Learning',
      statusS2: 'Drafting',
      statusS3: 'New Release',
      storyEyebrow: 'The Story',
      storyHeading: 'Who is Stable Night, and why the night speaks for him.',
      storyCaption:
        'Scroll through four chapters to understand an indie fantasy storyteller who belongs to the dark hours and escapes only by telling stories of the night.',
      ch1Nav: 'Trapped & searching',
      ch2Nav: 'Taught by the night',
      ch3Nav: 'Dark fantasy & craft',
      ch4Nav: 'The only escape',
      ch1Kicker: 'Origin',
      ch1Title: 'A quiet refuge outside a cramped world',
      ch1P1: 'People arrive at stablenight.com wanting to know who stands behind the name. The truth begins with restlessness: feeling trapped inside the walls, expectations, and relentless noise of the waking world, with nowhere honest left to speak.',
      ch1P2: 'This website is not a showroom or a storefront. It is an independent lantern lit in the dark — built by an Indie Fantasy Storyteller who needed a world of his own just to breathe.',
      ch2Kicker: 'The Night',
      ch2Title: 'Why night is the only way he speaks',
      ch2P1: 'Everything Stable Night knows comes from the night itself. Where daylight scatters attention and demands quick answers, the night is patient, vast, and unhurried. In its stillness, fear turns into atmosphere and silence turns into voice.',
      ch2P2: 'He loves the night because night is the only medium through which he can truly speak a story. Under a dark sky, the weight of the day drops away and worlds made of shadow, ember, and memory begin to move.',
      ch3Kicker: 'Dark Fantasy',
      ch3Title: 'Drawn to dark fantasy & hidden worlds',
      ch3P1Html:
        'Dark fantasy spoke to him long before he ever tried shaping words of his own — stories of fractured realms, ancient mysteries, haunted paths, and flawed wanderers carrying a small flame against impossible darkness.',
      ch3P2Html:
        'Inside this site, you can follow his midnight reflections in the <a href="./journal.html">Journal</a>, trace his personal journey on the <a href="./about.html">About</a> page, or step through the <a href="./contact.html">Contact</a> page to leave a note across seven languages and day or night reading modes.',
      ch4Kicker: 'Escape',
      ch4Title: 'Escaping by writing & telling stories of nights',
      ch4P1: 'Feeling trapped in this world doesn’t end by waiting for permission — it ends the moment a storyteller builds another sky. For Stable Night, writing and telling stories about nights is not a hobby; it is the only escape that feels real.',
      ch4P2: 'Whether you arrived out of curiosity or because the night speaks to you too, step quietly inside and stay awhile.',
      storyCtaJournal: 'Explore the journal',
      storyCtaContact: 'Write a note',
      journalEyebrow: 'From the journal',
      journalTitle: 'Night notes & dark fantasy thoughts',
      allEntries: 'All entries',
      aboutEyebrow: 'Indie Fantasy Storyteller',
      aboutP1Html:
        'Stable Night is an Indie Fantasy Storyteller drawn to dark fantasy and everything the night teaches. With knowledge shaped almost entirely by the quiet hours after dark, he writes to outrun a world that feels far too small.',
      aboutP2Html:
        'This corner of the web holds his ongoing night notes, dark fantasy reflections, and an open door for fellow night-wanderers passing through.',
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
      lede: 'Indie Fantasy Storyteller. Drawn to dark fantasy, shaped by the quiet of the night, and escaping this world by writing stories about nights.',
      p1: 'Stable Night is an Indie Fantasy Storyteller who feels most at home in the dark. Everything he knows grew out of the night — the long, silent hours when the noise of the waking world finally fades and shadows begin to take shape.',
      p2Html:
        'For years he felt trapped inside a world that leaves little room for wonder. Writing and telling stories about nights became his only true way to break free — turning restlessness into dark fantasy realms, reflections in the <a href="./journal.html">journal</a>, and stories that stay close like the <a href="./books.html">reading shelf</a> that shaped him.',
      p3: 'He loves dark fantasy not for despair, but for honesty: worlds of ruins, fog, and ancient danger where even a faint lantern feels precious, and night is the only language gentle and vast enough to hold a story.',
      p4Html:
        'If the quiet hours speak to you too, or if you want to share a dark fantasy recommendation or simply say hello, you can reach him directly on the <a href="./contact.html">contact page</a>.',
      timelineEyebrow: 'Milestones',
      timelineTitle: 'The story so far',
      m1Label: 'Feeling trapped',
      m1Text: 'Grew restless inside the ordinary routine of the daylight world, discovering that silence came only after midnight.',
      m2Label: 'Dark fantasy & night',
      m2TextHtml:
        'Fell in love with dark fantasy and worlds born of shadow — shaped by stories like <em>Shadow Slave</em> and <em>Lord of Mysteries</em> alongside timeless fables.',
      m3Label: 'Stable Night',
      m3Text: 'Built stablenight.com as an independent home where night-born knowledge turns into stories, essays, and escape.',
      m4Label: 'Stories of nights',
      m4Text: 'Writing and telling stories about nights — building an escape route out of shadow, imagination, and stubborn hope.',
      pressEyebrow: 'Convictions',
      pressTitle: 'Words kept in the dark',
      q1: '“Night is the only language quiet enough to let a true story speak.”',
      q1Cite: '— Night note',
      q2: '“Dark fantasy reminds us that even in deep shadow, a small ember refuses to go out.”',
      q2Cite: '— On dark fantasy',
      q3: '“When this world feels like a cage, telling stories about the night is how you step outside.”',
      q3Cite: '— Stable Night',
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
          title: 'Why night is my only voice',
          readTime: '6 min',
          excerpt:
            'Daytime belongs to noise and duty. Only after midnight does the air stay still enough for a dark fantasy tale to step out of the shadows.',
        },
        'notes-from-a-residency': {
          title: 'Escaping through the dark',
          readTime: '4 min',
          excerpt:
            'When you feel trapped in this world, inventing nights of your own stops feeling like fiction and starts feeling like air.',
        },
        'reading-like-a-writer': {
          title: 'Why dark fantasy endures',
          readTime: '5 min',
          excerpt:
            'Dark fantasy does not look away from shadow. It steps straight into the abyss and tests what kind of light actually survives.',
        },
        'the-book-that-found-me': {
          title: 'What the midnight hours teach',
          readTime: '4 min',
          excerpt:
            'My knowledge is shaped less by sunlit classrooms than by long nights spent listening to rain, shadow, and half-finished thoughts.',
        },
        'drafting-in-the-dark': {
          title: 'Drafting in the dark',
          readTime: '7 min',
          excerpt:
            'Letting a scene unfold without rigid maps — trusting shadow, tension, and instinct to reveal where the path leads.',
        },
        'letters-to-a-younger-self': {
          title: 'To anyone feeling trapped',
          readTime: '3 min',
          excerpt:
            'Three quiet reminders for anyone awake past midnight who feels the walls of this world closing in.',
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
      deskValue: 'Dark fantasy notes & night stories',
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
      tag: 'Narrador indie de fantasía. Relatos nacidos de la noche.',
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
      eyebrow: 'Narrador Indie de Fantasía',
      title: 'La noche es el único idioma en el que sabe hablar.',
      ledeHtml:
        'Atrapado en el ruido de este mundo, Stable Night acude a la fantasía oscura y a la quietud pasada la medianoche. Casi todo lo que sabe se lo enseñó la noche — y escribir historias sobre noches es su única salida.',
      ctaStory: 'Leer su historia',
      ctaAbout: 'Sobre Stable Night',
      quote: '“Cuando el mundo parece una jaula, la noche es la única puerta sin llave.”',
      quoteCite: '— Stable Night',
      statusLabel: 'Estado actual',
      statusStep: 'Paso 01 de 03 — Aprendiendo',
      statusMinimize: 'Ocultar detalles',
      statusExpand: 'Ver detalles',
      statusHeading: 'Actualmente en la etapa de aprendizaje',
      statusMessage:
        'Stable Night — Estoy en la etapa de aprendizaje, reuniendo historias nocturnas y puliendo mi oficio en la quietud de la noche para poder publicar pronto mi nuevo libro o relato.',
      statusAction: 'Seguir notas nocturnas',
      statusS1: 'Aprendiendo',
      statusS2: 'Borradores',
      statusS3: 'Estreno',
      storyEyebrow: 'La historia',
      storyHeading: 'Quién es Stable Night y por qué la noche habla por él.',
      storyCaption:
        'Recorre cuatro capítulos para conocer a un narrador indie de fantasía que pertenece a las horas oscuras y solo escapa contando historias de la noche.',
      ch1Nav: 'Atrapado y buscando',
      ch2Nav: 'Educado por la noche',
      ch3Nav: 'Fantasía oscura',
      ch4Nav: 'La única salida',
      ch1Kicker: 'Origen',
      ch1Title: 'Un refugio sereno fuera de un mundo estrecho',
      ch1P1: 'Quienes llegan a stablenight.com buscan saber quién está detrás del nombre. La verdad nace de la inquietud: sentirse atrapado entre los muros, las prisas y el ruido incesante del mundo diurno, sin un rincón honesto donde hablar.',
      ch1P2: 'Esta web no es un escaparate ni una tienda. Es una linterna independiente encendida en lo oscuro — construida por un narrador indie de fantasía que necesitaba un mundo propio para poder respirar.',
      ch2Kicker: 'La Noche',
      ch2Title: 'Por qué la noche es su única voz',
      ch2P1: 'Todo lo que Stable Night sabe proviene de la noche misma. Donde el día dispersa la atención y exige respuestas rápidas, la noche es paciente, vasta y sin prisas. En su quietud, el miedo se vuelve atmósfera y el silencio se hace voz.',
      ch2P2: 'Ama la noche porque es el único medio a través del cual puede contar de verdad una historia. Bajo un cielo oscuro, el peso del día cae y cobran vida mundos de sombra, brasa y memoria.',
      ch3Kicker: 'Fantasía Oscura',
      ch3Title: 'Atraído por la fantasía oscura y mundos ocultos',
      ch3P1Html:
        'La fantasía oscura le habló mucho antes de que intentara dar forma a sus propias palabras — relatos de reinos quebrados, misterios antiguos, senderos sombríos y viajeros imperfectos que sostienen una llama pequeña frente a una oscuridad inmensa.',
      ch3P2Html:
        'En este sitio puedes seguir sus reflexiones nocturnas en el <a href="./journal.html">Diario</a>, recorrer su camino en <a href="./about.html">Acerca de</a> o pasar por <a href="./contact.html">Contacto</a> para escribirle en siete idiomas y modo día o noche.',
      ch4Kicker: 'Escape',
      ch4Title: 'Escapar escribiendo y contando historias de noches',
      ch4P1: 'Sentirse atrapado en este mundo no termina esperando permiso — termina en el instante en que un narrador construye otro cielo. Para Stable Night, escribir y contar historias sobre noches no es un pasatiempo: es el único escape real.',
      ch4P2: 'Hayas llegado por curiosidad o porque la noche también te habla a ti, pasa en silencio y quédate un rato.',
      storyCtaJournal: 'Explorar el diario',
      storyCtaContact: 'Escribir una nota',
      journalEyebrow: 'Del diario',
      journalTitle: 'Notas nocturnas y fantasía oscura',
      allEntries: 'Todas las entradas',
      aboutEyebrow: 'Narrador Indie de Fantasía',
      aboutP1Html:
        'Stable Night es un narrador indie de fantasía atraído por las historias sombrías y por todo lo que enseña la noche. Con un saber nacido casi por completo en las horas oscuras, escribe para dejar atrás un mundo que se siente demasiado pequeño.',
      aboutP2Html:
        'Este rincón de la web guarda sus notas de medianoche, reflexiones sobre fantasía oscura y una puerta abierta para otros caminantes nocturnos.',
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
      lede: 'Narrador Indie de Fantasía. Atraído por la fantasía oscura, moldeado por la quietud nocturna y escapando de este mundo al escribir historias sobre noches.',
      p1: 'Stable Night es un narrador indie de fantasía que se siente en casa en la oscuridad. Todo lo que sabe nació de la noche — esas horas largas y silenciosas en que el ruido del mundo despierto por fin se apaga.',
      p2Html:
        'Durante años se sintió atrapado en un mundo que deja poco espacio al asombro. Escribir y contar historias sobre noches se volvió su única forma real de liberarse — transformando la inquietud en reinos oscuros en el <a href="./journal.html">diario</a> y en la <a href="./books.html">estantería</a> que lo marcó.',
      p3: 'Ama la fantasía oscura no por desesperanza, sino por honestidad: mundos de ruinas, niebla y peligros antiguos donde hasta una pequeña linterna importa y la noche es el único idioma capaz de sostener la historia.',
      p4Html:
        'Si las horas tranquilas también te hablan a ti o quieres compartir una recomendación, escríbele directamente en la <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Hitos',
      timelineTitle: 'La historia hasta ahora',
      m1Label: 'Sentirse atrapado',
      m1Text: 'Sintió el peso de la rutina diurna y descubrió que el silencio verdadero llegaba solo tras la medianoche.',
      m2Label: 'Fantasía oscura y noche',
      m2TextHtml:
        'Se enamoró de la fantasía oscura y los mundos de sombra — marcado por obras como <em>Shadow Slave</em> y <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Creó stablenight.com como un hogar independiente donde el saber nocturno se vuelve historias y refugio.',
      m4Label: 'Historias de noches',
      m4Text: 'Escribiendo y contando historias de noches — abriendo una vía de escape hecha de sombra, imaginación y esperanza.',
      pressEyebrow: 'Convicciones',
      pressTitle: 'Palabras guardadas en lo oscuro',
      q1: '“La noche es el único idioma bastante sereno para dejar hablar a una historia verdadera.”',
      q1Cite: '— Nota nocturna',
      q2: '“La fantasía oscura recuerda que incluso en la sombra honda, una brasa pequeña se niega a apagarse.”',
      q2Cite: '— Sobre fantasía oscura',
      q3: '“Cuando este mundo parece una jaula, contar historias sobre la noche es la forma de salir afuera.”',
      q3Cite: '— Stable Night',
    },
    journalPage: {
      eyebrow: 'Diario',
      title: 'Notas y ensayos',
      lede: 'Escritos ocasionales sobre fantasía oscura, lectura y la escritura nocturna. Filtra por tema o abre cualquier entrada aquí mismo.',
      empty: 'Todavía no hay entradas con este filtro.',
      read: 'Leer',
      close: 'Cerrar',
      filters: { all: 'Todo', Craft: 'Oficio', Life: 'Vida' },
      tags: { Craft: 'Oficio', Life: 'Vida' },
      posts: {
        'writing-the-middle': {
          title: 'Por qué la noche es mi única voz',
          readTime: '6 min',
          excerpt:
            'El día pertenece al ruido y al deber. Solo después de medianoche el aire se aquieta lo suficiente para que salga una historia oscura.',
        },
        'notes-from-a-residency': {
          title: 'Escapar a través de la oscuridad',
          readTime: '4 min',
          excerpt:
            'Cuando te sientes atrapado en este mundo, inventar tus propias noches deja de parecer ficción y empieza a parecer aire.',
        },
        'reading-like-a-writer': {
          title: 'Por qué perdura la fantasía oscura',
          readTime: '5 min',
          excerpt:
            'La fantasía oscura no aparta la vista de las sombras. Entra en el abismo para descubrir qué luz sobrevive.',
        },
        'the-book-that-found-me': {
          title: 'Lo que enseñan las horas nocturnas',
          readTime: '4 min',
          excerpt:
            'Mi saber viene menos de aulas iluminadas que de largas noches escuchando lluvia, sombras e ideas a medio formar.',
        },
        'drafting-in-the-dark': {
          title: 'Escribir a oscuras',
          readTime: '7 min',
          excerpt:
            'Dejar que una escena avance sin mapas rígidos — confiando en la sombra, la tensión y el instinto.',
        },
        'letters-to-a-younger-self': {
          title: 'A quien se siente atrapado',
          readTime: '3 min',
          excerpt:
            'Tres recordatorios tranquilos para cualquiera que siga despierto pasada la medianoche sintiendo los muros cerrarse.',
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
      deskValue: 'Fantasía oscura e historias de noche',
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
      tag: 'ইন্ডি ফ্যান্টাসি গল্পকার। রাতের অন্ধকারে জন্ম নেওয়া গল্প।',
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
      eyebrow: 'ইন্ডি ফ্যান্টাসি গল্পকার',
      title: 'রাতই একমাত্র ভাষা, যে ভাষায় তিনি গল্প বলতে জানেন।',
      ledeHtml:
        'এই পৃথিবীর কোলাহলে বন্দি বোধ করা Stable Night আশ্রয় খোঁজেন ডার্ক ফ্যান্টাসি আর মধ্যরাতের নীরবতায়। তাঁর প্রায় সব জ্ঞানই রাতের কাছ থেকে শেখা — আর রাত নিয়ে গল্প লেখা ও বলাই তাঁর মুক্তির একমাত্র পথ।',
      ctaStory: 'তাঁর গল্প পড়ুন',
      ctaAbout: 'Stable Night সম্পর্কে',
      quote: '“যখন এই পৃথিবীটাকে খাঁচা মনে হয়, তখন রাতই খোলা থাকা একমাত্র দরজা।”',
      quoteCite: '— Stable Night',
      statusLabel: 'বর্তমান অবস্থা',
      statusStep: 'ধাপ ০১ / ০৩ — শেখার পর্যায়ে',
      statusMinimize: 'বিস্তারিত লুকান',
      statusExpand: 'বিস্তারিত দেখুন',
      statusHeading: 'বর্তমানে শেখার ধাপে আছি',
      statusMessage:
        'Stable Night — আমি এখন শেখার ধাপে আছি, রাতের নীরব প্রহরে গল্প বলার কৌশল শাণিয়ে নিচ্ছি যেন খুব শিগগিরই আমার নতুন কোনো গল্প বা বই প্রকাশ করতে পারি।',
      statusAction: 'রাতের নোট দেখুন',
      statusS1: 'শেখা',
      statusS2: 'খসড়া',
      statusS3: 'প্রকাশনা',
      storyEyebrow: 'তাঁর গল্প',
      storyHeading: 'Stable Night কে, আর কেন রাত তাঁর হয়ে কথা বলে।',
      storyCaption:
        'নিচের চারটি অধ্যায় পড়ুন এক ইন্ডি ফ্যান্টাসি গল্পকারকে জানতে, যিনি রাতের প্রহরকেই আপন করেন এবং রাতের গল্প বলেই মুক্তি খোঁজেন।',
      ch1Nav: 'বন্দিত্ব ও খোঁজ',
      ch2Nav: 'রাতের শিক্ষা',
      ch3Nav: 'ডার্ক ফ্যান্টাসি',
      ch4Nav: 'একমাত্র মুক্তি',
      ch1Kicker: 'উৎস',
      ch1Title: 'সংকীর্ণ পৃথিবীর বাইরে একটি শান্ত আশ্রয়',
      ch1P1: 'মানুষ stablenight.com-এ আসে নামের পেছনের মানুষটিকে চিনতে। সত্যের শুরু এক অস্থিরতা থেকে: জেগে থাকা পৃথিবীর দেয়াল, প্রত্যাশা আর বিরামহীন কোলাহলের ভেতর নিজেকে বন্দি মনে হওয়া — যেখানে মন খুলে বলার মতো কোনো জায়গা ছিল না।',
      ch1P2: 'এই ওয়েবসাইট কোনো পণ্যের প্রদর্শনী নয়। এটি অন্ধকারে জ্বালানো একটি স্বাধীন লণ্ঠন — এমন এক ইন্ডি ফ্যান্টাসি গল্পকারের তৈরি, যাঁর শুধু শ্বাস নেওয়ার জন্যই নিজের একটি জগতের প্রয়োজন ছিল।',
      ch2Kicker: 'রাত',
      ch2Title: 'কেন রাতই তাঁর কথা বলার একমাত্র পথ',
      ch2P1: 'Stable Night যা কিছু জানেন তার প্রায় সবই এসেছে রাতের কাছ থেকে। দিনের আলো যেখানে মনোযোগ ছড়িয়ে দেয় আর তাড়াহুড়ো করে উত্তর চায়, রাত সেখানে ধৈর্যশীল ও বিস্তৃত। সেই নিস্তব্ধতায় ভয় হয়ে ওঠে আবহ, আর নীরবতা পায় কণ্ঠ।',
      ch2P2: 'তিনি রাতকে ভালোবাসেন কারণ কেবল রাতের ভেতর দিয়েই তিনি সত্যিকারের একটি গল্প বলতে পারেন। অন্ধকার আকাশের নিচে দিনের ভার ঝরে পড়ে এবং ছায়া, স্ফুলিঙ্গ ও স্মৃতি দিয়ে গড়া জগৎ নড়েচড়ে ওঠে।',
      ch3Kicker: 'ডার্ক ফ্যান্টাসি',
      ch3Title: 'ডার্ক ফ্যান্টাসি ও লুকানো জগতের টান',
      ch3P1Html:
        'নিজের শব্দ গড়ার অনেক আগে থেকেই ডার্ক ফ্যান্টাসি তাঁকে টেনেছে — ভাঙাচোরা রাজ্য, প্রাচীন রহস্য, ভূতুড়ে পথ এবং অসীম অন্ধকারের বিরুদ্ধে ছোট একটি শিখা বয়ে চলা ত্রুটিপূর্ণ পথিকদের গল্প।',
      ch3P2Html:
        'এই সাইটে আপনি <a href="./journal.html">জার্নাল</a>-এ তাঁর মধ্যরাতের ভাবনা পড়তে পারেন, <a href="./about.html">পরিচিতি</a> পাতায় তাঁর যাত্রা দেখতে পারেন অথবা <a href="./contact.html">যোগাযোগ</a> পাতায় সাতটি ভাষায় ও দিন-রাতের রিডিং মোডে বার্তা পাঠাতে পারেন।',
      ch4Kicker: 'মুক্তি',
      ch4Title: 'রাতের গল্প লিখে ও বলেই মুক্তি',
      ch4P1: 'এই পৃথিবীতে বন্দি থাকার অনুভূতি কারো অনুমতির অপেক্ষায় শেষ হয় না — তা শেষ হয় তখনই, যখন একজন গল্পকার আরেকটি আকাশ গড়ে তোলেন। Stable Night-এর কাছে রাতের গল্প লেখা কোনো শখ নয়; এটিই একমাত্র বাস্তব মুক্তি।',
      ch4P2: 'আপনি কৌতূহল নিয়ে আসুন বা রাত আপনাকেও ডাকে বলেই আসুন — নীরবে ভেতরে আসুন, কিছুক্ষণ থাকুন।',
      storyCtaJournal: 'জার্নাল দেখুন',
      storyCtaContact: 'একটি চিঠি লিখুন',
      journalEyebrow: 'জার্নাল থেকে',
      journalTitle: 'রাতের নোট ও ডার্ক ফ্যান্টাসি ভাবনা',
      allEntries: 'সব লেখা',
      aboutEyebrow: 'ইন্ডি ফ্যান্টাসি গল্পকার',
      aboutP1Html:
        'Stable Night একজন ইন্ডি ফ্যান্টাসি গল্পকার, যিনি ডার্ক ফ্যান্টাসি আর রাতের শিক্ষাকে ভালোবাসেন। অন্ধকার প্রহরের নীরবতায় গড়ে ওঠা জ্ঞান নিয়ে তিনি এমন এক পৃথিবী থেকে ছুটে বের হতে লেখেন যা তাঁর কাছে বড্ড ছোট মনে হয়।',
      aboutP2Html:
        'ওয়েবের এই কোণে জমে আছে তাঁর চলমান রাতের নোট, ডার্ক ফ্যান্টাসি ভাবনা এবং রাতের পথিকদের জন্য একটি খোলা দরজা।',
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
      lede: 'ইন্ডি ফ্যান্টাসি গল্পকার। ডার্ক ফ্যান্টাসির অনুরাগী, রাতের নীরবতায় গড়ে ওঠা, এবং রাত নিয়ে গল্প লিখেই এই পৃথিবী থেকে মুক্তি খোঁজা।',
      p1: 'Stable Night একজন ইন্ডি ফ্যান্টাসি গল্পকার যিনি অন্ধকারেই সবচেয়ে বেশি স্বস্তি পান। তাঁর সব জ্ঞানই রাত থেকে পাওয়া — মধ্যরাতের পরের সেই দীর্ঘ প্রহর, যখন জেগে থাকা পৃথিবীর কোলাহল থামে এবং ছায়ারা রূপ নিতে শুরু করে।',
      p2Html:
        'বছরের পর বছর তিনি এমন এক পৃথিবীতে নিজেকে বন্দি অনুভব করেছেন যেখানে বিস্ময়ের জায়গা কম। রাত নিয়ে গল্প লেখা ও বলাই হয়ে উঠেছে তাঁর মুক্তির একমাত্র সত্যিকারের পথ — যা <a href="./journal.html">জার্নাল</a>-এর ভাবনা আর তাঁর প্রিয় <a href="./books.html">পাঠতালিকায়</a> প্রতিফলিত।',
      p3: 'হতাশার জন্য নয়, সততার জন্যই তিনি ডার্ক ফ্যান্টাসি ভালোবাসেন: ধ্বংসস্তূপ, কুয়াশা আর প্রাচীন বিপদের জগৎ যেখানে একটি ক্ষীণ লণ্ঠনও মূল্যবান, আর রাতই গল্প বলার একমাত্র উপযুক্ত ভাষা।',
      p4Html:
        'নীরব প্রহর যদি আপনাকেও ডাকে, বা ডার্ক ফ্যান্টাসি নিয়ে কিছু জানাতে চান, তবে সরাসরি <a href="./contact.html">যোগাযোগ পাতায়</a> বার্তা দিতে পারেন।',
      timelineEyebrow: 'মাইলফলক',
      timelineTitle: 'এখন পর্যন্ত পথচলা',
      m1Label: 'বন্দিত্বের অনুভূতি',
      m1Text: 'দিনের সাধারণ রুটিনে অস্থির হয়ে ওঠা এবং আবিষ্কার করা যে প্রকৃত নীরবতা আসে কেবল মধ্যরাতের পর।',
      m2Label: 'ডার্ক ফ্যান্টাসি ও রাত',
      m2TextHtml:
        'ডার্ক ফ্যান্টাসি ও ছায়ায় গড়া জগতের প্রেমে পড়া — <em>Shadow Slave</em> এবং <em>Lord of Mysteries</em>-এর মতো গল্পে প্রভাবিত হয়ে।',
      m3Label: 'Stable Night',
      m3Text: 'রাতের অভিজ্ঞতা থেকে গল্প, প্রবন্ধ ও মুক্তির পথ তৈরি করতে stablenight.com গড়ে তোলা।',
      m4Label: 'রাতের গল্প',
      m4Text: 'ছায়া, কল্পনা আর অদম্য আশা দিয়ে রাত নিয়ে গল্প লেখা ও বলার মাধ্যমে নিজের মুক্তির পথ তৈরি করা।',
      pressEyebrow: 'বিশ্বাস',
      pressTitle: 'অন্ধকারে রাখা কথা',
      q1: '“একটি সত্যিকারের গল্পকে কথা বলতে দেওয়ার জন্য রাতই একমাত্র যথেষ্ট নীরব ভাষা।”',
      q1Cite: '— রাতের নোট',
      q2: '“ডার্ক ফ্যান্টাসি আমাদের মনে করিয়ে দেয় যে গভীর অন্ধকারেও একটি ছোট স্ফুলিঙ্গ নিভতে চায় না।”',
      q2Cite: '— ডার্ক ফ্যান্টাসি প্রসঙ্গে',
      q3: '“যখন এই পৃথিবীটাকে খাঁচা মনে হয়, তখন রাত নিয়ে গল্প বলাই বাইরে পা রাখার উপায়।”',
      q3Cite: '— Stable Night',
    },
    journalPage: {
      eyebrow: 'জার্নাল',
      title: 'নোট ও প্রবন্ধ',
      lede: 'ডার্ক ফ্যান্টাসি, পাঠাভ্যাস এবং মধ্যরাতের লেখালেখি নিয়ে মাঝে মাঝে লেখা। বিষয় অনুযায়ী ফিল্টার করুন বা এখানেই পড়ুন।',
      empty: 'এই ফিল্টারে এখনো কোনো লেখা নেই।',
      read: 'পড়ুন',
      close: 'বন্ধ করুন',
      filters: { all: 'সব', Craft: 'শিল্পকলা', Life: 'জীবন' },
      tags: { Craft: 'শিল্পকলা', Life: 'জীবন' },
      posts: {
        'writing-the-middle': {
          title: 'কেন রাতই আমার একমাত্র কণ্ঠ',
          readTime: '৬ মিনিট',
          excerpt:
            'দিনটি কোলাহল আর দায়িত্বের। কেবল মধ্যরাতের পরেই বাতাস এতটা স্থির হয় যে ছায়া থেকে একটি ডার্ক ফ্যান্টাসি গল্প বেরিয়ে আসতে পারে।',
        },
        'notes-from-a-residency': {
          title: 'অন্ধকারের ভেতর দিয়ে মুক্তি',
          readTime: '৪ মিনিট',
          excerpt:
            'যখন এই পৃথিবীতে নিজেকে বন্দি মনে হয়, তখন নিজের মতো রাত কল্পনা করা আর নিছক গল্প থাকে না — তা বাতাসের মতো প্রয়োজনীয় হয়ে ওঠে।',
        },
        'reading-like-a-writer': {
          title: 'কেন ডার্ক ফ্যান্টাসি টিকে থাকে',
          readTime: '৫ মিনিট',
          excerpt:
            'ডার্ক ফ্যান্টাসি ছায়া থেকে মুখ ফিরিয়ে নেয় না। এটি সরাসরি অন্ধকারে নেমে পরীক্ষা করে কোন আলো শেষ পর্যন্ত টিকে থাকে।',
        },
        'the-book-that-found-me': {
          title: 'মধ্যরাতের প্রহর যা শেখায়',
          readTime: '৪ মিনিট',
          excerpt:
            'আমার জ্ঞান রোদেলা শ্রেণিকক্ষের চেয়ে বরং বৃষ্টি, ছায়া আর আধো-গড়া ভাবনা শুনে কাটানো দীর্ঘ রাতগুলো থেকেই এসেছে।',
        },
        'drafting-in-the-dark': {
          title: 'অন্ধকারে খসড়া লেখা',
          readTime: '৭ মিনিট',
          excerpt:
            'কঠোর মানচিত্র ছাড়া একটি দৃশ্যকে এগোতে দেওয়া — ছায়া, উত্তেজনা আর সহজাত বোধের ওপর ভরসা করে পথ খুঁজে নেওয়া।',
        },
        'letters-to-a-younger-self': {
          title: 'যারা বন্দি বোধ করছেন তাঁদের প্রতি',
          readTime: '৩ মিনিট',
          excerpt:
            'মধ্যরাতের পর জেগে থাকা এমন যে কারো জন্য তিনটি শান্ত কথা, যিনি মনে করছেন পৃথিবীর দেয়ালগুলো কাছে সরে আসছে।',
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
      deskValue: 'ডার্ক ফ্যান্টাসি নোট ও রাতের গল্প',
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
      tag: 'インディー・ファンタジーの語り手。夜に紡がれる物語。',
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
      eyebrow: 'インディー・ファンタジーの語り手',
      title: '夜だけが、彼が物語を語れる唯一の言葉。',
      ledeHtml:
        'この世界の喧騒に閉じ込められたように感じながら、Stable Nightはダークファンタジーと深夜の静寂へと向かう。彼の知識のほとんどは夜から学んだもの——そして夜についての物語を書くことだけが、彼にとって唯一の脱出口だ。',
      ctaStory: '彼の物語を読む',
      ctaAbout: 'Stable Nightについて',
      quote: '「この世界が檻のように思えるとき、夜だけが開いたままの扉になる。」',
      quoteCite: '— Stable Night',
      statusLabel: '現在の状況',
      statusStep: 'ステップ 01 / 03 — 学びの段階',
      statusMinimize: '詳細を隠す',
      statusExpand: '詳細を見る',
      statusHeading: '現在は「学び」の段階にいます',
      statusMessage:
        'Stable Night — いまは学びの段階にいます。静かな夜の時間の中で物語を紡ぐ力を磨き、近いうちに新しい物語や本をお届けできるよう準備を進めています。',
      statusAction: '夜のメモを読む',
      statusS1: '学び',
      statusS2: '執筆中',
      statusS3: '新作公開',
      storyEyebrow: '物語の背景',
      storyHeading: 'Stable Nightとは何者か、なぜ夜が彼に代わって語るのか。',
      storyCaption:
        '暗い時間に属し、夜の物語を語ることでしか脱出できないインディー・ファンタジーの語り手の歩みを4つの章でたどる。',
      ch1Nav: '閉じ込められた感覚',
      ch2Nav: '夜に教えられて',
      ch3Nav: 'ダークファンタジー',
      ch4Nav: '唯一の脱出口',
      ch1Kicker: '原点',
      ch1Title: '窮屈な世界の外にある静かな避難所',
      ch1P1: 'stablenight.comを訪れる人は、この名前の背後に誰がいるのかを知りたがる。その始まりは落ち着かない感覚だった——昼の世界の壁と期待と騒音の中に閉じ込められ、正直に語れる場所がどこにもないという思い。',
      ch1P2: 'このサイトは売り場でもカタログでもない。呼吸するためだけに自分自身の世界を必要とした、ひとりのインディー・ファンタジーの語り手が闇の中に灯した独立したランタンだ。',
      ch2Kicker: '夜について',
      ch2Title: 'なぜ夜だけが語る手段なのか',
      ch2P1: 'Stable Nightが知っていることのほとんどは、夜そのものから来ている。昼の光が注意を散らし急ぎの答えを求めるのに対し、夜は忍耐強く広大で静かだ。その静けさの中で恐れは空気となり、沈黙は声へと変わる。',
      ch2P2: '彼が夜を愛するのは、夜だけが物語を本当に語れる唯一の場所だから。暗い空の下で昼の重荷が落ち、影と残り火と記憶でできた世界が動き始める。',
      ch3Kicker: 'ダークファンタジー',
      ch3Title: 'ダークファンタジーと隠された世界へ',
      ch3P1Html:
        '自分で言葉を紡ぐずっと前から、ダークファンタジーは彼に語りかけていた——砕けた領域、古代の謎、呪われた道、そして圧倒的な闇に小さな灯火を掲げて歩く傷ついた旅人たちの物語。',
      ch3P2Html:
        'このサイトでは<a href="./journal.html">ジャーナル</a>で深夜の随想を、<a href="./about.html">プロフィール</a>で彼の歩みを読み、<a href="./contact.html">お問い合わせ</a>から7言語・明暗モードで直接メッセージを送ることができます。',
      ch4Kicker: '脱出',
      ch4Title: '夜の物語を書き、語ることで抜け出す',
      ch4P1: 'この世界に閉じ込められている感覚は、誰かの許可を待っていても終わらない——語り手が別の空を築いた瞬間に終わる。Stable Nightにとって、夜についての物語を書き語ることは趣味ではなく、現実に息ができる唯一の脱出路だ。',
      ch4P2: '好奇心からでも、あなたにも夜が語りかけているからでも、静かに入って少しの間とどまってほしい。',
      storyCtaJournal: 'ジャーナルを読む',
      storyCtaContact: 'メッセージを送る',
      journalEyebrow: 'ジャーナルより',
      journalTitle: '夜の覚え書きとダークファンタジーの断片',
      allEntries: 'すべての記事',
      aboutEyebrow: 'インディー・ファンタジーの語り手',
      aboutP1Html:
        'Stable Nightは、ダークファンタジーと夜が教えるすべてに惹かれるインディー・ファンタジーの語り手。暗い時間から得た知識だけを頼りに、狭すぎるこの世界を追い越すように書き続けている。',
      aboutP2Html:
        'ウェブの片隅にあるこの場所には、彼の夜の覚え書きとダークファンタジーへの思索、そして夜を歩く人々のための開かれた扉がある。',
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
      lede: 'インディー・ファンタジーの語り手。ダークファンタジーを愛し、夜から学び、夜についての物語を書くことでこの世界から抜け出そうとしている。',
      p1: 'Stable Nightは闇の中にこそ居場所を見つけるインディー・ファンタジーの語り手だ。彼の知識のほとんどは夜から生まれた——昼の騒音が消え、影が輪郭を持ち始める長い静かな時間から。',
      p2Html:
        '長い間、驚きを受け入れないこの世界に閉じ込められていると感じてきた。夜の物語を書き語ることが唯一の本当の脱出路となり、<a href="./journal.html">ジャーナル</a>の随想や彼を形づくった<a href="./books.html">読書棚</a>へとつながっている。',
      p3: '彼がダークファンタジーを愛するのは絶望のためではなく、誠実さのためだ——廃墟と霧、そして古い危険の中でさえ消えない小さな灯火の尊さを描くために。',
      p4Html:
        '夜の静けさがあなたにも響くなら、あるいはダークファンタジーのおすすめを共有したいなら、<a href="./contact.html">お問い合わせページ</a>から直接声を届けてください。',
      timelineEyebrow: '歩み',
      timelineTitle: 'これまでの物語',
      m1Label: '閉じ込められた日々',
      m1Text: '昼の単調な日常に息苦しさを覚え、本当の静寂は深夜にだけ訪れることを知る。',
      m2Label: 'ダークファンタジーと夜',
      m2TextHtml:
        '影から生まれた世界とダークファンタジーに魅了され、『<em>Shadow Slave</em>』や『<em>Lord of Mysteries</em>』などの物語から深く学ぶ。',
      m3Label: 'Stable Night',
      m3Text: '夜から得た知識を物語と脱出の場へ変えるため、独立した場所 stablenight.com を立ち上げる。',
      m4Label: '夜の物語',
      m4Text: '影と想像力、そして消えない希望から脱出路を築くように、今も夜についての物語を書き続けている。',
      pressEyebrow: '信条',
      pressTitle: '闇の中で大切にする言葉',
      q1: '「夜だけが、本当の物語に語らせるほど静かな言葉を持っている。」',
      q1Cite: '— 夜のメモ',
      q2: '「ダークファンタジーは、どれほど深い影の中でも小さな残り火は消えないと教えてくれる。」',
      q2Cite: '— ダークファンタジーについて',
      q3: '「この世界が檻のように感じられるとき、夜の物語を語ることが外へ踏み出す扉になる。」',
      q3Cite: '— Stable Night',
    },
    journalPage: {
      eyebrow: 'ジャーナル',
      title: 'エッセイと覚え書き',
      lede: 'ダークファンタジーや夜の読書、深夜の創作についての随想。テーマで絞り込んだり、その場で開いて読んだりできます。',
      empty: 'この条件に一致する記事はまだありません。',
      read: '読む',
      close: '閉じる',
      filters: { all: 'すべて', Craft: '創作', Life: '暮らし' },
      tags: { Craft: '創作', Life: '暮らし' },
      posts: {
        'writing-the-middle': {
          title: 'なぜ夜だけが私の声なのか',
          readTime: '6分',
          excerpt:
            '昼は騒音と義務のもの。深夜を過ぎて初めて、ダークファンタジーの物語が影から歩み出るほど空気が静まり返る。',
        },
        'notes-from-a-residency': {
          title: '闇を通って抜け出すこと',
          readTime: '4分',
          excerpt:
            'この世界に閉じ込められたと感じるとき、自分の夜を創り出すことは空想ではなく呼吸そのものになる。',
        },
        'reading-like-a-writer': {
          title: 'ダークファンタジーが色褪せない理由',
          readTime: '5分',
          excerpt:
            'ダークファンタジーは影から目を背けない。深淵へまっすぐ踏み込み、どの光が生き残るのかを確かめる。',
        },
        'the-book-that-found-me': {
          title: '深夜の時間が教えてくれること',
          readTime: '4分',
          excerpt:
            '私の知識は明るい教室よりも、雨音と影と未完成の思考に耳を澄ませた長い夜から育ってきた。',
        },
        'drafting-in-the-dark': {
          title: '暗闇の中で下書きする',
          readTime: '7分',
          excerpt:
            'かっちりとした地図を持たずに場面を動かし、影と緊張感と直感に道を委ねること。',
        },
        'letters-to-a-younger-self': {
          title: '閉じ込められていると感じる人へ',
          readTime: '3分',
          excerpt:
            '世界の壁が迫ってくるように感じる深夜に起きている誰かへ向けた、3つの静かな覚え書き。',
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
      deskValue: 'ダークファンタジーと夜の物語',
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
      tag: 'Conteur indie de fantasy. Récits nés après la nuit tombée.',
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
      eyebrow: 'Conteur Indie de Fantasy',
      title: 'La nuit est le seul langage qu’il sache parler.',
      ledeHtml:
        'Prisonnier du vacarme de ce monde, Stable Night se tourne vers la dark fantasy et le calme d’après minuit. Presque tout ce qu’il sait lui vient de la nuit — et écrire des récits nocturnes est sa seule issue.',
      ctaStory: 'Lire son histoire',
      ctaAbout: 'À propos de Stable Night',
      quote: '« Quand ce monde ressemble à une cage, la nuit est la seule porte restée déverrouillée. »',
      quoteCite: '— Stable Night',
      statusLabel: 'Statut actuel',
      statusStep: 'Étape 01 sur 03 — Apprentissage',
      statusMinimize: 'Masquer',
      statusExpand: 'Détails',
      statusHeading: 'Actuellement à l’étape d’apprentissage',
      statusMessage:
        'Stable Night — Je suis actuellement en phase d’apprentissage, à rassembler des récits nocturnes et affiner mon écriture afin de pouvoir publier bientôt mon nouveau livre ou ma première histoire.',
      statusAction: 'Lire les notes nocturnes',
      statusS1: 'Apprentissage',
      statusS2: 'Rédaction',
      statusS3: 'Sortie',
      storyEyebrow: 'L’histoire',
      storyHeading: 'Qui est Stable Night, et pourquoi la nuit parle pour lui.',
      storyCaption:
        'Parcourez quatre chapitres pour découvrir un conteur indie de fantasy qui appartient aux heures sombres et ne s’évade qu’en racontant des histoires de nuit.',
      ch1Nav: 'Captif & en quête',
      ch2Nav: 'Instruit par la nuit',
      ch3Nav: 'Dark fantasy',
      ch4Nav: 'La seule évasion',
      ch1Kicker: 'Origine',
      ch1Title: 'Un refuge calme hors d’un monde étroit',
      ch1P1: 'On vient sur stablenight.com pour savoir qui se tient derrière ce nom. La vérité commence par un malaise : se sentir enfermé entre les murs, les attentes et le bruit incessant du jour, sans nul endroit sincère où parler.',
      ch1P2: 'Ce site n’est ni une vitrine ni une boutique. C’est une lanterne allumée dans l’obscurité — bâtie par un conteur indie de fantasy qui avait besoin d’un monde à lui simplement pour respirer.',
      ch2Kicker: 'La Nuit',
      ch2Title: 'Pourquoi la nuit est sa seule voix',
      ch2P1: 'Tout ce que Stable Night sait lui vient de la nuit elle-même. Là où la lumière du jour disperse l’attention, la nuit demeure patiente, vaste et calme. Dans son silence, la peur devient atmosphère et le mutisme devient parole.',
      ch2P2: 'Il aime la nuit parce qu’elle est le seul passage par lequel il puisse vraiment dire une histoire. Sous un ciel sombre, le poids du jour tombe et des mondes d’ombre, de braise et de mémoire prennent vie.',
      ch3Kicker: 'Dark Fantasy',
      ch3Title: 'Attiré par la dark fantasy et les mondes cachés',
      ch3P1Html:
        'La dark fantasy lui parlait bien avant qu’il n’essaie d’assembler ses propres mots — récits de royaumes brisés, mystères anciens, sentiers hantés et voyageurs imparfaits portant une mince flamme face aux ténèbres.',
      ch3P2Html:
        'Sur ce site, vous pouvez suivre ses réflexions nocturnes dans le <a href="./journal.html">Journal</a>, retracer son parcours sur <a href="./about.html">À propos</a> ou lui écrire via <a href="./contact.html">Contact</a> en sept langues et mode jour ou nuit.',
      ch4Kicker: 'Évasion',
      ch4Title: 'S’évader en écrivant et contant des histoires de nuits',
      ch4P1: 'Se sentir prisonnier de ce monde ne cesse pas en attendant une permission — cela cesse à l’instant où un conteur bâtit un autre ciel. Pour Stable Night, écrire et raconter les nuits n’est pas un passe-temps : c’est la seule évasion réelle.',
      ch4P2: 'Que vous soyez arrivé par curiosité ou parce que la nuit vous parle aussi, entrez doucement et restez un moment.',
      storyCtaJournal: 'Explorer le journal',
      storyCtaContact: 'Écrire un mot',
      journalEyebrow: 'Du journal',
      journalTitle: 'Notes nocturnes & dark fantasy',
      allEntries: 'Tous les textes',
      aboutEyebrow: 'Conteur Indie de Fantasy',
      aboutP1Html:
        'Stable Night est un conteur indie de fantasy attiré par la dark fantasy et par tout ce qu’enseigne la nuit. Fort d’un savoir né presque tout entier des heures sombres, il écrit pour dépasser un monde trop étroit.',
      aboutP2Html:
        'Ce recoin du web rassemble ses notes nocturnes, ses réflexions de dark fantasy et une porte ouverte pour d’autres voyageurs de la nuit.',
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
      lede: 'Conteur Indie de Fantasy. Attiré par la dark fantasy, façonné par la nuit, et s’évadant de ce monde en écrivant des histoires sur les nuits.',
      p1: 'Stable Night est un conteur indie de fantasy qui se sent véritablement chez lui dans l’obscurité. Tout ce qu’il sait lui vient de la nuit — ces longues heures silencieuses où le vacarme du monde diurne s’éteint enfin.',
      p2Html:
        'Pendant des années il s’est senti prisonnier d’un monde sans place pour l’émerveillement. Écrire et raconter les nuits est devenu son seul vrai moyen de s’évader — nourrissant le <a href="./journal.html">Journal</a> et la <a href="./books.html">bibliothèque</a> qui l’ont forgé.',
      p3: 'Il aime la dark fantasy non par désespoir, mais par sincérité : des mondes de ruines et de brume où la moindre lueur devient précieuse, et où la nuit est la seule langue capable de porter un récit.',
      p4Html:
        'Si les heures calmes vous parlent aussi ou pour partager une lecture de dark fantasy, écrivez-lui directement via la <a href="./contact.html">page contact</a>.',
      timelineEyebrow: 'Repères',
      timelineTitle: 'Le chemin parcouru',
      m1Label: 'Sentiment d’enfermement',
      m1Text: 'Étroit dans la routine du jour, il comprend que le vrai silence n’apparaît qu’après minuit.',
      m2Label: 'Dark fantasy & nuit',
      m2TextHtml:
        'S’éprend de la dark fantasy et des mondes d’ombre — marqué par des récits comme <em>Shadow Slave</em> et <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Crée stablenight.com comme foyer indépendant où le savoir nocturne devient récits et évasion.',
      m4Label: 'Histoires de nuits',
      m4Text: 'Écrit et raconte des histoires sur les nuits — traçant une voie libre faite d’ombre, d’imaginaire et d’espoir.',
      pressEyebrow: 'Convictions',
      pressTitle: 'Mots gardés dans le noir',
      q1: '« La nuit est la seule langue assez silencieuse pour laisser parler une vraie histoire. »',
      q1Cite: '— Note nocturne',
      q2: '« La dark fantasy nous rappelle que même au cœur de l’ombre, une petite braise refuse de s’éteindre. »',
      q2Cite: '— À propos de la dark fantasy',
      q3: '« Quand ce monde semble une cage, raconter la nuit est la manière d’en sortir. »',
      q3Cite: '— Stable Night',
    },
    journalPage: {
      eyebrow: 'Journal',
      title: 'Notes & essais',
      lede: 'Textes ponctuels sur la dark fantasy, la lecture nocturne et l’écriture après minuit.',
      empty: 'Aucune entrée sous ce filtre pour l’instant.',
      read: 'Lire',
      close: 'Fermer',
      filters: { all: 'Tout', Craft: 'Métier', Life: 'Vie' },
      tags: { Craft: 'Métier', Life: 'Vie' },
      posts: {
        'writing-the-middle': {
          title: 'Pourquoi la nuit est ma seule voix',
          readTime: '6 min',
          excerpt:
            'Le jour appartient au bruit et au devoir. Ce n’est qu’après minuit que l’air devient assez immobile pour qu’un récit sombre sorte de l’ombre.',
        },
        'notes-from-a-residency': {
          title: 'S’évader à travers l’obscurité',
          readTime: '4 min',
          excerpt:
            'Quand on se sent captif de ce monde, inventer ses propres nuits cesse d’être une fiction pour devenir de l’air.',
        },
        'reading-like-a-writer': {
          title: 'Pourquoi la dark fantasy demeure',
          readTime: '5 min',
          excerpt:
            'La dark fantasy ne détourne pas les yeux de l’ombre. Elle descend dans l’abîme pour voir quelle lumière survit.',
        },
        'the-book-that-found-me': {
          title: 'Ce qu’enseignent les heures de minuit',
          readTime: '4 min',
          excerpt:
            'Mon savoir vient moins des salles éclairées que des longues nuits passées à écouter la pluie et l’ombre.',
        },
        'drafting-in-the-dark': {
          title: 'Écrire dans l’obscurité',
          readTime: '7 min',
          excerpt:
            'Laisser une scène se déployer sans carte rigide — faire confiance à l’ombre, à la tension et à l’instinct.',
        },
        'letters-to-a-younger-self': {
          title: 'À quiconque se sent enfermé',
          readTime: '3 min',
          excerpt:
            'Trois rappels calmes pour quiconque veille après minuit en sentant les murs de ce monde se resserrer.',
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
      deskValue: 'Dark fantasy & histoires de nuit',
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
      tag: 'Indie-Fantasy-Geschichtenerzähler. Geschichten aus der Dunkelheit.',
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
      eyebrow: 'Indie-Fantasy-Erzähler',
      title: 'Die Nacht ist die einzige Sprache, die er spricht.',
      ledeHtml:
        'Gefangen im Lärm dieser Welt wendet sich Stable Night der Dark Fantasy und der Stille nach Mitternacht zu. Fast alles, was er weiß, stammt aus der Nacht — und Geschichten über Nächte zu schreiben ist sein einziger Ausweg.',
      ctaStory: 'Seine Geschichte lesen',
      ctaAbout: 'Über Stable Night',
      quote: '„Wenn sich diese Welt wie ein Käfig anfühlt, ist die Nacht die einzige unverschlossene Tür.“',
      quoteCite: '— Stable Night',
      statusLabel: 'Aktueller Stand',
      statusStep: 'Schritt 01 von 03 — Lernphase',
      statusMinimize: 'Details ausblenden',
      statusExpand: 'Details zeigen',
      statusHeading: 'Derzeit in der Lernphase',
      statusMessage:
        'Stable Night — Ich befinde mich gerade in der Lernphase, sammle Nachtgeschichten und verfeinere mein Handwerk, um bald mein erstes neues Buch oder eine Geschichte veröffentlichen zu können.',
      statusAction: 'Nachtnotizen lesen',
      statusS1: 'Lernen',
      statusS2: 'Entwürfe',
      statusS3: 'Veröffentlichung',
      storyEyebrow: 'Die Geschichte',
      storyHeading: 'Wer Stable Night ist und warum die Nacht für ihn spricht.',
      storyCaption:
        'Scrolle durch vier Kapitel, um einen Indie-Fantasy-Erzähler kennenzulernen, der den dunklen Stunden gehört und nur durch Geschichten über die Nacht entkommt.',
      ch1Nav: 'Gefangen & suchend',
      ch2Nav: 'Von der Nacht gelehrt',
      ch3Nav: 'Dark Fantasy',
      ch4Nav: 'Der einzige Ausweg',
      ch1Kicker: 'Ursprung',
      ch1Title: 'Eine stille Zuflucht außerhalb einer engen Welt',
      ch1P1: 'Menschen kommen auf stablenight.com, um den Menschen hinter dem Namen zu verstehen. Die Wahrheit beginnt mit Unruhe: sich zwischen den Wänden, Erwartungen und dem Lärm des Tages gefangen zu fühlen, ohne Raum für ein ehrliches Wort.',
      ch1P2: 'Diese Website ist kein Schaufenster. Sie ist eine eigene Laterne in der Dunkelheit — gebaut von einem Indie-Fantasy-Erzähler, der eine eigene Welt brauchte, um atmen zu können.',
      ch2Kicker: 'Die Nacht',
      ch2Title: 'Warum nur die Nacht seine Stimme ist',
      ch2P1: 'Fast alles, was Stable Night weiß, kommt aus der Nacht selbst. Wo das Tageslicht zerstreut und schnelle Antworten verlangt, ist die Nacht geduldig, weit und ruhig. In ihrer Stille wird Angst zu Atmosphäre und Schweigen zu Stimme.',
      ch2P2: 'Er liebt die Nacht, weil sie das einzige Medium ist, durch das er wirklich erzählen kann. Unter einem dunklen Himmel fällt das Gewicht des Tages ab, und Welten aus Schatten und Glut erwachen.',
      ch3Kicker: 'Dark Fantasy',
      ch3Title: 'Hingezogen zu Dark Fantasy & verborgenen Welten',
      ch3P1Html:
        'Dark Fantasy sprach zu ihm, lange bevor er eigene Sätze formte — Geschichten von zerbrochenen Reichen, alten Rätseln, düsteren Pfaden und fehlbaren Wanderern mit einer kleinen Flamme gegen übergroße Dunkelheit.',
      ch3P2Html:
        'Auf dieser Seite kannst du seine Mitternachtsnotizen im <a href="./journal.html">Journal</a> lesen, seinen Weg unter <a href="./about.html">Über</a> verfolgen oder über <a href="./contact.html">Kontakt</a> schreiben.',
      ch4Kicker: 'Ausweg',
      ch4Title: 'Entkommen durch Geschichten über Nächte',
      ch4P1: 'Sich in dieser Welt gefangen zu fühlen endet nicht durch Warten — es endet, sobald ein Erzähler einen anderen Himmel baut. Für Stable Night ist das Schreiben über Nächte kein Zeitvertreib, sondern der einzige echte Ausweg.',
      ch4P2: 'Ob du aus Neugier kamst oder weil auch die Nacht zu dir spricht — tritt leise ein und bleib eine Weile.',
      storyCtaJournal: 'Journal entdecken',
      storyCtaContact: 'Nachricht schreiben',
      journalEyebrow: 'Aus dem Journal',
      journalTitle: 'Nachtnotizen & Dark Fantasy',
      allEntries: 'Alle Einträge',
      aboutEyebrow: 'Indie-Fantasy-Erzähler',
      aboutP1Html:
        'Stable Night ist ein Indie-Fantasy-Erzähler, geprägt von Dark Fantasy und allem, was die Nacht lehrt. Mit Wissen fast ausschließlich aus den dunklen Stunden schreibt er, um einer zu engen Welt zu entkommen.',
      aboutP2Html:
        'Dieser Ort bewahrt seine Nachtnotizen, Dark-Fantasy-Gedanken und eine offene Tür für andere Nachtwanderer.',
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
      lede: 'Indie-Fantasy-Erzähler. Hingezogen zur Dark Fantasy, geformt von der Stille der Nacht, auf der Flucht aus dieser Welt durch Geschichten über Nächte.',
      p1: 'Stable Night ist ein Indie-Fantasy-Erzähler, der sich in der Dunkelheit zu Hause fühlt. Alles, was er weiß, wuchs aus der Nacht — den langen, stillen Stunden, wenn der Lärm des Tages verhallt.',
      p2Html:
        'Jahrelang fühlte er sich in einer Welt gefangen, die kaum Raum für Staunen lässt. Geschichten über Nächte zu schreiben wurde sein einziger wahrer Ausweg — festgehalten im <a href="./journal.html">Journal</a> und im <a href="./books.html">Leseregal</a>.',
      p3: 'Er liebt Dark Fantasy nicht aus Verzweiflung, sondern wegen ihrer Ehrlichkeit: Welten aus Ruinen und Nebel, in denen selbst eine schwache Laterne kostbar bleibt.',
      p4Html:
        'Wenn auch die stillen Stunden zu dir sprechen, schreib ihm direkt über die <a href="./contact.html">Kontaktseite</a>.',
      timelineEyebrow: 'Stationen',
      timelineTitle: 'Die Geschichte bisher',
      m1Label: 'Gefangen fühlen',
      m1Text: 'Wurde unruhig in der Routine des Tages und entdeckte, dass Stille erst nach Mitternacht kommt.',
      m2Label: 'Dark Fantasy & Nacht',
      m2TextHtml:
        'Verliebte sich in Dark Fantasy und Welten aus Schatten — geprägt von Werken wie <em>Shadow Slave</em> und <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Baute stablenight.com als unabhängiges Zuhause für Wissen aus der Nacht, Geschichten und Zuflucht.',
      m4Label: 'Geschichten über Nächte',
      m4Text: 'Schreibt und erzählt Geschichten über Nächte — als Ausweg aus Schatten, Fantasie und Hoffnung.',
      pressEyebrow: 'Überzeugungen',
      pressTitle: 'Worte in der Dunkelheit',
      q1: '„Die Nacht ist die einzige Sprache, die still genug ist, um eine wahre Geschichte sprechen zu lassen.“',
      q1Cite: '— Nachtnotiz',
      q2: '„Dark Fantasy erinnert uns daran, dass selbst im tiefen Schatten eine kleine Glut nicht erlischt.“',
      q2Cite: '— Über Dark Fantasy',
      q3: '„Wenn sich diese Welt wie ein Käfig anfühlt, ist das Erzählen von der Nacht der Schritt ins Freie.“',
      q3Cite: '— Stable Night',
    },
    journalPage: {
      eyebrow: 'Journal',
      title: 'Notizen & Essays',
      lede: 'Gedanken über Dark Fantasy, nächtliches Lesen und das Schreiben nach Mitternacht.',
      empty: 'Noch keine Einträge für diesen Filter.',
      read: 'Lesen',
      close: 'Schließen',
      filters: { all: 'Alle', Craft: 'Handwerk', Life: 'Leben' },
      tags: { Craft: 'Handwerk', Life: 'Leben' },
      posts: {
        'writing-the-middle': {
          title: 'Warum die Nacht meine einzige Stimme ist',
          readTime: '6 Min.',
          excerpt:
            'Der Tag gehört dem Lärm und der Pflicht. Erst nach Mitternacht steht die Luft still genug, damit Dark Fantasy aus den Schatten tritt.',
        },
        'notes-from-a-residency': {
          title: 'Durch die Dunkelheit entkommen',
          readTime: '4 Min.',
          excerpt:
            'Wenn man sich in dieser Welt gefangen fühlt, wird das Erfinden eigener Nächte so lebensnotwendig wie Luft.',
        },
        'reading-like-a-writer': {
          title: 'Warum Dark Fantasy bleibt',
          readTime: '5 Min.',
          excerpt:
            'Dark Fantasy wendet den Blick nicht vom Schatten ab. Sie tritt in den Abgrund, um zu prüfen, welches Licht überlebt.',
        },
        'the-book-that-found-me': {
          title: 'Was die Mitternachtsstunden lehren',
          readTime: '4 Min.',
          excerpt:
            'Mein Wissen stammt weniger aus hellen Räumen als aus langen Nächten mit Regen, Schatten und halben Gedanken.',
        },
        'drafting-in-the-dark': {
          title: 'Entwerfen im Dunkeln',
          readTime: '7 Min.',
          excerpt:
            'Eine Szene ohne starre Karte wachsen lassen — dem Schatten, der Spannung und dem Instinkt vertrauen.',
        },
        'letters-to-a-younger-self': {
          title: 'An alle, die sich gefangen fühlen',
          readTime: '3 Min.',
          excerpt:
            'Drei ruhige Erinnerungen für jeden, der nach Mitternacht wach liegt und spürt, wie die Wände näher rücken.',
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
      deskValue: 'Dark Fantasy & Nachtgeschichten',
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
      tag: 'Contador indie de fantasia. Histórias nascidas na escuridão.',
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
      eyebrow: 'Contador Indie de Fantasia',
      title: 'A noite é a única língua que ele sabe falar.',
      ledeHtml:
        'Preso dentro do ruído deste mundo, Stable Night volta-se para a fantasia sombria e a quietude depois da meia-noite. Quase tudo o que sabe aprendeu-o com a noite — e escrever histórias sobre noites é a sua única saída.',
      ctaStory: 'Ler a sua história',
      ctaAbout: 'Sobre Stable Night',
      quote: '“Quando este mundo parece uma jaula, a noite é a única porta que ficou destrancada.”',
      quoteCite: '— Stable Night',
      statusLabel: 'Estado atual',
      statusStep: 'Passo 01 de 03 — Aprendizagem',
      statusMinimize: 'Ocultar detalhes',
      statusExpand: 'Ver detalhes',
      statusHeading: 'Atualmente na etapa de aprendizagem',
      statusMessage:
        'Stable Night — Estou agora na fase de aprendizagem, a reunir histórias da noite e apurar a minha escrita para poder lançar em breve o meu novo livro ou conto.',
      statusAction: 'Ler notas da noite',
      statusS1: 'Aprender',
      statusS2: 'Rascunho',
      statusS3: 'Lançamento',
      storyEyebrow: 'A história',
      storyHeading: 'Quem é Stable Night e porque a noite fala por ele.',
      storyCaption:
        'Percorra quatro capítulos para conhecer um contador indie de fantasia que pertence às horas escuras e só escapa contando histórias da noite.',
      ch1Nav: 'Preso & em busca',
      ch2Nav: 'Ensinado pela noite',
      ch3Nav: 'Fantasia sombria',
      ch4Nav: 'A única saída',
      ch1Kicker: 'Origem',
      ch1Title: 'Um refúgio calmo fora de um mundo apertado',
      ch1P1: 'Quem chega a stablenight.com quer conhecer quem está por trás do nome. A verdade começa na inquietação: sentir-se preso entre as paredes, as expectativas e o ruído constante do mundo desperto, sem lugar honesto onde falar.',
      ch1P2: 'Este site não é uma montra nem uma loja. É uma lanterna independente acesa no escuro — erguida por um contador indie de fantasia que precisava de um mundo próprio apenas para respirar.',
      ch2Kicker: 'A Noite',
      ch2Title: 'Porque a noite é a sua única voz',
      ch2P1: 'Quase tudo o que Stable Night sabe vem da própria noite. Onde a luz do dia dispersa a atenção e exige respostas rápidas, a noite é paciente, vasta e serena. Na sua quietude, o medo torna-se atmosfera e o silêncio torna-se voz.',
      ch2P2: 'Ele ama a noite porque ela é o único meio pelo qual consegue realmente contar uma história. Sob um céu escuro, o peso do dia cai e mundos de sombra, brasa e memória começam a mover-se.',
      ch3Kicker: 'Fantasia Sombria',
      ch3Title: 'Atraído pela fantasia sombria & mundos ocultos',
      ch3P1Html:
        'A fantasia sombria falou-lhe muito antes de tentar moldar as próprias palavras — histórias de reinos partidos, mistérios antigos, trilhos assombrados e viajantes imperfeitos levando uma chama pequena contra uma escuridão imensa.',
      ch3P2Html:
        'Aqui pode acompanhar as suas reflexões noturnas no <a href="./journal.html">Diário</a>, seguir o seu percurso em <a href="./about.html">Sobre</a> ou escrever através da página <a href="./contact.html">Contacto</a>.',
      ch4Kicker: 'Fuga',
      ch4Title: 'Escapar escrevendo e contando histórias de noites',
      ch4P1: 'Sentir-se preso neste mundo não acaba à espera de permissão — acaba no instante em que um contador constrói outro céu. Para Stable Night, escrever e contar histórias sobre noites não é passatempo: é a única fuga real.',
      ch4P2: 'Quer tenha chegado por curiosidade ou porque a noite também lhe fala a si, entre devagar e fique um pouco.',
      storyCtaJournal: 'Explorar o diário',
      storyCtaContact: 'Escrever uma nota',
      journalEyebrow: 'Do diário',
      journalTitle: 'Notas noturnas & fantasia sombria',
      allEntries: 'Todos os textos',
      aboutEyebrow: 'Contador Indie de Fantasia',
      aboutP1Html:
        'Stable Night é um contador indie de fantasia atraído pela fantasia sombria e por tudo o que a noite ensina. Com saber moldado quase todo pelas horas escuras, escreve para escapar a um mundo demasiado pequeno.',
      aboutP2Html:
        'Este canto da web guarda as suas notas noturnas, reflexões sobre fantasia sombria e uma porta aberta para outros viajantes da noite.',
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
      lede: 'Contador Indie de Fantasia. Atraído pela fantasia sombria, moldado pela quietude da noite, e escapando deste mundo ao escrever histórias sobre noites.',
      p1: 'Stable Night é um contador indie de fantasia que se sente em casa na escuridão. Tudo o que sabe cresceu da noite — as longas horas silenciosas em que o ruído do mundo desperto finalmente se apaga.',
      p2Html:
        'Durante anos sentiu-se preso num mundo que deixa pouco espaço ao espanto. Escrever e contar histórias sobre noites tornou-se a sua única saída real — alimentando o <a href="./journal.html">Diário</a> e a <a href="./books.html">estante</a> que o formou.',
      p3: 'Ama a fantasia sombria não pelo desespero, mas pela honestidade: mundos de ruínas e nevoeiro onde até uma pequena lanterna é preciosa.',
      p4Html:
        'Se as horas tranquilas também lhe falam, escreva-lhe diretamente pela <a href="./contact.html">página de contacto</a>.',
      timelineEyebrow: 'Marcos',
      timelineTitle: 'A história até aqui',
      m1Label: 'Sentir-se preso',
      m1Text: 'Inquietou-se com a rotina do dia e descobriu que o silêncio verdadeiro chegava só após a meia-noite.',
      m2Label: 'Fantasia sombria & noite',
      m2TextHtml:
        'Apaixonou-se pela fantasia sombria e por mundos de sombra — marcado por obras como <em>Shadow Slave</em> e <em>Lord of Mysteries</em>.',
      m3Label: 'Stable Night',
      m3Text: 'Ergeu stablenight.com como lar independente onde o saber noturno se torna histórias e refúgio.',
      m4Label: 'Histórias de noites',
      m4Text: 'Escreve e conta histórias de noites — abrindo uma rota de fuga feita de sombra, imaginação e esperança.',
      pressEyebrow: 'Convicções',
      pressTitle: 'Palavras guardadas no escuro',
      q1: '“A noite é a única língua silenciosa o bastante para deixar falar uma história verdadeira.”',
      q1Cite: '— Nota noturna',
      q2: '“A fantasia sombria lembra que mesmo na sombra profunda, uma pequena brasa recusa apagar-se.”',
      q2Cite: '— Sobre fantasia sombria',
      q3: '“Quando este mundo parece uma jaula, contar histórias sobre a noite é a forma de sair lá para fora.”',
      q3Cite: '— Stable Night',
    },
    journalPage: {
      eyebrow: 'Diário',
      title: 'Notas & ensaios',
      lede: 'Escritos ocasionais sobre fantasia sombria, leitura noturna e escrita após a meia-noite.',
      empty: 'Ainda não há entradas neste filtro.',
      read: 'Ler',
      close: 'Fechar',
      filters: { all: 'Tudo', Craft: 'Ofício', Life: 'Vida' },
      tags: { Craft: 'Ofício', Life: 'Vida' },
      posts: {
        'writing-the-middle': {
          title: 'Porque a noite é a minha única voz',
          readTime: '6 min',
          excerpt:
            'O dia pertence ao ruído e ao dever. Só depois da meia-noite o ar fica imóvel o bastante para uma história sombria sair das sombras.',
        },
        'notes-from-a-residency': {
          title: 'Escapar através da escuridão',
          readTime: '4 min',
          excerpt:
            'Quando se sente preso neste mundo, inventar as próprias noites deixa de parecer ficção e começa a parecer ar.',
        },
        'reading-like-a-writer': {
          title: 'Porque perdura a fantasia sombria',
          readTime: '5 min',
          excerpt:
            'A fantasia sombria não desvia o olhar da sombra. Entra no abismo para testar que luz sobrevive.',
        },
        'the-book-that-found-me': {
          title: 'O que ensinam as horas da meia-noite',
          readTime: '4 min',
          excerpt:
            'O meu saber vem menos de salas iluminadas do que de longas noites a ouvir chuva, sombra e pensamentos.',
        },
        'drafting-in-the-dark': {
          title: 'Escrever às escuras',
          readTime: '7 min',
          excerpt:
            'Deixar uma cena crescer sem mapas rígidos — confiando na sombra, na tensão e no instinto.',
        },
        'letters-to-a-younger-self': {
          title: 'A quem se sente preso',
          readTime: '3 min',
          excerpt:
            'Três lembretes calmos para quem fica acordado após a meia-noite sentindo as paredes fechar-se.',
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
      deskValue: 'Fantasia sombria & histórias da noite',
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
