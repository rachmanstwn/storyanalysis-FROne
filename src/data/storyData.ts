export type ChapterTheme =
  | 'scrapbook'
  | 'coastal'
  | 'roadtrip'
  | 'birthday'
  | 'editorial'
  | 'quiet'
  | 'flight'
  | 'dinner'
  | 'sandy'
  | 'hearts'
  | 'polaroid'
  | 'film'
  | 'climax';

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  location: string;
  actLabel?: string;
  imageSrc: string;
  imageAlt: string;
  orientation: 'portrait' | 'landscape';
  theme: ChapterTheme;
  paragraphs: string[];
  highlightQuote?: string;
  handwrittenCaption: string;
  polaroidDate: string;
  secretNoteTitle: string;
  secretNoteBody: string;
  pageTurnAfter?: {
    nextActLabel: string;
    teaser: string;
  };
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-01',
    number: '01',
    title: 'Before There Was an Us',
    location: 'Berkeley, California',
    actLabel: 'Part I · Two Paths Crossing',
    imageSrc: '/assets/aistudio/1_e221a5bc.JPG',
    imageAlt: 'Rachman, Fenny, and friends gathered around a table in Berkeley',
    orientation: 'portrait',
    theme: 'scrapbook',
    paragraphs: [
      "Back then, marriage wasn't even on my mind. I was busy chasing my dreams, figuring out life, and trying to become the best version of myself.",
      'Little did I know that life was slowly introducing me to someone who would make that journey even more meaningful.',
    ],
    handwrittenCaption: 'Before either of us knew...',
    polaroidDate: 'Where it quietly started',
    secretNoteTitle: 'A little secret, Beib',
    secretNoteBody:
      'Lucu ya kalau diingat lagi—waktu itu aku masih sibuk dengan duniaku sendiri, tanpa tahu kalau orang di dekatku itu ternyata jawaban dari doa-doa terbaikku.',
  },
  {
    id: 'chapter-02',
    number: '02',
    title: 'Our First Little Adventure',
    location: 'Big Sur & Carmel-by-the-Sea',
    imageSrc: '/assets/photos/2_1478eba4.jpg',
    imageAlt: 'Our first coastal trip to Big Sur and Carmel-by-the-Sea',
    orientation: 'landscape',
    theme: 'coastal',
    paragraphs: [
      "Our first trip to Big Sur and Carmel-by-the-Sea. I've always loved meeting new people, discovering new places, and exploring the beauty of California.",
      "I didn't realize then that, among all those beautiful things I was looking for, one of the most beautiful was already traveling beside me.",
    ],
    handwrittenCaption: 'Pacific breeze & warm company',
    polaroidDate: 'Big Sur · Carmel-by-the-Sea',
    secretNoteTitle: 'Ocean memory',
    secretNoteBody:
      'California punya banyak pemandangan indah, tapi senyummu hari itu pelan-pelan jadi pemandangan favoritku, Sayang.',
  },
  {
    id: 'chapter-03',
    number: '03',
    title: 'Is She the One?',
    location: 'Arizona · Las Vegas · Los Angeles',
    imageSrc: '/assets/aistudio/3_0c283335.JPG',
    imageAlt: 'Road trip photo in front of the Beverly Hills sign at night',
    orientation: 'landscape',
    theme: 'roadtrip',
    paragraphs: [
      'Somewhere along our journey through Arizona, Las Vegas, and Los Angeles, a little question quietly crossed my mind:',
      "I didn't have the answer back then. But looking back now, perhaps my heart already knew something that my mind was still trying to understand.",
    ],
    highlightQuote: '"Is she the one?"',
    handwrittenCaption: 'Miles of highway, one quiet question',
    polaroidDate: 'AZ → LV → LA',
    secretNoteTitle: 'Somewhere on the highway',
    secretNoteBody:
      'Di sepanjang jalan panjang itu, hatiku diam-diam berbisik pelan—ternyata nyaman banget ya perjalanan jauh kalau ada kamu di sana.',
  },
  {
    id: 'chapter-04',
    number: '04',
    title: 'You Made Me Feel Special',
    location: 'A Birthday Worth Remembering',
    imageSrc: '/assets/aistudio/4_63dc5b3d.JPG',
    imageAlt: 'Rachman holding a birthday cake surrounded by Fenny and friends',
    orientation: 'landscape',
    theme: 'birthday',
    paragraphs: [
      "I've never really been the kind of person who celebrates birthdays. But somehow, this woman came into my life and decided that mine was worth celebrating.",
      'Thank you, Beib, for making me feel special, even on a day I never thought was special.',
    ],
    handwrittenCaption: 'Thank you for celebrating me ♡',
    polaroidDate: 'Make a wish',
    secretNoteTitle: 'My quiet thank you',
    secretNoteBody:
      'Terima kasih ya, Beib, sudah bikin hari yang dulu biasa aja terasa begitu hangat. Sekarang giliranku untuk selalu bikin kamu merasa dicintai setiap hari.',
    pageTurnAfter: {
      nextActLabel: 'Part II · The Quiet Turning Point',
      teaser: 'When admiration gently turned into certainty...',
    },
  },
  {
    id: 'chapter-05',
    number: '05',
    title: 'Proud of the Woman You Are',
    location: 'UC Berkeley Graduation Day',
    actLabel: 'Part II · The Quiet Turning Point',
    imageSrc: '/assets/aistudio/5_38e3348e.JPG',
    imageAlt: 'Fenny on her graduation day holding her Best Capstone award with Rachman',
    orientation: 'portrait',
    theme: 'editorial',
    paragraphs: [
      'Your graduation day, and you received the Best Capstone award!',
      'I cried that day. Not simply because of what you achieved, but because I knew how much effort and perseverance it took to get there.',
      'Before becoming your husband, I was already someone who deeply admired you.',
      'I hope you know how proud I will always be of you.',
    ],
    handwrittenCaption: 'So proud of you ♡',
    polaroidDate: 'Best Capstone Award',
    secretNoteTitle: 'My forever favorite cheerleader moment',
    secretNoteBody:
      'Bangga banget sama kamu, Sayang. Every late night, every tear, every ounce of grit—I watched you shine and fell even deeper in awe of who you are.',
  },
  {
    id: 'chapter-06',
    number: '06',
    title: 'A Quiet Yes',
    location: 'Eid al-Adha · Golden Hills of California',
    imageSrc: '/assets/aistudio/6_9403d384.JPG',
    imageAlt: 'Eid al-Adha gathering in the sunlit golden hills of California',
    orientation: 'landscape',
    theme: 'quiet',
    paragraphs: [
      'It was Eid al-Adha when Pak Yusuf first brought up the idea of us getting married.',
      'While everyone was talking, somewhere deep inside, I quietly said to myself:',
      'Perhaps that was the beginning of my most meaningful decision in life.',
    ],
    highlightQuote: '"Yes, I think I want to do this. I want it to be her."',
    handwrittenCaption: 'The quietest, surest "Yes"',
    polaroidDate: 'Eid al-Adha',
    secretNoteTitle: 'Bismillah in my heart',
    secretNoteBody:
      'Di tengah obrolan hangat hari itu, hatiku tenang sekali. Rasanya seperti Allah pelan-pelan bilang: ini dia orangnya.',
  },
  {
    id: 'chapter-07',
    number: '07',
    title: 'Redefining My Dreams',
    location: 'California ✈ Indonesia',
    imageSrc: '/assets/photos/7_ed566f84.jpg',
    imageAlt: 'Evening gathering with friends in California',
    orientation: 'landscape',
    theme: 'flight',
    paragraphs: [
      'After a long period of reflection, I decided to return to Indonesia, at least for a while.',
      "For someone who had always been busy planning his own future, it felt different to start considering someone else's future alongside mine.",
      "You didn't make me give up on my dreams, Fenny. You made me realize that dreams could be even more beautiful when shared.",
      "Let's build our life together, wherever life takes us.",
    ],
    handwrittenCaption: 'From "My Future" to "Our Future"',
    polaroidDate: 'California → Indonesia',
    secretNoteTitle: 'Bigger dreams together',
    secretNoteBody:
      'Ternyata mimpi itu nggak pernah mengecil saat dibagi dua, Beib—justru jadi jauh lebih indah karena aku punya teman pulang.',
  },
  {
    id: 'chapter-08',
    number: '08',
    title: 'Figuring Out Our Future',
    location: "Pak Yusuf's Warm Table",
    imageSrc: '/assets/photos/8_cbe1ea02.jpg',
    imageAlt: 'Warm evening photo with Pak Yusuf and family',
    orientation: 'landscape',
    theme: 'dinner',
    paragraphs: [
      'We were still figuring things out when we met Pak Yusuf for a long conversation about whether we should continue this journey together.',
      'There were uncertainties, questions, and plenty of things to consider. But somehow, the idea of a future with you felt increasingly right.',
      'And, of course, we got a free dinner, Pak Yusuf style!',
    ],
    handwrittenCaption: 'Long talks & free dinner, Pak Yusuf style!',
    polaroidDate: 'Heart-to-heart evening',
    secretNoteTitle: 'Bonus perk of life advice',
    secretNoteBody:
      'Pulang dari makan malam itu, pikiran makin tenang, perut kenyang, dan hati makin yakin kalau melangkah bareng kamu adalah pilihan terbaik.',
  },
  {
    id: 'chapter-09',
    number: '09',
    title: 'Sepatu Berpasir',
    location: 'Golden Gate Park · San Francisco',
    imageSrc: '/assets/photos/9_3af6d6ab.jpg',
    imageAlt: 'Rachman and Fenny smiling together in front of the Golden Gate Park windmill',
    orientation: 'portrait',
    theme: 'sandy',
    paragraphs: [
      'And just like that, our little Sepatu Berpasir story began.',
      'Who would have thought that something so simple would become one of the memories I would treasure for the rest of my life?',
      "I'd happily get sand in my shoes a thousand more times if it meant walking beside you.",
    ],
    highlightQuote: '"Coba deh, Man, kita coba ngedate ala-ala."',
    handwrittenCaption: 'Sepatu Berpasir — my favorite walk ♡',
    polaroidDate: 'Ngedate ala-ala',
    secretNoteTitle: 'Always my favorite date',
    secretNoteBody:
      'Ngedate ala-ala yang sederhana banget, tapi sampai sekarang kalau ingat pasir di sepatu kita hari itu, aku masih langsung senyum sendiri, Beib.',
    pageTurnAfter: {
      nextActLabel: 'Part III · Choosing One Home',
      teaser: 'When possibility became a promise...',
    },
  },
  {
    id: 'chapter-10',
    number: '10',
    title: 'When We Said Yes',
    location: 'Double Date with Raquel & Neto',
    actLabel: 'Part III · Choosing One Home',
    imageSrc: '/assets/photos/10_426c8c06.jpg',
    imageAlt: 'Double date dinner with Raquel and Neto',
    orientation: 'landscape',
    theme: 'hearts',
    paragraphs: [
      'We finally said yes to each other. Not because we had everything figured out, but because we wanted to figure things out together.',
      "Here's a little memory from our double date with Raquel and Neto, when our future together was no longer just a possibility, but something we were both looking forward to.",
    ],
    handwrittenCaption: 'No longer "maybe" — finally "us"',
    polaroidDate: 'With Raquel & Neto',
    secretNoteTitle: 'The sweetest relief',
    secretNoteBody:
      'Rasanya lega dan bahagia sekali hari itu, Sayang. Finally knowing we were on the same team for every chapter ahead.',
  },
  {
    id: 'chapter-11',
    number: '11',
    title: 'The People Behind Our Story',
    location: 'Gratitude for Kak Iga',
    imageSrc: '/assets/aistudio/11_270bcab0.JPG',
    imageAlt: 'Fun memory outdoors with Kak Iga and family',
    orientation: 'portrait',
    theme: 'polaroid',
    paragraphs: [
      'Another precious memory with Kak Iga, our beloved mak comblang.',
      'Life has a funny way of bringing the right people together through other wonderful people.',
      "I'll always be grateful to those who helped our paths become one.",
    ],
    handwrittenCaption: 'Forever grateful to our mak comblang ♡',
    polaroidDate: 'With Kak Iga',
    secretNoteTitle: 'Thank you, Kak Iga!',
    secretNoteBody:
      'Alhamdulillah banget dipertemukan sama orang-orang baik yang ikut mendoakan dan menjembatani langkah kita sampai jadi satu keluarga.',
  },
  {
    id: 'chapter-12',
    number: '12',
    title: 'The End of a Chapter',
    location: 'The Day Before Departure',
    imageSrc: '/assets/aistudio/12_0dc7d8a5.JPG',
    imageAlt: 'Packing up the moving truck the day before departure from California',
    orientation: 'portrait',
    theme: 'film',
    paragraphs: [
      'The day before our departure.',
      'My heart was filled with mixed emotions. I was leaving behind a place that had shaped so much of who I was, along with countless memories and dreams.',
      "But for the first time, leaving didn't simply feel like leaving something behind. It also felt like moving toward something beautiful.",
      'A life with you.',
    ],
    handwrittenCaption: 'Leaving a place, moving toward home',
    polaroidDate: 'Last day in California',
    secretNoteTitle: 'Bittersweet & full of hope',
    secretNoteBody:
      'Waktu itu campur aduk rasanya, Beib—tapi setiap kali lihat kamu, aku tahu apa pun yang kita tinggalkan tidak sebanding dengan indahnya hidup yang menanti kita.',
    pageTurnAfter: {
      nextActLabel: 'The Final Chapter of This Book',
      teaser: 'And here we are, Beib...',
    },
  },
  {
    id: 'chapter-13',
    number: '13',
    title: 'My Favorite Chapter',
    location: 'Home · Our Little Family',
    actLabel: 'Our Favorite Chapter',
    imageSrc: '/assets/aistudio/13_875ee2d8.jpg',
    imageAlt: 'Fenny and Rachman smiling warmly while holding their newborn baby',
    orientation: 'portrait',
    theme: 'climax',
    paragraphs: [
      'And here we are, Beib.',
      'From two individuals chasing our own dreams to two people building a life together.',
      "I won't tell the rest of our story here. Our life after marriage deserves its own pages, filled with ordinary mornings, little adventures, difficult days, laughter, and all the beautiful things we have yet to experience.",
      'If I could go back to the person in that very first picture, I would tell him:',
      '"Keep chasing your dreams. Keep becoming a better person. But pay a little more attention to the woman beside you."',
      '"One day, you\'ll call her your wife, and she\'ll become one of the greatest blessings in your life."',
      'Thank you for choosing me, Beib.',
      "Of all the futures I once imagined for myself, I'm so grateful that I get to live this one with you.",
      "I love you, and I'd choose you all over again.",
    ],
    handwrittenCaption: 'My greatest blessing, every single day ♡',
    polaroidDate: 'Our little family',
    secretNoteTitle: 'Alhamdulillah for you',
    secretNoteBody:
      'Terima kasih sudah jadi rumah, sahabat, istri, dan ibu yang luar biasa untuk keluarga kecil kita, Sayang. Aku cinta kamu lebih dari yang bisa kutulis di sini.',
  },
];

export const BIRTHDAY_LETTER_PARAGRAPHS = [
  "I hope this new chapter of your life brings you closer to every dream you've ever had.",
  'I hope you never forget how intelligent, strong, beautiful, and extraordinary you are.',
  'I hope that, even on the days when life feels ordinary, you always remember how extraordinary your presence is in mine.',
  'Thank you for being my best friend, my partner, my wife, and the person I want to come home to.',
  'I cannot promise that life will always be easy, but I promise to keep learning how to love you better, to support your dreams, and to walk beside you through every season of our lives.',
  'May Allah bless your life, protect your heart, grant you good health, and guide our little family toward a beautiful life together.',
  'Happy birthday, Beib.',
  'In this life, and hopefully in Jannah, may I always find you beside me.',
];
