import type { Copy } from "./index";

// Dutch copy — mirrors the shape of `en.ts` (enforced by the `Copy` type).
export const nl: Copy = {
    meta: {
        title: "Word Bank — jouw persoonlijke woordenkluis",
        description:
            "Word Bank is een leesmetgezel: houd bij wat je leest en bewaar elk nieuw woord met de definitie, je eigen zin en je notities — in de taal die jij leest.",
    },
    nav: {
        links: [
            { href: "#features", label: "Functies" },
            { href: "#how-it-works", label: "Hoe het werkt" },
            { href: "#dictionary", label: "Woordenboek" },
            { href: "#practice", label: "Oefenen" },
            { href: "#faq", label: "FAQ" },
        ],
        cta: "Download de app",
        backToTop: "Word Bank — terug naar boven",
        openMenu: "Menu openen",
        closeMenu: "Menu sluiten",
        theme: {
            prefix: "Thema",
            light: "licht",
            dark: "donker",
            system: "systeem",
        },
        language: {
            label: "Taal wijzigen",
            search: "Zoek een taal...",
            noResults: "Geen talen gevonden",
        },
        skipToContent: "Direct naar inhoud",
        github: "Bekijk de broncode op GitHub",
    },
    hero: {
        headlinePre: "Verander de boeken die je leest in ",
        headlineLink: "woordenschat",
        headlinePost: " die je bijblijft",
        sub: " is een leesmetgezel. Houd bij wat je wilt lezen, aan het lezen bent of hebt gelezen — en telkens als een woord je tegenhoudt, bewaar je het met de definitie, je eigen zin en je persoonlijke notities.",
        badges: "Gratis tijdens de bèta · Geen account · Werkt offline",
        downloadAndroid: "Download voor Android",
        androidBeta: "(bèta)",
        iosSoon: "iOS — binnenkort",
        webAvailable: "Web — beschikbaar",
        starPill: "Gratis en open source — geef ons een ster op GitHub",
        starPillShort: "Geef ons een ster op GitHub",
    },
    download: {
        heading: "Download Word Bank voor Android",
        sub: "Gratis tijdens de beta — geen account, geen advertenties, en elk woord dat je opslaat blijft op je toestel.",
        scanHint: "Scan met je telefoon",
        qrAlt: "QR-code naar de nieuwste Word Bank-release op GitHub",
        button: "Download de APK (bezoek GitHub)",
        buttonNote: "Nieuwste release · gehost op GitHub",
        notesHeading: "Wat je installeert",
        notes: [
            "Android 7.0 of nieuwer.",
            "Omdat de app niet uit de Play Store komt, vraagt Android of je installeren vanaf deze bron wil toestaan — dat hoort zo.",
        ],
        iosLink: "iOS",
        fdroidPre: " volgt, en een ",
        fdroidLink: "F-Droid",
        fdroidPost: "-vermelding staat gepland.",
        nativeOnlyLabel: "Alleen in de mobiele app",
        nativeOnly: "Dagelijkse herinneringen om je Geheugen-woorden te oefenen.",
        nativeOnlySoon: "Er komen meer functies die alleen de geïnstalleerde app kan bieden.",
        nativeOnlyIssues: "Bekijk de issues",
        webPrompt: "Liever niets installeren?",
        webCta: "Open de web-app",
    },
    features: {
        heading: "Alles wat een leesgewoonte nodig heeft",
        sub: "Eén app voor de boeken die je leest en de woorden die ze je leren.",
        items: [
            {
                icon: "list",
                title: "Houd elk boek bij dat je leest",
                description: "Doorzoek miljoenen boeken en orden ze als Wil ik lezen, Aan het lezen of Gelezen.",
            },
            {
                icon: "layers",
                title: "Directe, precieze definities",
                description: "Alle betekenissen in één keer, met woordsoort en IPA — zoek en kies de juiste.",
            },
            {
                icon: "pencil",
                title: "Laat woorden beklijven",
                description: "Bewaar elk woord met de zin waarin je het vond en je eigen notities.",
            },
        ],
    },
    howItWorks: {
        heading: "Hoe het werkt",
        sub: "Drie stappen, daarna wordt het een gewoonte.",
        steps: [
            {
                title: "Vind een boek",
                description:
                    "Zoek op titel of auteur — of maak een eigen boek met een eigen coverfoto voor al het andere dat je leest.",
            },
            {
                title: "Bewaar het met een status",
                description:
                    "Wil ik lezen, Aan het lezen of Gelezen. Tik op een status en het wordt meteen opgeslagen; wijzig het wanneer het leven daarom vraagt.",
            },
            {
                title: "Voeg woorden toe terwijl je leest",
                description:
                    "Kom je een woord tegen dat je niet kent? Typ het in, kies de passende definitie en veranker het met je eigen zin en notities.",
            },
        ],
    },
    dictionary: {
        heading: "Een woordenboek dat jouw taal spreekt",
        paragraphs: [
            "Woorden betekenen zelden maar één ding. Word Bank haalt elke betekenis op en laat je de juiste kiezen — met woordsoort, IPA-uitspraak en kleurcodering.",
            "Mogelijk gemaakt door Wiktionary-data, met ondersteuning voor 100+ talen. Engels, Nederlands, Frans en Grieks zijn nu beschikbaar; meer volgt.",
        ],
        chipsAria: "Beschikbare talen",
        chips: {
            names: {
                en: "Engels",
                nl: "Nederlands",
                fr: "Frans",
                el: "Grieks",
            },
            more: "meer binnenkort",
        },
        tryLabel: "Probeer het — zoek een Engels woord op",
        tryPlaceholder: "bv. petrichor",
        tryButton: "Zoek op",
        tryLoading: "Bezig met opzoeken…",
        tryError: "Kon het woordenboek niet bereiken — probeer het opnieuw.",
        tryNotFoundPre: "Geen Engelse vermelding gevonden voor “",
        tryNotFoundPost: "”.",
        tryTipPre: "Tip: klik op “",
        tryTipPost: "” om het woord hierboven op te zoeken.",
        tryHint:
            "In de app zou je dit woord nu opslaan met de zin waarin je het tegenkwam en je eigen persoonlijke notities toevoegen.",
        sentenceLabel: "Zin",
        notesLabel: "Notities",
        demoSentence: "Ze ondertekende de brief met een sierlijke pennenstreek.",
        demoNotesHtml:
            'Van het Latijnse <span class="italic">florere</span>, “bloeien” — dezelfde stam als <span class="italic">flora</span> en <span class="italic">floreren</span>.',
        chooseOther: "Kies een andere definitie",
        chooseOtherAriaPre: "Kies een andere definitie van ",
        dialogAria: "Kies een definitie",
        searchPlaceholder: "Definities zoeken...",
        emptyPre: "Geen definities komen overeen met “",
        emptyPost: "”.",
        close: "Sluiten",
        definitionsForPre: "Definities voor: ",
    },
    practice: {
        heading: "Begrijp het. Onthoud het.",
        sub: "AI legt elke zin uit in gewone taal, en een korte flitskaartenronde houdt je bewaarde woorden vers in het geheugen.",
        analyze: {
            heading: "Analyseer een zin",
            intro: "Vastgelopen op een lastige zin? Kies er hieronder een en zie hoe Word Bank hem in gewone taal uitlegt.",
            chipsAria: "Voorbeeldzinnen",
            loading: "Analyseren…",
            meaningLabel: "Betekenis",
            meanings: [
                "De commissie zei niet rechtstreeks wat ze bedoelde — mensen moesten raden naar de echte boodschap achter hun woorden.",
                "Ze zat vast in een uitzichtloze situatie: welke keuze ze ook maakte, het zou een probleem opleveren.",
                "Hij zei sorry, maar niet genoeg en niet op tijd om nog echt verschil te maken.",
            ],
        },
        memory: {
            heading: "Geheugen",
            intro: "Blader door je bewaarde woorden en beoordeel hoe goed je elk woord kent — een luchtige oefenmodus, geen spaced repetition.",
            flipHint: "Tik om te onthullen",
            cards: [
                {
                    definition: "Licht uitstralend; gloeiend of helder schijnend.",
                    example: "Het meer werd lichtgevend onder de volle maan.",
                },
                {
                    definition: "Rondlopen zonder vaste bestemming, vaak gewoon voor het plezier.",
                    example: "We brachten de middag door met dwalen door de oude stad.",
                },
                {
                    definition: "Het punt waarop iets begint of verandert; een drempel of ingang.",
                    example: "Ze aarzelde op de drempel, niet zeker of ze zou aankloppen.",
                },
                {
                    definition: "Op een snelle, energieke en doelgerichte manier.",
                    example: "Hij liep stevig door om de laatste trein te halen.",
                },
            ],
            stillLearning: "Nog aan het leren",
            knewIt: "Wist het",
            progressPre: "Kaart ",
            progressOf: " van ",
            roundCompleteHeading: "Ronde voltooid!",
            roundResultPre: "Je wist ",
            roundResultPost: " woorden",
            practiceAgain: "Opnieuw oefenen",
        },
    },
    faq: {
        heading: "Veelgestelde vragen",
        items: [
            {
                question: "Op welke platformen draait Word Bank?",
                answer: "Op Android, als bèta-APK die je rechtstreeks installeert, en in elke moderne browser via app.wordbankapp.com, zonder iets te installeren. Een iOS-versie via TestFlight staat als volgende gepland.",
            },
            {
                question: "Hoeveel kost het?",
                answer: "Niets — Word Bank is gratis tijdens de bèta.",
            },
            {
                question: "Welke talen worden ondersteund?",
                answer: "De Engelse, Nederlandse, Franse en Griekse woordenboeken zijn vandaag beschikbaar. De woordenboekmotor draait op Wiktionary-data met 100+ talen, dus er volgen er meer.",
            },
            {
                question: "Waar worden mijn gegevens bewaard?",
                answer: "Volledig op je toestel. Er is geen account en geen server die je leeslijst bewaart — de app werkt offline en je woorden blijven van jou.",
            },
            {
                question: "Kan ik alle woorden bekijken die ik heb bewaard?",
                answer: "Ja. De Woordenlijst verzamelt elk woord uit elk boek op één plek. Doorzoek ze, filter op zelfstandige of bijvoeglijke naamwoorden, en sorteer A–Z, op boek of op meest recent toegevoegd — tik op een woord om terug te springen naar het boek waar het vandaan komt.",
            },
            {
                question: "Kan ik boeken bijhouden die niet in de catalogus staan?",
                answer: "Ja. Maak een eigen boek met een eigen titel, auteur en jaar, en geef het een cover rechtstreeks vanuit je camera of fotobibliotheek.",
            },
        ],
    },
    tech: {
        heading: "Gebouwd met open source",
        blurbLink: "Word Bank is gratis en open source.",
        blurbRest: "Meld gerust problemen en draag bij.",
    },
    footer: {
        tagline: "Jouw persoonlijke woordenkluis",
        support: "Steun ons",
        privacy: "Privacy",
    },
    supportPage: {
        meta: {
            title: "Steun Word Bank",
            description:
                "Manieren om Word Bank te steunen — doneer via Liberapay of Ko-fi, of help met een ster, een bugmelding of een aanbeveling.",
        },
        heading: "Steun Word Bank",
        intro: "Word Bank is gratis, open source en zonder advertenties — en dat blijft zo. Er zit geen bedrijf achter, alleen één ontwikkelaar en een paar servers. Elke donatie gaat naar infrastructuur: de server achter de woordenboek- en woordenfeed-API’s, en het domein daarachter — op dit moment ongeveer $6 per maand en $10 per jaar. De AI-functies draaien voorlopig op gratis tiers; dat is het deel dat het snelst kan groeien.",
        donateHeading: "Doneren",
        donateSub: "Kies het platform dat jij prettig vindt — elk beetje helpt.",
        platforms: {
            liberapay: "Terugkerende donaties op een open-sourceplatform — zonder kosten.",
            kofi: "Een snelle eenmalige fooi — geen account nodig.",
        },
        otherHeading: "Andere manieren om te helpen",
        otherSub: "Geen budget? Dit helpt net zo goed.",
        other: {
            star: {
                title: "Geef het project een ster op GitHub",
                description: "Een ster maakt Word Bank beter vindbaar en laat zien dat het ertoe doet.",
            },
            issues: {
                title: "Meld bugs & deel ideeën",
                description: "Iets kapot of iets gemist? Een issue op GitHub is een echte bijdrage.",
            },
            share: {
                title: "Vertel het een medelezer",
                description: "Word Bank groeit via mond-tot-mond — deel het met iemand die graag leest.",
            },
        },
        shareLinks: {
            aria: "Deel Word Bank",
            message:
                "Word Bank — maak van de boeken die je leest woordenschat die blijft. Gratis, open source, offline.",
            copy: "Kopieer link",
            copied: "Gekopieerd!",
        },
        thanks: "Elke bijdrage — geld, code of een goed woord — houdt Word Bank gratis voor iedereen. Dank je wel. ❤️",
    },
    privacyPage: {
        meta: {
            title: "Privacy · Word Bank",
            description:
                "Wat Word Bank op je toestel bewaart, wat het waarheen stuurt, en wat onze servers en deze website bijhouden.",
        },
        heading: "Privacy",
        updated: "Laatst bijgewerkt: 1 januari 2027",
        intro: "Word Bank wordt gemaakt door één ontwikkelaar, niet door een bedrijf. Deze pagina legt in gewone taal uit wat op je toestel blijft, wat het verlaat en waar het naartoe gaat.",
        summary: {
            heading: "Kort samengevat",
            items: [
                "Er is geen account, er zijn geen advertenties en er wordt niets verkocht.",
                "Je boeken, woorden, zinnen, notities, recensies en oefenstatistieken staan alleen op je toestel: in de app op Android, of in je browser bij de webapp. We ontvangen een zin, notities of een recensie alleen als je die door de AI laat analyseren.",
                "Sommige functies sturen één bepaald stukje tekst naar een dienst, bijvoorbeeld een woord om op te zoeken. De tabel hieronder toont ze allemaal.",
            ],
        },
        table: {
            heading: "Wat je toestel verlaat, en waar het naartoe gaat",
            columns: {
                feature: "Functie",
                sent: "Wat er verstuurd wordt",
                to: "Naar",
            },
            rows: [
                {
                    feature: "Een boek zoeken, boekomslagen",
                    sent: "Wat je in de zoekbalk typt, of de titel en auteur van een boek",
                    to: "Open Library (Internet Archive)",
                },
                {
                    feature: "Woordbetekenissen en uitspraak",
                    sent: "Het woord en de taal",
                    to: "Onze woordenboekserver (dict.wordbankapp.com)",
                },
                {
                    feature: "Suggesties terwijl je een woord typt",
                    sent: "De letters die je typte",
                    to: "Onze eigen servers (oudere versies van de app: Datamuse voor Engels)",
                },
                {
                    feature: "Een woord vertalen (alleen als je erop tikt)",
                    sent: "Het woord en de twee taalcodes",
                    to: "Google Translate",
                },
                {
                    feature: "Een woord bewaren (alleen als je akkoord ging met delen)",
                    sent: "Alleen het woord en de openbare betekenis, woordsoort en uitspraak. Geen boek, zin, notities of iets over jou.",
                    to: "Onze woordenfeed, openbaar te zien op de woordenmuur van deze website",
                },
                {
                    feature: "Voorbeeldwoorden, -boeken en -zinnen",
                    sent: "Een taalcode",
                    to: "Onze server, die het aan Groq vraagt",
                },
                {
                    feature: "Een zin analyseren",
                    sent: "De zin en de taal",
                    to: "Onze server, dan Groq (Cerebras als Groq druk is)",
                },
                {
                    feature: "Notities analyseren",
                    sent: "Je notities bij dat boek, de titel en auteur, en de taal",
                    to: "Onze server, dan Groq (Cerebras als Groq druk is)",
                },
                {
                    feature: "Een recensie vergelijken met andere lezers",
                    sent: "Je recensie van dat boek, de titel en auteur, en de taal",
                    to: "Onze server, dan Groq (Cerebras als Groq druk is)",
                },
                {
                    feature: "App-updates (Android)",
                    sent: "De appversie, het platform en een willekeurige ID voor deze installatie",
                    to: "Expo, dat de updates levert",
                },
            ],
            notes: [
                "Woorden die je bewaart, komen alleen op de openbare woordenmuur als je dat goedvindt. De app vraagt het één keer, en je kunt je antwoord aanpassen onder More. Woorden die je eerder deelde, blijven op de muur staan. Oudere versies van de app deelden bewaarde woorden altijd.",
                "De drie AI-analysefuncties werken alleen als je op de knop drukt. Zet geen namen of andere persoonlijke gegevens in die tekst.",
                "De dagelijkse oefenherinnering wordt op je telefoon ingepland. Daarvoor wordt niets verstuurd.",
                "Je gegevens exporteren maakt een bestand op je toestel. Waar het daarna naartoe gaat, kies je zelf.",
            ],
        },
        sections: [
            {
                heading: "Onze servers",
                paragraphs: [
                    "De woordenfeed, de AI-functies en het woordenboek draaien op onze eigen servers bij DigitalOcean, bereikbaar via Cloudflare. Ze bewaren:",
                ],
                items: [
                    "De woordenfeed: elk gedeeld woord met een teller en de openbare woordenboekgegevens, tot het verwijderd wordt.",
                    "AI-antwoorden: elk antwoord met de tekst waar het over gaat (je zin, notities of recensie, en de titel en auteur van het boek), zodat een herhaalde vraag sneller beantwoord wordt. Dit staat alleen in het geheugen, zonder je naam of IP-adres. Het verdwijnt als nieuwere antwoorden de plaats innemen of als de server herstart.",
                    "Logs: welk adres werd aangeroepen, het resultaat en hoe lang het duurde. Geen IP-adressen en geen tekst die je stuurde. De logs hebben een vaste maximale grootte en oude regels worden overschreven.",
                    "Limieten: je IP-adres wordt één minuut in het geheugen geteld, zodat één persoon niet de gedeelde limieten kan opgebruiken.",
                ],
            },
            {
                heading: "AI-diensten",
                paragraphs: [
                    "De tekst die je laat analyseren gaat naar Groq, of naar Cerebras als Groq druk is. Beide zijn Amerikaanse bedrijven die het AI-model draaien en die tekst behandelen volgens hun eigen privacybeleid: groq.com/privacy-policy en cerebras.ai/privacy-policy. We sturen er geen naam, account of toestelgegevens bij.",
                ],
            },
            {
                heading: "Deze website",
                items: [
                    "Deze website en de webapp (app.wordbankapp.com) worden gehost door Netlify.",
                    "We gebruiken PostHog-analyse, op servers in de EU, om te zien hoeveel mensen langskomen en de app downloaden. Het plaatst geen cookies en bewaart niets in je browser, daarom is er geen cookiebanner.",
                    "Het registreert paginabezoeken en taal, klikken op knoppen zoals downloaden, steunen, GitHub en delen, welke FAQ-vragen geopend worden, hoe ver je scrolt, hoe de demo’s gebruikt worden, en het woord dat je opzoekt in de woordenboekdemo.",
                    "De woordenmuur en de woordenboekdemo laden gegevens van onze servers, en het aantal GitHub-sterren komt van GitHub.",
                    "Je taal en je keuze voor licht of donker worden in je browser onthouden. Ze verlaten je browser nooit.",
                ],
            },
            {
                heading: "Hosting en je IP-adres",
                paragraphs: [
                    "Zoals bij elke website of app die online gaat, zien de diensten hierboven (Cloudflare, Netlify, DigitalOcean en de opzoekdiensten) je IP-adres wanneer je toestel ermee verbindt. Wij gebruiken het niet om je te identificeren.",
                ],
            },
            {
                heading: "Je keuzes en rechten",
                items: [
                    "We houden geen account of profiel bij, dus er is bij ons niets over jou om te downloaden of te verwijderen.",
                    "Je bibliotheek verwijder je via More → Delete all data in de app, of door de app te verwijderen. In de webapp doet het wissen van de sitegegevens in je browser hetzelfde.",
                    "Je kunt vragen om een woord van de woordenmuur te halen.",
                    "Je kunt altijd een vraag stellen over je gegevens, en je hebt het recht om een klacht in te dienen bij de gegevensbeschermingsautoriteit in je land.",
                ],
            },
            {
                heading: "Wijzigingen",
                paragraphs: [
                    "Als verandert wat Word Bank verstuurt, verandert deze pagina mee en wordt de datum bovenaan aangepast. Elke wijziging is te zien in de openbare broncode op GitHub.",
                ],
            },
        ],
        contactHeading: "Contact",
        contactPre: "Voor vragen of verzoeken over je gegevens mail je naar ",
        contactMid: ". Voor al het andere kun je ook een issue openen op ",
        contactIssuesLink: "GitHub",
        contactPost: " (issues zijn openbaar).",
    },
    phone: {
        aria: "Word Bank-app met een leeslijst met statussen en woordtellingen",
        library: "Bibliotheek",
        filters: {
            all: "Alle",
            want: "Wil ik lezen",
            reading: "Aan het lezen",
            read: "Gelezen",
        },
        tabs: {
            search: "Zoeken",
            words: "Woorden",
            library: "Bibliotheek",
            memory: "Geheugen",
            more: "Meer",
        },
        wordPos: { noun: "Zelfst.", verb: "Werkw.", adjective: "Bijv." },
        wordSearch: "Doorzoek je woordenbank...",
        wordSingular: "woord",
        wordPlural: "woorden",
        demo: {
            searchPlaceholder: "Zoek een boek, auteur...",
            addPlaceholder: "Voeg een woord toe...",
            addButton: "Toevoegen",
            pos: "zelfst. nw.",
            definition: "Twee tegenstrijdige overtuigingen tegelijk voor waar aannemen.",
            sentenceLabel: "Zin",
            sentence: "“Weten en niet weten… dat is doublethink.”",
            noteLabel: "Notities",
            note: "De kerntruc van de Partij — hoofdstuk 3.",
            plusOne: "✓ +1",
            replay: "Speel de demo opnieuw af",
        },
    },
    wordWall: {
        trigger: "Bekijk de woorden die gebruikers nu bewaren",
        title: "Woorden die gebruikers nu bewaren:",
        panelAria: "Woorden die gebruikers bewaren",
        countSubset: "De {shown} meest bewaarde van {total} woorden",
        countAll: "{total} woorden bewaard",
        close: "Sluiten",
    },
    statusLabels: {
        want: "Wil ik lezen",
        reading: "Aan het lezen",
        read: "Gelezen",
    },
};
