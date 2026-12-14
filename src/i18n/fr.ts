import type { Copy } from './index';

// French copy — mirrors the shape of `en.ts` (enforced by the `Copy` type).
export const fr: Copy = {
    meta: {
        title: 'Word Bank — votre coffre à mots personnel',
        description:
            'Word Bank est un compagnon de lecture : suivez vos lectures et enregistrez chaque nouveau mot avec sa définition, votre phrase et vos notes — dans la langue de votre choix.',
    },
    nav: {
        links: [
            { href: '#features', label: 'Fonctionnalités' },
            { href: '#how-it-works', label: 'Comment ça marche' },
            { href: '#dictionary', label: 'Dictionnaire' },
            { href: '#practice', label: 'Pratique' },
            { href: '#faq', label: 'FAQ' },
        ],
        cta: 'Obtenir l’app',
        backToTop: 'Word Bank — retour en haut',
        openMenu: 'Ouvrir le menu',
        closeMenu: 'Fermer le menu',
        theme: { prefix: 'Thème', light: 'clair', dark: 'sombre', system: 'système' },
        language: { label: 'Changer de langue', search: 'Rechercher une langue...', noResults: 'Aucune langue trouvée' },
        skipToContent: 'Aller au contenu',
        github: 'Voir le code source sur GitHub',
    },
    hero: {
        headlinePre: 'Transformez les livres que vous lisez en ',
        headlineLink: 'vocabulaire',
        headlinePost: ' qui vous reste',
        sub: ' est un compagnon de lecture. Suivez ce que vous voulez lire, lisez ou avez lu — et chaque fois qu’un mot vous arrête, enregistrez-le avec sa définition, votre phrase et vos notes personnelles.',
        badges: 'Gratuit pendant la bêta · Sans compte · Fonctionne hors ligne',
        downloadAndroid: 'Télécharger pour Android',
        androidBeta: '(bêta)',
        iosSoon: 'iOS — bientôt disponible',
        webAvailable: 'Web — disponible',
        starPill: 'Gratuit et open source — ajoutez une étoile sur GitHub',
        starPillShort: 'Ajoutez une étoile sur GitHub',
    },
    download: {
        heading: 'Téléchargez Word Bank pour Android',
        sub: 'Gratuit pendant la bêta — sans compte, sans publicité, et chaque mot enregistré reste sur votre appareil.',
        scanHint: 'Scannez avec votre téléphone',
        qrAlt: 'QR code vers la dernière version de Word Bank sur GitHub',
        button: "Télécharger l'APK (aller sur GitHub)",
        buttonNote: 'Dernière version · hébergée sur GitHub',
        notesHeading: 'Ce que vous installez',
        notes: [
            'Android 7.0 ou plus récent.',
            "L'application ne venant pas du Play Store, Android vous demandera d'autoriser l'installation depuis cette source — c'est normal.",
        ],
        iosLink: 'iOS',
        fdroidPre: ' arrive bientôt, et une fiche ',
        fdroidLink: 'F-Droid',
        fdroidPost: ' est prévue.',
        nativeOnlyLabel: 'Uniquement dans l’application mobile',
        nativeOnly: 'Des rappels quotidiens pour réviser vos mots Mémoire.',
        nativeOnlySoon:
            'D’autres fonctionnalités réservées à l’application installée arrivent.',
        nativeOnlyIssues: 'Voir les tickets',
        webPrompt: 'Vous préférez ne rien installer ?',
        webCta: "Ouvrir l'app web",
    },
    features: {
        heading: 'Tout ce qu’il faut pour une habitude de lecture',
        sub: 'Une seule app pour les livres que vous lisez et les mots qu’ils vous apprennent.',
        items: [
            {
                icon: 'list',
                title: 'Suivez chaque livre que vous lisez',
                description:
                    'Cherchez parmi des millions de livres et classez-les en À lire, En cours de lecture ou Lu.',
            },
            {
                icon: 'layers',
                title: 'Des définitions instantanées et précises',
                description:
                    'Tous les sens d’un coup, avec la nature du mot et la prononciation API — cherchez et choisissez le bon.',
            },
            {
                icon: 'pencil',
                title: 'Retenez les mots durablement',
                description:
                    'Enregistrez chaque mot avec la phrase où vous l’avez trouvé et vos propres notes.',
            },
        ],
    },
    howItWorks: {
        heading: 'Comment ça marche',
        sub: 'Trois étapes, puis ça devient une habitude.',
        steps: [
            {
                title: 'Trouvez un livre',
                description:
                    'Cherchez par titre ou auteur — ou créez un livre personnalisé avec sa propre photo de couverture pour tout le reste de vos lectures.',
            },
            {
                title: 'Enregistrez-le avec un statut',
                description:
                    'À lire, En cours de lecture ou Lu. Touchez un statut et c’est enregistré ; changez-le au gré de vos lectures.',
            },
            {
                title: 'Ajoutez des mots en lisant',
                description:
                    'Un mot inconnu ? Saisissez-le, choisissez la définition qui convient et enregistrez-le avec votre propre phrase et vos notes.',
            },
        ],
    },
    dictionary: {
        heading: 'Un dictionnaire qui parle votre langue',
        paragraphs: [
            'Les mots ont rarement un seul sens. Word Bank récupère chaque signification et vous laisse choisir la bonne — avec la nature du mot, la prononciation API et un code couleur.',
            'Propulsé par les données de Wiktionary, avec plus de 100 langues. L’anglais, le néerlandais et le français sont disponibles aujourd’hui ; d’autres arrivent.',
        ],
        chipsAria: 'Langues disponibles',
        chips: { names: { en: 'Anglais', nl: 'Néerlandais', fr: 'Français' }, more: 'bientôt plus' },
        tryLabel: 'Essayez — cherchez n’importe quel mot anglais',
        tryPlaceholder: 'p. ex. petrichor',
        tryButton: 'Chercher',
        tryLoading: 'Recherche…',
        tryError: 'Impossible de joindre le dictionnaire — veuillez réessayer.',
        tryNotFoundPre: 'Aucune entrée anglaise trouvée pour « ',
        tryNotFoundPost: ' ».',
        tryTipPre: 'Astuce : cliquez sur « ',
        tryTipPost: ' » pour rechercher le mot affiché ci-dessus.',
        tryHint:
            'Dans l’application, vous enregistreriez maintenant ce mot avec la phrase où vous l’avez trouvé, puis ajouteriez vos notes personnelles.',
        sentenceLabel: 'Phrase',
        notesLabel: 'Notes',
        demoSentence: 'Elle termina la lettre d’un élégant trait de plume.',
        demoNotesHtml:
            'Du latin <span class="italic">florere</span>, « fleurir » — même racine que <span class="italic">flora</span> et <span class="italic">fleur</span>.',
        chooseOther: 'Choisir une autre définition',
        chooseOtherAriaPre: 'Choisir une autre définition de ',
        dialogAria: 'Choisir une définition',
        searchPlaceholder: 'Rechercher des définitions...',
        emptyPre: 'Aucune définition ne correspond à « ',
        emptyPost: ' ».',
        close: 'Fermer',
        definitionsForPre: 'Définitions de : ',
    },
    practice: {
        heading: 'Comprendre. Retenir.',
        sub: 'L’IA explique n’importe quelle phrase en langage simple, et une petite série de cartes-mémoire garde vos mots enregistrés bien frais.',
        analyze: {
            heading: 'Analyser une phrase',
            intro: 'Bloqué sur une phrase compliquée ? Choisissez-en une ci-dessous et voyez comment Word Bank l’explique en langage simple.',
            chipsAria: 'Exemples de phrases',
            loading: 'Analyse…',
            meaningLabel: 'Signification',
            meanings: [
                'Le comité n’a pas dit directement ce qu’il voulait dire — chacun devait deviner le vrai message derrière ses mots.',
                'Elle était prise dans une situation sans issue : quel que soit son choix, cela poserait un problème.',
                'Il s’est excusé, mais pas assez et pas assez tôt pour que cela change vraiment quelque chose.',
            ],
        },
        memory: {
            heading: 'Mémoire',
            intro: 'Parcourez vos mots enregistrés et évaluez à quel point vous connaissez chacun — un mode d’entraînement léger, pas de répétition espacée.',
            flipHint: 'Touchez pour révéler',
            cards: [
                { definition: 'Qui émet de la lumière ; brillant ou lumineux.', example: 'Le lac devenait lumineux sous la pleine lune.' },
                { definition: 'Marcher sans destination précise, souvent juste pour le plaisir.', example: 'Nous avons passé l’après-midi à flâner dans la vieille ville.' },
                { definition: 'Le point où quelque chose commence ou change ; un seuil ou une entrée.', example: 'Elle s’arrêta sur le seuil, hésitant à frapper.' },
                { definition: 'D’une manière rapide, énergique et déterminée.', example: 'Il marchait d’un pas vif pour attraper le dernier train.' },
            ],
            stillLearning: 'Encore en apprentissage',
            knewIt: 'Je savais',
            progressPre: 'Carte ',
            progressOf: ' sur ',
            roundCompleteHeading: 'Série terminée !',
            roundResultPre: 'Vous connaissiez ',
            roundResultPost: ' mots',
            practiceAgain: 'Recommencer',
        },
    },
    faq: {
        heading: 'Questions fréquentes',
        items: [
            {
                question: 'Sur quelles plateformes Word Bank fonctionne-t-il ?',
                answer:
                    'Sur Android aujourd’hui, sous forme d’APK bêta à installer directement. Une version iOS via TestFlight est prévue ensuite — et une version web arrive, pour utiliser Word Bank sans rien installer.',
            },
            {
                question: 'Combien ça coûte ?',
                answer: 'Rien — Word Bank est gratuit pendant la bêta.',
            },
            {
                question: 'Quelles langues sont prises en charge ?',
                answer:
                    'Les dictionnaires anglais, néerlandais et français sont disponibles aujourd’hui. Le moteur repose sur les données de Wiktionary, qui couvrent plus de 100 langues — d’autres arrivent donc.',
            },
            {
                question: 'Où sont stockées mes données ?',
                answer:
                    'Entièrement sur votre appareil. Pas de compte ni de serveur qui détient votre liste de lecture — l’application fonctionne hors ligne et vos mots restent à vous.',
            },
            {
                question: 'Puis-je parcourir tous les mots que j’ai enregistrés ?',
                answer:
                    'Oui. La liste de mots rassemble chaque mot de chaque livre au même endroit. Cherchez, filtrez par nature de mot et triez de A à Z, par livre ou par ajout récent — touchez un mot pour revenir au livre d’où il vient.',
            },
            {
                question: 'Puis-je suivre des livres absents du catalogue ?',
                answer:
                    'Oui. Créez un livre personnalisé avec son titre, son auteur et son année, et donnez-lui une couverture depuis votre appareil photo ou votre photothèque.',
            },
        ],
    },
    tech: {
        heading: 'Construit avec de l’open source',
        blurbLink: 'Word Bank est gratuit et open source.',
        blurbRest: 'N’hésitez pas à signaler des problèmes et à contribuer.',
    },
    footer: {
        tagline: 'Votre coffre à mots personnel',
        support: 'Nous soutenir',
    },
    supportPage: {
        meta: {
            title: 'Soutenir Word Bank',
            description:
                'Comment soutenir Word Bank — faites un don via GitHub Sponsors, Liberapay, Ko-fi ou Buy Me a Coffee, ou aidez avec une étoile, un signalement de bug ou une recommandation.',
        },
        heading: 'Soutenir Word Bank',
        intro: 'Word Bank est gratuit, open source et sans publicité — et cela ne changera pas. Il n’y a pas d’entreprise derrière, juste un développeur et quelques serveurs. Chaque don va à l’infrastructure : le serveur qui fait tourner les API de dictionnaire et de flux de mots, et le domaine associé — actuellement environ 6 $ par mois et 10 $ par an. Les fonctionnalités d’IA tournent pour l’instant sur des offres gratuites ; c’est la partie la plus susceptible d’augmenter.',
        donateHeading: 'Faire un don',
        donateSub: 'Choisissez la plateforme que vous préférez — chaque geste compte.',
        platforms: {
            github: 'Un soutien ponctuel ou récurrent via votre compte GitHub — sans frais.',
            liberapay: 'Des dons récurrents sur une plateforme open source — sans frais.',
            kofi: 'Un petit pourboire ponctuel — sans compte.',
            bmac: 'Offrez l’équivalent d’un café en quelques clics.',
        },
        otherHeading: 'D’autres façons d’aider',
        otherSub: 'Pas de budget ? Cela aide tout autant.',
        other: {
            star: {
                title: 'Mettez une étoile au projet sur GitHub',
                description:
                    'Une étoile rend Word Bank plus visible et nous montre qu’il compte pour vous.',
            },
            issues: {
                title: 'Signalez des bugs & partagez vos idées',
                description:
                    'Quelque chose ne va pas ou vous manque ? Une issue sur GitHub est une vraie contribution.',
            },
            share: {
                title: 'Parlez-en à un autre lecteur',
                description:
                    'Word Bank grandit par le bouche-à-oreille — partagez-le avec quelqu’un qui aime lire.',
            },
        },
        shareLinks: {
            aria: 'Partager Word Bank',
            message:
                'Word Bank — transformez les livres que vous lisez en vocabulaire qui reste. Gratuit, open source, hors ligne.',
            copy: 'Copier le lien',
            copied: 'Copié !',
        },
        thanks: 'Chaque contribution — argent, code ou bon mot — garde Word Bank gratuit pour tout le monde. Merci. ❤️',
    },
    phone: {
        aria: 'Application Word Bank montrant une liste de lecture avec statuts et nombres de mots',
        library: 'Bibliothèque',
        filters: { all: 'Tous', want: 'À lire', reading: 'En cours', read: 'Lu' },
        tabs: {
            search: 'Recherche',
            words: 'Mots',
            library: 'Bibliothèque',
            memory: 'Mémoire',
            more: 'Plus',
        },
        wordPos: { noun: 'Nom', verb: 'Verbe', adjective: 'Adj.' },
        wordSearch: 'Cherchez dans votre banque de mots...',
        wordSingular: 'mot',
        wordPlural: 'mots',
        demo: {
            searchPlaceholder: 'Cherchez un livre, un auteur...',
            addPlaceholder: 'Ajoutez un mot...',
            addButton: 'Ajouter',
            pos: 'nom',
            definition: 'Accepter deux croyances contradictoires comme vraies à la fois.',
            sentenceLabel: 'Phrase',
            sentence: '« Savoir et ne pas savoir… c’est le doublethink. »',
            noteLabel: 'Notes',
            note: 'Le tour de force du Parti — chapitre 3.',
            plusOne: '✓ +1',
            replay: 'Rejouer la démo',
        },
    },
    wordWall: {
        trigger: 'Voir les mots que les utilisateurs enregistrent en ce moment',
        title: 'Mots enregistrés par les utilisateurs :',
        panelAria: 'Mots que les utilisateurs enregistrent',
        countSubset: 'Les {shown} mots les plus enregistrés sur {total}',
        countAll: '{total} mots enregistrés',
        close: 'Fermer',
    },
    statusLabels: { want: 'À lire', reading: 'En cours de lecture', read: 'Lu' },
};
