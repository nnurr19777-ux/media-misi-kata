import { ASSETS } from './assets';

export interface StoryPanel {
  id: number;
  title: string;
  caption: string;
  speaker: 'nara' | 'bima' | 'buRani';
  speakerName: string;
  bgImage: string;
  poseImage: string;
  secondaryImage?: string;
  words?: string[];
}

export const STORY_PANELS: StoryPanel[] = [
  {
    id: 1,
    title: 'Penemuan di Halaman Sekolah',
    caption: 'Nara dan Bima menemukan peti kayu berkilau di dekat taman sekolah!',
    speaker: 'nara',
    speakerName: 'Nara',
    bgImage: ASSETS.bg.sekolah,
    poseImage: ASSETS.nara.kaget,
    secondaryImage: ASSETS.props.petiKata,
  },
  {
    id: 2,
    title: 'Isi Peti Kata Ajaib',
    caption: 'Di dalam peti ada kartu kata ajaib: bermain, berlari, dan bersepeda!',
    speaker: 'bima',
    speakerName: 'Bima',
    bgImage: ASSETS.bg.sekolah,
    poseImage: ASSETS.bima.senang,
    secondaryImage: ASSETS.props.petiKata,
    words: ['bermain', 'berlari', 'bersepeda'],
  },
  {
    id: 3,
    title: 'Bu Rani Datang Membantu',
    caption: 'Bu Rani tersenyum melihat kartu-kartu itu. Semua katanya berawalan ber-!',
    speaker: 'buRani',
    speakerName: 'Bu Rani',
    bgImage: ASSETS.bg.sekolah,
    poseImage: ASSETS.buRani.menjelaskan,
    secondaryImage: ASSETS.nara.semangat,
  },
  {
    id: 4,
    title: 'Misi Dimulai!',
    caption: 'Misi kita hari ini: temukan rahasia awalan ber- di seluruh sekolah!',
    speaker: 'buRani',
    speakerName: 'Bu Rani',
    bgImage: ASSETS.bg.sekolah,
    poseImage: ASSETS.buRani.semangat,
    secondaryImage: ASSETS.bima.melompat,
  },
];

export interface WordMorphExample {
  prefix: string;
  root: string;
  result: string;
  image: string;
  hint: string;
}

export const INTRO_MORPH_EXAMPLES: WordMorphExample[] = [
  {
    prefix: 'ber-',
    root: 'main',
    result: 'bermain',
    image: ASSETS.kartu.bermain,
    hint: 'Awalan ber- menempel di depan kata dasar main menjadi bermain.',
  },
  {
    prefix: 'ber-',
    root: 'lari',
    result: 'berlari',
    image: ASSETS.kartu.berlari,
    hint: 'Awalan ber- menempel di depan kata dasar lari menjadi berlari.',
  },
  {
    prefix: 'ber-',
    root: 'sepeda',
    result: 'bersepeda',
    image: ASSETS.kartu.bersepeda,
    hint: 'Awalan ber- menempel di depan kata dasar sepeda menjadi bersepeda.',
  },
];

export interface SpecialFormExample {
  prefix: string;
  root: string;
  result: string;
  rule: string;
  image: string;
  droppedLetter: string;
}

export const SPECIAL_FORMS: SpecialFormExample[] = [
  {
    prefix: 'be-',
    root: 'kerja',
    result: 'bekerja',
    droppedLetter: 'r',
    rule: 'Huruf r hilang karena suku kata pertama kata dasar berakhiran -er (ker-ja).',
    image: ASSETS.kartu.bekerja,
  },
  {
    prefix: 'be-',
    root: 'ternak',
    result: 'beternak',
    droppedLetter: 'r',
    rule: 'Huruf r hilang karena suku kata pertama kata dasar berakhiran -er (ter-nak).',
    image: ASSETS.kartu.beternak,
  },
  {
    prefix: 'bel-',
    root: 'ajar',
    result: 'belajar',
    droppedLetter: 'r → l',
    rule: 'Bentuk khusus: ber- + ajar berubah menjadi bel- + ajar = belajar.',
    image: ASSETS.kartu.belajar,
  },
];

export const DOUBLE_R_FORMS = [
  {
    prefix: 'ber-',
    root: 'rambut',
    result: 'berambut',
    image: ASSETS.kartu.berambut,
  },
  {
    prefix: 'ber-',
    root: 'renang',
    result: 'berenang',
    image: ASSETS.kartu.berenang,
  },
];

export interface MeaningCategory {
  id: string;
  title: string;
  description: string;
  colorBg: string;
  colorBorder: string;
  colorBadge: string;
  examples: { word: string; explain: string }[];
}

export const MEANING_CATEGORIES: MeaningCategory[] = [
  {
    id: 'kegiatan',
    title: 'Melakukan Kegiatan',
    description: 'Menunjukkan tindakan atau aktivitas yang sedang dilakukan.',
    colorBg: 'bg-[#E1F5FE]',
    colorBorder: 'border-[#4FC3F7]',
    colorBadge: 'bg-[#0288D1]',
    examples: [
      { word: 'bermain', explain: 'melakukan kegiatan main' },
      { word: 'berlari', explain: 'melakukan kegiatan lari' },
      { word: 'belajar', explain: 'melakukan kegiatan ajar (menuntut ilmu)' },
    ],
  },
  {
    id: 'memiliki',
    title: 'Memiliki Sesuatu',
    description: 'Menunjukkan punya bagian atau ciri pada benda atau makhluk.',
    colorBg: 'bg-[#F3E5F5]',
    colorBorder: 'border-[#B39DDB]',
    colorBadge: 'bg-[#6A1B9A]',
    examples: [
      { word: 'berambut', explain: 'memiliki rambut' },
      { word: 'berdaun', explain: 'memiliki daun' },
    ],
  },
  {
    id: 'memakai',
    title: 'Memakai atau Menggunakan',
    description: 'Menunjukkan mengenakan pakaian atau mengendarai alat.',
    colorBg: 'bg-[#FFF3E0]',
    colorBorder: 'border-[#FF8A65]',
    colorBadge: 'bg-[#D84315]',
    examples: [
      { word: 'bersepatu', explain: 'memakai sepatu' },
      { word: 'bersepeda', explain: 'menggunakan atau naik sepeda' },
    ],
  },
  {
    id: 'menghasilkan',
    title: 'Menghasilkan Sesuatu',
    description: 'Menunjukkan mengeluarkan hasil dari tumbuhan atau hewan.',
    colorBg: 'bg-[#E8F5E9]',
    colorBorder: 'border-[#81C784]',
    colorBadge: 'bg-[#2E7D32]',
    examples: [
      { word: 'berbuah', explain: 'menghasilkan buah' },
      { word: 'bertelur', explain: 'menghasilkan telur' },
    ],
  },
];

export const EXTRA_MEANINGS = [
  {
    word: 'berkumpul',
    meaning: 'bersama-sama di satu tempat',
    sentence: 'Siswa kelas 4 berkumpul di lapangan.',
  },
  {
    word: 'berteman',
    meaning: 'menjadi teman atau bersahabat',
    sentence: 'Nara dan Bima berteman sejak kelas satu.',
  },
];

export interface FlashCardWord {
  word: string;
  prefix: string;
  root: string;
  meaning: string;
  sentence: string;
  image: string;
  hasBakedHeader?: boolean;
}

export const TEN_WORD_CARDS: FlashCardWord[] = [
  {
    word: 'bermain',
    prefix: 'ber-',
    root: 'main',
    meaning: 'Melakukan kegiatan main',
    sentence: 'Bima bermain bola di lapangan sekolah.',
    image: ASSETS.kartu.bermain,
  },
  {
    word: 'berlari',
    prefix: 'ber-',
    root: 'lari',
    meaning: 'Melakukan kegiatan lari dengan cepat',
    sentence: 'Nara berlari mengejar bola di halaman.',
    image: ASSETS.kartu.berlari,
    hasBakedHeader: true,
  },
  {
    word: 'berjalan',
    prefix: 'ber-',
    root: 'jalan',
    meaning: 'Melangkahkan kaki untuk berpindah tempat',
    sentence: 'Adi berjalan kaki menuju ruang kelas.',
    image: ASSETS.kartu.berjalan,
  },
  {
    word: 'bersepeda',
    prefix: 'ber-',
    root: 'sepeda',
    meaning: 'Menggunakan atau mengendarai sepeda',
    sentence: 'Bima bersepeda di taman pada hari Minggu.',
    image: ASSETS.kartu.bersepeda,
    hasBakedHeader: true,
  },
  {
    word: 'berbuah',
    prefix: 'ber-',
    root: 'buah',
    meaning: 'Menghasilkan buah',
    sentence: 'Pohon mangga di kebun sudah berbuah lebat.',
    image: ASSETS.kartu.berbuah,
    hasBakedHeader: true,
  },
  {
    word: 'berambut',
    prefix: 'ber-',
    root: 'rambut',
    meaning: 'Memiliki rambut',
    sentence: 'Kakak berambut panjang dan rapi.',
    image: ASSETS.kartu.berambut,
  },
  {
    word: 'belajar',
    prefix: 'bel-',
    root: 'ajar',
    meaning: 'Melakukan kegiatan menuntut ilmu',
    sentence: 'Nara belajar membaca buku cerita di kelas.',
    image: ASSETS.kartu.belajar,
    hasBakedHeader: true,
  },
  {
    word: 'bekerja',
    prefix: 'be-',
    root: 'kerja',
    meaning: 'Melakukan pekerjaan atau tugas',
    sentence: 'Ayah bekerja dengan tekun di kantor.',
    image: ASSETS.kartu.bekerja,
  },
  {
    word: 'beternak',
    prefix: 'be-',
    root: 'ternak',
    meaning: 'Memelihara dan mengembangbiakkan hewan',
    sentence: 'Paman beternak ayam di belakang rumah.',
    image: ASSETS.kartu.beternak,
    hasBakedHeader: true,
  },
  {
    word: 'berkumpul',
    prefix: 'ber-',
    root: 'kumpul',
    meaning: 'Datang bersama-sama di satu tempat',
    sentence: 'Anak-anak berkumpul di halaman sekolah.',
    image: ASSETS.kartu.berkumpul,
    hasBakedHeader: true,
  },
];

export interface ReadingWordMeaning {
  word: string;
  prefix: string;
  root: string;
  meaning: string;
}

export const READING_WORD_MEANINGS: Record<string, ReadingWordMeaning> = {
  berjalan: {
    word: 'berjalan',
    prefix: 'ber-',
    root: 'jalan',
    meaning: 'Melangkahkan kaki menuju sekolah',
  },
  bersepatu: {
    word: 'bersepatu',
    prefix: 'ber-',
    root: 'sepatu',
    meaning: 'Memakai sepatu',
  },
  bersepeda: {
    word: 'bersepeda',
    prefix: 'ber-',
    root: 'sepeda',
    meaning: 'Menggunakan atau mengendarai sepeda',
  },
  berkumpul: {
    word: 'berkumpul',
    prefix: 'ber-',
    root: 'kumpul',
    meaning: 'Bersama-sama di satu tempat',
  },
  bernyanyi: {
    word: 'bernyanyi',
    prefix: 'ber-',
    root: 'nyanyi',
    meaning: 'Melakukan kegiatan menyanyi bersama',
  },
  belajar: {
    word: 'belajar',
    prefix: 'bel-',
    root: 'ajar',
    meaning: 'Melakukan kegiatan menuntut ilmu',
  },
  bermain: {
    word: 'bermain',
    prefix: 'ber-',
    root: 'main',
    meaning: 'Melakukan kegiatan main saat istirahat',
  },
  beristirahat: {
    word: 'beristirahat',
    prefix: 'ber-',
    root: 'istirahat',
    meaning: 'Berhenti sejenak untuk melepas lelah',
  },
};

export const READING_PARAGRAPHS: string[] = [
  'Pagi ini suasana sekolah tampak bersih dan cerah.',
  'Nara berjalan ke sekolah. Ia bersepatu hitam yang rapi.',
  'Bima datang sambil bersepeda dengan temannya.',
  'Sebelum masuk kelas, semua siswa berkumpul di lapangan.',
  'Mereka bernyanyi dengan penuh semangat.',
  'Setelah itu, mereka belajar bahasa Indonesia dengan Bu Rani.',
  'Saat jam istirahat, anak-anak bermain lalu beristirahat di bawah pohon yang berdaun rimbun.',
];

// Add berdaun to reading meanings too!
READING_WORD_MEANINGS.berdaun = {
  word: 'berdaun',
  prefix: 'ber-',
  root: 'daun',
  meaning: 'Memiliki banyak daun',
};

export interface ReadingQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const READING_QUESTIONS: ReadingQuestion[] = [
  {
    id: 1,
    question: 'Bagaimana cara Bima pergi ke sekolah dalam bacaan?',
    options: ['Berenang', 'Bersepeda', 'Berlari'],
    correctIndex: 1,
    explanation: 'Pada kalimat ketiga tertulis "Bima datang sambil bersepeda dengan temannya."',
  },
  {
    id: 2,
    question: 'Apa arti kata "bersepatu" dalam bacaan di atas?',
    options: ['Membuat sepatu', 'Memakai sepatu', 'Menjual sepatu'],
    correctIndex: 1,
    explanation: 'Awalan ber- pada kata bersepatu bermakna memakai atau mengenakan sepatu.',
  },
  {
    id: 3,
    question: 'Kata manakah yang BUKAN kata berawalan ber- dalam bacaan?',
    options: ['Bersih', 'Berkumpul', 'Bernyanyi'],
    correctIndex: 0,
    explanation: 'Kata "bersih" adalah kata dasar, bukan awalan ber- + sih.',
  },
];

export const TRAP_WORDS = [
  {
    word: 'beras',
    reason: 'Jika "ber-" dilepas, tersisa "as" yang bukan kata dasar. Beras adalah kata dasar!',
  },
  {
    word: 'berat',
    reason: 'Jika "ber-" dilepas, tersisa "at" yang bukan kata dasar. Berat adalah kata dasar!',
  },
  {
    word: 'bersih',
    reason: 'Jika "ber-" dilepas, tersisa "sih" yang bukan kata dasar. Bersih adalah kata dasar!',
  },
];

// GAME 1: Pasangkan Kata
export interface MatchPair {
  id: string;
  root: string;
  prefixed: string;
  prefix: string;
  image: string;
  hasBakedHeader?: boolean;
}

export const MATCH_PAIRS: MatchPair[] = [
  { id: 'main', root: 'main', prefixed: 'bermain', prefix: 'ber-', image: ASSETS.kartu.bermain },
  { id: 'ajar', root: 'ajar', prefixed: 'belajar', prefix: 'bel-', image: ASSETS.kartu.belajar, hasBakedHeader: true },
  { id: 'kerja', root: 'kerja', prefixed: 'bekerja', prefix: 'be-', image: ASSETS.kartu.bekerja },
  { id: 'renang', root: 'renang', prefixed: 'berenang', prefix: 'ber-', image: ASSETS.kartu.berenang },
  { id: 'sepatu', root: 'sepatu', prefixed: 'bersepatu', prefix: 'ber-', image: ASSETS.kartu.bersepatu },
  { id: 'rambut', root: 'rambut', prefixed: 'berambut', prefix: 'ber-', image: ASSETS.kartu.berambut },
  { id: 'latih', root: 'latih', prefixed: 'berlatih', prefix: 'ber-', image: ASSETS.kartu.bernyanyi },
  { id: 'kebun', root: 'kebun', prefixed: 'berkebun', prefix: 'ber-', image: ASSETS.kartu.berkebun },
];

// GAME 2: Detektif Kata
export interface DetectiveToken {
  text: string;
  cleanWord: string;
  type: 'valid' | 'trap' | 'normal';
  correctMeaning?: string;
  meaningOptions?: string[];
  trapHint?: string;
}

export interface DetectiveParagraph {
  id: number;
  title: string;
  tokens: DetectiveToken[];
}

function tokenizeSentence(
  sentence: string,
  specs: Record<
    string,
    {
      type: 'valid' | 'trap';
      correctMeaning?: string;
      meaningOptions?: string[];
      trapHint?: string;
    }
  >
): DetectiveToken[] {
  return sentence.split(' ').map((raw) => {
    const cleanWord = raw.replace(/[.,!?]/g, '').toLowerCase();
    const spec = specs[cleanWord];
    if (spec) {
      return {
        text: raw,
        cleanWord,
        ...spec,
      };
    }
    return { text: raw, cleanWord, type: 'normal' };
  });
}

export const DETECTIVE_PARAGRAPHS: DetectiveParagraph[] = [
  {
    id: 1,
    title: 'Kasus 1: Pagi di Rumah',
    tokens: tokenizeSentence(
      'Ibu mencuci beras di dapur yang bersih. Lalu adik bersepeda di halaman sambil bernyanyi gembira.',
      {
        beras: {
          type: 'trap',
          trapHint: 'Hati-hati! "beras" adalah kata dasar, bukan ber- + as.',
        },
        bersih: {
          type: 'trap',
          trapHint: 'Hati-hati! "bersih" adalah kata dasar, bukan ber- + sih.',
        },
        bersepeda: {
          type: 'valid',
          correctMeaning: 'Menggunakan atau naik sepeda',
          meaningOptions: [
            'Menggunakan atau naik sepeda',
            'Menghasilkan sepeda',
            'Memiliki berat',
          ],
        },
        bernyanyi: {
          type: 'valid',
          correctMeaning: 'Melakukan kegiatan menyanyi',
          meaningOptions: [
            'Memakai mikrofon',
            'Melakukan kegiatan menyanyi',
            'Memiliki suara',
          ],
        },
      }
    ),
  },
  {
    id: 2,
    title: 'Kasus 2: Kebun Sekolah',
    tokens: tokenizeSentence(
      'Pohon mangga di kebun sudah berbuah manis. Bima dan Nara berkebun, tetapi karung tanahnya terasa berat.',
      {
        berbuah: {
          type: 'valid',
          correctMeaning: 'Menghasilkan buah',
          meaningOptions: [
            'Memakai buah',
            'Menghasilkan buah',
            'Melakukan kegiatan makan',
          ],
        },
        berkebun: {
          type: 'valid',
          correctMeaning: 'Melakukan kegiatan merawat kebun',
          meaningOptions: [
            'Memiliki kebun',
            'Memakai topi kebun',
            'Melakukan kegiatan merawat kebun',
          ],
        },
        berat: {
          type: 'trap',
          trapHint: 'Jebakan! "berat" adalah kata dasar, bukan awalan ber-.',
        },
      }
    ),
  },
  {
    id: 3,
    title: 'Kasus 3: Hari Minggu Ceria',
    tokens: tokenizeSentence(
      'Kakak berambut panjang berenang di kolam yang bersih. Setelah itu, ia beristirahat di bangku.',
      {
        berambut: {
          type: 'valid',
          correctMeaning: 'Memiliki rambut',
          meaningOptions: [
            'Memiliki rambut',
            'Memakai topi',
            'Melakukan kegiatan potong rambut',
          ],
        },
        berenang: {
          type: 'valid',
          correctMeaning: 'Melakukan kegiatan renang',
          meaningOptions: [
            'Memiliki kolam',
            'Melakukan kegiatan renang',
            'Menghasilkan air',
          ],
        },
        bersih: {
          type: 'trap',
          trapHint: 'Jangan tertipu! "bersih" adalah kata dasar, bukan ber- + sih.',
        },
        beristirahat: {
          type: 'valid',
          correctMeaning: 'Melakukan kegiatan istirahat',
          meaningOptions: [
            'Memakai kursi',
            'Melakukan kegiatan istirahat',
            'Menghasilkan tenaga',
          ],
        },
      }
    ),
  },
];

// GAME 3: Susun dan Lengkapi Kalimat
export interface FillBlankQuestion {
  id: number;
  kind: 'fill';
  before: string;
  after: string;
  answer: string;
  options: string[];
  image: string;
  hint: string;
}

export interface ArrangeSentenceQuestion {
  id: number;
  kind: 'arrange';
  words: string[];
  correctSentence: string;
  acceptedSentences?: string[];
  image: string;
  hint: string;
}

export type SentenceGameItem = FillBlankQuestion | ArrangeSentenceQuestion;

export const SENTENCE_GAME_ITEMS: SentenceGameItem[] = [
  {
    id: 1,
    kind: 'fill',
    before: 'Adi',
    after: 'hitam ke sekolah.',
    answer: 'bersepatu',
    options: ['bersepatu', 'berbuah', 'berenang'],
    image: ASSETS.kartu.bersepatu,
    hint: 'Pilih kata yang berarti memakai sepatu.',
  },
  {
    id: 2,
    kind: 'fill',
    before: 'Anak-anak',
    after: 'dengan gembira di halaman.',
    answer: 'bernyanyi',
    options: ['beternak', 'bernyanyi', 'bekerja'],
    image: ASSETS.kartu.bernyanyi,
    hint: 'Lihat gambar anak-anak yang memegang mikrofon.',
  },
  {
    id: 3,
    kind: 'fill',
    before: 'Ibu sedang',
    after: 'menanam bunga di halaman.',
    answer: 'berkebun',
    options: ['berkebun', 'bersepeda', 'berlari'],
    image: ASSETS.kartu.berkebun,
    hint: 'Kegiatan menanam dan merawat tanaman disebut...',
  },
  {
    id: 4,
    kind: 'fill',
    before: 'Setelah olahraga, Bima',
    after: 'di bawah pohon rindang.',
    answer: 'beristirahat',
    options: ['berambut', 'beristirahat', 'berbuah'],
    image: ASSETS.kartu.beristirahat,
    hint: 'Berhenti sejenak melepas lelah disebut...',
  },
  {
    id: 5,
    kind: 'arrange',
    words: ['di', 'Ayah', 'kantor', 'bekerja'],
    correctSentence: 'Ayah bekerja di kantor',
    acceptedSentences: [
      'Ayah bekerja di kantor',
      'Ayah di kantor bekerja',
      'di kantor Ayah bekerja',
    ],
    image: ASSETS.kartu.bekerja,
    hint: 'Mulai dengan pelaku (Ayah), lalu kegiatan (bekerja).',
  },
  {
    id: 6,
    kind: 'arrange',
    words: ['ke', 'bersepeda', 'Nara', 'taman'],
    correctSentence: 'Nara bersepeda ke taman',
    acceptedSentences: [
      'Nara bersepeda ke taman',
      'Nara ke taman bersepeda',
      'ke taman Nara bersepeda',
    ],
    image: ASSETS.kartu.bersepeda,
    hint: 'Mulai dengan nama anak (Nara), lalu kegiatannya (bersepeda).',
  },
];

// EVALUASI: 6 Varied Questions
export interface EvalQuestionMC {
  id: number;
  type: 'mc';
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  image?: string;
}

export interface EvalQuestionMatch {
  id: number;
  type: 'match';
  prompt: string;
  pairs: { root: string; prefixed: string }[];
  explanation: string;
}

export interface EvalQuestionFind {
  id: number;
  type: 'find';
  prompt: string;
  sentence: string;
  targetWords: string[];
  trapWords: string[];
  explanation: string;
}

export interface EvalQuestionArrange {
  id: number;
  type: 'arrange';
  prompt: string;
  words: string[];
  correctSentence: string;
  acceptedSentences?: string[];
  image: string;
  explanation: string;
}

export type EvaluationQuestion =
  | EvalQuestionMC
  | EvalQuestionMatch
  | EvalQuestionFind
  | EvalQuestionArrange;

export const EVALUATION_QUESTIONS: EvaluationQuestion[] = [
  {
    id: 1,
    type: 'mc',
    prompt: "Kata dasar dari kata 'berlari' adalah ....",
    options: ['lari', 'berlar', 'ber', 'lar'],
    correctAnswer: 'lari',
    explanation: "Kata 'berlari' dibentuk dari awalan ber- + kata dasar 'lari'.",
  },
  {
    id: 2,
    type: 'match',
    prompt: 'Cocokkan kata dasar di kiri dengan kata berawalan ber- yang tepat di kanan!',
    pairs: [
      { root: 'main', prefixed: 'bermain' },
      { root: 'ajar', prefixed: 'belajar' },
      { root: 'kerja', prefixed: 'bekerja' },
      { root: 'renang', prefixed: 'berenang' },
    ],
    explanation:
      'Main menjadi bermain, ajar menjadi belajar (bentuk bel-), kerja menjadi bekerja (bentuk be-), dan renang menjadi berenang (hanya satu r).',
  },
  {
    id: 3,
    type: 'mc',
    prompt: 'Lengkapi kalimat sesuai gambar: "Nara ... mengurus tanaman di taman."',
    options: ['berkebun', 'berenang', 'beternak', 'bernyanyi'],
    correctAnswer: 'berkebun',
    image: ASSETS.kartu.berkebun,
    explanation: 'Kata yang tepat untuk mengurus tanaman di taman adalah berkebun (ber- + kebun).',
  },
  {
    id: 4,
    type: 'mc',
    prompt: 'Apa makna kata "bersepeda" pada kalimat: "Dina bersepeda ke taman."?',
    options: [
      'Naik atau menggunakan sepeda',
      'Membuat sepeda baru',
      'Memiliki banyak sepeda',
      'Menghasilkan sepeda',
    ],
    correctAnswer: 'Naik atau menggunakan sepeda',
    image: ASSETS.kartu.bersepeda,
    explanation: 'Pada kalimat tersebut, bersepeda bermakna naik atau menggunakan sepeda.',
  },
  {
    id: 5,
    type: 'find',
    prompt: 'Temukan 2 kata berawalan ber- dalam bacaan pendek berikut! (Hati-hati kata jebakan!)',
    sentence: 'Pagi ini lantai kelas bersih. Bima bermain bola lalu beristirahat di bawah pohon.',
    targetWords: ['bermain', 'beristirahat'],
    trapWords: ['bersih'],
    explanation:
      'Kata berawalan ber- adalah "bermain" dan "beristirahat". Kata "bersih" adalah kata dasar!',
  },
  {
    id: 6,
    type: 'arrange',
    prompt: 'Susun kartu kata berikut menjadi kalimat yang benar!',
    words: ['menari', 'Adik', 'sanggar.', 'berlatih', 'di'],
    correctSentence: 'Adik berlatih menari di sanggar.',
    acceptedSentences: [
      'Adik berlatih menari di sanggar',
      'Adik di sanggar berlatih menari',
      'di sanggar Adik berlatih menari',
    ],
    image: ASSETS.kartu.bernyanyi,
    explanation: 'Susunan kalimat yang benar adalah "Adik berlatih menari di sanggar."',
  },
];
