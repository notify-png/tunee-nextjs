import { lowerFirst, type LangConfig } from "../helpers";
import { slugData } from "./slug-data";

export const config: LangConfig = {
  names: {
    // Genre
    "pop": "Pop",
    "hip-hop": "Hip-Hop",
    "rock": "Rock",
    "edm": "EDM",
    "country": "Country",
    "kpop": "K-Pop",
    "latin": "Latin",
    "rnb": "R&B",
    "r-and-b": "R&B",
    "lofi": "Lofi",
    "jazz": "Jazz",
    "classical": "Clássica",
    "cinematic": "Cinemática",
    "phonk": "Phonk",
    "afrobeats": "Afrobeats",
    "amapiano": "Amapiano",
    "synthwave": "Synthwave",
    "indie-pop": "Indie Pop",
    "ambient": "Ambient",
    "jpop": "J-Pop",
    "drill": "Drill",
    "house": "House",
    "metal": "Metal",
    "blues": "Blues",
    "reggae": "Reggae",
    "folk": "Folk",
    "gospel": "Gospel",
    "bollywood": "Bollywood",
    "dubstep": "Dubstep",
    "trance": "Trance",
    "funk": "Funk",
    "arabic": "Árabe",
    "hindustani": "Hindustani",
    "celtic": "Celta",
    "flamenco": "Flamenco",
    "vaporwave": "Vaporwave",
    "hyperpop": "Hyperpop",
    // Instrument
    "acoustic-guitar": "Violão",
    "bagpipes": "Gaita de Foles",
    "bass": "Baixo",
    "cello": "Violoncelo",
    "drums": "Bateria",
    "electric-guitar": "Guitarra Elétrica",
    "erhu": "Erhu",
    "flute": "Flauta",
    "guitar": "Guitarra",
    "harp": "Harpa",
    "instrumental": "Instrumental",
    "organ": "Órgão",
    "oud": "Oud",
    "pan-flute": "Flauta de Pã",
    "piano": "Piano",
    "saxophone": "Saxofone",
    "sitar": "Sitar",
    "synth": "Sintetizador",
    "trumpet": "Trompete",
    "ukulele": "Ukulele",
    "violin": "Violino",
    // Mood
    "calm": "Calmo",
    "chillout": "Chillout",
    "dark": "Sombrio",
    "dramatic": "Dramático",
    "dreamy": "Sonhador",
    "energetic": "Energético",
    "epic": "Épico",
    "majestic": "Majestoso",
    "nostalgic": "Nostálgico",
    "romantic": "Romântico",
    "solemn": "Solene",
    "triumphant": "Triunfante",
    // Era
    "60s": "Anos 60",
    "70s": "Anos 70",
    "80s": "Anos 80",
    "90s": "Anos 90",
    "2000s": "Anos 2000",
    "2010s": "Anos 2010",
    // Use Case
    "ads": "Anúncios",
    "background": "Fundo",
    "corporate": "Corporativo",
    "film": "Cinema",
    "gaming": "Gaming",
    "meditation": "Meditação",
    "podcast": "Podcast",
    "sleep": "Sono",
    "streaming": "Streaming",
    "study": "Estudo",
    "tiktok": "TikTok",
    "video": "Vídeo",
    "wedding": "Casamento",
    "workout": "Treino",
    "youtube": "YouTube",
    // Inspired By
    "cyberpunk": "Cyberpunk",
    "dandd": "D&D",
    "final-fantasy": "Final Fantasy",
    "genshin": "Genshin",
    "mario": "Mario",
    "minecraft": "Minecraft",
    "persona": "Persona",
    "silent-hill": "Silent Hill",
    "studio-ghibli": "Studio Ghibli",
    "zelda": "Zelda",

    // 2026-10 批次 1：补齐高流量未登记 slug
    "professional": "Profissional",
    "choir": "Coral",
    "duet": "Dueto",
    "chinese-traditional": "Chinesa Tradicional",
    "mexican": "Mexicana",
    "ai-music-agent": "Agente Musical IA",
    "acapella": "A cappella",
    "a-cappella": "A cappella",
    "chant": "Canto",
    "anime": "Anime",
    "boss-battle-music": "Batalha de Chefe",
    "african": "Africana",
    "mix": "Mix",
    "trailer-music": "Trailer",
    "japanese": "Japonesa",
    "dance": "Dance",
    "vocal": "Vocal",
    "memphis": "Memphis",
    "slow": "Lenta",
    "8-bit": "8-Bit",
    // 2026-10 批次 2
    "gamelan": "Gamelão",
    "psytrance": "Psytrance",
    "hardcore": "Hardcore",
    "medieval": "Medieval",
    "spanish": "Espanhola",
    "sonata": "Sonata",
    "trap": "Trap",
    "gregorian-chant": "Canto Gregoriano",
    "balkan": "Balcânica",
    "future-bass": "Future Bass",
    "for-meditation-creators": "Para Meditação",
    "brass": "Metais",
    "brazilian": "Brasileira",
    "indonesian": "Indonésia",
    "horror": "Terror",
    "symphony": "Sinfonia",
    "fantasy-music": "Fantasia",
    "witch-house": "Witch House",
    "tropical": "Tropical",
    "glitch": "Glitch",
    "opera": "Ópera",
    "overture": "Abertura",
    "salsa": "Salsa",
    "tibetan": "Tibetana",
    "shoegaze": "Shoegaze",
    "symphonic-metal": "Symphonic Metal",
    "middle-eastern": "Oriente Médio",
    "irish": "Irlandesa",
    "film-score": "Trilha Sonora",
    "string": "Cordas",
    "techno": "Techno",
    "swing": "Swing",
    "gothic": "Gótica",
    "bossa-nova": "Bossa Nova",
    "cumbia": "Cumbia",
    "psychedelic": "Psicodélica",
    "epic-orchestral-music": "Épica Orquestral",
    "for-tiktok-creators": "Para TikTok",
    // 2026-10 批次 3
    "grime": "Grime",
    "menu-music": "Música de Menu",
    "bach": "Bach",
    "music-creation": "Criação Musical",
    "mariachi": "Mariachi",
    "city-pop": "City Pop",
    "string-quartet": "Quarteto de Cordas",
    "reggaeton": "Reggaeton",
    "metalcore": "Metalcore",
    "nordic-folk": "Folk Nórdico",
    "bluegrass": "Bluegrass",
    "for-djs": "Para DJs",
    "retrowave": "Retrowave",
    "emotional": "Emocional",
    "allegro": "Allegro",
    "rpg-music": "Música RPG",
    "japanese-traditional": "Japonesa Tradicional",
    "for-teachers": "Para Professores",
    "upbeat": "Animada",
    "percussion": "Percussão",
    "ballroom": "Salão de Baile",
    "for-small-businesses": "Para Pequenos Negócios",
    "industrial": "Industrial",
    "chillwave": "Chillwave",
    "bebop": "Bebop",
    "smooth-jazz": "Smooth Jazz",
    "chiptune": "Chiptune",
    "spiritual": "Espiritual",
    "vintage-production": "Produção Vintage",
    "future-funk": "Future Funk",
    "vlog": "Vlog",
    "indie": "Indie",
    "rap": "Rap",
    "baroque": "Barroca",
    "renaissance": "Renascimento",
    "lute": "Alaúde",
    "grunge": "Grunge",
    "jrpg-music": "Música JRPG",
    "analog": "Analógica",
    "disco": "Disco",
    "electro": "Electro",
    "waltz": "Valsa",
    "hypnagogic-pop": "Hypnagogic Pop",
    "for-content-creators": "Para Criadores",
    "alternative": "Alternativa",
    "world-music": "Música do Mundo",
    "polynesian": "Polinésia",
    "minimalist-classical": "Clássica Minimalista",
    "korean": "Coreana",
    // 2026-10 批次 4
    "nature": "Natureza",
    "c-pop": "C-Pop",
    "for-dancers": "Para Dançarinos",
    "quartet": "Quarteto",
    "mallsoft": "Mallsoft",
    "prelude": "Prelúdio",
    "highlife": "Highlife",
    "for-songwriters": "Para Autores de Canções",
    "commercial-music": "Música Comercial",
    "neoclassical": "Neoclássica",
    "adagio": "Adagio",
    "for-advertisers": "Para Anunciantes",
    "for-producers": "Para Produtores",
    "zen": "Zen",
    "for-video-editors": "Para Editores de Vídeo",
    "slushwave": "Slushwave",
    "punk": "Punk",
    "experimental": "Experimental",
    "concerto": "Concerto",
    "scottish": "Escocesa",
    "nocturne": "Noturno",
    "andean": "Andina",
    "space": "Espacial",
    "singer-songwriter": "Cantor-Compositor",
    "for-students": "Para Estudantes",
    "dungeon-music": "Música de Masmorra",
    "largo": "Largo",
    "eccojams": "Eccojams",
    "k-rnb": "K-R&B",
    "appalachian": "Apalache",
    "dreampunk": "Dreampunk",
    "contemporary-classical": "Clássica Contemporânea",
    "documentary-music": "Música Documental",
    "lo-fi-production": "Produção Lo-Fi",
    "arpeggio-production": "Produção Arpejo",
    "chamber-music": "Música de Câmara",
    "mandopop": "Mandopop",
    "hard-bop": "Hard Bop",
    "for-app-developers": "Para Desenvolvedores de Apps",
    "for-singers": "Para Cantores",
    "koto": "Koto",
    "for-wedding-creators": "Para Vídeos de Casamento",
    // 2026-10 批次 5（末批）
    "warm": "Quente",
    "hawaiian": "Havaiana",
    "electronic": "Eletrônica",
    "for-musicians": "Para Músicos",
    "romantic-mood": "Romance",
    "for-indie-game-developers": "Para Desenvolvedores Indie",
    "dream-pop": "Dream Pop",
    "for-composers": "Para Compositores",
    "modern": "Moderna",
    "ui-sound": "Som UI",
    "fast": "Rápida",
    "jazz-funk": "Jazz Funk",
    "polished-production": "Produção Polida",
    "atmospheric-production": "Produção Atmosférica",
    "ethnic": "Étnica",
    "intimate": "Íntima",
    "reverb-production": "Produção Reverb",
    "beat": "Beat",
    "viral": "Viral",
    "for-marketers": "Para Profissionais de Marketing",
    "open-world-music": "Música de Mundo Aberto",
    "sci-fi-horror-music": "Terror Sci-Fi",
    "acoustic-production": "Produção Acústica",
    "for-podcasters": "Para Podcasters",
    "urban": "Urbana",
    "cuban": "Cubana",
    "for-filmmakers": "Para Cineastas",
    "for-game-developers": "Para Desenvolvedores de Jogos",
    "soul": "Soul",
    "minimal-production": "Produção Mínima",
    "for-social-media-managers": "Para Gestores de Redes Sociais",
    "for-youtubers": "Para YouTubers",
    "raw-production": "Produção Crua",
    "eastern-european": "Leste Europeu",
    "exploration-music": "Música de Exploração",
    "for-video-creators": "Para Videomakers",
    "glo-fi": "Glo-Fi",
    "for-streamers": "Para Streamers",
    "chinese": "Chinesa",
    "english": "Inglesa",
    "instrumental-language": "Instrumental",
    "k-hip-hop": "K-Hip-Hop",
    // 2026-10 批次 1 补遗
    "orchestral": "Orquestral",
  },

  seoTitle: (name) => `Gerador de Música ${name} com IA | Tunee`,
  /* 长度压在 150 以内：normalizeMetaDescription 上限 155，截断后还会补一个句号，
     看起来像写完了。这个模板要容纳最长 31 字符的译名，所以空载必须留足余量。
     改之前先跑一遍 291 个 slug 的代入长度，别只看模板本身。 */
  seoDesc: (name) =>
    `Crie músicas ${name} com IA. Digite o que você quer e o Tunee gera faixas de alta qualidade em segundos. Comece grátis.`,

  heroTitle: (name) => `Crie música ${name} com IA`,
  heroSub: (name) =>
    `Descreva o que você imagina e gere faixas ${name} profissionais em segundos. Nenhum conhecimento musical necessário.`,
  badges: ["Alta Qualidade", "Uso Comercial", "Comece Grátis"],

  /* 人群页名称的句中形态。names 里是标题形态（Title Case），正文句子里要的是
     葡语常规写法：普通名词小写，品牌名保留大写。机械降首字母只救得了「Para」里
     的 P，救不了后面的实词（「para Autores de Canções」）；模板里 stepsSub /
     faqSub 走的整串 toLowerCase 更会把 DJs 毁成 djs。26 条逐个写出来。 */
  sentenceNames: {
    "for-advertisers": "para anunciantes",
    "for-app-developers": "para desenvolvedores de apps",
    "for-composers": "para compositores",
    "for-content-creators": "para criadores",
    "for-dancers": "para dançarinos",
    "for-djs": "para DJs",
    "for-filmmakers": "para cineastas",
    "for-game-developers": "para desenvolvedores de jogos",
    "for-indie-game-developers": "para desenvolvedores indie",
    "for-marketers": "para profissionais de marketing",
    "for-meditation-creators": "para meditação",
    "for-musicians": "para músicos",
    "for-podcasters": "para podcasters",
    "for-producers": "para produtores",
    "for-singers": "para cantores",
    "for-small-businesses": "para pequenos negócios",
    "for-social-media-managers": "para gestores de redes sociais",
    "for-songwriters": "para autores de canções",
    "for-streamers": "para streamers",
    "for-students": "para estudantes",
    "for-teachers": "para professores",
    "for-tiktok-creators": "para TikTok",
    "for-video-creators": "para videomakers",
    "for-video-editors": "para editores de vídeo",
    "for-wedding-creators": "para vídeos de casamento",
    "for-youtubers": "para YouTubers",
  },

  /* ── 人群页（creator-type）专用句式 ──
     常规模板假设 name 是曲风名词，人群名填进去是病句（见 helpers.ts 的 audience 注释）。
     只覆盖 SERP 与首屏看到的四个字段。 */
  audience: {
    seoTitle: (name) => `Gerador de Música com IA ${lowerFirst(name)} | Tunee`,
    seoDesc: (name) =>
      `Músicas ${lowerFirst(name)} com IA. Digite o que você quer e o Tunee gera faixas de alta qualidade em segundos. Comece grátis.`,
    heroTitle: (name) => `Crie música ${lowerFirst(name)} com IA`,
    heroSub: (name) =>
      `Descreva o que você imagina e gere faixas profissionais ${lowerFirst(name)} em segundos. Nenhum conhecimento musical necessário.`,
    /* 常规模板是「Prompts prontos para ${name}」，人群名本身带 para。 */
    promptTitle: (name) => `Prompts prontos ${lowerFirst(name)}`,

    /* 正文层。只覆盖常规模板把 name 当名词用、代入后真的读不通的那几处：
       「o para DJs」缺中心词、「de para DJs」与「para para DJs」两个介词连用、
       「no estilo para DJs」人群不是曲风。其余段落代入后本来就通顺，
       不覆盖——少一份要跟着英文走的译文。 */
    subgenreTitle: (name) => `Explore estilos de música ${lowerFirst(name)}`,
    dnaSub: (name) =>
      `Entenda os elementos que definem a música ${lowerFirst(name)} — ritmo, melodia e timbre — e veja como a IA aplica isso nas suas faixas.`,
    subgenreSub: (name) =>
      `A música ${lowerFirst(name)} tem diversos estilos. Escolha um deles e deixe a IA criar a faixa perfeita pra você.`,
    comparisonSub: (name) =>
      `Veja como o Tunee se compara às alternativas mais comuns na hora de conseguir música ${lowerFirst(name)}.`,
    /* 第 1 条代入「para TikTok」会变成「trilhas para TikTok perfeitas para TikTok」，
       第 4 条是「bases para DJs para gravar demos」两个 para 连用。其余四条代入后通顺，
       但 useCaseDescs 按下标取，所以六条都要写出来。 */
    useCaseDescs: [
      (name) =>
        `Crie trilhas ${lowerFirst(name)} para vídeos verticais curtos. Destaque seus Reels e Shorts com música original feita por IA.`,
      (name) =>
        `Gere música ${lowerFirst(name)} pronta para uso comercial em campanhas publicitárias, spots e vídeos promocionais com qualidade profissional.`,
      (name) =>
        `Produza trilhas sonoras ${lowerFirst(name)} sob medida para filmes, séries e documentários. A IA adapta o som ao clima de cada cena.`,
      (name) =>
        `Crie bases ${lowerFirst(name)} e grave demos vocais por cima. Perfeito para cantores e letristas.`,
      (name) =>
        `Gere faixas ${lowerFirst(name)} originais para playlists no Spotify, Apple Music e outras plataformas. IA cria variações infinitas.`,
      (name) =>
        `Crie trilhas ${lowerFirst(name)} para jogos e aplicativos, incluindo loops e música ambiente. Tudo gerado por IA em poucos cliques.`,
    ],
    faqs: [
      {
        q: (name) => `O que é um gerador de música ${lowerFirst(name)} com IA?`,
        a: (name) =>
          `É uma ferramenta que usa inteligência artificial para criar música ${lowerFirst(name)} a partir de instruções em texto. A IA aprendeu os padrões rítmicos, melódicos e de timbre, permitindo que qualquer pessoa gere faixas profissionais sem conhecimento técnico.`,
      },
      {
        q: (name) => `Como criar música ${lowerFirst(name)} com IA?`,
        a: (name) =>
          `É muito simples. Digite algo como "crie uma música ${lowerFirst(name)}" na caixa de texto, ou use um dos prompts prontos como ponto de partida. Em segundos a IA gera a faixa. Você pode ajustar andamento, instrumentos, humor e estrutura até ficar do seu jeito.`,
      },
      {
        q: (name) => `Posso usar as músicas ${lowerFirst(name)} geradas para fins comerciais?`,
        a: (name) =>
          `Sim! Todas as faixas ${lowerFirst(name)} criadas no Tunee são liberadas para uso comercial. Você pode usar em vídeos do YouTube, podcasts, anúncios, redes sociais e qualquer outro projeto sem preocupação com direitos autorais.`,
      },
      {
        q: (name) => `Preciso saber música para criar faixas ${lowerFirst(name)}?`,
        a: (name) =>
          `Não, você não precisa de nenhum conhecimento musical. A IA cuida de toda a parte técnica — basta descrever em texto o que você quer e a faixa ${lowerFirst(name)} é gerada automaticamente com qualidade profissional.`,
      },
      {
        q: (name) => `O gerador de música ${lowerFirst(name)} com IA é gratuito?`,
        a: (name) =>
          `Sim, o Tunee oferece um plano gratuito para você começar a criar música ${lowerFirst(name)} agora mesmo. Se precisar de mais funcionalidades ou downloads, há planos pagos com recursos extras.`,
      },
    ],
  },

  dnaTitle: (name) => `O DNA do som ${name}`,
  dnaSub: (name) =>
    `Entenda os elementos que definem o ${name} — ritmo, melodia e timbre — e veja como a IA aplica isso nas suas faixas.`,
  dnaSectionTitles: ["Ritmo & Andamento", "Melodia & Harmonia", "Timbre & Sonoridade", "Técnicas de Produção"],

  subgenreTitle: (name) => `Explore subgêneros de ${name}`,
  subgenreSub: (name) =>
    `O ${name} tem diversos estilos. Escolha um subgênero e deixe a IA criar a faixa perfeita pra você.`,

  comparisonTitle: (name) => `Compare geradores de música ${name} com IA`,
  comparisonSub: (name) =>
    `Veja como os principais geradores de música com IA se comparam e por que o Tunee é a melhor escolha para ${name}.`,
  compFeatureLabel: "Recurso",

  promptTitle: (name) => `Prompts prontos para ${name}`,
  promptSub: (name) =>
    `Copie um dos prompts abaixo e comece a gerar música ${name} agora mesmo. Personalize como quiser.`,

  useCaseTitle: (name) => `Onde usar música ${name}`,
  useCaseSub: (name) =>
    `Música ${name} gerada por IA se encaixa em diversos cenários. Veja as principais aplicações.`,
  useCases: [
    {
      title: "Redes Sociais",
      desc: (name) =>
        `Crie trilhas ${name} perfeitas para TikTok, Instagram Reels e Shorts. Destaque seus vídeos com música original feita por IA.`,
    },
    {
      title: "Anúncios",
      desc: (name) =>
        `Gere música ${name} pronta para uso comercial em campanhas publicitárias, spots e vídeos promocionais com qualidade profissional.`,
    },
    {
      title: "Cinema / TV",
      desc: (name) =>
        `Produza trilhas sonoras ${name} sob medida para filmes, séries e documentários. A IA adapta o som ao clima de cada cena.`,
    },
    {
      title: "Demos Vocais",
      desc: (name) =>
        `Crie bases ${name} para gravar demos vocais e acelerar seu processo de composição. Perfeito para cantores e letristas.`,
    },
    {
      title: "Playlists",
      desc: (name) =>
        `Gere faixas ${name} originais para playlists no Spotify, Apple Music e outras plataformas. IA cria variações infinitas.`,
    },
    {
      title: "Jogos / Apps",
      desc: (name) =>
        `Crie trilhas ${name} para jogos e aplicativos, incluindo loops e música ambiente. Tudo gerado por IA em poucos cliques.`,
    },
  ],

  faqs: [
    {
      q: (name) => `O que é um gerador de música ${name} com IA?`,
      a: (name) =>
        `É uma ferramenta que usa inteligência artificial para criar músicas no estilo ${name} a partir de instruções em texto. A IA aprendeu os padrões rítmicos, melódicos e de timbre do ${name}, permitindo que qualquer pessoa gere faixas profissionais sem conhecimento técnico.`,
    },
    {
      q: (name) => `Como criar música ${name} com IA?`,
      a: (name) =>
        `É muito simples. Digite algo como "crie uma música ${name}" na caixa de texto, ou use um dos prompts prontos como ponto de partida. Em segundos a IA gera a faixa. Você pode ajustar andamento, instrumentos, humor e estrutura até ficar do seu jeito.`,
    },
    {
      q: (name) => `Posso usar as músicas ${name} geradas para fins comerciais?`,
      a: (name) =>
        `Sim! Todas as faixas ${name} criadas no Tunee são liberadas para uso comercial. Você pode usar em vídeos do YouTube, podcasts, anúncios, redes sociais e qualquer outro projeto sem preocupação com direitos autorais.`,
    },
    {
      q: (name) => `Preciso saber música para usar o gerador de ${name}?`,
      a: (name) =>
        `Não, você não precisa de nenhum conhecimento musical. A IA cuida de toda a parte técnica — basta descrever em texto o que você quer e a faixa ${name} é gerada automaticamente com qualidade profissional.`,
    },
    {
      q: (name) => `O gerador de música ${name} com IA é gratuito?`,
      a: (name) =>
        `Sim, o Tunee oferece um plano gratuito para você começar a criar música ${name} agora mesmo. Se precisar de mais funcionalidades ou downloads, há planos pagos com recursos extras.`,
    },
  ],

  chatUser: (name) => `Crie uma música ${name} pra mim`,
  chatAi: (name) =>
    `Pronto! Sua faixa ${name} foi gerada. Aperte play para ouvir e, se curtir, faça o download.`,

  finalCtaTitle: (name) => `Crie sua música ${name} agora`,
  finalCtaSub: (name) =>
    `Use o poder da IA para gerar faixas ${name} únicas em segundos. Comece de graça.`,
  finalCtaButton: "Começar Grátis",
  slugData,
};
