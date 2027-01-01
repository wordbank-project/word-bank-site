import type { Copy } from "./index";

// French copy — mirrors the shape of `en.ts` (enforced by the `Copy` type).
export const fr: Copy = {
    meta: {
        title: "Word Bank — votre coffre à mots personnel",
        description:
            "Word Bank est un compagnon de lecture : suivez vos lectures et enregistrez chaque nouveau mot avec sa définition, votre phrase et vos notes — dans la langue de votre choix.",
    },
    nav: {
        links: [
            { href: "#features", label: "Fonctionnalités" },
            { href: "#how-it-works", label: "Comment ça marche" },
            { href: "#dictionary", label: "Dictionnaire" },
            { href: "#practice", label: "Pratique" },
            { href: "#faq", label: "FAQ" },
        ],
        cta: "Obtenir l’app",
        backToTop: "Word Bank — retour en haut",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu",
        theme: {
            prefix: "Thème",
            light: "clair",
            dark: "sombre",
            system: "système",
        },
        language: {
            label: "Changer de langue",
            search: "Rechercher une langue...",
            noResults: "Aucune langue trouvée",
        },
        skipToContent: "Aller au contenu",
        github: "Voir le code source sur GitHub",
    },
    hero: {
        headlinePre: "Transformez les livres que vous lisez en ",
        headlineLink: "vocabulaire",
        headlinePost: " qui vous reste",
        sub: " est un compagnon de lecture. Suivez ce que vous voulez lire, lisez ou avez lu — et chaque fois qu’un mot vous arrête, enregistrez-le avec sa définition, votre phrase et vos notes personnelles.",
        badges: "Gratuit pendant la bêta · Sans compte · Fonctionne hors ligne",
        downloadAndroid: "Télécharger pour Android",
        androidBeta: "(bêta)",
        iosSoon: "iOS — bientôt disponible",
        webAvailable: "Web — disponible",
        starPill: "Gratuit et open source — ajoutez une étoile sur GitHub",
        starPillShort: "Ajoutez une étoile sur GitHub",
    },
    download: {
        heading: "Téléchargez Word Bank pour Android",
        sub: "Gratuit pendant la bêta — sans compte, sans publicité, et chaque mot enregistré reste sur votre appareil.",
        scanHint: "Scannez avec votre téléphone",
        qrAlt: "QR code vers la dernière version de Word Bank sur GitHub",
        button: "Télécharger l'APK (aller sur GitHub)",
        buttonNote: "Dernière version · hébergée sur GitHub",
        notesHeading: "Ce que vous installez",
        notes: [
            "Android 7.0 ou plus récent.",
            "L'application ne venant pas du Play Store, Android vous demandera d'autoriser l'installation depuis cette source — c'est normal.",
        ],
        iosLink: "iOS",
        fdroidPre: " arrive bientôt, et une fiche ",
        fdroidLink: "F-Droid",
        fdroidPost: " est prévue.",
        nativeOnlyLabel: "Uniquement dans l’application mobile",
        nativeOnly: "Des rappels quotidiens pour réviser vos mots Mémoire.",
        nativeOnlySoon: "D’autres fonctionnalités réservées à l’application installée arrivent.",
        nativeOnlyIssues: "Voir les tickets",
        webPrompt: "Vous préférez ne rien installer ?",
        webCta: "Ouvrir l'app web",
    },
    features: {
        heading: "Tout ce qu’il faut pour une habitude de lecture",
        sub: "Une seule app pour les livres que vous lisez et les mots qu’ils vous apprennent.",
        items: [
            {
                icon: "list",
                title: "Suivez chaque livre que vous lisez",
                description:
                    "Cherchez parmi des millions de livres et classez-les en À lire, En cours de lecture ou Lu.",
            },
            {
                icon: "layers",
                title: "Des définitions instantanées et précises",
                description:
                    "Tous les sens d’un coup, avec la nature du mot et la prononciation API — cherchez et choisissez le bon.",
            },
            {
                icon: "pencil",
                title: "Retenez les mots durablement",
                description: "Enregistrez chaque mot avec la phrase où vous l’avez trouvé et vos propres notes.",
            },
        ],
    },
    howItWorks: {
        heading: "Comment ça marche",
        sub: "Trois étapes, puis ça devient une habitude.",
        steps: [
            {
                title: "Trouvez un livre",
                description:
                    "Cherchez par titre ou auteur — ou créez un livre personnalisé avec sa propre photo de couverture pour tout le reste de vos lectures.",
            },
            {
                title: "Enregistrez-le avec un statut",
                description:
                    "À lire, En cours de lecture ou Lu. Touchez un statut et c’est enregistré ; changez-le au gré de vos lectures.",
            },
            {
                title: "Ajoutez des mots en lisant",
                description:
                    "Un mot inconnu ? Saisissez-le, choisissez la définition qui convient et enregistrez-le avec votre propre phrase et vos notes.",
            },
        ],
    },
    dictionary: {
        heading: "Un dictionnaire qui parle votre langue",
        paragraphs: [
            "Les mots ont rarement un seul sens. Word Bank récupère chaque signification et vous laisse choisir la bonne — avec la nature du mot, la prononciation API et un code couleur.",
            "Propulsé par les données de Wiktionary, avec plus de 100 langues. L’anglais, le néerlandais, le français et le grec sont disponibles aujourd’hui ; d’autres arrivent.",
        ],
        chipsAria: "Langues disponibles",
        chips: {
            names: {
                en: "Anglais",
                nl: "Néerlandais",
                fr: "Français",
                el: "Grec",
            },
            more: "bientôt plus",
        },
        tryLabel: "Essayez — cherchez n’importe quel mot anglais",
        tryPlaceholder: "p. ex. petrichor",
        tryButton: "Chercher",
        tryLoading: "Recherche…",
        tryError: "Impossible de joindre le dictionnaire — veuillez réessayer.",
        tryNotFoundPre: "Aucune entrée anglaise trouvée pour « ",
        tryNotFoundPost: " ».",
        tryTipPre: "Astuce : cliquez sur « ",
        tryTipPost: " » pour rechercher le mot affiché ci-dessus.",
        tryHint:
            "Dans l’application, vous enregistreriez maintenant ce mot avec la phrase où vous l’avez trouvé, puis ajouteriez vos notes personnelles.",
        sentenceLabel: "Phrase",
        notesLabel: "Notes",
        demoSentence: "Elle termina la lettre d’un élégant trait de plume.",
        demoNotesHtml:
            'Du latin <span class="italic">florere</span>, « fleurir » — même racine que <span class="italic">flora</span> et <span class="italic">fleur</span>.',
        chooseOther: "Choisir une autre définition",
        chooseOtherAriaPre: "Choisir une autre définition de ",
        dialogAria: "Choisir une définition",
        searchPlaceholder: "Rechercher des définitions...",
        emptyPre: "Aucune définition ne correspond à « ",
        emptyPost: " ».",
        close: "Fermer",
        definitionsForPre: "Définitions de : ",
    },
    practice: {
        heading: "Comprendre. Retenir.",
        sub: "L’IA explique n’importe quelle phrase en langage simple, et une petite série de cartes-mémoire garde vos mots enregistrés bien frais.",
        analyze: {
            heading: "Analyser une phrase",
            intro: "Bloqué sur une phrase compliquée ? Choisissez-en une ci-dessous et voyez comment Word Bank l’explique en langage simple.",
            chipsAria: "Exemples de phrases",
            loading: "Analyse…",
            meaningLabel: "Signification",
            meanings: [
                "Le comité n’a pas dit directement ce qu’il voulait dire — chacun devait deviner le vrai message derrière ses mots.",
                "Elle était prise dans une situation sans issue : quel que soit son choix, cela poserait un problème.",
                "Il s’est excusé, mais pas assez et pas assez tôt pour que cela change vraiment quelque chose.",
            ],
        },
        memory: {
            heading: "Mémoire",
            intro: "Parcourez vos mots enregistrés et évaluez à quel point vous connaissez chacun — un mode d’entraînement léger, pas de répétition espacée.",
            flipHint: "Touchez pour révéler",
            cards: [
                {
                    definition: "Qui émet de la lumière ; brillant ou lumineux.",
                    example: "Le lac devenait lumineux sous la pleine lune.",
                },
                {
                    definition: "Marcher sans destination précise, souvent juste pour le plaisir.",
                    example: "Nous avons passé l’après-midi à flâner dans la vieille ville.",
                },
                {
                    definition: "Le point où quelque chose commence ou change ; un seuil ou une entrée.",
                    example: "Elle s’arrêta sur le seuil, hésitant à frapper.",
                },
                {
                    definition: "D’une manière rapide, énergique et déterminée.",
                    example: "Il marchait d’un pas vif pour attraper le dernier train.",
                },
            ],
            stillLearning: "Encore en apprentissage",
            knewIt: "Je savais",
            progressPre: "Carte ",
            progressOf: " sur ",
            roundCompleteHeading: "Série terminée !",
            roundResultPre: "Vous connaissiez ",
            roundResultPost: " mots",
            practiceAgain: "Recommencer",
        },
    },
    faq: {
        heading: "Questions fréquentes",
        items: [
            {
                question: "Sur quelles plateformes Word Bank fonctionne-t-il ?",
                answer: "Sur Android, sous forme d’APK bêta à installer directement, et dans tout navigateur moderne sur app.wordbankapp.com, sans rien installer. Une version iOS via TestFlight est prévue ensuite.",
            },
            {
                question: "Combien ça coûte ?",
                answer: "Rien — Word Bank est gratuit pendant la bêta.",
            },
            {
                question: "Quelles langues sont prises en charge ?",
                answer: "Les dictionnaires anglais, néerlandais, français et grec sont disponibles aujourd’hui. Le moteur repose sur les données de Wiktionary, qui couvrent plus de 100 langues — d’autres arrivent donc.",
            },
            {
                question: "Où sont stockées mes données ?",
                answer: "Entièrement sur votre appareil. Pas de compte ni de serveur qui détient votre liste de lecture — l’application fonctionne hors ligne et vos mots restent à vous.",
            },
            {
                question: "Puis-je parcourir tous les mots que j’ai enregistrés ?",
                answer: "Oui. La liste de mots rassemble chaque mot de chaque livre au même endroit. Cherchez, filtrez par nature de mot et triez de A à Z, par livre ou par ajout récent — touchez un mot pour revenir au livre d’où il vient.",
            },
            {
                question: "Puis-je suivre des livres absents du catalogue ?",
                answer: "Oui. Créez un livre personnalisé avec son titre, son auteur et son année, et donnez-lui une couverture depuis votre appareil photo ou votre photothèque.",
            },
        ],
    },
    tech: {
        heading: "Construit avec de l’open source",
        blurbLink: "Word Bank est gratuit et open source.",
        blurbRest: "N’hésitez pas à signaler des problèmes et à contribuer.",
    },
    footer: {
        tagline: "Votre coffre à mots personnel",
        support: "Nous soutenir",
        privacy: "Confidentialité",
    },
    supportPage: {
        meta: {
            title: "Soutenir Word Bank",
            description:
                "Comment soutenir Word Bank — faites un don via Liberapay ou Ko-fi, ou aidez avec une étoile, un signalement de bug ou une recommandation.",
        },
        heading: "Soutenir Word Bank",
        intro: "Word Bank est gratuit, open source et sans publicité — et cela ne changera pas. Il n’y a pas d’entreprise derrière, juste un développeur et quelques serveurs. Chaque don va à l’infrastructure : le serveur qui fait tourner les API de dictionnaire et de flux de mots, et le domaine associé — actuellement environ 6 $ par mois et 10 $ par an. Les fonctionnalités d’IA tournent pour l’instant sur des offres gratuites ; c’est la partie la plus susceptible d’augmenter.",
        donateHeading: "Faire un don",
        donateSub: "Choisissez la plateforme que vous préférez — chaque geste compte.",
        platforms: {
            liberapay: "Des dons récurrents sur une plateforme open source — sans frais.",
            kofi: "Un petit pourboire ponctuel — sans compte.",
        },
        otherHeading: "D’autres façons d’aider",
        otherSub: "Pas de budget ? Cela aide tout autant.",
        other: {
            star: {
                title: "Mettez une étoile au projet sur GitHub",
                description: "Une étoile rend Word Bank plus visible et nous montre qu’il compte pour vous.",
            },
            issues: {
                title: "Signalez des bugs & partagez vos idées",
                description:
                    "Quelque chose ne va pas ou vous manque ? Une issue sur GitHub est une vraie contribution.",
            },
            share: {
                title: "Parlez-en à un autre lecteur",
                description: "Word Bank grandit par le bouche-à-oreille — partagez-le avec quelqu’un qui aime lire.",
            },
        },
        shareLinks: {
            aria: "Partager Word Bank",
            message:
                "Word Bank — transformez les livres que vous lisez en vocabulaire qui reste. Gratuit, open source, hors ligne.",
            copy: "Copier le lien",
            copied: "Copié !",
        },
        thanks: "Chaque contribution — argent, code ou bon mot — garde Word Bank gratuit pour tout le monde. Merci. ❤️",
    },
    privacyPage: {
        meta: {
            title: "Confidentialité · Word Bank",
            description:
                "Ce que Word Bank garde sur votre appareil, ce qu’il envoie et où, et ce que nos serveurs et ce site conservent.",
        },
        heading: "Confidentialité",
        updated: "Dernière mise à jour : 1er janvier 2027",
        intro: "Word Bank est créé par un seul développeur, pas par une entreprise. Cette page explique simplement ce qui reste sur votre appareil, ce qui en sort et où cela va.",
        summary: {
            heading: "En bref",
            items: [
                "Pas de compte, pas de publicité, et rien n’est vendu.",
                "Vos livres, mots, phrases, notes, critiques et statistiques d’entraînement sont stockés uniquement sur votre appareil : dans l’application sur Android, ou dans votre navigateur pour l’application web. Nous ne recevons une phrase, des notes ou une critique que si vous choisissez de les faire analyser par l’IA.",
                "Certaines fonctions envoient un élément de texte précis à un service, par exemple un mot à rechercher. Le tableau ci-dessous les liste tous.",
            ],
        },
        table: {
            heading: "Ce qui quitte votre appareil, et où cela va",
            columns: {
                feature: "Fonction",
                sent: "Ce qui est envoyé",
                to: "Destinataire",
            },
            rows: [
                {
                    feature: "Rechercher un livre, couvertures",
                    sent: "Ce que vous tapez dans la recherche, ou le titre et l’auteur d’un livre",
                    to: "Open Library (Internet Archive)",
                },
                {
                    feature: "Définitions et prononciation des mots",
                    sent: "Le mot et sa langue",
                    to: "Notre serveur de dictionnaire (dict.wordbankapp.com)",
                },
                {
                    feature: "Suggestions pendant que vous tapez un mot",
                    sent: "Les lettres tapées",
                    to: "Nos propres serveurs (anciennes versions de l’application : Datamuse pour l’anglais)",
                },
                {
                    feature: "Traduire un mot (seulement quand vous le touchez)",
                    sent: "Le mot et les deux codes de langue",
                    to: "Google Traduction",
                },
                {
                    feature: "Enregistrer un mot (seulement si vous avez accepté le partage)",
                    sent: "Uniquement le mot et sa définition publique, sa nature et sa prononciation. Aucun livre, phrase, note ni rien sur vous.",
                    to: "Notre flux de mots, affiché publiquement sur le mur de mots de ce site",
                },
                {
                    feature: "Exemples de mots, livres et phrases",
                    sent: "Un code de langue",
                    to: "Notre serveur, qui interroge Groq",
                },
                {
                    feature: "Analyser une phrase",
                    sent: "La phrase et la langue",
                    to: "Notre serveur, puis Groq (Cerebras quand Groq est saturé)",
                },
                {
                    feature: "Analyser des notes",
                    sent: "Vos notes sur ce livre, son titre et son auteur, et la langue",
                    to: "Notre serveur, puis Groq (Cerebras quand Groq est saturé)",
                },
                {
                    feature: "Comparer une critique avec d’autres lecteurs",
                    sent: "Votre critique de ce livre, son titre et son auteur, et la langue",
                    to: "Notre serveur, puis Groq (Cerebras quand Groq est saturé)",
                },
                {
                    feature: "Mises à jour de l’application (Android)",
                    sent: "La version de l’application, la plateforme et un identifiant aléatoire pour cette installation",
                    to: "Expo, qui fournit les mises à jour",
                },
            ],
            notes: [
                "Les mots que vous enregistrez ne sont ajoutés au mur de mots public que si vous l’acceptez. L’application vous le demande une seule fois, et vous pouvez changer d’avis sous More. Les mots déjà partagés restent sur le mur. Les anciennes versions de l’application partageaient toujours les mots enregistrés.",
                "Les trois fonctions d’analyse par IA ne s’exécutent que lorsque vous appuyez sur le bouton. N’y mettez pas de noms ni d’autres données personnelles.",
                "Le rappel d’entraînement quotidien est programmé sur votre téléphone. Rien n’est envoyé pour cela.",
                "Exporter vos données crée un fichier sur votre appareil. Ce que vous en faites ensuite vous appartient.",
            ],
        },
        sections: [
            {
                heading: "Nos serveurs",
                paragraphs: [
                    "Le flux de mots, les fonctions d’IA et le dictionnaire tournent sur nos propres serveurs chez DigitalOcean, accessibles via Cloudflare. Ils conservent :",
                ],
                items: [
                    "Le flux de mots : chaque mot partagé avec un compteur et ses informations publiques de dictionnaire, jusqu’à sa suppression.",
                    "Les réponses de l’IA : chaque réponse avec le texte concerné (votre phrase, vos notes ou votre critique, et le titre et l’auteur du livre), pour répondre plus vite à une question répétée. Tout cela reste uniquement en mémoire, sans votre nom ni votre adresse IP, et disparaît quand des réponses plus récentes prennent la place ou au redémarrage du serveur.",
                    "Les journaux : quelle adresse a été appelée, le résultat et la durée. Aucune adresse IP et aucun texte envoyé. Les journaux ont une taille maximale fixe et les anciennes lignes sont écrasées.",
                    "La limitation de débit : votre adresse IP est comptée en mémoire pendant une minute, pour éviter qu’une seule personne épuise les limites partagées.",
                ],
            },
            {
                heading: "Fournisseurs d’IA",
                paragraphs: [
                    "Le texte que vous choisissez d’analyser est envoyé à Groq, ou à Cerebras quand Groq est saturé. Ce sont deux entreprises américaines qui font tourner le modèle d’IA et traitent ce texte selon leur propre politique de confidentialité : groq.com/privacy-policy et cerebras.ai/privacy-policy. Nous n’y joignons aucun nom, compte ni information sur l’appareil.",
                ],
            },
            {
                heading: "Ce site",
                items: [
                    "Ce site et l’application web (app.wordbankapp.com) sont hébergés par Netlify.",
                    "Nous utilisons PostHog, sur des serveurs dans l’UE, pour savoir combien de personnes visitent le site et téléchargent l’application. Il ne dépose aucun cookie et ne stocke rien dans votre navigateur, d’où l’absence de bannière de cookies.",
                    "Il enregistre les pages vues et la langue, les clics sur des boutons comme télécharger, soutenir, GitHub et partager, les questions de la FAQ ouvertes, jusqu’où vous faites défiler, l’utilisation des démos, et le mot que vous recherchez dans la démo du dictionnaire.",
                    "Le mur de mots et la démo du dictionnaire chargent des données depuis nos serveurs, et le nombre d’étoiles GitHub vient de GitHub.",
                    "Votre langue et votre choix de thème clair ou sombre sont mémorisés dans votre navigateur. Ils n’en sortent jamais.",
                ],
            },
            {
                heading: "Hébergement et adresse IP",
                paragraphs: [
                    "Comme pour tout site ou application en ligne, les services ci-dessus (Cloudflare, Netlify, DigitalOcean et les services de recherche) voient votre adresse IP lorsque votre appareil s’y connecte. Nous ne l’utilisons pas pour vous identifier.",
                ],
            },
            {
                heading: "Vos choix et vos droits",
                items: [
                    "Nous ne gardons ni compte ni profil : il n’y a donc rien sur vous chez nous à télécharger ou à supprimer.",
                    "Pour supprimer votre bibliothèque, utilisez More → Delete all data dans l’application, ou désinstallez-la. Sur l’application web, effacer les données du site dans votre navigateur a le même effet.",
                    "Vous pouvez demander le retrait d’un mot du mur de mots.",
                    "Vous pouvez toujours poser une question sur vos données, et vous avez le droit de déposer une plainte auprès de l’autorité de protection des données de votre pays.",
                ],
            },
            {
                heading: "Modifications",
                paragraphs: [
                    "Quand ce que Word Bank envoie change, cette page change aussi et la date en haut est mise à jour. Chaque modification est visible dans le code source public sur GitHub.",
                ],
            },
        ],
        contactHeading: "Contact",
        contactPre: "Pour toute question ou demande concernant vos données, écrivez à ",
        contactMid: ". Pour le reste, vous pouvez aussi ouvrir une issue sur ",
        contactIssuesLink: "GitHub",
        contactPost: " (les issues sont publiques).",
    },
    phone: {
        aria: "Application Word Bank montrant une liste de lecture avec statuts et nombres de mots",
        library: "Bibliothèque",
        filters: {
            all: "Tous",
            want: "À lire",
            reading: "En cours",
            read: "Lu",
        },
        tabs: {
            search: "Recherche",
            words: "Mots",
            library: "Bibliothèque",
            memory: "Mémoire",
            more: "Plus",
        },
        wordPos: { noun: "Nom", verb: "Verbe", adjective: "Adj." },
        wordSearch: "Cherchez dans votre banque de mots...",
        wordSingular: "mot",
        wordPlural: "mots",
        demo: {
            searchPlaceholder: "Cherchez un livre, un auteur...",
            addPlaceholder: "Ajoutez un mot...",
            addButton: "Ajouter",
            pos: "nom",
            definition: "Accepter deux croyances contradictoires comme vraies à la fois.",
            sentenceLabel: "Phrase",
            sentence: "« Savoir et ne pas savoir… c’est le doublethink. »",
            noteLabel: "Notes",
            note: "Le tour de force du Parti — chapitre 3.",
            plusOne: "✓ +1",
            replay: "Rejouer la démo",
        },
    },
    wordWall: {
        trigger: "Voir les mots que les utilisateurs enregistrent en ce moment",
        title: "Mots enregistrés par les utilisateurs :",
        panelAria: "Mots que les utilisateurs enregistrent",
        countSubset: "Les {shown} mots les plus enregistrés sur {total}",
        countAll: "{total} mots enregistrés",
        close: "Fermer",
    },
    statusLabels: {
        want: "À lire",
        reading: "En cours de lecture",
        read: "Lu",
    },
};
