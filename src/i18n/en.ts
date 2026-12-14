import type { Copy } from './index';

// English copy — the source-of-truth wording. `nl.ts` mirrors this shape.
export const en: Copy = {
    meta: {
        title: 'Word Bank — your personal words vault',
        description:
            'Word Bank is a reading companion: track what you read and save every new word with its definition, your sentence, and your notes — in your preferred language.',
    },
    nav: {
        links: [
            { href: '#features', label: 'Features' },
            { href: '#how-it-works', label: 'How it works' },
            { href: '#dictionary', label: 'Dictionary' },
            { href: '#practice', label: 'Practice' },
            { href: '#faq', label: 'FAQ' },
        ],
        cta: 'Get the app',
        backToTop: 'Word Bank — back to top',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        theme: { prefix: 'Theme', light: 'light', dark: 'dark', system: 'system' },
        language: { label: 'Change language', search: 'Search language...', noResults: 'No languages found' },
        skipToContent: 'Skip to content',
        github: 'View source on GitHub',
    },
    hero: {
        headlinePre: 'Turn the books you read into ',
        headlineLink: 'vocabulary',
        headlinePost: ' you keep',
        sub: ' is a reading companion. Track what you want to read, are reading, or have read — and every time a word stops you, save it with its definition, your sentence, and your personal notes.',
        badges: 'Free during beta · No account · Works offline',
        downloadAndroid: 'Download for Android',
        androidBeta: '(beta)',
        iosSoon: 'iOS — coming soon',
        webAvailable: 'Web — available',
        starPill: 'Free & open source — star us on GitHub',
        starPillShort: 'Star us on GitHub',
    },
    download: {
        heading: 'Get Word Bank for Android',
        sub: 'Free during beta — no account, no ads, and every word you save stays on your device.',
        scanHint: 'Scan with your phone',
        qrAlt: 'QR code linking to the latest Word Bank release on GitHub',
        button: 'Download the APK (visit GitHub)',
        buttonNote: 'Latest release · hosted on GitHub',
        notesHeading: "What you're installing",
        notes: [
            'Android 7.0 or newer.',
            "Because it comes from outside the Play Store, Android will ask you to allow installing from this source — that's expected.",
        ],
        iosLink: 'iOS',
        fdroidPre: ' is coming, and an ',
        fdroidLink: 'F-Droid',
        fdroidPost: ' listing is planned.',
        nativeOnlyLabel: 'Only in the mobile app',
        nativeOnly: 'Daily reminders to practice your Memory words.',
        nativeOnlySoon:
            'More features that only the installed app can offer are on the way.',
        nativeOnlyIssues: 'See issues',
        webPrompt: 'Rather not install anything?',
        webCta: 'Open the web app',
    },
    features: {
        heading: 'Everything a reading habit needs',
        sub: 'One app for the books you read and the words they teach you.',
        items: [
            {
                icon: 'list',
                title: 'Track every book you read',
                description:
                    'Search millions of books and sort them into Want to read, Currently reading, or Have read.',
            },
            {
                icon: 'layers',
                title: 'Instant, precise definitions',
                description:
                    'Every meaning at once, with part of speech and IPA — search and pick the one that fits.',
            },
            {
                icon: 'pencil',
                title: 'Make words stick',
                description:
                    'Save each word with the sentence you found it in and your own notes.',
            },
        ],
    },
    howItWorks: {
        heading: 'How it works',
        sub: 'Three steps, then it becomes a habit.',
        steps: [
            {
                title: 'Find a book',
                description:
                    'Search by title or author — or create a custom book with its own cover photo for anything else you read.',
            },
            {
                title: 'Save it with a status',
                description:
                    'Want to read, Currently reading, or Have read. Tap a status and it saves instantly; change it whenever life happens.',
            },
            {
                title: 'Add words as you read',
                description:
                    'Hit a word you do not know? Type it in, pick the definition that fits, and save it with your own sentence and notes.',
            },
        ],
    },
    dictionary: {
        heading: 'A dictionary that speaks your language',
        paragraphs: [
            'Words rarely mean just one thing. Word Bank fetches every meaning and lets you pick the right one — with part of speech, IPA pronunciation, and colour-coding.',
            'Powered by Wiktionary data with support for 100+ languages. English, Dutch, and French are live today; more on the way.',
        ],
        chipsAria: 'Available languages',
        chips: { names: { en: 'English', nl: 'Dutch', fr: 'French' }, more: 'more soon' },
        tryLabel: 'Try it — look up any English word',
        tryPlaceholder: 'e.g. petrichor',
        tryButton: 'Look up',
        tryLoading: 'Looking up…',
        tryError: 'Could not reach the dictionary — please try again.',
        tryNotFoundPre: 'No English entry found for: “',
        tryNotFoundPost: '”.',
        tryTipPre: 'Tip: press “',
        tryTipPost: '” to look up the word shown above.',
        tryHint:
            'In the app, you would now save this word with the sentence you found it in and add your own personal notes.',
        sentenceLabel: 'Sentence',
        notesLabel: 'Notes',
        demoSentence: 'She ended the letter with a flourish of the pen.',
        demoNotesHtml:
            'From Latin <span class="italic">florere</span>, “to bloom” — same root as <span class="italic">flora</span> and <span class="italic">flower</span>.',
        chooseOther: 'Choose other definition',
        chooseOtherAriaPre: 'Choose another definition of ',
        dialogAria: 'Choose a definition',
        searchPlaceholder: 'Search definitions...',
        emptyPre: 'No definitions match: “',
        emptyPost: '”.',
        close: 'Close',
        definitionsForPre: 'Definitions for: ',
    },
    practice: {
        heading: 'Understand it. Remember it.',
        sub: 'AI explains any sentence in plain language, and a quick flip-card round keeps your saved words fresh.',
        analyze: {
            heading: 'Analyze a sentence',
            intro: 'Stuck on a tricky sentence? Pick one below and see how Word Bank explains it in plain language.',
            chipsAria: 'Example sentences',
            loading: 'Analyzing…',
            meaningLabel: 'Meaning',
            meanings: [
                "The committee didn't say directly what they meant — people had to guess at the real message behind their words.",
                'She was stuck in a no-win situation: whichever choice she made would cause a problem.',
                'He said sorry, but not enough and not soon enough for it to make a real difference.',
            ],
        },
        memory: {
            heading: 'Memory',
            intro: 'Flip through your saved words and rate how well you know each one — a light practice mode, not spaced repetition.',
            flipHint: 'Tap to reveal',
            cards: [
                { definition: 'Giving off light; glowing or shining brightly.', example: 'The lake turned luminous under the full moon.' },
                { definition: 'To walk without a fixed destination, often just for the pleasure of it.', example: 'We spent the afternoon wandering through the old town.' },
                { definition: 'The point at which something begins or changes; a doorway or entrance.', example: 'She paused at the threshold, unsure whether to knock.' },
                { definition: 'In a quick, energetic, and purposeful way.', example: 'He walked briskly to catch the last train.' },
            ],
            stillLearning: 'Still learning',
            knewIt: 'Knew it',
            progressPre: 'Card ',
            progressOf: ' of ',
            roundCompleteHeading: 'Round complete!',
            roundResultPre: 'You knew ',
            roundResultPost: ' words',
            practiceAgain: 'Practice again',
        },
    },
    faq: {
        heading: 'Frequently asked questions',
        items: [
            {
                question: 'Which platforms does Word Bank run on?',
                answer:
                    'Android today, as a beta APK you install directly. An iOS version via TestFlight is planned next — and a browser-based web version is on the way, so you will be able to use Word Bank without installing anything.',
            },
            {
                question: 'How much does it cost?',
                answer: 'Nothing — Word Bank is free while in beta.',
            },
            {
                question: 'Which languages are supported?',
                answer:
                    'English, Dutch, and French dictionaries are live today. The dictionary engine is built on Wiktionary data covering 100+ languages, so more are on the way.',
            },
            {
                question: 'Where is my data stored?',
                answer:
                    'Entirely on your device. There is no account and no server holding your reading list — the app works offline and your words stay yours.',
            },
            {
                question: 'Can I browse all the words I have saved?',
                answer:
                    'Yes. The Words List collects every word from every book in one place. Search across them, filter to nouns or adjectives, and sort A–Z, by book, or by most recently added — tap any word to jump back to the book it came from.',
            },
            {
                question: 'Can I track books that are not in the catalog?',
                answer:
                    'Yes. Create a custom book with its own title, author, and year, and give it a cover straight from your camera or photo library.',
            },
        ],
    },
    tech: {
        heading: 'Built with open source',
        blurbLink: 'Word Bank is free and open source.',
        blurbRest: 'Feel free to report issues and contribute.',
    },
    footer: {
        tagline: 'Your personal words vault',
        support: 'Support',
    },
    supportPage: {
        meta: {
            title: 'Support Word Bank',
            description:
                'Ways to support Word Bank — donate via GitHub Sponsors, Liberapay, Ko-fi or Buy Me a Coffee, or help out with a star, a bug report, or a recommendation.',
        },
        heading: 'Support Word Bank',
        intro: 'Word Bank is free, open source, and ad-free — and it’s staying that way. There is no company behind it, just one developer and a few servers. Every donation goes to infrastructure: the server running the dictionary and word-feed APIs, and the domain behind them — currently about $6 a month and $10 a year. The AI features run on free tiers for now; that’s the part most likely to grow.',
        donateHeading: 'Donate',
        donateSub: 'Pick whichever platform you prefer — every bit helps.',
        platforms: {
            github: 'Recurring or one-time support through your GitHub account — no fees.',
            liberapay: 'Recurring donations on an open-source platform — no fees.',
            kofi: 'A quick one-off tip — no account needed.',
            bmac: 'Buy a coffee’s worth of support in a couple of taps.',
        },
        otherHeading: 'Other ways to help',
        otherSub: 'No budget? These help just as much.',
        other: {
            star: {
                title: 'Star the project on GitHub',
                description:
                    'A star makes Word Bank easier to discover and tells us it matters to you.',
            },
            issues: {
                title: 'Report bugs & share ideas',
                description:
                    'Found something broken or missing? An issue on GitHub is a real contribution.',
            },
            share: {
                title: 'Tell a fellow reader',
                description:
                    'Word Bank grows by word of mouth — share it with someone who reads.',
            },
        },
        shareLinks: {
            aria: 'Share Word Bank',
            message:
                'Word Bank — turn the books you read into vocabulary you keep. Free, open source, offline.',
            copy: 'Copy link',
            copied: 'Copied!',
        },
        thanks: 'Every contribution — money, code, or a kind word — keeps Word Bank free for everyone. Thank you. ❤️',
    },
    phone: {
        aria: 'Word Bank app showing a read list with statuses and word counts',
        library: 'Library',
        filters: { all: 'All', want: 'Want to read', reading: 'Currently Reading', read: 'Have read' },
        tabs: {
            search: 'Search',
            words: 'Words',
            library: 'Library',
            memory: 'Memory',
            more: 'More',
        },
        wordPos: { noun: 'Noun', verb: 'Verb', adjective: 'Adj.' },
        wordSearch: 'Search your word bank...',
        wordSingular: 'word',
        wordPlural: 'words',
        demo: {
            searchPlaceholder: 'Search a book, author...',
            addPlaceholder: 'Add a word...',
            addButton: 'Add',
            pos: 'noun',
            definition: 'Accepting two contradictory beliefs as both true.',
            sentenceLabel: 'Sentence',
            sentence: '“To know and not to know… that is doublethink.”',
            noteLabel: 'Notes',
            note: 'The Party’s core trick — chapter 3.',
            plusOne: '✓ +1',
            replay: 'Replay the demo',
        },
    },
    wordWall: {
        trigger: 'See the words users have currently saved',
        title: 'Words users have currently saved:',
        panelAria: 'Words users are saving',
        countSubset: 'Showing the {shown} most-saved of {total} words',
        countAll: '{total} words saved',
        close: 'Close',
    },
    statusLabels: { want: 'Want to read', reading: 'Currently reading', read: 'Have read' },
};
