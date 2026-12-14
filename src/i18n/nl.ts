import type { Copy } from './index';

// Dutch copy — mirrors the shape of `en.ts` (enforced by the `Copy` type).
export const nl: Copy = {
    meta: {
        title: 'Word Bank — jouw persoonlijke woordenkluis',
        description:
            'Word Bank is een leesmetgezel: houd bij wat je leest en bewaar elk nieuw woord met de definitie, je eigen zin en je notities — in de taal die jij leest.',
    },
    nav: {
        links: [
            { href: '#features', label: 'Functies' },
            { href: '#how-it-works', label: 'Hoe het werkt' },
            { href: '#dictionary', label: 'Woordenboek' },
            { href: '#practice', label: 'Oefenen' },
            { href: '#faq', label: 'FAQ' },
        ],
        cta: 'Download de app',
        backToTop: 'Word Bank — terug naar boven',
        openMenu: 'Menu openen',
        closeMenu: 'Menu sluiten',
        theme: { prefix: 'Thema', light: 'licht', dark: 'donker', system: 'systeem' },
        language: { label: 'Taal wijzigen', search: 'Zoek een taal...', noResults: 'Geen talen gevonden' },
        skipToContent: 'Direct naar inhoud',
        github: 'Bekijk de broncode op GitHub',
    },
    hero: {
        headlinePre: 'Verander de boeken die je leest in ',
        headlineLink: 'woordenschat',
        headlinePost: ' die je bijblijft',
        sub: ' is een leesmetgezel. Houd bij wat je wilt lezen, aan het lezen bent of hebt gelezen — en telkens als een woord je tegenhoudt, bewaar je het met de definitie, je eigen zin en je persoonlijke notities.',
        badges: 'Gratis tijdens de bèta · Geen account · Werkt offline',
        downloadAndroid: 'Download voor Android',
        androidBeta: '(bèta)',
        iosSoon: 'iOS — binnenkort',
        webAvailable: 'Web — beschikbaar',
        starPill: 'Gratis en open source — geef ons een ster op GitHub',
        starPillShort: 'Geef ons een ster op GitHub',
    },
    download: {
        heading: 'Download Word Bank voor Android',
        sub: 'Gratis tijdens de beta — geen account, geen advertenties, en elk woord dat je opslaat blijft op je toestel.',
        scanHint: 'Scan met je telefoon',
        qrAlt: 'QR-code naar de nieuwste Word Bank-release op GitHub',
        button: 'Download de APK (bezoek GitHub)',
        buttonNote: 'Nieuwste release · gehost op GitHub',
        notesHeading: 'Wat je installeert',
        notes: [
            'Android 7.0 of nieuwer.',
            'Omdat de app niet uit de Play Store komt, vraagt Android of je installeren vanaf deze bron wil toestaan — dat hoort zo.',
        ],
        iosLink: 'iOS',
        fdroidPre: ' volgt, en een ',
        fdroidLink: 'F-Droid',
        fdroidPost: '-vermelding staat gepland.',
        nativeOnlyLabel: 'Alleen in de mobiele app',
        nativeOnly: 'Dagelijkse herinneringen om je Geheugen-woorden te oefenen.',
        nativeOnlySoon:
            'Er komen meer functies die alleen de geïnstalleerde app kan bieden.',
        nativeOnlyIssues: 'Bekijk de issues',
        webPrompt: 'Liever niets installeren?',
        webCta: 'Open de web-app',
    },
    features: {
        heading: 'Alles wat een leesgewoonte nodig heeft',
        sub: 'Eén app voor de boeken die je leest en de woorden die ze je leren.',
        items: [
            {
                icon: 'list',
                title: 'Houd elk boek bij dat je leest',
                description:
                    'Doorzoek miljoenen boeken en orden ze als Wil ik lezen, Aan het lezen of Gelezen.',
            },
            {
                icon: 'layers',
                title: 'Directe, precieze definities',
                description:
                    'Alle betekenissen in één keer, met woordsoort en IPA — zoek en kies de juiste.',
            },
            {
                icon: 'pencil',
                title: 'Laat woorden beklijven',
                description:
                    'Bewaar elk woord met de zin waarin je het vond en je eigen notities.',
            },
        ],
    },
    howItWorks: {
        heading: 'Hoe het werkt',
        sub: 'Drie stappen, daarna wordt het een gewoonte.',
        steps: [
            {
                title: 'Vind een boek',
                description:
                    'Zoek op titel of auteur — of maak een eigen boek met een eigen coverfoto voor al het andere dat je leest.',
            },
            {
                title: 'Bewaar het met een status',
                description:
                    'Wil ik lezen, Aan het lezen of Gelezen. Tik op een status en het wordt meteen opgeslagen; wijzig het wanneer het leven daarom vraagt.',
            },
            {
                title: 'Voeg woorden toe terwijl je leest',
                description:
                    'Kom je een woord tegen dat je niet kent? Typ het in, kies de passende definitie en veranker het met je eigen zin en notities.',
            },
        ],
    },
    dictionary: {
        heading: 'Een woordenboek dat jouw taal spreekt',
        paragraphs: [
            'Woorden betekenen zelden maar één ding. Word Bank haalt elke betekenis op en laat je de juiste kiezen — met woordsoort, IPA-uitspraak en kleurcodering.',
            'Mogelijk gemaakt door Wiktionary-data, met ondersteuning voor 100+ talen. Engels, Nederlands en Frans zijn nu beschikbaar; meer volgt.',
        ],
        chipsAria: 'Beschikbare talen',
        chips: { names: { en: 'Engels', nl: 'Nederlands', fr: 'Frans' }, more: 'meer binnenkort' },
        tryLabel: 'Probeer het — zoek een Engels woord op',
        tryPlaceholder: 'bv. petrichor',
        tryButton: 'Zoek op',
        tryLoading: 'Bezig met opzoeken…',
        tryError: 'Kon het woordenboek niet bereiken — probeer het opnieuw.',
        tryNotFoundPre: 'Geen Engelse vermelding gevonden voor “',
        tryNotFoundPost: '”.',
        tryTipPre: 'Tip: klik op “',
        tryTipPost: '” om het woord hierboven op te zoeken.',
        tryHint:
            'In de app zou je dit woord nu opslaan met de zin waarin je het tegenkwam en je eigen persoonlijke notities toevoegen.',
        sentenceLabel: 'Zin',
        notesLabel: 'Notities',
        demoSentence: 'Ze ondertekende de brief met een sierlijke pennenstreek.',
        demoNotesHtml:
            'Van het Latijnse <span class="italic">florere</span>, “bloeien” — dezelfde stam als <span class="italic">flora</span> en <span class="italic">floreren</span>.',
        chooseOther: 'Kies een andere definitie',
        chooseOtherAriaPre: 'Kies een andere definitie van ',
        dialogAria: 'Kies een definitie',
        searchPlaceholder: 'Definities zoeken...',
        emptyPre: 'Geen definities komen overeen met “',
        emptyPost: '”.',
        close: 'Sluiten',
        definitionsForPre: 'Definities voor: ',
    },
    practice: {
        heading: 'Begrijp het. Onthoud het.',
        sub: 'AI legt elke zin uit in gewone taal, en een korte flitskaartenronde houdt je bewaarde woorden vers in het geheugen.',
        analyze: {
            heading: 'Analyseer een zin',
            intro: 'Vastgelopen op een lastige zin? Kies er hieronder een en zie hoe Word Bank hem in gewone taal uitlegt.',
            chipsAria: 'Voorbeeldzinnen',
            loading: 'Analyseren…',
            meaningLabel: 'Betekenis',
            meanings: [
                'De commissie zei niet rechtstreeks wat ze bedoelde — mensen moesten raden naar de echte boodschap achter hun woorden.',
                'Ze zat vast in een uitzichtloze situatie: welke keuze ze ook maakte, het zou een probleem opleveren.',
                'Hij zei sorry, maar niet genoeg en niet op tijd om nog echt verschil te maken.',
            ],
        },
        memory: {
            heading: 'Geheugen',
            intro: 'Blader door je bewaarde woorden en beoordeel hoe goed je elk woord kent — een luchtige oefenmodus, geen spaced repetition.',
            flipHint: 'Tik om te onthullen',
            cards: [
                { definition: 'Licht uitstralend; gloeiend of helder schijnend.', example: 'Het meer werd lichtgevend onder de volle maan.' },
                { definition: 'Rondlopen zonder vaste bestemming, vaak gewoon voor het plezier.', example: 'We brachten de middag door met dwalen door de oude stad.' },
                { definition: 'Het punt waarop iets begint of verandert; een drempel of ingang.', example: 'Ze aarzelde op de drempel, niet zeker of ze zou aankloppen.' },
                { definition: 'Op een snelle, energieke en doelgerichte manier.', example: 'Hij liep stevig door om de laatste trein te halen.' },
            ],
            stillLearning: 'Nog aan het leren',
            knewIt: 'Wist het',
            progressPre: 'Kaart ',
            progressOf: ' van ',
            roundCompleteHeading: 'Ronde voltooid!',
            roundResultPre: 'Je wist ',
            roundResultPost: ' woorden',
            practiceAgain: 'Opnieuw oefenen',
        },
    },
    faq: {
        heading: 'Veelgestelde vragen',
        items: [
            {
                question: 'Op welke platformen draait Word Bank?',
                answer:
                    'Vandaag op Android, als bèta-APK die je rechtstreeks installeert. Een iOS-versie via TestFlight staat als volgende gepland — en een webversie in de browser is onderweg, zodat je Word Bank kunt gebruiken zonder iets te installeren.',
            },
            {
                question: 'Hoeveel kost het?',
                answer: 'Niets — Word Bank is gratis tijdens de bèta.',
            },
            {
                question: 'Welke talen worden ondersteund?',
                answer:
                    'De Engelse, Nederlandse en Franse woordenboeken zijn vandaag beschikbaar. De woordenboekmotor draait op Wiktionary-data met 100+ talen, dus er volgen er meer.',
            },
            {
                question: 'Waar worden mijn gegevens bewaard?',
                answer:
                    'Volledig op je toestel. Er is geen account en geen server die je leeslijst bewaart — de app werkt offline en je woorden blijven van jou.',
            },
            {
                question: 'Kan ik alle woorden bekijken die ik heb bewaard?',
                answer:
                    'Ja. De Woordenlijst verzamelt elk woord uit elk boek op één plek. Doorzoek ze, filter op zelfstandige of bijvoeglijke naamwoorden, en sorteer A–Z, op boek of op meest recent toegevoegd — tik op een woord om terug te springen naar het boek waar het vandaan komt.',
            },
            {
                question: 'Kan ik boeken bijhouden die niet in de catalogus staan?',
                answer:
                    'Ja. Maak een eigen boek met een eigen titel, auteur en jaar, en geef het een cover rechtstreeks vanuit je camera of fotobibliotheek.',
            },
        ],
    },
    tech: {
        heading: 'Gebouwd met open source',
        blurbLink: 'Word Bank is gratis en open source.',
        blurbRest: 'Meld gerust problemen en draag bij.',
    },
    footer: {
        tagline: 'Jouw persoonlijke woordenkluis',
        support: 'Steun ons',
    },
    supportPage: {
        meta: {
            title: 'Steun Word Bank',
            description:
                'Manieren om Word Bank te steunen — doneer via GitHub Sponsors, Liberapay, Ko-fi of Buy Me a Coffee, of help met een ster, een bugmelding of een aanbeveling.',
        },
        heading: 'Steun Word Bank',
        intro: 'Word Bank is gratis, open source en zonder advertenties — en dat blijft zo. Er zit geen bedrijf achter, alleen één ontwikkelaar en een paar servers. Elke donatie gaat naar infrastructuur: de server achter de woordenboek- en woordenfeed-API’s, en het domein daarachter — op dit moment ongeveer $6 per maand en $10 per jaar. De AI-functies draaien voorlopig op gratis tiers; dat is het deel dat het snelst kan groeien.',
        donateHeading: 'Doneren',
        donateSub: 'Kies het platform dat jij prettig vindt — elk beetje helpt.',
        platforms: {
            github: 'Eenmalige of terugkerende steun via je GitHub-account — zonder kosten.',
            liberapay: 'Terugkerende donaties op een open-sourceplatform — zonder kosten.',
            kofi: 'Een snelle eenmalige fooi — geen account nodig.',
            bmac: 'Trakteer op een kopje koffie in een paar tikken.',
        },
        otherHeading: 'Andere manieren om te helpen',
        otherSub: 'Geen budget? Dit helpt net zo goed.',
        other: {
            star: {
                title: 'Geef het project een ster op GitHub',
                description:
                    'Een ster maakt Word Bank beter vindbaar en laat zien dat het ertoe doet.',
            },
            issues: {
                title: 'Meld bugs & deel ideeën',
                description:
                    'Iets kapot of iets gemist? Een issue op GitHub is een echte bijdrage.',
            },
            share: {
                title: 'Vertel het een medelezer',
                description:
                    'Word Bank groeit via mond-tot-mond — deel het met iemand die graag leest.',
            },
        },
        shareLinks: {
            aria: 'Deel Word Bank',
            message:
                'Word Bank — maak van de boeken die je leest woordenschat die blijft. Gratis, open source, offline.',
            copy: 'Kopieer link',
            copied: 'Gekopieerd!',
        },
        thanks: 'Elke bijdrage — geld, code of een goed woord — houdt Word Bank gratis voor iedereen. Dank je wel. ❤️',
    },
    phone: {
        aria: 'Word Bank-app met een leeslijst met statussen en woordtellingen',
        library: 'Bibliotheek',
        filters: { all: 'Alle', want: 'Wil ik lezen', reading: 'Aan het lezen', read: 'Gelezen' },
        tabs: {
            search: 'Zoeken',
            words: 'Woorden',
            library: 'Bibliotheek',
            memory: 'Geheugen',
            more: 'Meer',
        },
        wordPos: { noun: 'Zelfst.', verb: 'Werkw.', adjective: 'Bijv.' },
        wordSearch: 'Doorzoek je woordenbank...',
        wordSingular: 'woord',
        wordPlural: 'woorden',
        demo: {
            searchPlaceholder: 'Zoek een boek, auteur...',
            addPlaceholder: 'Voeg een woord toe...',
            addButton: 'Toevoegen',
            pos: 'zelfst. nw.',
            definition: 'Twee tegenstrijdige overtuigingen tegelijk voor waar aannemen.',
            sentenceLabel: 'Zin',
            sentence: '“Weten en niet weten… dat is doublethink.”',
            noteLabel: 'Notities',
            note: 'De kerntruc van de Partij — hoofdstuk 3.',
            plusOne: '✓ +1',
            replay: 'Speel de demo opnieuw af',
        },
    },
    wordWall: {
        trigger: 'Bekijk de woorden die gebruikers nu bewaren',
        title: 'Woorden die gebruikers nu bewaren:',
        panelAria: 'Woorden die gebruikers bewaren',
        countSubset: 'De {shown} meest bewaarde van {total} woorden',
        countAll: '{total} woorden bewaard',
        close: 'Sluiten',
    },
    statusLabels: { want: 'Wil ik lezen', reading: 'Aan het lezen', read: 'Gelezen' },
};
