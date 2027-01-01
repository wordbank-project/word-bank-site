import type { Copy } from "./index";

// English copy — the source-of-truth wording. `nl.ts` mirrors this shape.
export const en: Copy = {
    meta: {
        title: "Word Bank — your personal words vault",
        description:
            "Word Bank is a reading companion: track what you read and save every new word with its definition, your sentence, and your notes — in your preferred language.",
    },
    nav: {
        links: [
            { href: "#features", label: "Features" },
            { href: "#how-it-works", label: "How it works" },
            { href: "#dictionary", label: "Dictionary" },
            { href: "#practice", label: "Practice" },
            { href: "#faq", label: "FAQ" },
        ],
        cta: "Get the app",
        backToTop: "Word Bank — back to top",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        theme: {
            prefix: "Theme",
            light: "light",
            dark: "dark",
            system: "system",
        },
        language: {
            label: "Change language",
            search: "Search language...",
            noResults: "No languages found",
        },
        skipToContent: "Skip to content",
        github: "View source on GitHub",
    },
    hero: {
        headlinePre: "Turn the books you read into ",
        headlineLink: "vocabulary",
        headlinePost: " you keep",
        sub: " is a reading companion. Track what you want to read, are reading, or have read — and every time a word stops you, save it with its definition, your sentence, and your personal notes.",
        badges: "Free during beta · No account · Works offline",
        downloadAndroid: "Download for Android",
        androidBeta: "(beta)",
        iosSoon: "iOS — coming soon",
        webAvailable: "Web — available",
        starPill: "Free & open source — star us on GitHub",
        starPillShort: "Star us on GitHub",
    },
    download: {
        heading: "Get Word Bank for Android",
        sub: "Free during beta — no account, no ads, and every word you save stays on your device.",
        scanHint: "Scan with your phone",
        qrAlt: "QR code linking to the latest Word Bank release on GitHub",
        button: "Download the APK (visit GitHub)",
        buttonNote: "Latest release · hosted on GitHub",
        notesHeading: "What you're installing",
        notes: [
            "Android 7.0 or newer.",
            "Because it comes from outside the Play Store, Android will ask you to allow installing from this source — that's expected.",
        ],
        iosLink: "iOS",
        fdroidPre: " is coming, and an ",
        fdroidLink: "F-Droid",
        fdroidPost: " listing is planned.",
        nativeOnlyLabel: "Only in the mobile app",
        nativeOnly: "Daily reminders to practice your Memory words.",
        nativeOnlySoon: "More features that only the installed app can offer are on the way.",
        nativeOnlyIssues: "See issues",
        webPrompt: "Rather not install anything?",
        webCta: "Open the web app",
    },
    features: {
        heading: "Everything a reading habit needs",
        sub: "One app for the books you read and the words they teach you.",
        items: [
            {
                icon: "list",
                title: "Track every book you read",
                description:
                    "Search millions of books and sort them into Want to read, Currently reading, or Have read.",
            },
            {
                icon: "layers",
                title: "Instant, precise definitions",
                description: "Every meaning at once, with part of speech and IPA — search and pick the one that fits.",
            },
            {
                icon: "pencil",
                title: "Make words stick",
                description: "Save each word with the sentence you found it in and your own notes.",
            },
        ],
    },
    howItWorks: {
        heading: "How it works",
        sub: "Three steps, then it becomes a habit.",
        steps: [
            {
                title: "Find a book",
                description:
                    "Search by title or author — or create a custom book with its own cover photo for anything else you read.",
            },
            {
                title: "Save it with a status",
                description:
                    "Want to read, Currently reading, or Have read. Tap a status and it saves instantly; change it whenever life happens.",
            },
            {
                title: "Add words as you read",
                description:
                    "Hit a word you do not know? Type it in, pick the definition that fits, and save it with your own sentence and notes.",
            },
        ],
    },
    dictionary: {
        heading: "A dictionary that speaks your language",
        paragraphs: [
            "Words rarely mean just one thing. Word Bank fetches every meaning and lets you pick the right one — with part of speech, IPA pronunciation, and colour-coding.",
            "Powered by Wiktionary data with support for 100+ languages. English, Dutch, French, and Greek are live today; more on the way.",
        ],
        chipsAria: "Available languages",
        chips: {
            names: { en: "English", nl: "Dutch", fr: "French", el: "Greek" },
            more: "more soon",
        },
        tryLabel: "Try it — look up any English word",
        tryPlaceholder: "e.g. petrichor",
        tryButton: "Look up",
        tryLoading: "Looking up…",
        tryError: "Could not reach the dictionary — please try again.",
        tryNotFoundPre: "No English entry found for: “",
        tryNotFoundPost: "”.",
        tryTipPre: "Tip: press “",
        tryTipPost: "” to look up the word shown above.",
        tryHint:
            "In the app, you would now save this word with the sentence you found it in and add your own personal notes.",
        sentenceLabel: "Sentence",
        notesLabel: "Notes",
        demoSentence: "She ended the letter with a flourish of the pen.",
        demoNotesHtml:
            'From Latin <span class="italic">florere</span>, “to bloom” — same root as <span class="italic">flora</span> and <span class="italic">flower</span>.',
        chooseOther: "Choose other definition",
        chooseOtherAriaPre: "Choose another definition of ",
        dialogAria: "Choose a definition",
        searchPlaceholder: "Search definitions...",
        emptyPre: "No definitions match: “",
        emptyPost: "”.",
        close: "Close",
        definitionsForPre: "Definitions for: ",
    },
    practice: {
        heading: "Understand it. Remember it.",
        sub: "AI explains any sentence in plain language, and a quick flip-card round keeps your saved words fresh.",
        analyze: {
            heading: "Analyze a sentence",
            intro: "Stuck on a tricky sentence? Pick one below and see how Word Bank explains it in plain language.",
            chipsAria: "Example sentences",
            loading: "Analyzing…",
            meaningLabel: "Meaning",
            meanings: [
                "The committee didn't say directly what they meant — people had to guess at the real message behind their words.",
                "She was stuck in a no-win situation: whichever choice she made would cause a problem.",
                "He said sorry, but not enough and not soon enough for it to make a real difference.",
            ],
        },
        memory: {
            heading: "Memory",
            intro: "Flip through your saved words and rate how well you know each one — a light practice mode, not spaced repetition.",
            flipHint: "Tap to reveal",
            cards: [
                {
                    definition: "Giving off light; glowing or shining brightly.",
                    example: "The lake turned luminous under the full moon.",
                },
                {
                    definition: "To walk without a fixed destination, often just for the pleasure of it.",
                    example: "We spent the afternoon wandering through the old town.",
                },
                {
                    definition: "The point at which something begins or changes; a doorway or entrance.",
                    example: "She paused at the threshold, unsure whether to knock.",
                },
                {
                    definition: "In a quick, energetic, and purposeful way.",
                    example: "He walked briskly to catch the last train.",
                },
            ],
            stillLearning: "Still learning",
            knewIt: "Knew it",
            progressPre: "Card ",
            progressOf: " of ",
            roundCompleteHeading: "Round complete!",
            roundResultPre: "You knew ",
            roundResultPost: " words",
            practiceAgain: "Practice again",
        },
    },
    faq: {
        heading: "Frequently asked questions",
        items: [
            {
                question: "Which platforms does Word Bank run on?",
                answer: "Android, as a beta APK you install directly, and any modern browser at app.wordbankapp.com, without installing anything. An iOS version via TestFlight is planned next.",
            },
            {
                question: "How much does it cost?",
                answer: "Nothing — Word Bank is free while in beta.",
            },
            {
                question: "Which languages are supported?",
                answer: "English, Dutch, French, and Greek dictionaries are live today. The dictionary engine is built on Wiktionary data covering 100+ languages, so more are on the way.",
            },
            {
                question: "Where is my data stored?",
                answer: "Entirely on your device. There is no account and no server holding your reading list — the app works offline and your words stay yours.",
            },
            {
                question: "Can I browse all the words I have saved?",
                answer: "Yes. The Words List collects every word from every book in one place. Search across them, filter to nouns or adjectives, and sort A–Z, by book, or by most recently added — tap any word to jump back to the book it came from.",
            },
            {
                question: "Can I track books that are not in the catalog?",
                answer: "Yes. Create a custom book with its own title, author, and year, and give it a cover straight from your camera or photo library.",
            },
        ],
    },
    tech: {
        heading: "Built with open source",
        blurbLink: "Word Bank is free and open source.",
        blurbRest: "Feel free to report issues and contribute.",
    },
    footer: {
        tagline: "Your personal words vault",
        support: "Support",
        privacy: "Privacy",
    },
    supportPage: {
        meta: {
            title: "Support Word Bank",
            description:
                "Ways to support Word Bank — donate via Liberapay or Ko-fi, or help out with a star, a bug report, or a recommendation.",
        },
        heading: "Support Word Bank",
        intro: "Word Bank is free, open source, and ad-free — and it’s staying that way. There is no company behind it, just one developer and a few servers. Every donation goes to infrastructure: the server running the dictionary and word-feed APIs, and the domain behind them — currently about $6 a month and $10 a year. The AI features run on free tiers for now; that’s the part most likely to grow.",
        donateHeading: "Donate",
        donateSub: "Pick whichever platform you prefer — every bit helps.",
        platforms: {
            liberapay: "Recurring donations on an open-source platform — no fees.",
            kofi: "A quick one-off tip — no account needed.",
        },
        otherHeading: "Other ways to help",
        otherSub: "No budget? These help just as much.",
        other: {
            star: {
                title: "Star the project on GitHub",
                description: "A star makes Word Bank easier to discover and tells us it matters to you.",
            },
            issues: {
                title: "Report bugs & share ideas",
                description: "Found something broken or missing? An issue on GitHub is a real contribution.",
            },
            share: {
                title: "Tell a fellow reader",
                description: "Word Bank grows by word of mouth — share it with someone who reads.",
            },
        },
        shareLinks: {
            aria: "Share Word Bank",
            message: "Word Bank — turn the books you read into vocabulary you keep. Free, open source, offline.",
            copy: "Copy link",
            copied: "Copied!",
        },
        thanks: "Every contribution — money, code, or a kind word — keeps Word Bank free for everyone. Thank you. ❤️",
    },
    privacyPage: {
        meta: {
            title: "Privacy · Word Bank",
            description:
                "What Word Bank keeps on your device, what it sends where, and what our servers and this website store.",
        },
        heading: "Privacy",
        updated: "Last updated: 1 January 2027",
        intro: "Word Bank is made by one developer, not a company. This page explains in plain language what stays on your device, what leaves it, and where it goes.",
        summary: {
            heading: "The short version",
            items: [
                "There’s no account, no ads, and nothing is sold.",
                "Your books, words, sentences, notes, reviews and practice stats are stored only on your device: in the app on Android, or in your browser on the web app. We only receive a sentence, notes or a review when you choose to have the AI analyze it.",
                "Some features send one specific piece of text to a service, for example a word to look up. The table below lists every one.",
            ],
        },
        table: {
            heading: "What leaves your device, and where it goes",
            columns: { feature: "Feature", sent: "What’s sent", to: "To" },
            rows: [
                {
                    feature: "Searching for a book, book covers",
                    sent: "What you type in the search, or a book’s title and author",
                    to: "Open Library (Internet Archive)",
                },
                {
                    feature: "Word definitions and pronunciations",
                    sent: "The word and its language",
                    to: "Our dictionary server (dict.wordbankapp.com)",
                },
                {
                    feature: "Suggestions while you type a word",
                    sent: "The letters you typed",
                    to: "Our own servers (older versions of the app: Datamuse for English)",
                },
                {
                    feature: "Translating a word (only when you tap it)",
                    sent: "The word and the two language codes",
                    to: "Google Translate",
                },
                {
                    feature: "Saving a word (only if you agreed to share)",
                    sent: "Only the word and its public definition, part of speech and pronunciation. No book, sentence, notes or anything about you.",
                    to: "Our word feed, shown publicly on the word wall of this website",
                },
                {
                    feature: "Example words, books and sentences",
                    sent: "A language code",
                    to: "Our server, which asks Groq",
                },
                {
                    feature: "Analyze a sentence",
                    sent: "The sentence and the language",
                    to: "Our server, then Groq (Cerebras when Groq is busy)",
                },
                {
                    feature: "Analyze notes",
                    sent: "Your notes on that book, its title and author, and the language",
                    to: "Our server, then Groq (Cerebras when Groq is busy)",
                },
                {
                    feature: "Compare a review with other readers",
                    sent: "Your review of that book, its title and author, and the language",
                    to: "Our server, then Groq (Cerebras when Groq is busy)",
                },
                {
                    feature: "App updates (Android)",
                    sent: "The app version, the platform and a random ID for this install",
                    to: "Expo, which delivers updates",
                },
            ],
            notes: [
                "Words you save are only added to the public word wall if you agree. The app asks once, and you can change your answer under More. Words you shared before stay on the wall. Older versions of the app always shared saved words.",
                "The three AI analysis features only run when you press the button. Don’t put names or other personal details in that text.",
                "The daily practice reminder is scheduled on your phone. Nothing is sent for it.",
                "Exporting your data creates a file on your device. Where it goes after that is up to you.",
            ],
        },
        sections: [
            {
                heading: "Our servers",
                paragraphs: [
                    "The word feed, the AI features and the dictionary run on our own servers at DigitalOcean, reached through Cloudflare. They keep:",
                ],
                items: [
                    "The word feed: each shared word with a count and its public dictionary information, until it is removed.",
                    "AI answers: each answer with the text it’s about (your sentence, notes or review, and the book’s title and author), so a repeated question is answered faster. This is in memory only, without your name or IP address. It is gone when newer answers push it out or the server restarts.",
                    "Logs: which address was called, the result and how long it took. No IP addresses and no text you sent. The logs have a fixed maximum size, and old lines are overwritten.",
                    "Rate limiting: your IP address is counted in memory for one minute, to stop one person from using up the shared limits.",
                ],
            },
            {
                heading: "AI providers",
                paragraphs: [
                    "The text you choose to analyze is sent to Groq, or to Cerebras when Groq is busy. Both are US companies that run the AI model and handle that text under their own privacy policies: groq.com/privacy-policy and cerebras.ai/privacy-policy. We send no name, account or device information with it.",
                ],
            },
            {
                heading: "This website",
                items: [
                    "This website and the web app (app.wordbankapp.com) are hosted by Netlify.",
                    "We use PostHog analytics, on servers in the EU, to see how many people visit and download the app. It sets no cookies and stores nothing in your browser, so there is no cookie banner.",
                    "It records page views and language, clicks on buttons such as download, support, GitHub and share, which FAQ questions are opened, how far you scroll, how the demos are used, and the word you look up in the dictionary demo.",
                    "The word wall and the dictionary demo load data from our servers, and the GitHub star count comes from GitHub.",
                    "Your language and light or dark mode choice are remembered in your browser. They never leave it.",
                ],
            },
            {
                heading: "Hosting and your IP address",
                paragraphs: [
                    "Like with any website or app that goes online, the services above (Cloudflare, Netlify, DigitalOcean and the lookup services) see your IP address when your device connects to them. We don’t use it to identify you.",
                ],
            },
            {
                heading: "Your choices and rights",
                items: [
                    "We don’t keep an account or profile, so there is nothing about you on our side to download or delete.",
                    "To delete your library, use More → Delete all data in the app, or uninstall it. On the web app, clearing the site’s data in your browser does the same.",
                    "You can ask us to remove a word from the word wall.",
                    "You can always ask a question about your data, and you have the right to complain to the data protection authority in your country.",
                ],
            },
            {
                heading: "Changes",
                paragraphs: [
                    "When what Word Bank sends changes, this page changes with it and the date at the top is updated. Every change is visible in the public source code on GitHub.",
                ],
            },
        ],
        contactHeading: "Contact",
        contactPre: "For questions or requests about your data, email ",
        contactMid: ". For anything else, you can also open an issue on ",
        contactIssuesLink: "GitHub",
        contactPost: " (issues are public).",
    },
    phone: {
        aria: "Word Bank app showing a read list with statuses and word counts",
        library: "Library",
        filters: {
            all: "All",
            want: "Want to read",
            reading: "Currently Reading",
            read: "Have read",
        },
        tabs: {
            search: "Search",
            words: "Words",
            library: "Library",
            memory: "Memory",
            more: "More",
        },
        wordPos: { noun: "Noun", verb: "Verb", adjective: "Adj." },
        wordSearch: "Search your word bank...",
        wordSingular: "word",
        wordPlural: "words",
        demo: {
            searchPlaceholder: "Search a book, author...",
            addPlaceholder: "Add a word...",
            addButton: "Add",
            pos: "noun",
            definition: "Accepting two contradictory beliefs as both true.",
            sentenceLabel: "Sentence",
            sentence: "“To know and not to know… that is doublethink.”",
            noteLabel: "Notes",
            note: "The Party’s core trick — chapter 3.",
            plusOne: "✓ +1",
            replay: "Replay the demo",
        },
    },
    wordWall: {
        trigger: "See the words users have currently saved",
        title: "Words users have currently saved:",
        panelAria: "Words users are saving",
        countSubset: "Showing the {shown} most-saved of {total} words",
        countAll: "{total} words saved",
        close: "Close",
    },
    statusLabels: {
        want: "Want to read",
        reading: "Currently reading",
        read: "Have read",
    },
};
