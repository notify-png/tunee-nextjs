import { lowerFirst, type LangConfig } from "../helpers";
import { slugData } from "./slug-data";

export const config: LangConfig = {
  /* ── Display names (slug → German) ── */
  names: {
    // Genre
    pop: "Pop",
    "hip-hop": "Hip-Hop",
    rock: "Rock",
    edm: "EDM",
    country: "Country",
    kpop: "K-Pop",
    latin: "Latin",
    rnb: "R&B",
    "r-and-b": "R&B",
    lofi: "Lofi",
    jazz: "Jazz",
    classical: "Klassik",
    cinematic: "Filmmusik",
    phonk: "Phonk",
    afrobeats: "Afrobeats",
    amapiano: "Amapiano",
    synthwave: "Synthwave",
    "indie-pop": "Indie Pop",
    ambient: "Ambient",
    jpop: "J-Pop",
    drill: "Drill",
    house: "House",
    metal: "Metal",
    blues: "Blues",
    reggae: "Reggae",
    folk: "Folk",
    gospel: "Gospel",
    bollywood: "Bollywood",
    dubstep: "Dubstep",
    trance: "Trance",
    funk: "Funk",
    arabic: "Arabisch",
    hindustani: "Hindustani",
    celtic: "Keltisch",
    flamenco: "Flamenco",
    vaporwave: "Vaporwave",
    hyperpop: "Hyperpop",
    // Instrument
    "acoustic-guitar": "Akustikgitarre",
    bagpipes: "Dudelsack",
    bass: "Bass",
    cello: "Cello",
    drums: "Schlagzeug",
    "electric-guitar": "E-Gitarre",
    erhu: "Erhu",
    flute: "Flöte",
    guitar: "Gitarre",
    harp: "Harfe",
    instrumental: "Instrumental",
    organ: "Orgel",
    oud: "Oud",
    "pan-flute": "Panflöte",
    piano: "Klavier",
    saxophone: "Saxophon",
    sitar: "Sitar",
    synth: "Synthesizer",
    trumpet: "Trompete",
    ukulele: "Ukulele",
    violin: "Geige",
    // Mood
    calm: "Ruhig",
    chillout: "Chillout",
    dark: "Dunkel",
    dramatic: "Dramatisch",
    dreamy: "Verträumt",
    energetic: "Energetisch",
    epic: "Episch",
    majestic: "Majestätisch",
    nostalgic: "Nostalgisch",
    romantic: "Romantisch",
    solemn: "Feierlich",
    triumphant: "Triumphierend",
    // Era
    "60s": "60er",
    "70s": "70er",
    "80s": "80er",
    "90s": "90er",
    "2000s": "2000er",
    "2010s": "2010er",
    // Use Case
    ads: "Werbung",
    background: "Hintergrund",
    corporate: "Unternehmens",
    film: "Film",
    gaming: "Gaming",
    meditation: "Meditation",
    podcast: "Podcast",
    sleep: "Schlaf",
    streaming: "Streaming",
    study: "Lernen",
    tiktok: "TikTok",
    video: "Video",
    wedding: "Hochzeit",
    workout: "Training",
    youtube: "YouTube",
    // Inspired By
    cyberpunk: "Cyberpunk",
    dandd: "D&D",
    "final-fantasy": "Final Fantasy",
    genshin: "Genshin",
    mario: "Mario",
    minecraft: "Minecraft",
    persona: "Persona",
    "silent-hill": "Silent Hill",
    "studio-ghibli": "Studio Ghibli",
    zelda: "Zelda",

    // 2026-10 批次 1：补齐高流量未登记 slug
    "professional": "Professional",
    "choir": "Chor",
    "duet": "Duett",
    "chinese-traditional": "Chinesisch Traditionell",
    "mexican": "Mexikanisch",
    "ai-music-agent": "KI-Musik-Agent",
    "acapella": "A cappella",
    "a-cappella": "A cappella",
    "chant": "Choral",
    "anime": "Anime",
    "boss-battle-music": "Bosskampf",
    "african": "Afrikanisch",
    "mix": "Mix",
    "trailer-music": "Trailer",
    "japanese": "Japanisch",
    "dance": "Dance",
    "vocal": "Vocal",
    "memphis": "Memphis",
    "slow": "Slow",
    "8-bit": "8-Bit",
    // 2026-10 批次 2
    "gamelan": "Gamelan",
    "psytrance": "Psytrance",
    "hardcore": "Hardcore",
    "medieval": "Mittelalterlich",
    "spanish": "Spanisch",
    "sonata": "Sonate",
    "trap": "Trap",
    "gregorian-chant": "Gregorianischer Choral",
    "balkan": "Balkan",
    "future-bass": "Future Bass",
    "for-meditation-creators": "Für Meditation",
    "brass": "Blechbläser",
    "brazilian": "Brasilianisch",
    "indonesian": "Indonesisch",
    "horror": "Horror",
    "symphony": "Symphonie",
    "fantasy-music": "Fantasy",
    "witch-house": "Witch House",
    "tropical": "Tropical",
    "glitch": "Glitch",
    "opera": "Oper",
    "overture": "Ouvertüre",
    "salsa": "Salsa",
    "tibetan": "Tibetisch",
    "shoegaze": "Shoegaze",
    "symphonic-metal": "Symphonic Metal",
    "middle-eastern": "Nahöstlich",
    "irish": "Irisch",
    "film-score": "Filmmusik",
    "string": "Streicher",
    "techno": "Techno",
    "swing": "Swing",
    "gothic": "Gotisch",
    "bossa-nova": "Bossa Nova",
    "cumbia": "Cumbia",
    "psychedelic": "Psychedelisch",
    "epic-orchestral-music": "Episch Orchestral",
    "for-tiktok-creators": "Für TikTok",
    // 2026-10 批次 3
    "grime": "Grime",
    "menu-music": "Menümusik",
    "bach": "Bach",
    "music-creation": "Musikerstellung",
    "mariachi": "Mariachi",
    "city-pop": "City Pop",
    "string-quartet": "Streichquartett",
    "reggaeton": "Reggaeton",
    "metalcore": "Metalcore",
    "nordic-folk": "Nordischer Folk",
    "bluegrass": "Bluegrass",
    "for-djs": "Für DJs",
    "retrowave": "Retrowave",
    "emotional": "Emotional",
    "allegro": "Allegro",
    "rpg-music": "RPG-Musik",
    "japanese-traditional": "Japanisch Traditionell",
    "for-teachers": "Für Lehrer",
    "upbeat": "Schwungvoll",
    "percussion": "Percussion",
    "ballroom": "Ballsaal",
    "for-small-businesses": "Für Kleinunternehmen",
    "industrial": "Industrial",
    "chillwave": "Chillwave",
    "bebop": "Bebop",
    "smooth-jazz": "Smooth Jazz",
    "chiptune": "Chiptune",
    "spiritual": "Spirituell",
    "vintage-production": "Vintage Produktion",
    "future-funk": "Future Funk",
    "vlog": "Vlog",
    "indie": "Indie",
    "rap": "Rap",
    "baroque": "Barock",
    "renaissance": "Renaissance",
    "lute": "Laute",
    "grunge": "Grunge",
    "jrpg-music": "JRPG-Musik",
    "analog": "Analog",
    "disco": "Disco",
    "electro": "Electro",
    "waltz": "Walzer",
    "hypnagogic-pop": "Hypnagogic Pop",
    "for-content-creators": "Für Content Creator",
    "alternative": "Alternative",
    "world-music": "Weltmusik",
    "polynesian": "Polynesisch",
    "minimalist-classical": "Minimalistische Klassik",
    "korean": "Koreanisch",
    // 2026-10 批次 4
    "nature": "Natur",
    "c-pop": "C-Pop",
    "for-dancers": "Für Tänzer",
    "quartet": "Quartett",
    "mallsoft": "Mallsoft",
    "prelude": "Präludium",
    "highlife": "Highlife",
    "for-songwriters": "Für Songwriter",
    "commercial-music": "Werbemusik",
    "neoclassical": "Neoklassik",
    "adagio": "Adagio",
    "for-advertisers": "Für Werbetreibende",
    "for-producers": "Für Produzenten",
    "zen": "Zen",
    "for-video-editors": "Für Videoeditoren",
    "slushwave": "Slushwave",
    "punk": "Punk",
    "experimental": "Experimentell",
    "concerto": "Konzert",
    "scottish": "Schottisch",
    "nocturne": "Nocturne",
    "andean": "Andin",
    "space": "Space",
    "singer-songwriter": "Singer-Songwriter",
    "for-students": "Für Studenten",
    "dungeon-music": "Dungeon-Musik",
    "largo": "Largo",
    "eccojams": "Eccojams",
    "k-rnb": "K-R&B",
    "appalachian": "Appalachian",
    "dreampunk": "Dreampunk",
    "contemporary-classical": "Zeitgenössische Klassik",
    "documentary-music": "Dokumentarmusik",
    "lo-fi-production": "Lo-Fi Produktion",
    "arpeggio-production": "Arpeggio Produktion",
    "chamber-music": "Kammermusik",
    "mandopop": "Mandopop",
    "hard-bop": "Hard Bop",
    "for-app-developers": "Für App-Entwickler",
    "for-singers": "Für Sänger",
    "koto": "Koto",
    "for-wedding-creators": "Für Hochzeitsvideos",
    // 2026-10 批次 5（末批）
    "warm": "Warm",
    "hawaiian": "Hawaiianisch",
    "electronic": "Elektronisch",
    "for-musicians": "Für Musiker",
    "romantic-mood": "Romantik",
    "for-indie-game-developers": "Für Indie-Entwickler",
    "dream-pop": "Dream Pop",
    "for-composers": "Für Komponisten",
    "modern": "Modern",
    "ui-sound": "UI-Sound",
    "fast": "Schnell",
    "jazz-funk": "Jazz Funk",
    "polished-production": "Polierte Produktion",
    "atmospheric-production": "Atmosphärische Produktion",
    "ethnic": "Ethnisch",
    "intimate": "Intim",
    "reverb-production": "Reverb Produktion",
    "beat": "Beat",
    "viral": "Viral",
    "for-marketers": "Für Marketer",
    "open-world-music": "Open-World-Musik",
    "sci-fi-horror-music": "Sci-Fi Horror",
    "acoustic-production": "Akustische Produktion",
    "for-podcasters": "Für Podcaster",
    "urban": "Urban",
    "cuban": "Kubanisch",
    "for-filmmakers": "Für Filmemacher",
    "for-game-developers": "Für Spieleentwickler",
    "soul": "Soul",
    "minimal-production": "Minimale Produktion",
    "for-social-media-managers": "Für Social Media Manager",
    "for-youtubers": "Für YouTuber",
    "raw-production": "Rohe Produktion",
    "eastern-european": "Osteuropäisch",
    "exploration-music": "Erkundungsmusik",
    "for-video-creators": "Für Videomacher",
    "glo-fi": "Glo-Fi",
    "for-streamers": "Für Streamer",
    "chinese": "Chinesisch",
    "english": "Englisch",
    "instrumental-language": "Instrumental",
    "k-hip-hop": "K-Hip-Hop",
    // 2026-10 补齐历史缺口
    "orchestral": "Orchestral",
  },

  /* ── SEO ── */
  seoTitle: (n) => `${n}-Musikgenerator | Tunee AI`,
  /* 长度压在 150 以内：normalizeMetaDescription 上限 155，截断后还会补一个句号，
     看起来像写完了。这个模板要容纳最长 31 字符的译名，所以空载必须留足余量。
     改之前先跑一遍 291 个 slug 的代入长度，别只看模板本身。 */
  seoDesc: (n) =>
    `Erstelle ${n}-Musik mit Tunees KI-Generator. Beschreibe deine Idee per Chat — keine Vorkenntnisse nötig. Kostenlos starten.`,

  /* ── Hero ── */
  heroTitle: (n) => `${n}\nMusikgenerator`,
  heroSub: (n) =>
    `Beschreibe den Sound, den du dir vorstellst, und lass den Music Agent daraus einen professionellen ${n}-Track machen. Kein Fachwissen nötig — einfach loslegen.`,
  badges: ["300+ Prompts", "25.000+ erstellte Tracks", "Kommerziell nutzbar"],

  /* 人群页名称的句中形态。names 里是标题形态，句中要小写的 für，但德语名词
     保持大写——模板里 stepsSub / faqSub 走的是整串 toLowerCase，会毁成
     «für djs-Musik»、«für app-entwickler»。26 条逐个写出来。 */
  sentenceNames: {
    "for-advertisers": "für Werbetreibende",
    "for-app-developers": "für App-Entwickler",
    "for-composers": "für Komponisten",
    "for-content-creators": "für Content Creator",
    "for-dancers": "für Tänzer",
    "for-djs": "für DJs",
    "for-filmmakers": "für Filmemacher",
    "for-game-developers": "für Spieleentwickler",
    "for-indie-game-developers": "für Indie-Entwickler",
    "for-marketers": "für Marketer",
    "for-meditation-creators": "für Meditation",
    "for-musicians": "für Musiker",
    "for-podcasters": "für Podcaster",
    "for-producers": "für Produzenten",
    "for-singers": "für Sänger",
    "for-small-businesses": "für Kleinunternehmen",
    "for-social-media-managers": "für Social Media Manager",
    "for-songwriters": "für Songwriter",
    "for-streamers": "für Streamer",
    "for-students": "für Studenten",
    "for-teachers": "für Lehrer",
    "for-tiktok-creators": "für TikTok",
    "for-video-creators": "für Videomacher",
    "for-video-editors": "für Videoeditoren",
    "for-wedding-creators": "für Hochzeitsvideos",
    "for-youtubers": "für YouTuber",
  },

  /* ── DNA section ── */
  /* ── 人群页（creator-type）专用句式 ──
     常规模板假设 name 是曲风名词，人群名填进去是病句（见 helpers.ts 的 audience 注释）。
     只覆盖 SERP 与首屏看到的四个字段。 */
  audience: {
    seoTitle: (n) => `Musikgenerator ${lowerFirst(n)} | Tunee AI`,
    seoDesc: (n) =>
      `Musik ${lowerFirst(n)} mit Tunees KI-Generator. Beschreibe deine Idee per Chat — keine Vorkenntnisse nötig. Kostenlos starten.`,
    heroTitle: (n) => `Musikgenerator\n${lowerFirst(n)}`,
    heroSub: (n) =>
      `Beschreibe den Sound, den du dir vorstellst, und lass den Music Agent daraus einen professionellen Track ${lowerFirst(n)} machen. Kein Fachwissen nötig.`,
    /* 德语的连字符构词要求前面是名词，而人群名是介词短语——
       「Für DJs-DNA」是错的。改成让介词短语修饰 Musik。 */
    dnaTitle: (n) => `Die DNA der Musik ${lowerFirst(n)}`,
    subgenreTitle: (n) => `Das Spektrum der Musik ${lowerFirst(n)}`,
    comparisonTitle: (n) => `Musik ${lowerFirst(n)} im Vergleich`,
    promptTitle: (n) => `Fertige Prompts ${lowerFirst(n)}`,
    useCaseTitle: (n) => `Musik ${lowerFirst(n)} im Einsatz`,
    finalCtaTitle: (n) => `Bereit für deine eigene\nMusik ${lowerFirst(n)}?`,

    /* 正文层。常规模板全程用连字符复合词（`${n}-Sound`、`${n}-Track`），
       而连字符前必须是名词——人群名是介词短语，拼出来是「Für DJs-Sound」。
       这里一律改成「中心词 + für X」：Sound der Musik für DJs、Track für DJs。 */
    dnaSub: (n) =>
      `Die vier Bausteine, die den Sound der Musik ${lowerFirst(n)} ausmachen — Ursprung, Struktur, Instrumente und Harmonik.`,
    subgenreSub: (n) =>
      `Sechs eigenständige Spielarten der Musik ${lowerFirst(n)} — jede mit eigenem Tempo, Klangbild und Charakter.`,
    comparisonSub: (n) =>
      `So schneidet Musik ${lowerFirst(n)} im Vergleich zu den gängigen Alternativen bei den wichtigsten Merkmalen ab.`,
    promptSub: (n) =>
      `Kuratierte Prompts rund um Musik ${lowerFirst(n)} — kopieren und sofort loslegen.`,
    useCaseSub: (n) =>
      `Praxisszenarien, in denen Musik ${lowerFirst(n)} glänzt — von Social Media bis zur großen Leinwand.`,
    finalCtaSub: (n) =>
      `Von der ersten Idee zum fertigen Track — deine Musik ${lowerFirst(n)} in wenigen Minuten.`,
    useCaseDescs: [
      (n) =>
        `Kurze, einprägsame Tracks ${lowerFirst(n)} — gemacht für vertikale Kurzvideos und maximale Reichweite.`,
      (n) =>
        `Professionelle Musik ${lowerFirst(n)} setzt den Ton für Markenkampagnen — von Produktlaunches bis Lifestyle-Werbung.`,
      (n) =>
        `Tracks ${lowerFirst(n)} treiben Montagen, Titelsequenzen und stimmungsvolle Szenen in Filmen, Serien und Streaming-Formaten.`,
      (n) =>
        `Erstelle instrumentale Grundlagen ${lowerFirst(n)}, um Gesangsdemos, Topline-Melodien und Songwriter-Showcases aufzunehmen.`,
      (n) =>
        `Fülle stimmungsbasierte Playlists — Workout, Chill, Fokus, Party — mit originalen Tracks ${lowerFirst(n)} in Radioqualität.`,
      (n) =>
        `Instrumentals ${lowerFirst(n)} liefern den perfekten Soundtrack für Mobile Games, Fitness-Apps und interaktive Erlebnisse.`,
    ],
    faqs: [
      {
        q: (n) => `Darf ich Tracks ${lowerFirst(n)} kommerziell nutzen?`,
        a: () =>
          `Ja. Alle mit Tunee erstellten Tracks sind für die kommerzielle Nutzung freigegeben — YouTube, Werbung, Spiele, Podcasts und mehr. Keine Lizenzgebühren, kein Papierkram.`,
      },
      {
        q: (n) => `Welche Stilrichtungen ${lowerFirst(n)} kann die KI erzeugen?`,
        a: () =>
          `Alle gängigen Stilrichtungen werden unterstützt. Du kannst auch Stile mischen, um einen einzigartigen Sound zu erzeugen. Beschreibe einfach, was du dir vorstellst.`,
      },
      {
        q: () => `Kann ich Arrangement und Klang steuern?`,
        a: () =>
          `Absolut. Gib Gesangsstil, Instrumente, Tempo und Songstruktur an. Von der reduzierten Akustikversion bis zum vollen Orchesterarrangement — du bestimmst die Richtung.`,
      },
      {
        q: (n) => `Brauche ich Musikproduktions-Erfahrung, um Tracks ${lowerFirst(n)} zu erstellen?`,
        a: () =>
          `Überhaupt nicht. Beschreibe einfach in eigenen Worten, was du möchtest — zum Beispiel „energetischer Sommerhit“ oder „düsterer Synthwave-Track“. Die KI kümmert sich um BPM, Tonart, Arrangement und Mix.`,
      },
      {
        q: () => `Wie bekomme ich einen Sound ähnlich einem bestimmten Künstler oder einer Ära?`,
        a: () =>
          `Nenne den Künstler oder die Epoche in deinem Prompt. Zum Beispiel „80er Synthpop wie Depeche Mode“ oder „moderner Pop wie Dua Lipa“. Verfeinere das Ergebnis im Chat, bis es passt.`,
      },
    ],
    chatUser: (n) =>
      `Erstelle einen Track ${lowerFirst(n)}, eingängig und energiegeladen, 120 BPM, C-Dur`,
    chatAi: (n) =>
      `Hier ist dein Track ${lowerFirst(n)} — mit treibendem Beat, eingängigem Hook und einem Arrangement, das sofort ins Ohr geht.`,
  },

  dnaTitle: (n) => `${n}-DNA`,
  dnaSub: (n) =>
    `Die vier Bausteine, die den ${n}-Sound ausmachen — Ursprung, Struktur, Instrumente und Harmonik.`,
  dnaSectionTitles: [
    "Ursprung & Entwicklung",
    "Songstruktur",
    "Typische Instrumente",
    "Harmonik & Hooks",
  ],

  /* ── Subgenres ── */
  subgenreTitle: (n) => `${n}-Spektrum entdecken`,
  subgenreSub: (n) =>
    `Sechs eigenständige Subgenres innerhalb von ${n} — jedes mit eigenem Tempo, Klangbild und Charakter.`,

  /* ── Comparison ── */
  comparisonTitle: (n) => `${n} im Vergleich`,
  comparisonSub: (n) =>
    `So schneidet ${n} im Vergleich zu verwandten Genres bei den wichtigsten musikalischen Merkmalen ab.`,
  compFeatureLabel: "Merkmal",

  /* ── Prompts ── */
  promptTitle: (n) => `Fertige ${n}-Prompts`,
  promptSub: (n) =>
    `Kuratierte Prompts für jede ${n}-Stimmung — kopieren und sofort loslegen.`,

  /* ── Use Cases ── */
  useCaseTitle: (n) => `${n} im Einsatz`,
  useCaseSub: (n) =>
    `Praxisszenarien, in denen ${n}-Musik glänzt — von Social Media bis zur großen Leinwand.`,
  useCases: [
    {
      title: "Soziale Medien",
      desc: (n) =>
        `Kurze, einprägsame ${n}-Tracks, perfekt für TikTok, Reels und Shorts — gemacht für maximale Reichweite und Engagement.`,
    },
    {
      title: "Werbung",
      desc: (n) =>
        `Professionelle ${n}-Musik setzt den Ton für Markenkampagnen — von Produktlaunches bis Lifestyle-Werbung.`,
    },
    {
      title: "Film & TV",
      desc: (n) =>
        `${n}-Tracks treiben Montagen, Titelsequenzen und stimmungsvolle Szenen in Filmen, Serien und Streaming-Formaten.`,
    },
    {
      title: "Gesangsdemos",
      desc: (n) =>
        `Erstelle instrumentale ${n}-Grundlagen, um Gesangsdemos, Topline-Melodien und Songwriter-Showcases aufzunehmen.`,
    },
    {
      title: "Playlists",
      desc: (n) =>
        `Fülle stimmungsbasierte Playlists — Workout, Chill, Fokus, Party — mit originalen ${n}-Tracks in Radioqualität.`,
    },
    {
      title: "Spiele & Apps",
      desc: (n) =>
        `${n}-Instrumentals liefern den perfekten Soundtrack für Mobile Games, Fitness-Apps und interaktive Erlebnisse.`,
    },
  ],

  /* ── FAQs ── */
  faqs: [
    {
      q: (n) => `Darf ich ${n}-Tracks kommerziell nutzen?`,
      a: (n) =>
        `Ja. Alle mit Tunee erstellten Tracks sind für die kommerzielle Nutzung freigegeben — YouTube, Werbung, Spiele, Podcasts und mehr. Keine Lizenzgebühren, kein Papierkram.`,
    },
    {
      q: (n) => `Welche ${n}-Subgenres kann die KI erzeugen?`,
      a: (n) =>
        `Alle gängigen Subgenres werden unterstützt. Du kannst auch Stile mischen, um einen einzigartigen Sound zu erzeugen. Beschreibe einfach, was du dir vorstellst.`,
    },
    {
      q: (n) => `Kann ich Arrangement und Klang steuern?`,
      a: (n) =>
        `Absolut. Gib Gesangsstil, Instrumente, Tempo und Songstruktur an. Von der reduzierten Akustikversion bis zum vollen Orchesterarrangement — du bestimmst die Richtung.`,
    },
    {
      q: (n) => `Brauche ich Musikproduktions-Erfahrung, um ${n}-Tracks zu erstellen?`,
      a: (n) =>
        `Überhaupt nicht. Beschreibe einfach in eigenen Worten, was du möchtest — zum Beispiel „energetischer Sommerhit" oder „düsterer Synthwave-Track". Die KI kümmert sich um BPM, Tonart, Arrangement und Mix.`,
    },
    {
      q: (n) => `Wie bekomme ich einen Sound ähnlich einem bestimmten Künstler oder einer Ära?`,
      a: (n) =>
        `Nenne den Künstler oder die Epoche in deinem Prompt. Zum Beispiel „80er Synthpop wie Depeche Mode" oder „moderner Pop wie Dua Lipa". Verfeinere das Ergebnis im Chat, bis es passt.`,
    },
  ],

  /* ── Chat demo ── */
  chatUser: (n) =>
    `Erstelle einen ${n}-Track, eingängig und energiegeladen, 120 BPM, C-Dur`,
  chatAi: (n) =>
    `Hier ist dein ${n}-Track — mit treibendem Beat, eingängigem Hook und einem Arrangement, das sofort ins Ohr geht.`,

  /* ── Final CTA ── */
  finalCtaTitle: (n) => `Bereit, deine eigene\n${n}-Musik zu erstellen?`,
  finalCtaSub: (n) =>
    `Von der ersten Idee zum fertigen Track — bringe deine ${n}-Vision in wenigen Minuten zum Leben.`,
  finalCtaButton: "Jetzt loslegen",
  slugData,
};
