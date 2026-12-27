export type IconName =
    | "search"
    | "list"
    | "stack"
    | "bolt"
    | "layers"
    | "sort"
    | "pencil"
    | "star"
    | "globe"
    | "camera"
    | "lock"
    | "moon";

// Feature/Step/Faq copy now lives per-locale in src/i18n/{en,nl}.ts (the
// `Copy` interface in src/i18n/index.ts defines their shape). This file keeps
// only language-invariant data (proper nouns, structural/demo data, config).
export type Feature = {
    icon: IconName;
    title: string;
    description: string;
};

// Word Bank is open source — link the repo from the "Built with" section.
export const REPO_URL = "https://github.com/wordbank-project/word-bank";

// Open issues for app-only and AI features, linked from the Download section's
// "Only in the mobile app" box. The comma in `label:native,AI` means OR.
export const ISSUES_URL = `${REPO_URL}/issues?q=is%3Aissue%20is%3Aopen%20label%3Anative%2CAI`;

// Email for private requests about personal data, shown on /privacy. PrivacyPage.astro
// stops the build while it's empty, so the page can't go live without a contact.
export const CONTACT_EMAIL = "test";

// Where the public Android build lives. `/releases/latest` always resolves to
// the newest release, so this never needs updating when a new beta ships —
// unlike an Expo per-build URL, which carries a fresh UUID every time. The
// app's README badge points at this same URL.
export const ANDROID_RELEASE_URL =
    "https://github.com/wordbank-project/word-bank-app/releases/latest";

// The Expo web build of the same app. Kept here rather than inline so the Hero
// and Download sections can't drift apart.
export const WEB_APP_URL = "https://app.wordbankapp.com/";

// F-Droid: no listing yet, so this points at the catalogue itself rather than a
// package page. Swap it for /packages/com.jensrot.wordbank/ once accepted.
export const FDROID_URL = "https://f-droid.org/";

// The App Store landing page — there is no Word Bank listing yet. Swap it for
// the app's own page once iOS ships.
export const APP_STORE_URL = "https://www.apple.com/app-store/";

export type SupportPlatformId = "liberapay" | "kofi";

// Donation platforms listed on the /support page (per-platform blurbs live in
// the locale files under `supportPage.platforms`).
// TODO: confirm the Liberapay / Ko-fi handles after registering.
export const SUPPORT_PLATFORMS: {
    id: SupportPlatformId;
    name: string;
    url: string;
}[] = [
    {
        id: "liberapay",
        name: "Liberapay",
        url: "https://liberapay.com/jensrot",
    },
    { id: "kofi", name: "Ko-fi", url: "https://ko-fi.com/jensrot" },
];

export type Tech = {
    name: string;
    /** Official GitHub repository — chips link here (opens in a new tab). */
    url: string;
    /** Visually emphasise this chip in the marquee. */
    highlight?: boolean;
};

// Major technologies the app is built on, shown in the scrolling marquee.
// Each links to its open-source GitHub repo.
export const TECH: Tech[] = [
    { name: "Expo SDK 55", url: "https://github.com/expo/expo" },
    { name: "React Native", url: "https://github.com/facebook/react-native" },
    { name: "React 19", url: "https://github.com/facebook/react" },
    { name: "TypeScript", url: "https://github.com/microsoft/TypeScript" },
    { name: "NativeWind", url: "https://github.com/nativewind/nativewind" },
    {
        name: "Expo Router",
        url: "https://github.com/expo/expo/tree/main/packages/expo-router",
    },
    {
        name: "Reanimated",
        url: "https://github.com/software-mansion/react-native-reanimated",
    },
    {
        name: "AsyncStorage",
        url: "https://github.com/react-native-async-storage/async-storage",
    },
    {
        name: "Wiktionary · wiktapi.dev",
        url: "https://github.com/wordbank-project/wiktapi.dev",
    },
    {
        name: "Open Library",
        url: "https://github.com/internetarchive/openlibrary",
    },
];

// Status labels (Want to read / Currently reading / Have read) are translated —
// see `statusLabels` in src/i18n/{en,nl}.ts.
export type ReadStatus = "want" | "reading" | "read";

export type MockBook = {
    title: string;
    author: string;
    status: ReadStatus;
    wordCount: number;
    coverColor: string;
};

export const MOCK_BOOKS: MockBook[] = [
    {
        title: "1984",
        author: "George Orwell",
        status: "reading",
        wordCount: 12,
        coverColor: "#c0533e",
    },
    {
        title: "De Avonden",
        author: "Gerard Reve",
        status: "want",
        wordCount: 0,
        coverColor: "#3e6ec0",
    },
    {
        title: "Moby Dick",
        author: "Herman Melville",
        status: "read",
        wordCount: 47,
        coverColor: "#2f7d5c",
    },
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        status: "reading",
        wordCount: 8,
        coverColor: "#8d5fb0",
    },
];

// Data for the animated phone story (search 1984 → add "doublethink" → Words List). Only
// proper nouns and other untranslatable bits; the rest is in Copy under `phone.demo`. The
// searched book is MOCK_BOOKS[0], so the story ends with its badge going 12 → 13.
export const PHONE_DEMO = {
    query: "1984",
    results: [
        { title: "1984", author: "George Orwell", coverColor: "#c0533e" },
        {
            title: "Animal Farm",
            author: "George Orwell",
            coverColor: "#3e8f6b",
        },
        {
            title: "Homage to Catalonia",
            author: "George Orwell",
            coverColor: "#b0863e",
        },
    ],
    word: "doublethink",
    ipa: "/ˈdʌbəlˌθɪŋk/",
    pos: "noun",
    // Words already in the Words List view before "doublethink" is added.
    // Varied parts of speech so the Words List filter demo can narrow the list.
    existingWords: [
        { word: "thoughtcrime", ipa: "/ˈθɔːtkraɪm/", pos: "noun" },
        { word: "vaporize", ipa: "/ˈveɪpəˌraɪz/", pos: "verb" },
        { word: "ungood", ipa: "/ʌnˈɡʊd/", pos: "adjective" },
    ],
} as const;

// The single knob for how many words float in the Hero. Change this number.
export const MAX_FLOATING_WORDS = 36;

// Fallback list of evocative vocabulary words shown floating behind the Hero
// when the words server is unreachable or VITE_WORDS_API_URL is unset.
export const HERO_WORDS: string[] = [
    "serendipity",
    "ephemeral",
    "melancholy",
    "resilience",
    "eloquent",
    "ambiguous",
    "tenacious",
    "vivid",
    "profound",
    "meticulous",
    "candid",
    "perseverance",
    "whimsical",
    "diligent",
    "luminous",
    "ineffable",
    "petrichor",
    "solitude",
    "nostalgia",
    "wanderlust",
    "euphoria",
    "mellifluous",
    "quintessence",
    "ethereal",
    "sonder",
    "halcyon",
    "labyrinth",
    "cascade",
    "lucid",
    "verdant",
    "zephyr",
    "aurora",
    "ephemera",
    "reverie",
    "cadence",
    "oblivion",
    "paradox",
    "sublime",
    "tranquil",
    "vestige",
];

// Curated word + definition list for the "words people are saving" glossary.
// Shown as a build-time / no-backend fallback; the live feed (with real saved
// words + their dictionary definitions) replaces it when available. Covers each
// part of speech so the colour-coded `text-pos-*` utilities are all generated.
export type GlossaryWord = {
    word: string;
    partOfSpeech: string;
    phonetic?: string;
    definition: string;
};

export const GLOSSARY_FALLBACK: GlossaryWord[] = [
    {
        word: "serendipity",
        partOfSpeech: "noun",
        phonetic: "/ˌsɛɹ.ənˈdɪp.ɪ.ti/",
        definition:
            "The occurrence of events by chance in a happy or beneficial way.",
    },
    {
        word: "ephemeral",
        partOfSpeech: "adjective",
        phonetic: "/ɪˈfɛm.ər.əl/",
        definition: "Lasting for a very short time.",
    },
    {
        word: "saunter",
        partOfSpeech: "verb",
        phonetic: "/ˈsɔːn.tər/",
        definition:
            "To walk in a slow, relaxed manner, without hurry or effort.",
    },
    {
        word: "deftly",
        partOfSpeech: "adverb",
        phonetic: "/ˈdɛft.li/",
        definition: "In a neatly skilful and quick way.",
    },
    {
        word: "petrichor",
        partOfSpeech: "noun",
        phonetic: "/ˈpɛt.rɪ.kɔːr/",
        definition:
            "The pleasant, earthy smell after rain falls on dry ground.",
    },
    {
        word: "mellifluous",
        partOfSpeech: "adjective",
        phonetic: "/məˈlɪf.lu.əs/",
        definition: "Sweet or musical; pleasant to hear.",
    },
    {
        word: "reverie",
        partOfSpeech: "noun",
        phonetic: "/ˈrɛv.ər.i/",
        definition:
            "A state of being pleasantly lost in one's thoughts; a daydream.",
    },
    {
        word: "halcyon",
        partOfSpeech: "adjective",
        phonetic: "/ˈhæl.si.ən/",
        definition:
            "Denoting a past period that was idyllically happy and peaceful.",
    },
];

// Word entries with real dictionary data, in display order. DictionaryShowcase's "try it"
// field checks this list first, so these words (the ones the placeholder cycles through)
// work without the live API. Any other English word gets a live lookup.
export type DictionaryEntry = {
    word: string;
    phonetic: string;
    items: { partOfSpeech: string; definition: string }[];
};

export const TRY_WORDS: DictionaryEntry[] = [
    {
        word: "serendipity",
        phonetic: "/ˌsɛɹ.ənˈdɪp.ɪ.ti/",
        items: [
            {
                partOfSpeech: "noun",
                definition:
                    "A combination of events which have come together by chance to make a surprisingly good or wonderful outcome.",
            },
            {
                partOfSpeech: "noun",
                definition:
                    "An unsought, unintended, but fortunate discovery that happens by accident.",
            },
        ],
    },
    {
        word: "ephemeral",
        phonetic: "/ɪˈfɛm.ər.əl/",
        items: [
            {
                partOfSpeech: "adjective",
                definition: "Lasting for a very short time.",
            },
            {
                partOfSpeech: "noun",
                definition:
                    "Something which lasts for only a short period of time.",
            },
        ],
    },
    {
        word: "resilience",
        phonetic: "/rɪˈzɪl.i.əns/",
        items: [
            {
                partOfSpeech: "noun",
                definition:
                    "The mental ability to recover quickly from depression, illness, or misfortune.",
            },
            {
                partOfSpeech: "noun",
                definition:
                    "The physical property of a material that can resume its shape after being stretched or deformed; elasticity.",
            },
        ],
    },
    {
        word: "eloquent",
        phonetic: "/ˈɛl.ə.kwənt/",
        items: [
            {
                partOfSpeech: "adjective",
                definition: "Fluently persuasive and articulate.",
            },
            {
                partOfSpeech: "adjective",
                definition:
                    "Effective in expressing meaning through speech or writing.",
            },
        ],
    },
    {
        word: "tenacious",
        phonetic: "/təˈneɪ.ʃəs/",
        items: [
            {
                partOfSpeech: "adjective",
                definition:
                    "Unwilling to yield or give up; persistent and determined.",
            },
            {
                partOfSpeech: "adjective",
                definition: "Holding together firmly; cohesive.",
            },
        ],
    },
    {
        word: "luminous",
        phonetic: "/ˈluː.mɪ.nəs/",
        items: [
            {
                partOfSpeech: "adjective",
                definition: "Emitting light; glowing brightly.",
            },
            {
                partOfSpeech: "adjective",
                definition: "Full of light; brightly illuminated.",
            },
        ],
    },
    {
        word: "mellifluous",
        phonetic: "/məˈlɪf.lu.əs/",
        items: [
            {
                partOfSpeech: "adjective",
                definition: "Sweet or musical; pleasant to hear.",
            },
            {
                partOfSpeech: "adjective",
                definition: "Flowing smoothly and sweetly, like honey.",
            },
        ],
    },
    {
        word: "wanderlust",
        phonetic: "/ˈwɒn.dəˌlʌst/",
        items: [
            {
                partOfSpeech: "noun",
                definition:
                    "A strong desire or impulse to travel and explore the world.",
            },
        ],
    },
    {
        word: "halcyon",
        phonetic: "/ˈhæl.si.ən/",
        items: [
            {
                partOfSpeech: "adjective",
                definition:
                    "Calm, undisturbed, and peaceful; idyllically happy.",
            },
            {
                partOfSpeech: "noun",
                definition:
                    "A kingfisher, said in classical mythology to nest on the sea and calm the waters.",
            },
        ],
    },
    {
        word: "melancholy",
        phonetic: "/ˈmɛl.ən.kɒl.i/",
        items: [
            {
                partOfSpeech: "noun",
                definition: "A deep, thoughtful sadness or gloominess.",
            },
            {
                partOfSpeech: "adjective",
                definition: "Affected with or expressing sadness; pensive.",
            },
            {
                partOfSpeech: "noun",
                definition:
                    'Black bile — one of the four "cardinal humours" ancient physicians believed governed mood and temperament.',
            },
        ],
    },
];

// Example sentences for the "Analyze a sentence" demo (Practice.astro), in English only.
// The explanations are translated in Copy.practice.analyze.meanings: keep both arrays the
// same length and order.
export const ANALYZE_EXAMPLES: string[] = [
    "The committee's decision left everyone reading between the lines.",
    "It was a real catch-22 — damned if she did, damned if she didn't.",
    "His apology felt like too little, too late.",
];

// Structural data for the "Memory" flip cards (Practice.astro). Definitions and example
// sentences are translated in Copy.practice.memory.cards: keep both arrays the same
// length and order. Four entries, so every text-pos-* colour is used.
export type MemoryDemoCard = { word: string; ipa: string; pos: string };

export const MEMORY_DEMO: MemoryDemoCard[] = [
    { word: "luminous", ipa: "/ˈluː.mɪ.nəs/", pos: "adjective" },
    { word: "wander", ipa: "/ˈwɒn.dər/", pos: "verb" },
    { word: "threshold", ipa: "/ˈθreʃ.hoʊld/", pos: "noun" },
    { word: "briskly", ipa: "/ˈbrɪs.kli/", pos: "adverb" },
];
