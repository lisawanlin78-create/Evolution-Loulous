import React, { useState } from 'react';
import { 
  BookOpen, 
  Award, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  ArrowRight,
  ChevronRight,
  Sparkles,
  Heart,
  GitFork,
  Calendar,
  Dna
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('theory'); // 'theory' ou 'quiz'
  const [activeChapter, setActiveChapter] = useState(1); // 1, 2 ou 3
  
  // États pour le Quiz
  const [quizMode, setQuizMode] = useState(null); // 'quick' (10 Q) ou 'marathon' (100 Q)
  const [questionsList, setQuestionsList] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  // Base de données de 100 questions rigoureusement nettoyées et restreintes au cadre du cours
  const allQuizQuestions = [
    // --- CHAPITRE 1 : ORIGINE DE LA VIE, EXPÉRIENCES & THÉORIES (Questions 1 à 35) ---
    {
      id: 1,
      question: "Il y a environ 14 milliards d'années, l'Univers apparaît lors du Big Bang. Quel est le premier élément chimique formé en abondance avec l'hélium ?",
      options: [
        "Le carbone.",
        "L'hydrogène.",
        "L'oxygène."
      ],
      correctAnswer: 1,
      explanation: "La nucléosynthèse primordiale qui suit le Big Bang s'accompagne de la formation des premiers éléments chimiques légers, principalement l'hydrogène et l'hélium."
    },
    {
      id: 2,
      question: "Il y a environ 4,5 milliards d'années, lors de la formation de la Terre, quel gaz est totalement absent de l'atmosphère primitive ?",
      options: [
        "La vapeur d'eau (H₂O).",
        "L'oxygène.",
        "Le méthane (CH₄)."
      ],
      correctAnswer: 1,
      explanation: "L'oxygène gazeux libre est totalement absent de l'atmosphère primitive de la Terre à ses débuts."
    },
    {
      id: 3,
      question: "À ses débuts, la Terre subit un bombardement intense de météorites et présente :",
      options: [
        "Un climat tempéré avec d'immenses forêts.",
        "Une activité volcanique très importante libérant de grandes quantités de gaz.",
        "Un océan d'eau douce gelé sur toute sa surface."
      ],
      correctAnswer: 1,
      explanation: "La Terre primitive présentait une activité volcanique très intense entraînant la libération de gaz (NH₃, H₂, N₂, H₂O, H₂S et CO₂)."
    },
    {
      id: 4,
      question: "Comment s'est formé l'océan primitif ?",
      options: [
        "Par un apport soudain d'eau glacée venant d'une collision avec une autre planète.",
        "Par la diminution de la température terrestre permettant la condensation de la vapeur d'eau présente dans l'atmosphère primitive sous forme de pluies torrentielles.",
        "Par la fonte directe d'une calotte glaciaire primitive."
      ],
      correctAnswer: 1,
      explanation: "Le refroidissement de la surface terrestre sous les 100°C a permis à la vapeur d'eau atmosphérique de se condenser, déclenchant des pluies continues qui ont formé l'océan primitif."
    },
    {
      id: 5,
      question: "À quelle époque la vie apparaît-elle dans les océans primitifs ?",
      options: [
        "Il y a environ 4,5 milliards d'années.",
        "Il y a environ 3,8 milliards d'années.",
        "Il y a environ 10 000 ans."
      ],
      correctAnswer: 1,
      explanation: "Les données d'analyse géologiques indiquent que la vie est apparue dans les océans primitifs il y a environ 3,8 milliards d'années."
    },
    {
      id: 6,
      question: "Quelles sont les premières formes de vie apparues dans l'océan primitif ?",
      options: [
        "Des organismes pluricellulaires complexes.",
        "Des procaryotes, qui sont les premières bactéries nommées archées.",
        "Des algues eucaryotes unicellulaires."
      ],
      correctAnswer: 1,
      explanation: "Les premières formes de vie sont constituées de procaryotes (cellules sans noyau), représentées par les archées, capables de se développer dans des conditions extrêmes."
    },
    {
      id: 7,
      question: "Où trouve-t-on encore aujourd'hui les descendants directs des premières archées terrestres ?",
      options: [
        "Uniquement dans l'atmosphère tempérée.",
        "Dans les milieux extrêmes (sources chaudes, geysers, fonds océaniques à forte pression).",
        "Dans les zones polaires uniquement."
      ],
      correctAnswer: 1,
      explanation: "Les archées actuelles survivent dans des biotopes extrêmes analogues aux conditions de la Terre primitive, tels que les sources hydrothermales ou les milieux hyper-salins."
    },
    {
      id: 8,
      question: "En 1765, qu'a démontré le biologiste italien Lazzaro Spallanzani concernant l'apparition des micro-organismes ?",
      options: [
        "Qu'ils apparaissent spontanément dans l'eau tiède sans contact extérieur.",
        "Qu'ils proviennent de l'air et qu'une ébullition suffisamment prolongée permet de les détruire en stérilisant la préparation.",
        "Que les bactéries résistent parfaitement à une ébullition de plusieurs heures."
      ],
      correctAnswer: 1,
      explanation: "Spallanzani démontre que les micro-organismes proviennent de l'air ambiant et qu'on peut empêcher leur développement par une ébullition prolongée combinée à une fermeture hermétique."
    },
    {
      id: 9,
      question: "En 1862, de quelle manière rigoureuse Louis Pasteur confirme-t-il les résultats de Spallanzani ?",
      options: [
        "En observant des bactéries vivantes se diviser au microscope électronique.",
        "En réalisant une expérience avec des ballons de verre munis d'un long col de cygne, démontrant l'inexistence de la génération spontanée.",
        "En prouvant que le dioxygène est nécessaire à la génération spontanée."
      ],
      correctAnswer: 1,
      explanation: "Pasteur conçoit des ballons à col de cygne qui permettent le passage de l'air mais piègent les poussières et les spores bactériennes dans la courbure, empêchant toute contamination du bouillon de culture."
    },
    {
      id: 10,
      question: "Quelle est la conclusion fondamentale de l'expérience de Pasteur ?",
      options: [
        "Les êtres vivants peuvent apparaître spontanément à partir de matière inerte.",
        "Les êtres vivants ne peuvent apparaître qu'à partir d'autres êtres vivants, et non à partir de matière inerte.",
        "Les microbes se forment uniquement dans l'eau sucrée bouillante."
      ],
      correctAnswer: 1,
      explanation: "Pasteur porte le coup de grâce à la théorie de la génération spontanée en prouvant que toute forme de vie provient nécessairement d'une vie préexistante."
    },
    {
      id: 11,
      question: "Qu'ont proposé presque simultanément Oparine et Haldane concernant l'apparition de la vie sur Terre ?",
      options: [
        "Une théorie expliquant que la vie a été apportée entièrement formée par des météorites glacées.",
        "L'hypothèse qu'une interaction chimique se serait produite entre la Terre et le rayonnement solaire, conduisant à la formation des premières molécules organiques.",
        "Que les animaux se sont transformés sous l'effet du climat volcanique."
      ],
      correctAnswer: 1,
      explanation: "Oparine et Haldane ont émis l'hypothèse de l'évolution chimique (ou abiogenèse) : les conditions réductrices et énergétiques de la Terre ont favorisé la synthèse de molécules organiques."
    },
    {
      id: 12,
      question: "Dans la théorie d'Oparine et Haldane, quelles sources d'énergie étaient disponibles sur la Terre primitive ?",
      options: [
        "Uniquement la chaleur des geysers océaniques.",
        "Un rayonnement ultraviolet intense (absence de couche d'ozone), des décharges électriques (orages), la chaleur volcanique et le rayonnement solaire.",
        "L'énergie de combustion du charbon fossile."
      ],
      correctAnswer: 1,
      explanation: "Ces sources d'énergie comprennent l'absence de filtration des UV par l'ozone, les décharges d'orages permanents, la géothermie volcanique et le flux solaire."
    },
    {
      id: 13,
      question: "Qu'est-ce que l'abiogenèse validée par l'expérience de Stanley Miller en 1953 ?",
      options: [
        "Le fait que les êtres vivants meurent s'ils n'ont pas d'oxygène.",
        "Le fait que des molécules organiques simples peuvent se former à partir de matière non vivante.",
        "La destruction des bactéries par chauffage prolongé."
      ],
      correctAnswer: 1,
      explanation: "L'abiogenèse est le processus par lequel des composés organiques complexes apparaissent à partir d'éléments inorganiques (matière non vivante)."
    },
    {
      id: 14,
      question: "Dans le schéma de l'expérience de Miller, que contient le ballon chauffé simulant l'océan ?",
      options: [
        "De l'acide aminé pur.",
        "De l'eau liquide soumise à ébullition (vapeur d'eau).",
        "Du méthane liquide concentré."
      ],
      correctAnswer: 1,
      explanation: "Le ballon d'eau bouillante génère de la vapeur d'eau qui sert de vecteur de transport et simule le cycle de condensation de l'océan primitif."
    },
    {
      id: 15,
      question: "Quels sont les deux milieux principalement envisagés pour l'émergence de la vie ?",
      options: [
        "Les déserts glacés et les forêts équatoriales primitives.",
        "Les étangs ou océans primitifs très chauds ('soupe primitive') et les sources hydrothermales au fond des océans.",
        "Les grottes terrestres sèches et les sommets montagneux."
      ],
      correctAnswer: 1,
      explanation: "Ces deux milieux sont la soupe primitive chaude enrichie en monomères organiques ou les cheminées volcaniques sous-marines soumises à de forts gradients de température."
    },
    {
      id: 16,
      question: "Quels sont les trois ingrédients indispensables à l'apparition de la vie ?",
      options: [
        "L'oxygène, la lumière du soleil et un squelette osseux.",
        "La présence d'une membrane cellulaire, l'existence d'un métabolisme, et une information génétique (portée par l'ARN ou l'ADN).",
        "De l'eau douce, des protéines de blé et de la chaleur volcanique."
      ],
      correctAnswer: 1,
      explanation: "La vie requiert obligatoirement une frontière (membrane), un moteur énergétique (métabolisme) et un plan de construction transmissible (information génétique)."
    },
    {
      id: 17,
      question: "Qu'est-ce que LUCA ?",
      options: [
        "Un fossile d'Australopithèque découvert en Afrique de l'Est.",
        "Le dernier ancêtre commun universel (Last Universal Common Ancestor), ancêtre hypothétique de tous les êtres vivants actuels.",
        "Le premier microbe apparu après l'expérience de Pasteur."
      ],
      correctAnswer: 1,
      explanation: "LUCA désigne le nœud de divergence originel d'où découlent les trois domaines du vivant (Bactéries, Archées, Eucaryotes)."
    },
    {
      id: 18,
      question: "Quelle est la structure biologique initiale de la première cellule (protocellule) ?",
      options: [
        "Une structure très simple constituée d'un mélange d'éléments chimiques enfermés dans une microsphère membranaire.",
        "Une structure complexe possédant déjà un noyau et des mitochondries.",
        "Une cellule végétale rigide et immobile."
      ],
      correctAnswer: 0,
      explanation: "La première cellule consistait en une enveloppe lipidique rudimentaire isolant du milieu extérieur des acides nucléiques et des réactions de métabolisme."
    },
    {
      id: 19,
      question: "Dans le vivant, quel rôle joue le métabolisme ?",
      options: [
        "Stocker l'information génétique dans le noyau.",
        "Assurer la production et l'utilisation de l'énergie nécessaire à la cellule.",
        "Formation de la double couche de lipides protectrice."
      ],
      correctAnswer: 1,
      explanation: "Le métabolisme correspond à l'ensemble des réactions chimiques permettant à une cellule de transformer les nutriments en énergie utilisable."
    },
    {
      id: 20,
      question: "Comment se nomme le système d'information génétique apparu chez les premières cellules ?",
      options: [
        "Uniquement l'ADN double hélice.",
        "Des molécules d'ARN ou d'ADN.",
        "Les protéines membranaires."
      ],
      correctAnswer: 1,
      explanation: "Les premières protocellules utilisaient des acides nucléiques (ARN ou ADN) pour stocker les instructions d'auto-organisation."
    },
    {
      id: 21,
      question: "Dans la classification moderne, quel règne regroupe des eucaryotes principalement unicellulaires (comme les amibes) ?",
      options: [
        "Le règne des Bactéries.",
        "Le règne des Protistes.",
        "Le règne des Chromistes."
      ],
      correctAnswer: 1,
      explanation: "Le règne des Protistes rassemble les organismes eucaryotes (avec noyau) qui ne forment pas de tissus complexes, étant majoritairement unicellulaires."
    },
    {
      id: 22,
      question: "Quelle est la définition du Fixisme ?",
      options: [
        "Les espèces se transforment constamment sous l'action du climat.",
        "Les espèces vivantes ont été créées parfaites et sont immuables (elles ne changent jamais).",
        "Les espèces dérivent les unes des autres par sélection."
      ],
      correctAnswer: 1,
      explanation: "Le fixisme pose comme principe fondamental que les espèces biologiques n'ont jamais subi de modifications depuis leur apparition."
    },
    {
      id: 23,
      question: "Georges Cuvier expliquait la présence de fossiles disparus dans les strates rocheuses par :",
      options: [
        "L'évolution graduelle.",
        "Le Catastrophisme.",
        "Le transformisme des allèles."
      ],
      correctAnswer: 1,
      explanation: "Pour préserver l'idée fixiste, Cuvier expliquait les extinctions par des cataclysmes géologiques périodiques détruisant la faune locale."
    },
    {
      id: 24,
      question: "Quelle théorie Lamarck a-t-il proposée en 1809 pour s'opposer au fixisme ?",
      options: [
        "Le Créationnisme.",
        "Le Transformisme.",
        "Le Darwinisme."
      ],
      correctAnswer: 1,
      explanation: "Lamarck propose le transformisme, réalisant la première tentative d'expliquer les variations physiques de manière évolutive."
    },
    {
      id: 25,
      question: "Quelle loi de Lamarck explique qu'un organe utilisé se développe et qu'un organe inutilisé disparaît ?",
      options: [
        "La loi de la sélection naturelle.",
        "La loi de l'usage et du non-usage.",
        "La loi du catastrophisme géologique."
      ],
      correctAnswer: 1,
      explanation: "Selon Lamarck, l'habitude d'exercer un organe le développe, tandis que l'absence d'exercice l'affaiblit et l'atrophie progressivement."
    },
    {
      id: 26,
      question: "Quelle est l'erreur de Lamarck réfutée par la génétique ?",
      options: [
        "Croire que les girafes mangent des feuilles.",
        "La croyance en la transmission héréditaire des caractères acquis au cours de la vie d'un individu.",
        "L'explication de l'extinction par la sélection naturelle."
      ],
      correctAnswer: 1,
      explanation: "Les adaptations corporelles individuelles (muscles, étirements) n'affectent pas la séquence de l'ADN des gamètes et ne sont donc pas transmissibles."
    },
    {
      id: 27,
      question: "Selon Charles Darwin, quel est le mécanisme clé qui guide l'évolution des espèces ?",
      options: [
        "La création spontanée.",
        "La sélection naturelle agissant sur une variabilité individuelle héréditaire.",
        "La dérive des continents."
      ],
      correctAnswer: 1,
      explanation: "Darwin démontre que la nature trie les individus : les porteurs de caractères favorables dans un milieu donné se reproduisent davantage."
    },
    {
      id: 28,
      question: "Qu'est-ce que le Surnombre chez Darwin ?",
      options: [
        "La production d'un excès de descendants par rapport aux ressources limitées du milieu.",
        "L'augmentation des allèles mutés dans le noyau.",
        "Le surnombre de prédateurs sur un territoire."
      ],
      correctAnswer: 0,
      explanation: "Le surnombre correspond au taux de reproduction élevé des espèces, qui engendre une surproduction d'individus par rapport aux capacités du milieu."
    },
    {
      id: 29,
      question: "Dans la théorie de Darwin, qu'entraîne inévitablement la compétition pour les ressources ?",
      options: [
        "La coopération pacifique de tous.",
        "La lutte pour la vie (compétition pour survivre et se reproduire).",
        "L'apparition immédiate de nouvelles espèces."
      ],
      correctAnswer: 1,
      explanation: "La rareté des ressources par rapport au nombre d'individus déclenche une compétition active (lutte pour la vie) au sein de la population."
    },
    {
      id: 30,
      question: "Qu'est-ce que la variabilité individuelle observée par Darwin ?",
      options: [
        "Le fait que chaque animal change de couleur selon son humeur.",
        "Les légères variations morphologiques ou physiologiques naturelles et transmissibles existant entre les individus d'une population.",
        "Le fait que tous les descendants soient des clones parfaits de leurs parents."
      ],
      correctAnswer: 1,
      explanation: "Au sein d'une espèce, les individus ne sont pas identiques. Ces différences morphologiques innées constituent le matériel sur lequel agit la sélection."
    },
    {
      id: 31,
      question: "Comment le Néodarwinisme explique-t-il l'origine de la variabilité qui manquait à Darwin ?",
      options: [
        "Par les efforts répétés des organismes vivants.",
        "Par les mutations génétiques aléatoires et le brassage des allèles.",
        "Par les changements climatiques induits par le volcanisme."
      ],
      correctAnswer: 1,
      explanation: "La synthèse moderne associe la sélection naturelle à la génétique, expliquant la diversité par les mutations aléatoires de l'ADN."
    },
    {
      id: 32,
      question: "Le Néodarwinisme définit l'évolution comme :",
      options: [
        "Le changement de forme des embryons.",
        "La variation temporelle de la fréquence des allèles au sein d'une population sous l'effet de forces évolutives (sélection, mutations).",
        "L'apparition de catastrophes divines éliminant les espèces."
      ],
      correctAnswer: 1,
      explanation: "Sur le plan génétique, l'évolution se traduit par la modification progressive de la proportion des allèles au fil des générations."
    },
    {
      id: 33,
      question: "Pourquoi l'haltérophile très musclé ne transmet-il pas ses muscles développés à ses bébés ?",
      options: [
        "Parce qu'il ne s'est pas assez entraîné.",
        "Parce que cette adaptation musculaire est somatique (concerne le corps) et n'affecte pas l'ADN de ses gamètes.",
        "Parce que la sélection naturelle est contre les sportifs."
      ],
      correctAnswer: 1,
      explanation: "Les modifications phénotypiques acquises par l'entraînement physique n'altèrent pas le génome des spermatozoïdes ou des ovules."
    },
    {
      id: 34,
      question: "Sur quoi agit directement la sélection naturelle ?",
      options: [
        "Sur l'apparition des nouvelles mutations.",
        "Sur la survie et le succès reproducteur différentiel des phénotypes d'individus en fonction de leurs caractères.",
        "Sur la création chimique des molécules de la soupe primitive."
      ],
      correctAnswer: 1,
      explanation: "La sélection naturelle opère un tri direct sur les phénotypes des individus : elle favorise la reproduction différentielle des plus adaptés."
    },
    {
      id: 35,
      question: "Quelle source d'énergie recréait les orages de la Terre primitive dans l'expérience de Miller ?",
      options: [
        "Des décharges électriques générées par des électrodes.",
        "Une plaque chauffante à haute température.",
        "Un rayonnement UV direct."
      ],
      correctAnswer: 0,
      explanation: "Les arcs électriques générés par les électrodes simulaient l'apport énergétique de la foudre au sein de l'atmosphère primitive."
    },

    // --- CHAPITRE 2 : LES ARGUMENTS EN FAVEUR DE L'ÉVOLUTION (Questions 36 à 65) ---
    {
      id: 36,
      question: "Quelle est la définition d'organes homologues ?",
      options: [
        "Des organes qui ont une origine évolutive différente mais remplissent la même fonction.",
        "Des organes qui partagent une même origine évolutive et un même plan d'organisation hérité d'un ancêtre commun, même si leurs fonctions diffèrent.",
        "Des organes atrophiés qui ne servent plus à rien."
      ],
      correctAnswer: 1,
      explanation: "L'homologie reflète une ascendance commune : des espèces différentes possèdent des membres structurés sur un même modèle osseux hérité."
    },
    {
      id: 37,
      question: "Le bras de l'homme, la patte avant du chien et l'aile d'un oiseau possèdent le même plan osseux. Ce sont :",
      options: [
        "Des organes analogues.",
        "Des organes homologues.",
        "Des structures d'évolution convergente."
      ],
      correctAnswer: 1,
      explanation: "Malgré des fonctions distinctes (saisir, courir, voler), ces membres partagent le même agencement osseux interne, prouvant leur homologie."
    },
    {
      id: 38,
      question: "De quel type d'évolution témoignent les structures homologues ?",
      options: [
        "D'une évolution convergente.",
        "D'une évolution divergente (adaptation de la structure à de nouvelles fonctions).",
        "D'un catastrophisme géologique."
      ],
      correctAnswer: 1,
      explanation: "Les organes homologues illustrent l'évolution divergente : une structure anatomique ancestrale commune s'est modifiée dans différentes lignées."
    },
    {
      id: 39,
      question: "Que désigne-t-on par organes analogues ?",
      options: [
        "Des organes de même structure et de même origine évolutive.",
        "Des organes remplissant des fonctions similaires mais construits sur des plans anatomiques d'origines évolutives totalement différentes.",
        "Des organes en cours d'atrophie complète chez l'embryon."
      ],
      correctAnswer: 1,
      explanation: "Les organes analogues partagent une fonction semblable (ex: voler) sans aucun ancêtre commun récent possédant cette structure."
    },
    {
      id: 40,
      question: "L'aile d'un insecte et l'aile d'une chauve-souris permettent toutes deux de voler mais n'ont pas la même structure de base. Ce sont :",
      options: [
        "Des structures homologues.",
        "Des structures analogues.",
        "Des vestiges embryologiques."
      ],
      correctAnswer: 1,
      explanation: "L'absence de plan squelettique commun entre l'aile de l'insecte et celle du mammifère prouve qu'il s'agit d'organes analogues."
    },
    {
      id: 41,
      question: "De quel processus évolutif résultent les organes analogues ?",
      options: [
        "D'une évolution divergente.",
        "D'une évolution convergente (adaptation à des contraintes physiques identiques du milieu).",
        "D'un fixisme créationniste."
      ],
      correctAnswer: 1,
      explanation: "Les structures analogues se développent par évolution convergente : des pressions sélectives identiques sélectionnent des formes fonctionnelles proches."
    },
    {
      id: 42,
      question: "Pourquoi l'étude des embryons de différents vertébrés est-elle un argument fort de l'évolution ?",
      options: [
        "Parce qu'ils sont tous de la même taille.",
        "Parce qu'ils partagent des ressemblances anatomiques frappantes très précoces (comme des fentes branchiales) héritées d'un ancêtre commun.",
        "Parce qu'ils prouvent que l'homme descend directement d'une espèce de poisson actuelle."
      ],
      correctAnswer: 1,
      explanation: "Le développement embryonnaire précoce conserve des structures héritées de l'histoire évolutive (comme les arcs branchiaux des vertébrés)."
    },
    {
      id: 43,
      question: "En biochimie comparée, plus deux espèces partagent des séquences d'acides aminés similaires pour une même protéine :",
      options: [
        "Plus leur relation de parenté évolutive est éloignée.",
        "Plus leur relation de parenté évolutive est étroite et leur ancêtre commun récent.",
        "Moins elles ont de cellules en commun."
      ],
      correctAnswer: 1,
      explanation: "La similarité moléculaire d'une protéine partagée indique que les mutations accumulées depuis la divergence sont peu nombreuses."
    },
    {
      id: 44,
      question: "L'universalité de la structure cellulaire chez tous les êtres vivants de la Terre démontre :",
      options: [
        "Que chaque règne s'est créé indépendamment des autres.",
        "Une origine évolutive commune unique pour toute la biosphère.",
        "Que la vie n'a pas besoin de membrane protectrice."
      ],
      correctAnswer: 1,
      explanation: "La cellule est l'unité structurale et fonctionnelle de tous les vivants, ce qui valide l'hypothèse d'une origine commune."
    },
    {
      id: 45,
      question: "Quel composant universel délimite l'intérieur de toutes les cellules vivantes sur Terre ?",
      options: [
        "Une double couche rigide de silice.",
        "Une membrane plasmique composée d'une double couche de lipides.",
        "Une coque de carbonate de calcium."
      ],
      correctAnswer: 1,
      explanation: "La double couche lipidique membranaire est une barrière universelle présente chez tous les êtres vivants de la planète."
    },
    {
      id: 46,
      question: "En paléontologie, qu'appelle-t-on une forme de transition ?",
      options: [
        "Un fossile qui change de strate géologique.",
        "Un fossile présentant une combinaison de caractères appartenant à deux groupes d'organismes différents (ex: Archaeopteryx).",
        "Une espèce qui ne s'est jamais fossilisée."
      ],
      correctAnswer: 1,
      explanation: "Les formes de transition sont des fossiles montrant l'acquisition progressive de nouveaux caractères morphologiques entre deux grands taxons."
    },
    {
      id: 47,
      question: "Quels caractères intermédiaires possède le célèbre fossile Archaeopteryx ?",
      options: [
        "Des os de mammifère et des antennes d'insecte.",
        "Des plumes d'oiseau moderne avec des caractères de reptile (dents, longue queue osseuse).",
        "Une mâchoire de cheval et des nageoires de baleine."
      ],
      correctAnswer: 1,
      explanation: "L'Archaeopteryx présente des caractères de dinosaure théropode (queue longue, griffes, dents) et d'oiseau volant (plumes d'ailes)."
    },
    {
      id: 48,
      question: "Quel argument étudie la répartition géographique des espèces à la surface du globe ?",
      options: [
        "L'argument embryologique.",
        "L'argument biogéographique.",
        "L'argument biochimique."
      ],
      correctAnswer: 1,
      explanation: "La biogéographie analyse comment les barrières géoclimatiques influencent la répartition et la spéciation des êtres vivants."
    },
    {
      id: 49,
      question: "Pourquoi l'isolement géographique d'îles comme les Galápagos favorise-t-il l'apparition d'espèces endémiques ?",
      options: [
        "Parce que les îles reçoivent plus d'énergie du Soleil.",
        "Parce que des espèces pionnières s'y installent et évoluent localement pour s'adapter de manière originale à leur nouvel écosystème.",
        "Parce que l'ADN des îles mute plus vite."
      ],
      correctAnswer: 1,
      explanation: "Isolées du flux génétique continental, les espèces pionnières accumulent des modifications génétiques uniques adaptées à leur environnement."
    },
    {
      id: 50,
      question: "La présence temporaire de fentes branchiales chez l'embryon humain prouve :",
      options: [
        "Que l'humain peut respirer sous l'eau à sa naissance.",
        "Notre parenté évolutive commune avec les vertébrés aquatiques (poissons) chez qui ces structures se développent en branchies.",
        "Que l'embryon respire grâce à des branchies dans l'utérus."
      ],
      correctAnswer: 1,
      explanation: "Ces fentes branchiales transitoires sont des homologies de développement héritées de notre lointain ancêtre vertébré aquatique."
    },
    {
      id: 51,
      question: "La comparaison de l'hémoglobine d'un Chimpanzé et d'un Homme montre d'infimes différences. Qu'en déduit-on ?",
      options: [
        "Que l'Homme descend du Chimpanzé moderne.",
        "Qu'ils partagent un ancêtre commun très proche à l'échelle des temps géologiques.",
        "Que les protéines sanguines ne dépendent pas des gènes."
      ],
      correctAnswer: 1,
      explanation: "La quasi-identité biochimique de cette protéine confirme que la divergence entre la lignée humaine et celle du chimpanzé est récente."
    },
    {
      id: 52,
      question: "La différence majeure entre évolution convergente et divergente est :",
      options: [
        "La convergence éloigne les formes, la divergence les rapproche.",
        "La divergence modifie une structure commune d'origine (homologie), la convergence adapte des structures différentes à une même contrainte (analogie).",
        "Il n'y a aucune différence d'un point de vue de l'anatomie."
      ],
      correctAnswer: 1,
      explanation: "La divergence exprime des fonctions variées sur un plan structural commun. La convergence engendre des formes analogues d'origines différentes."
    },
    {
      id: 53,
      question: "La silhouette hydrodynamique fuselée du dauphin (mammifère) et du requin (poisson) s'explique par :",
      options: [
        "Une homologie de structure osseuse interne d'évolution divergente.",
        "Une analogie de forme liée à une évolution convergente pour glisser efficacement dans l'eau.",
        "Une preuve de créationnisme fixiste."
      ],
      correctAnswer: 1,
      explanation: "Dauphins et requins ont évolué séparément vers un profil fuselé similaire car l'eau impose des contraintes physiques hydrodynamiques strictes."
    },
    {
      id: 54,
      question: "L'universalité de la structure de base des cellules de tous les règnes du vivant est :",
      options: [
        "Une preuve d'origine évolutive commune de toute la biosphère.",
        "Un hasard chimique sans importance évolutive.",
        "Une preuve que les plantes se nourrissent comme les animaux."
      ],
      correctAnswer: 0,
      explanation: "Toutes les formes de vie terrestres partagent la cellule comme unité anatomique, validant l'hypothèse d'une origine commune."
    },
    {
      id: 55,
      question: "Quel oiseau des Galápagos a permis de documenter l'argument biogéographique ?",
      options: [
        "Le dodo.",
        "Le pinson (pinsons de Darwin).",
        "L'autruche."
      ],
      correctAnswer: 1,
      explanation: "Les pinsons de l'archipel des Galápagos illustrent l'adaptation d'espèces locales à des régimes alimentaires variés à partir d'un pinson ancestral."
    },
    {
      id: 56,
      question: "Que devient la queue embryonnaire temporaire présente au début du développement de l'embryon humain ?",
      options: [
        "Elle grandit pour former les jambes.",
        "Elle régresse complètement pour ne laisser que le coccyx (os soudés).",
        "Elle se détache mécaniquement."
      ],
      correctAnswer: 1,
      explanation: "La queue régresse par mort cellulaire programmée, ne laissant que le coccyx qui représente un vestige de notre parenté avec les mammifères à queue."
    },
    {
      id: 57,
      question: "Toutes les molécules d'ADN utilisent les 4 mêmes nucléotides (A, T, C, G) chez tous les règnes du vivant. C'est :",
      options: [
        "Un hasard lié à la salinité de l'eau.",
        "Une preuve moléculaire majeure de l'universalité du code et d'une origine commune unique.",
        "Uniquement présent chez les vertébrés."
      ],
      correctAnswer: 1,
      explanation: "Le codage moléculaire à quatre bases azotées est partagé de façon universelle, ce qui soutient l'idée d'un ancêtre commun originel."
    },
    {
      id: 58,
      question: "L'aile du poulet et la patte avant du lézard sont des structures homologues car :",
      options: [
        "Elles partagent le même plan osseux fondamental hérité d'un ancêtre commun, bien qu'ayant divergé pour d'autres fonctions.",
        "Elles ont exactement la même forme extérieure.",
        "Elles permettent toutes deux de courir sur le sol."
      ],
      correctAnswer: 0,
      explanation: "L'aile d'oiseau et la patte de reptile sont bâties sur la même architecture osseuse ancestrale, modifiée par adaptation."
    },
    {
      id: 59,
      question: "Pourquoi la présence de fossiles marins au sommet des Alpes est-elle un argument d'évolution ?",
      options: [
        "Elle prouve que les poissons ont tenté de marcher sur la terre.",
        "Elle atteste de la surrection de fonds marins très anciens, confirmant l'âge très long de la Terre nécessaire à l'évolution.",
        "Elle montre que les océans primitifs recouvraient toute la Terre de manière permanente."
      ],
      correctAnswer: 1,
      explanation: "La géodynamique tectonique montre que la surface de la Terre se transforme sur de très longues périodes temporelles compatibles avec le rythme de l'évolution."
    },
    {
      id: 60,
      question: "Une espèce dite endémique se définit comme :",
      options: [
        "Une espèce présente exclusivement dans un territoire géographique restreint.",
        "Un fossile de transition de la soupe primitive.",
        "Une bactérie anaérobie n'ayant vécu qu'un jour."
      ],
      correctAnswer: 0,
      explanation: "L'endémisme désigne le fait qu'une espèce se soit développée de manière confinée dans un biotope spécifique sans échanges externes."
    },
    {
      id: 61,
      question: "Pourquoi l'embryologie comparée s'intéresse-t-elle aux stades précoces plutôt qu'aux adultes ?",
      options: [
        "Les embryons sont plus simples à conserver.",
        "Les ressemblances fondamentales d'origine évolutive s'observent au début du développement avant que n'intervienne la spécialisation adulte.",
        "Les adultes ne possèdent plus d'ADN cellulaire d'origine."
      ],
      correctAnswer: 1,
      explanation: "Le plan d'organisation vertébré de base s'exprime très clairement au cours de la morphogenèse précoce de l'embryon."
    },
    {
      id: 62,
      question: "L'aile d'une abeille et l'aile d'un colibri sont analogues car :",
      options: [
        "Elles partagent un ancêtre commun ailé très proche.",
        "L'adaptation convergente au vol a sélectionné indépendamment des organes analogues permettant le déplacement aérien.",
        "Une erreur de transcription génétique."
      ],
      correctAnswer: 1,
      explanation: "L'aile de l'insecte et celle du colibri (membre squelettique) sont des convergences adaptatives destinées au déplacement dans l'air."
    },
    {
      id: 63,
      question: "Quel constituant universel traduit la même origine pour la synthèse des protéines chez tous les vivants ?",
      options: [
        "Les chloroplastes membranaires.",
        "Les ribosomes, responsables de la traduction du code génétique chez tous les règnes.",
        "L'amidon végétal."
      ],
      correctAnswer: 1,
      explanation: "Les ribosomes effectuent la synthèse protéique de manière biochimiquement équivalente chez toutes les espèces."
    },
    {
      id: 64,
      question: "La patte arrière d'un chat et le membre inférieur humain sont homologues. Qu'observe-t-on en les comparant ?",
      options: [
        "L'absence totale de fémur chez le chat.",
        "Un plan osseux d'organisation hérité d'un ancêtre commun (fémur, tibia, péroné).",
        "Une structure identique à celle de l'aile d'un moustique."
      ],
      correctAnswer: 1,
      explanation: "L'architecture squelettique du membre postérieur (fémur, tibia, péroné) est partagée, confirmant la parenté."
    },
    {
      id: 65,
      question: "Pourquoi la biogéographie s'intéresse-t-elle à la dérive des continents (tectonique des plaques) ?",
      options: [
        "Pour dater l'extinction des stromatolithes.",
        "Parce que la séparation ancienne des blocs continentaux explique la diversification isolée de certains groupes (comme les marsupiaux en Australie).",
        "Pour prouver que la soupe primitive s'est évaporée."
      ],
      correctAnswer: 1,
      explanation: "L'isolement de pans de croûte terrestre explique la dérive et la diversification adaptative indépendante de faunes locales."
    },

    // --- CHAPITRE 3 : PHYLOGÉNIE ET HOMINISATEUR (Questions 66 à 100) ---
    {
      id: 66,
      question: "Dans la construction d'un arbre phylogénétique, comment s'écoule le temps ?",
      options: [
        "De haut en bas de manière circulaire.",
        "De la base du tronc (le passé lointain) vers l'extrémité des branches (le présent ou époques plus récentes).",
        "De gauche à droite uniquement de manière horizontale."
      ],
      correctAnswer: 1,
      explanation: "L'échelle temporelle progresse de la base du tronc (passé lointain) vers les ramifications terminales (espèces récentes ou actuelles)."
    },
    {
      id: 67,
      question: "Sur un arbre de parenté, comment est défini un nœud et que représente-t-il ?",
      options: [
        "Il représente une espèce fossile réelle déterrée par les paléontologues.",
        "Il représente l'ancêtre commun le plus récent (toujours hypothétique) partagé par les groupes qui en découlent, défini par l'acquisition d'un caractère dérivé.",
        "Il représente l'extinction définitive d'une lignée évolutive."
      ],
      correctAnswer: 1,
      explanation: "Un nœud matérialise le point de divergence de deux lignées sœurs et correspond à une population ancestrale hypothétique."
    },
    {
      id: 68,
      question: "Qu'est-ce qu'un caractère dérivé dans l'analyse phylogénétique ?",
      options: [
        "Un caractère hérité sans aucune modification depuis l'origine de la vie.",
        "Une nouveauté évolutive (innovation) apparue par modification d'un caractère d'origine.",
        "Un caractère disparu n'ayant laissé aucune trace squelettique."
      ],
      correctAnswer: 1,
      explanation: "Le caractère dérivé est l'état innovant ou modifié d'une structure anatomique par rapport à son état primitif d'origine."
    },
    {
      id: 70,
      question: "Comment définit-on l'état ancestral d'un caractère biologique ?",
      options: [
        "L'état d'origine du caractère avant l'apparition d'une innovation.",
        "Le caractère le plus performant apparu chez Homo sapiens.",
        "Un gène qui a subi une mutation mortelle."
      ],
      correctAnswer: 0,
      explanation: "L'état ancestral correspond à la forme d'origine non modifiée d'un caractère biologique."
    },
    {
      id: 71,
      question: "Pourquoi l'évolution de la lignée humaine est-elle qualifiée de buissonnante ?",
      options: [
        "Parce que nos ancêtres passaient leur vie à sauter de buisson en buisson.",
        "Parce qu'elle n'est pas linéaire mais formée de nombreuses branches parallèles, plusieurs espèces d'hominidés ayant coexisté au même moment.",
        "Parce que l'homme descend directement des végétaux."
      ],
      correctAnswer: 1,
      explanation: "L'hominisation n'est pas une transition linéaire continue. C'est un buissonnement de branches parallèles, dont une seule a persisté jusqu'à nos jours."
    },
    {
      id: 72,
      question: "Quelle est la place correcte d'Homo neanderthalensis dans l'histoire de la lignée humaine ?",
      options: [
        "Il est l'ancêtre direct linéaire qui a donné naissance à l'Homo sapiens.",
        "Il représente une branche aveugle (un rameau éteint) de notre évolution buissonnante avec laquelle nous avons coexisté.",
        "Il se situe sur la même branche directe que Toumaï sans distinction."
      ],
      correctAnswer: 1,
      explanation: "Néandertal est un hominidé robuste qui a évolué parallèlement à Sapiens avant de s'éteindre, formant un rameau évolutif éteint."
    },
    {
      id: 73,
      question: "Quel critère squelettique au niveau du crâne atteste en premier d'une adaptation complète à la bipédie franche ?",
      options: [
        "La présence d'un front fuyant et bas.",
        "La position parfaitement centrée du trou occipital sous le crâne.",
        "La réduction de la taille des dents canines."
      ],
      correctAnswer: 1,
      explanation: "Le déplacement du trou occipital vers le centre de la base crânienne est la signature physique première de la bipédie franche."
    },
    {
      id: 74,
      question: "Quelle est la forme caractéristique du bassin humain adaptée à la bipédie franche ?",
      options: [
        "Un bassin très long, plat et étroit comme chez les singes quadrupèdes.",
        "Un bassin court, large et évasé en forme de cuvette pour soutenir les organes verticaux.",
        "Un bassin souple non soudé à la colonne vertébrale."
      ],
      correctAnswer: 1,
      explanation: "Le bassin humain s'est raccourci et évasé en cuvette pour supporter le poids vertical des viscères en station debout."
    },
    {
      id: 75,
      question: "Pourquoi l'orientation du fémur chez l'humain est-elle oblique vers l'intérieur ?",
      options: [
        "Pour permettre de courir à quatre pattes.",
        "Pour ramener l'articulation du genou et les pieds directement sous le centre de gravité.",
        "C'est un défaut d'organisation squelettique hérité des singes."
      ],
      correctAnswer: 1,
      explanation: "L'angle d'obliquité du fémur rapproche les genoux de l'axe de symétrie du corps, limitant les oscillations latérales pendant la marche."
    },
    {
      id: 76,
      question: "Combien de courbures présente la colonne vertébrale de l'homme moderne adaptée à la bipédie ?",
      options: [
        "Une seule courbure rectiligne rigide.",
        "Deux courbures d'amortissement simples.",
        "Quatre courbures caractéristiques (en S) pour amortir les pas."
      ],
      correctAnswer: 2,
      explanation: "La colonne humaine présente quatre courbures successives agissant comme un ressort d'amortissement vertical de la marche."
    },
    {
      id: 77,
      question: "Quel hominidé très ancien datant de 7 millions d'années est considéré comme un des pionniers de notre lignée ?",
      options: [
        "Sahelanthropus tchadensis (Toumaï).",
        "L'Australopithèque afarensis (Lucy).",
        "L'Homo erectus."
      ],
      correctAnswer: 0,
      explanation: "Toumaï possède des caractères crâniens intermédiaires et un foramen magnum traduisant l'acquisition d'une station debout temporaire."
    },
    {
      id: 78,
      question: "Quelle était la particularité de la bipédie chez les Australopithèques ?",
      options: [
        "Ils possédaient une bipédie franche et permanente sans capacité d'arboricolie.",
        "Ils pratiquaient une bipédie avant tout au sol mais conservaient de fortes aptitudes à grimper aux arbres.",
        "Ils se déplaçaient uniquement en quadrupédie faciale."
      ],
      correctAnswer: 1,
      explanation: "Leur locomotion était mixte (bipédie combinée à une suspension arboricole), signée par de longs bras."
    },
    {
      id: 79,
      question: "Quel hominidé du genre Homo est considéré comme le premier artisan d'outils en pierre taillée systématiques ?",
      options: [
        "L'Homo erectus.",
        "L'Homo habilis.",
        "L'Homo sapiens."
      ],
      correctAnswer: 1,
      explanation: "Homo habilis est associé à l'industrie de l'Oldowayen (galets aménagés de silex ou de quartz)."
    },
    {
      id: 80,
      question: "Quel hominidé a réalisé la première grande migration hors d'Afrique et a maîtrisé l'utilisation du feu ?",
      options: [
        "L'Homo habilis.",
        "L'Homo erectus.",
        "L'Australopithèque."
      ],
      correctAnswer: 1,
      explanation: "Homo erectus a colonisé de vastes régions d'Eurasie, stabilisé la bipédie parfaite et maîtrisé la domestication du feu."
    },
    {
      id: 81,
      question: "Qu'est-ce que le prognathisme crânien ?",
      options: [
        "La projection de la mâchoire et de la face vers l'avant.",
        "L'orientation du trou occipital vers l'arrière.",
        "L'absence totale de menton solide."
      ],
      correctAnswer: 0,
      explanation: "Le prognathisme caractérise le développement important des maxillaires vers l'avant, typique des grands singes."
    },
    {
      id: 82,
      question: "Quel événement survenu il y a environ 10 000 ans a radicalement modifié le mode de vie des populations d'Homo sapiens ?",
      options: [
        "La première maîtrise du feu en Europe.",
        "La Révolution Néolithique (début de l'agriculture, élevage/domestication et sédentarisation).",
        "La domestication du cheval de trait."
      ],
      correctAnswer: 1,
      explanation: "La transition néolithique marque l'abandon de la chasse-cueillette nomade au profit de l'économie de production agricole sédentaire."
    },
    {
      id: 83,
      question: "En analysant l'arbre phylogénétique (avec le Chimpanzé à gauche), quel caractère sépare Toumaï et les Australopithèques du Chimpanzé ?",
      options: [
        "La maîtrise du feu.",
        "La bipédie franche ou occasionnelle signée par des modifications squelettiques.",
        "L'utilisation d'outils symétriques complexes."
      ],
      correctAnswer: 1,
      explanation: "La bipédie (occasionnelle chez Toumaï puis plus franche chez l'Australopithèque) est la première innovation évolutive séparant notre lignée des grands singes."
    },
    {
      id: 84,
      question: "Selon l'arbre de parenté, quel caractère dérivé apparaît sur la branche menant directement au genre Homo (Habilis, Erectus, Néandertal, Sapiens) ?",
      options: [
        "La réduction totale des bras.",
        "La fabrication d'outils.",
        "La disparition de la vie sociale."
      ],
      correctAnswer: 1,
      explanation: "La fabrication systématique d'outils est l'innovation évolutive majeure qui signe l'apparition du genre Homo sur l'arbre de parenté."
    },
    {
      id: 85,
      question: "À quelle période de l'histoire humaine associe-t-on le passage du nomadisme au mode de vie sédentaire ?",
      options: [
        "Au Paléolithique inférieur.",
        "Au Néolithique (il y a environ 10 000 ans avec l'agriculture).",
        "Lors de la première migration d'Homo erectus."
      ],
      correctAnswer: 1,
      explanation: "La sédentarisation s'opère au Néolithique grâce à la culture des sols et à la domestication des animaux qui fixent les groupes humains."
    },
    {
      id: 86,
      question: "Quelle forme prend l'arcade dentaire chez l'Homo sapiens moderne ?",
      options: [
        "Une forme rectiligne étroite en U.",
        "Une forme de parabole arrondie ouverte.",
        "Une forme triangulaire pointue en avant."
      ],
      correctAnswer: 1,
      explanation: "Chez Sapiens, la réduction de la face et de la mâchoire (orthognathisme) s'accompagne d'un élargissement de l'arcade dentaire en parabole."
    },
    {
      id: 87,
      question: "Quelle était la capacité crânienne moyenne d'un Australopithèque ?",
      options: [
        "Environ 1400 cm³.",
        "Environ 400 à 500 cm³ (proche de celle du chimpanzé).",
        "Environ 900 cm³."
      ],
      correctAnswer: 1,
      explanation: "L'Australopithèque avait un volume cérébral faible, prouvant que l'acquisition de la bipédie a précédé l'essor du volume cérébral."
    },
    {
      id: 88,
      question: "Qu'est-ce que l'orthognathisme ?",
      options: [
        "Le profil de face plat et vertical caractéristique de l'homme moderne.",
        "La modification de l'orientation du fémur.",
        "L'absence totale de menton."
      ],
      correctAnswer: 0,
      explanation: "L'orthognathisme désigne un profil de face plane et verticale, résultant de la réduction de la mâchoire (régression de la face)."
    },
    {
      id: 89,
      question: "Pourquoi l'hominisation est-elle qualifiée d'évolution mosaïque ?",
      options: [
        "Parce que nos ancêtres peignaient des mosaïques.",
        "Parce que les différents caractères de la lignée humaine (bipédie, crâne, face, culture) ont évolué à des vitesses et des époques différentes.",
        "Parce que notre squelette est composé de petits morceaux osseux colorés."
      ],
      correctAnswer: 1,
      explanation: "La bipédie s'est fixée très tôt, tandis que l'augmentation cérébrale et l'orthognathisme sont intervenus beaucoup plus tardivement."
    },
    {
      id: 90,
      question: "Si l'on trouve un fossile d'hominidé avec un fémur oblique vers l'intérieur, quel comportement peut-on certifier ?",
      options: [
        "Qu'il se suspendait aux branches par les jambes.",
        "Qu'il marchait debout de manière habituelle et permanente (bipédie franche).",
        "Qu'il souffrait d'une malformation articulaire."
      ],
      correctAnswer: 1,
      explanation: "L'obliquité du fémur est un critère structurel de marche debout, permettant d'aligner le genou sous le poids vertical du buste."
    },
    {
      id: 91,
      question: "Quelle structure anatomique du bassin permet d'identifier immédiatement un chimpanzé d'un humain ?",
      options: [
        "Le chimpanzé a un bassin court et évasé en cuvette.",
        "L'humain possède un bassin court, large et évasé, tandis que le singe a un bassin très long et étroit.",
        "Il n'y a aucune différence anatomique au niveau du bassin."
      ],
      correctAnswer: 1,
      explanation: "Le bassin long et étroit du singe est adapté à la quadrupédie, tandis que le bassin court et en cuvette de l'homme soutient les organes debout."
    },
    {
      id: 92,
      question: "Sur un arbre phylogénétique, comment s'appellent les lignes reliant les différents nœuds entre eux ou aux espèces ?",
      options: [
        "Les feuilles.",
        "Les branches.",
        "Les racines."
      ],
      correctAnswer: 1,
      explanation: "Les branches matérialisent le cours du temps et l'évolution des lignées biologiques entre les moments de divergence (nœuds)."
    },
    {
      id: 93,
      question: "Quel hominidé de la branche aveugle possédait un squelette robuste adapté au froid et enterrait déjà ses morts ?",
      options: [
        "Homo habilis.",
        "Homo neanderthalensis.",
        "L'Australopithèque."
      ],
      correctAnswer: 1,
      explanation: "L'Homme de Néandertal possédait une pensée symbolique complexe attestée par des sépultures, bien qu'il représente une branche éteinte."
    },
    {
      id: 94,
      question: "Selon l'arbre de parenté, quel caractère dérivé est partagé par Homo neanderthalensis et Homo sapiens mais absent chez Homo erectus ?",
      options: [
        "La maîtrise du feu.",
        "Le culte des morts.",
        "La bipédie franche."
      ],
      correctAnswer: 1,
      explanation: "Le 'Culte des morts' est l'innovation symbolique partagée par Néandertal et Sapiens, n'apparaissant pas chez Erectus."
    },
    {
      id: 95,
      question: "Pourquoi l'Australopithèque Lucy n'est-elle pas classée dans le genre Homo ?",
      options: [
        "Parce qu'elle marchait uniquement à quatre pattes.",
        "Parce que sa capacité cérébrale (~450 cm³) restait très faible et qu'elle n'avait pas l'aptitude culturelle à fabriquer des outils complexes.",
        "Parce qu'elle avait une queue osseuse de singe."
      ],
      correctAnswer: 1,
      explanation: "Le genre Homo requiert un développement cérébral graphique accompagné de l'apparition systématique d'outils façonnés."
    },
    {
      id: 96,
      question: "Comment se place l'Homme de Néandertal sur l'arbre d'évolution ?",
      options: [
        "Sur une branche droite menant directement à Homo sapiens.",
        "Sur un rameau parallèle qui s'est arrêté (éteint il y a 30 000 ans).",
        "À l'origine commune de tous les hominidés."
      ],
      correctAnswer: 1,
      explanation: "Néandertal est représenté comme une branche aveugle à part entière, qui s'éteint sans descendance directe après avoir côtoyé Sapiens."
    },
    {
      id: 97,
      question: "Quelle modification de l'arcade dentaire observe-t-on au cours de l'hominisation ?",
      options: [
        "Elle passe d'une forme rectiligne étroite en U à une forme de parabole arrondie ouverte.",
        "Elle se rétrécit pour ne conserver que 12 dents au total.",
        "Elle s'allonge pour former un bec osseux."
      ],
      correctAnswer: 0,
      explanation: "L'arcade dentaire en U des singes se transforme en une courbe parabolique harmonieuse et arrondie chez l'homme moderne."
    },
    {
      id: 98,
      question: "Quel volume cérébral moyen caractérise l'Homo sapiens moderne ?",
      options: [
        "Environ 450 cm³.",
        "Environ 1400 cm³.",
        "Environ 2200 cm³."
      ],
      correctAnswer: 1,
      explanation: "Le cerveau de l'homme moderne possède un volume moyen d'environ 1400 cm³, signe d'une forte cérébralisation."
    },
    {
      id: 99,
      question: "Sur l'arbre de parenté, quel caractère dérivé couronne l'extrémité de la branche d'Homo sapiens ?",
      options: [
        "Le culte des morts.",
        "L'art / la peinture.",
        "La maîtrise du feu."
      ],
      correctAnswer: 1,
      explanation: "L'art et la peinture constituent l'innovation symbolique ultime située à l'extrémité de la branche d'Homo sapiens sur l'arbre de parenté."
    },
    {
      id: 100,
      question: "Selon l'arbre de parenté, à quel niveau évolutif se situe la 'Bipédie occasionnelle' ?",
      options: [
        "Sur la branche du Chimpanzé.",
        "Sur le nœud menant à Sahelanthropus tchadensis (Toumaï).",
        "Sur le nœud menant directement à Homo erectus."
      ],
      correctAnswer: 1,
      explanation: "La bipédie occasionnelle caractérise les débuts de notre lignée avec Sahelanthropus tchadensis (Toumaï) il y a environ 7 millions d'années."
    }
  ];

  // Effet d'initialisation pour le Quiz
  const startQuiz = (mode) => {
    setQuizMode(mode);
    let list = [];
    if (mode === 'quick') {
      // Sélectionne 10 questions au hasard
      const shuffled = [...allQuizQuestions].sort(() => 0.5 - Math.random());
      list = shuffled.slice(0, 10);
    } else {
      // Les 100 questions d'un coup !
      list = [...allQuizQuestions];
    }
    setQuestionsList(list);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setQuizComplete(false);
  };

  const handleAnswerSelect = (index) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
    setShowFeedback(true);
    
    if (index === questionsList[currentQuestion].correctAnswer) {
      setScore(prev => prev + 1);
    } else {
      // Retranche 1 point pour une mauvaise réponse (sans descendre sous 0 pour l'encouragement)
      setScore(prev => Math.max(0, prev - 1));
    }
  };

  const handleSkipQuestion = () => {
    if (showFeedback) return;
    setSelectedAnswer('skipped');
    setShowFeedback(true);
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setShowFeedback(false);
    if (currentQuestion < questionsList.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setQuizMode(null);
    setQuestionsList([]);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setQuizComplete(false);
  };

  // Liste des questions du QCM qui se basent spécifiquement sur le schéma d'arbre phylogénétique du cours (id : 83, 84, 94, 96, 99, 100)
  const currentQuestionObj = questionsList[currentQuestion];
  const needsTreeDoc = currentQuestionObj && [83, 84, 94, 96, 99, 100].includes(currentQuestionObj.id);

  return (
    <div className="min-h-screen bg-[#070b13] text-white relative overflow-hidden font-sans flex flex-col justify-between">
      {/* Halos de fond colorés */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-950/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-950/20 blur-[130px] pointer-events-none" />

      {/* Header fidèle à la maquette */}
      <header className="border-b border-white/10 bg-[#070b13]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="bg-[#f95738] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-md shadow-red-500/10">
              🚀 UAA5
            </span>
            <h1 className="text-xl font-bold tracking-tight">
              L'évolution <span className="text-[#34d399]">expliquée aux Loulous</span>
            </h1>
          </div>

          {/* Onglets style Maquette */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('theory')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ${
                activeTab === 'theory'
                  ? 'bg-[#10b981] text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white border border-white/5 hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Partie 1: Théorie
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ${
                activeTab === 'quiz'
                  ? 'bg-[#10b981] text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white border border-white/5 hover:bg-white/5'
              }`}
            >
              <Award className="w-4 h-4" />
              Partie 2: QCM d'Entraînement
            </button>
          </div>
        </div>
      </header>

      {/* Corps Principal */}
      <main className="max-w-6xl mx-auto px-4 py-8 flex-grow w-full z-10">
        {activeTab === 'theory' ? (
          <div className="space-y-6">
            
            {/* GRANDE CARTE DU HAUT : Chapitres d'étude */}
            <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl relative">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1 bg-pink-500/15 text-pink-400 text-xs font-bold px-3 py-1 rounded-full border border-pink-500/20">
                  💖 RECONSTITUTION THÉORIQUE DU COURS
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                  Les concepts clés de la biologie de l'évolution ⏳
                </h2>
                <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
                  Navigue à travers les trois grands chapitres officiels de ton programme de biologie UAA5. Les notions indispensables à retenir sont signalées par un cœur (<span className="text-rose-500">❤️</span>).
                </p>

                {/* Boutons de navigation des Chapitres conformes à la structure demandée */}
                <div className="flex flex-wrap gap-2 pt-4">
                  <button
                    onClick={() => setActiveChapter(1)}
                    className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg border transition-all ${
                      activeChapter === 1
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10'
                        : 'bg-white/[0.02] border-white/5 hover:border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    Ch. 1 : Origines de la vie & Théories de l'évolution
                  </button>
                  <button
                    onClick={() => setActiveChapter(2)}
                    className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg border transition-all ${
                      activeChapter === 2
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10'
                        : 'bg-white/[0.02] border-white/5 hover:border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    Ch. 2 : Les arguments en faveur de l'évolution
                  </button>
                  <button
                    onClick={() => setActiveChapter(3)}
                    className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg border transition-all ${
                      activeChapter === 3
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10'
                        : 'bg-white/[0.02] border-white/5 hover:border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    Ch. 3 : Phylogénie et hominisation
                  </button>
                </div>
              </div>
            </div>

            {/* GRILLE DYNAMIQUE : 2 Colonnes pour Ch.1, Pleine Largeur pour Ch. 2 et 3 pour éviter la répétition du récapitulatif */}
            <div className={`grid grid-cols-1 ${activeChapter === 1 ? 'lg:grid-cols-3' : 'lg:grid-cols-1'} gap-6`}>
              
              {/* COLONNE DE GAUCHE : Notion clé du cours (Prend 2/3 si Ch.1, ou 100% si Ch.2 ou Ch.3) */}
              <div className={activeChapter === 1 ? 'lg:col-span-2 space-y-6' : 'space-y-6'}>
                
                {/* CHAPITRE 1 : Origines de la vie et théories de l'évolution */}
                {activeChapter === 1 && (
                  <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-xl space-y-6 animate-fade-in">
                    
                    {/* Origines de la vie */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 bg-indigo-500/15 text-indigo-400 text-xs font-bold px-3 py-1 rounded-full border border-indigo-500/20">
                          🪐 DE LA SOUPE PRIMITIVE AU VIVANT
                        </span>
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Origine de la vie : De la matière aux molécules</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Notre Terre s'est formée il y a environ 4,5 milliards d'années. Son atmosphère primitive était hostile, très chaude et dépourvue de dioxygène (O₂). En 1953, l'expérience de <strong className="text-white">Stanley Miller</strong> prouve que des gaz simples (méthane CH₄, ammoniac NH₃, hydrogène H₂ et eau H₂O) soumis à de fortes décharges d'énergie produisent des acides aminés. C'est l'explication scientifique du passage de la matière minérale aux molécules organiques de la soupe primitive.
                      </p>
                    </div>

                    {/* Formation des premières cellules */}
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                        <h4 className="font-bold text-teal-300 text-sm">La formation des premières cellules</h4>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Comment les premières cellules sont-elles apparues ? Le cours distingue several étapes successives :
                      </p>
                      <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                        <li><strong className="text-white">L'assemblage en polymères :</strong> Les acides aminés et molécules simples s'unissent pour former de longues molécules complexes.</li>
                        <li><strong className="text-white">L'isolement par une membrane :</strong> Formation de petites bulles entourées d'une membrane de lipides isolant le contenu de l'environnement extérieur.</li>
                        <li><strong className="text-white">Le stockage de l'information :</strong> Apparition des premiers systèmes d'information capables de s'autorépliquer (comme l'ARN primitif).</li>
                        <li><strong className="text-[#10b981]">Les premières cellules procaryotes :</strong> Apparition il y a 3,5 milliards d'années de cellules simples sans noyau, vivant en milieu anaérobie (sans dioxygène).</li>
                      </ul>
                    </div>

                    {/* Classification en 7 règnes */}
                    <div className="p-4 bg-[#10b981]/5 border border-[#10b981]/15 rounded-xl space-y-3">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                        <h4 className="font-bold text-[#10b981] text-sm">La classification des 7 règnes du vivant</h4>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Le cours classe aujourd'hui l'ensemble de la biodiversité terrestre en sept grands règnes biologiques :
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-2.5 bg-slate-900/60 rounded-lg border border-white/5">
                          <strong className="text-white">1. Les Bactéries :</strong> Cellules sans noyau (procaryotes) à paroi classique.
                        </div>
                        <div className="p-2.5 bg-slate-900/60 rounded-lg border border-white/5">
                          <strong className="text-white">2. Les Archées :</strong> Cellules sans noyau biochimiquement différentes des bactéries, adaptées aux milieux extrêmes (températures élevées, forte salinité).
                        </div>
                        <div className="p-2.5 bg-slate-900/60 rounded-lg border border-white/5">
                          <strong className="text-white">3. Les Protistes :</strong> Organismes avec noyau (eucaryotes) généralement formés d'une seule cellule (ex: la paramécie).
                        </div>
                        <div className="p-2.5 bg-slate-900/60 rounded-lg border border-white/5">
                          <strong className="text-white">4. Les Plantes :</strong> Organismes pluricellulaires avec noyau capables de fabriquer leur propre matière par photosynthèse.
                        </div>
                        <div className="p-2.5 bg-slate-900/60 rounded-lg border border-white/5">
                          <strong className="text-white">5. Les Champignons :</strong> Organismes hétérotrophes qui se nourrissent par absorption de matière organique externe.
                        </div>
                        <div className="p-2.5 bg-slate-900/60 rounded-lg border border-white/5">
                          <strong className="text-white">6. Les Animaux :</strong> Organismes pluricellulaires hétérotrophes qui se nourrissent par ingestion de nutriments.
                        </div>
                        <div className="p-2.5 bg-slate-900/60 rounded-lg border border-white/5 md:col-span-2">
                          <strong className="text-white">7. Les Chromistes :</strong> Groupe particulier réunissant certaines algues brunes et des organismes photosynthétiques spécifiques.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* CHAPITRE 2 : Les arguments en faveur de l'évolution (Pleine Largeur) */}
                {activeChapter === 2 && (
                  <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-xl space-y-6 animate-fade-in">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 bg-[#10b981]/15 text-[#10b981] text-xs font-bold px-3 py-1 rounded-full border border-[#10b981]/20">
                          🔍 LES PREUVES DU COURS
                        </span>
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Arguments en faveur de l'évolution</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Le cours détaille les grands types d'arguments scientifiques qui démontrent de manière irréfutable l'existence de l'évolution et de l'origine commune du vivant :
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-6">
                      
                      {/* 1. Argument Paléontologique (les fossiles) */}
                      <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                          <h4 className="font-bold text-amber-300 text-sm">1. Les arguments paléontologiques (Fossiles)</h4>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          La découverte de fossiles permet de retracer l'apparition chronologique des caractères anatomiques au cours des temps géologiques. Certains fossiles sont appelés <strong className="text-white">formes de transition</strong> car ils présentent un mélange de caractères d'un groupe ancestral et d'un groupe plus récent (ex: l'Archaeopteryx, qui possède des plumes d'oiseau moderne avec une longue queue osseuse et des dents de reptile).
                        </p>
                      </div>

                      {/* 2. Argument Biogéographique */}
                      <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                          <h4 className="font-bold text-indigo-300 text-sm">2. Les arguments biogéographiques</h4>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          La répartition géographique des êtres vivants montre que des îles isolées de longue date abritent des espèces uniques au monde (espèces endémiques). Ces espèces ressemblent fortement à celles des continents voisins, mais se sont diversifiées pour s'adapter à leurs écosystèmes spécifiques (ex : les célèbres pinsons observés par Darwin sur l'archipel des Galápagos).
                        </p>
                      </div>

                      {/* 3. Argument Anatomique (Homologie vs Analogie) */}
                      <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2 md:col-span-2">
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                          <h4 className="font-bold text-teal-300 text-sm">3. Les arguments anatomiques (Homologie vs Analogie)</h4>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          L'anatomie comparée met en évidence deux types d'organes fondamentaux :
                        </p>
                        <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4 mt-2">
                          <li>
                            <strong className="text-white">Les structures homologues :</strong> Organes qui possèdent le même plan d'organisation osseuse et musculaire hérité d'un ancêtre commun récent, bien qu'ils réalisent des fonctions différentes (ex : l'aile d'une chauve-souris, la nageoire d'un dauphin et le bras humain). Cela témoigne d'une <span className="text-emerald-400 font-bold">évolution divergente</span>.
                          </li>
                          <li>
                            <strong className="text-white">Les structures analogues :</strong> Organes qui réalisent une fonction semblable mais proviennent de structures anatomiques d'origines évolutives totalement différentes (ex : l'aile d'un oiseau et celle d'un insecte). Cela témoigne d'une <span className="text-purple-400 font-bold">évolution convergente</span> (adaptation à des contraintes environnementales identiques).
                          </li>
                        </ul>
                      </div>

                      {/* 4. Argument Embryologique */}
                      <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                          <h4 className="font-bold text-purple-300 text-sm">4. Les arguments embryologiques</h4>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Aux premiers stades de leur développement, les embryons de différents vertébrés (poissons, oiseaux, mammifères) possèdent des similitudes anatomiques majeures (comme la présence de fentes branchiales ou d'une queue). Cela prouve qu'ils partagent un programme génétique de développement similaire hérité d'un ancêtre commun.
                        </p>
                      </div>

                      {/* 5. Argument de la structure cellulaire commune */}
                      <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                          <h4 className="font-bold text-[#10b981] text-sm">5. L'argument de la structure cellulaire commune</h4>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          L'analyse microscopique révèle que <strong className="text-white">tous les êtres vivants de la planète partagent la même structure cellulaire de base</strong>. Qu'il s'agisse d'une plante, d'un animal ou d'une bactérie, chaque organisme est composé de cellules entourées d'une membrane plasmique identique renfermant un cytoplasme et des organites universels (comme les ribosomes). Cette identité structurelle fondamentale constitue un argument irréfutable en faveur d'un ancêtre commun original.
                        </p>
                      </div>

                      {/* 6. Argument Moléculaire et Biochimique */}
                      <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2 md:col-span-2">
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                          <h4 className="font-bold text-pink-300 text-sm">6. Les arguments biochimiques et moléculaires</h4>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Tous les êtres vivants de la Terre utilisent les mêmes molécules universelles de base (l'ADN et les protéines). En comparant précisément les séquences d'acides aminés de protéines communes (comme l'hémoglobine), on constate que moins il y a de différences entre les séquences de deux espèces, plus leur relation de parenté est étroite et récente.
                        </p>
                      </div>

                    </div>

                    {/* CTA d'entraînement de fin de chapitre */}
                    <div className="pt-4 flex justify-end">
                      <button 
                        onClick={() => setActiveTab('quiz')}
                        className="flex items-center gap-2 px-6 py-3 bg-[#10b981] hover:bg-[#059669] text-slate-950 font-bold rounded-xl shadow-lg transition-all"
                      >
                        Tester mes connaissances (Quiz)
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* CHAPITRE 3 : Phylogénie et hominisation (Pleine Largeur) */}
                {activeChapter === 3 && (
                  <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-xl space-y-6 animate-fade-in">
                    
                    {/* SECTION 1 : Comment lire un arbre phylogénétique */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 bg-pink-500/15 text-pink-400 text-xs font-bold px-3 py-1 rounded-full border border-pink-500/20">
                          🌳 RECONSTRUCTION DES LIENS DE PARENTÉ
                        </span>
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">1. Comment lire un arbre phylogénétique ?</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Un arbre phylogénétique est une représentation graphique qui traduit l'histoire évolutive et les liens de parenté entre différents groupes d'êtres vivants. Voici les règles de base du cours pour le décoder :
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-1.5">
                          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                            <GitFork className="w-4 h-4" />
                            <span>Les nœuds et ancêtres communs</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Chaque embranchement ou <strong className="text-white">nœud</strong> de l'arbre représente le point de divergence de deux branches. Ce point matérialise l'existence d'un <strong className="text-white">ancêtre commun récent hypothétique</strong>. Il n'est jamais représenté par un fossile réel que nous avons découvert, mais par un profil biologique déduit.
                          </p>
                        </div>

                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-1.5">
                          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                            <Sparkles className="w-4 h-4" />
                            <span>Les innovations (Caractères dérivés)</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Les embranchements se font par l'acquisition de nouveautés évolutives ou <strong className="text-white">caractères dérivés</strong>. Les espèces situées au-dessus du point d'apparition de ce caractère le partagent à l'état dérivé, tandis que celles situées en dessous le possèdent à l'état d'origine, appelé <strong className="text-white">caractère ancestral</strong>.
                          </p>
                        </div>

                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-1.5">
                          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                            <Calendar className="w-4 h-4" />
                            <span>Le sens du temps</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Le temps s'écoule toujours de la base de l'arbre (le passé lointain) vers les extrémités des branches (le présent ou les périodes plus récentes). Plus deux espèces partagent un ancêtre commun proche du sommet, plus elles ont divergé récemment et plus leurs liens de parenté sont étroits.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION 2 : Critères de bipédie */}
                    <div className="border-t border-white/10 pt-6 space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 bg-teal-500/15 text-teal-400 text-xs font-bold px-3 py-1 rounded-full border border-teal-500/20">
                          👣 SIGNATURE ANATOMIQUE DE LA BIPÉDIE
                        </span>
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">2. Les 4 critères squelettiques de la bipédie franche</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        L'adaptation anatomique d'un fossile à la marche debout permanente se certifie à l'aide de quatre modifications majeures du squelette :
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="p-4 bg-slate-900/60 border border-white/5 rounded-xl text-center space-y-1">
                          <span className="text-xl font-sans font-semibold">💀</span>
                          <h4 className="text-xs font-bold text-teal-300 uppercase">Le trou occipital</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">Parfaitement centré sous la base du crâne pour placer la tête d'aplomb sur la colonne.</p>
                        </div>
                        <div className="p-4 bg-slate-900/60 border border-white/5 rounded-xl text-center space-y-1">
                          <span className="text-xl font-sans font-semibold">🩻</span>
                          <h4 className="text-xs font-bold text-teal-300 uppercase">Le bassin</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">Court, large et évasé en cuvette pour soutenir les organes verticaux.</p>
                        </div>
                        <div className="p-4 bg-slate-900/60 border border-white/5 rounded-xl text-center space-y-1">
                          <span className="text-xl font-sans font-semibold">🦴</span>
                          <h4 className="text-xs font-bold text-teal-300 uppercase">Le fémur oblique</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">Incliné vers l'intérieur pour ramener l'articulation du genou sous le centre de gravité.</p>
                        </div>
                        <div className="p-4 bg-slate-900/60 border border-white/5 rounded-xl text-center space-y-1">
                          <span className="text-xl font-sans font-semibold">🐍</span>
                          <h4 className="text-xs font-bold text-teal-300 uppercase">La colonne en S</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">Présente 4 courbures successives pour amortir les pas pendant la locomotion bipède.</p>
                        </div>
                      </div>
                    </div>

                    {/* SECTION 3 : Galerie des représentants de la lignée humaine */}
                    <div className="border-t border-white/10 pt-6 space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 bg-amber-500/15 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20">
                          🦴 CHRONOLOGIE DES FOSSILES
                        </span>
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">3. Les vivants de notre histoire : la lignée humaine buissonnante</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Notre lignée ne s'est pas développée en ligne droite. C'est un <strong className="text-white">buisson complexe</strong> avec de nombreuses branches. Plusieurs espèces d'hominidés ont vécu et évolué en même temps sur Terre. Voici les acteurs majeurs abordés dans le cours :
                      </p>

                      <div className="space-y-4 pt-2">
                        
                        {/* 1. Sahelanthropus tchadensis (Toumaï) */}
                        <div className="p-5 bg-white/[0.02] border border-white/10 rounded-xl space-y-2 group hover:border-amber-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <h4 className="font-bold text-amber-300 text-base">Sahelanthropus tchadensis (Toumaï)</h4>
                            <span className="text-xs bg-amber-500/15 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-semibold">Il y a environ 7 Ma (millions d'années)</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            C'est l'un des plus anciens hominidés connus après la divergence avec la lignée des chimpanzés. Découvert au Tchad, il présente un petit volume cérébral (~350 cm³) similaire aux singes, mais possède des canines réduites et surtout un trou occipital incliné vers l'avant, indiquant une aptitude à la station debout occasionnelle.
                          </p>
                        </div>

                        {/* 2. Australopithecus afarensis (Les Australopithèques) */}
                        <div className="p-5 bg-white/[0.02] border border-white/10 rounded-xl space-y-2 group hover:border-amber-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <h4 className="font-bold text-amber-300 text-base">Australopithèques (Exemple : Lucy)</h4>
                            <span className="text-xs bg-amber-500/15 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-semibold">De -4 Ma à -2 Ma</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Célèbres hominidés d'Afrique de l'Est. Ils pratiquérent une <strong className="text-white">bipédie plus affirmée</strong> (bassin plus court que le singe), mais conservaient des aptitudes à grimper aux arbres (arboricolie). Leur capacité crânienne restait faible (~400 à 500 cm³) and leur face était fortement projetée vers l'avant (prognathisme).
                          </p>
                        </div>

                        {/* 3. Homo habilis */}
                        <div className="p-5 bg-white/[0.02] border border-white/10 rounded-xl space-y-2 group hover:border-amber-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <h4 className="font-bold text-amber-300 text-base">Homo habilis (Le premier artisan)</h4>
                            <span className="text-xs bg-amber-500/15 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-semibold">De -2,5 Ma à -1,6 Ma</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Premier représentant officiel du genre <strong className="text-white">Homo</strong>. Son cerveau grandit (~600 à 700 cm³) et sa face se verticalise légèrement. Il est contemporain de certains Australopithèques. Il doit son nom à son habileté à fabriquer de manière systématique les premiers outils en pierre taillée grossièrement (galets aménagés).
                          </p>
                        </div>

                        {/* 4. Homo erectus */}
                        <div className="p-5 bg-white/[0.02] border border-white/10 rounded-xl space-y-2 group hover:border-amber-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <h4 className="font-bold text-amber-300 text-base">Homo erectus (Le grand voyageur)</h4>
                            <span className="text-xs bg-amber-500/15 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-semibold">De -1,9 Ma à -140 000 ans</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Doté d'une anatomie de marcheur debout parfait, il quitte l'Afrique pour coloniser l'Europe et l'Asie. Son volume crânien augmente significativement (~900 à 1100 cm³). Il perfectionne la taille de la pierre (bifaces symétriques), organise des campements de chasse et réalise une prouesse technique essentielle : la <strong className="text-white">maîtrise du feu</strong>.
                          </p>
                        </div>

                        {/* 5. Homo neanderthalensis */}
                        <div className="p-5 bg-[#f95738]/5 border border-[#f95738]/20 rounded-xl space-y-2 group hover:border-[#f95738]/40 transition-all duration-300">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-[#f95738] text-base">Homo neanderthalensis</h4>
                              <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-md font-bold">Branche aveugle</span>
                            </div>
                            <span className="text-xs bg-[#f95738]/15 border border-[#f95738]/20 text-[#f95738] px-2 py-0.5 rounded-full font-semibold">De -300 000 à -30 000 ans</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            <strong className="text-rose-400">Attention, l'Homme de Néandertal n'est pas l'un de nos ancêtres directs !</strong> Il représente un <strong className="text-[#f95738]">rameau éteint (branche aveugle)</strong> de notre évolution. Parfaitement adapté au froid d'Europe et du Proche-Orient, il a coexisté avec nos ancêtres Homo sapiens avant de s'éteindre définitivement. Il enterrait déjà ses morts, soignait ses blessés et maîtrisait des techniques d'outillage très avancées.
                          </p>
                        </div>

                        {/* 6. Homo sapiens (L'homme moderne) */}
                        <div className="p-5 bg-white/[0.02] border border-white/10 rounded-xl space-y-2 group hover:border-amber-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <h4 className="font-bold text-emerald-400 text-base">Homo sapiens (Nous-mêmes)</h4>
                            <span className="text-xs bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">De -300 000 ans à aujourd'hui</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Caractérisé par une face plate et verticale (orthognathisme), un menton saillant et un crâne rond à grand front vertical avec un volume cérébral moyen de ~1400 cm³. Sapiens développe un art symbolique très riche (peintures rupestres, sculptures). Il y a environ 10 000 ans (Révolution Néolithique), il domestique les plantes et les animaux, crée l'agriculture et passe d'un mode de vie nomade à la <strong className="text-emerald-300">sédentarisation</strong>.
                          </p>
                        </div>

                      </div>
                    </div>

                    {/* CTA d'entraînement de fin de chapitre */}
                    <div className="pt-4 flex justify-end">
                      <button 
                        onClick={() => setActiveTab('quiz')}
                        className="flex items-center gap-2 px-6 py-3 bg-[#10b981] hover:bg-[#059669] text-slate-950 font-bold rounded-xl shadow-lg transition-all"
                      >
                        Tester mes connaissances (Quiz)
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* COLONNE DE DROITE : S'affiche UNIQUEMENT au Ch. 1 (Origines de la vie & Théories évolutives) */}
              {activeChapter === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-xl space-y-4">
                    <h4 className="text-sm font-bold tracking-wider text-white uppercase border-b border-white/10 pb-3 flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      RÉCAPITULATIF THÉORIQUE
                    </h4>
                    
                    {/* Les théories de l'évolution rédigées avec les mots exacts du cours */}
                    <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-white/5">
                      <h5 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                        🔬 Les Théories de l'Évolution
                      </h5>
                      
                      <div className="space-y-3.5 text-xs text-slate-300">
                        <div>
                          <strong className="text-white block mb-0.5">1. Le Fixisme & le Créationnisme :</strong>
                          <p className="leading-relaxed text-slate-400 text-[11px]">
                            Porté par <strong className="text-white">Linné</strong> et <strong className="text-white">Cuvier</strong>. Cette théorie affirme que les espèces vivantes ont été créées par un acte divin unique et sont immuables (elles ne changent jamais). Cuvier explique la présence de fossiles disparus par le <strong className="text-white">Catastrophisme</strong> : des catastrophes naturelles successives éliminent la faune locale, suivie de nouvelles vagues de création divine.
                          </p>
                        </div>

                        <div>
                          <strong className="text-orange-400 block mb-0.5">2. Le Transformisme de Lamarck (1809) :</strong>
                          <p className="leading-relaxed text-slate-400 text-[11px]">
                            La première théorie évolutive cohérente. Lamarck avance que les espèces se transforment pour s'adapter à leur environnement selon deux lois clés :
                          </p>
                          <ul className="list-disc pl-4 mt-1 space-y-1 text-[11px] text-slate-400">
                            <li><strong className="text-slate-300">Loi de l'usage et du non-usage :</strong> les organes fréquemment utilisés se développent et se fortifient, alors que ceux inutilisés s'atrophient et finissent par disparaître.</li>
                            <li><strong className="text-slate-300">L'hérédité des caractères acquis :</strong> les modifications corporelles acquises par un individu au cours de sa vie se transmettent directement à ses descendants (ex: le long cou de la girafe). <em className="text-rose-400 font-medium">Cette héritédité est fausse car l'ADN des gamètes n'est pas altéré par les changements corporels d'une vie.</em></li>
                          </ul>
                        </div>

                        <div>
                          <strong className="text-emerald-400 block mb-0.5">3. Le Darwinisme de Charles Darwin (1859) :</strong>
                          <p className="leading-relaxed text-slate-400 text-[11px]">
                            Charles Darwin propose que l'évolution résulte du mécanisme de la <strong className="text-emerald-300">sélection naturelle</strong> agissant sur des variations préexistantes. Les espèces évoluent graduellement à partir d'un ancêtre commun avec modifications successives. L'environnement opère un tri naturel et aveugle en favorisant les porteurs de caractères avantageux.
                          </p>
                        </div>

                        <div>
                          <strong className="text-blue-400 block mb-0.5">4. Le Néodarwinisme (Théorie Synthétique) :</strong>
                          <p className="leading-relaxed text-slate-400 text-[11px]">
                            C'est la théorie moderne admise. Elle fusionne la sélection naturelle darwinienne avec les lois de la génétique et de la biologie moléculaire. Elle explique que l'évolution est due au changement graduel de la <strong className="text-blue-300">fréquence des allèles</strong> au sein d'une population au fil des générations sous l'action combinée des mutations, de la dérive génétique, du flux génique et de la sélection naturelle.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Les étapes précises de Darwin rédigées avec le vocabulaire du cours */}
                    <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-4 space-y-3">
                      <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Heart className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                        Les 5 étapes de l'évolution de Darwin :
                      </h5>
                      
                      <ol className="text-xs text-slate-300 space-y-3 list-decimal list-inside leading-relaxed">
                        <li className="text-[11px] text-slate-400 pl-1">
                          <strong className="text-emerald-300 block ml-4">1. Le Surnombre (Surproduction) :</strong>
                          <p className="ml-4 mt-0.5">Toutes les populations d'une espèce engendrent plus de descendants que le milieu n'offre de ressources disponibles (nourriture, abris), créant un excédent démographique permanent.</p>
                        </li>
                        <li className="text-[11px] text-slate-400 pl-1">
                          <strong className="text-emerald-300 block ml-4">2. La Variabilité individuelle :</strong>
                          <p className="ml-4 mt-0.5">Au sein d'une population, les individus présentent de légères différences héréditaires (anatomiques, comportementales ou physiologiques) apparaissant au hasard.</p>
                        </li>
                        <li className="text-[11px] text-slate-400 pl-1">
                          <strong className="text-emerald-300 block ml-4">3. La Lutte pour la vie (Compétition) :</strong>
                          <p className="ml-4 mt-0.5">En raison des ressources limitées du milieu, les individus entrent en compétition les uns avec les autres pour assurer leur propre survie et accéder à la reproduction.</p>
                        </li>
                        <li className="text-[11px] text-slate-400 pl-1">
                          <strong className="text-emerald-300 block ml-4">4. La Sélection Naturelle :</strong>
                          <p className="ml-4 mt-0.5">L'environnement trie les individus. Ceux qui portent par hasard des variations adaptées au milieu survivent préférentiellement et engendrent plus de descendants fertiles.</p>
                        </li>
                        <li className="text-[11px] text-slate-400 pl-1">
                          <strong className="text-emerald-300 block ml-4">5. La Transmission & Adaptation :</strong>
                          <p className="ml-4 mt-0.5">Au fil des générations successives, les caractères avantageux se propagent et s'accumulent au sein de la population, menant lentement à l'adaptation de l'espèce ou à la spéciation.</p>
                        </li>
                      </ol>
                    </div>
                  </div>

                  {/* Bouton rapide d'appel à l'entraînement */}
                  <button
                    onClick={() => setActiveTab('quiz')}
                    className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 hover:from-emerald-500/20 hover:to-indigo-500/20 border border-white/10 hover:border-emerald-500/30 rounded-2xl transition-all duration-300 group"
                  >
                    <div className="text-left">
                      <p className="text-xs font-bold uppercase text-emerald-400">Prêt pour l'entraînement ?</p>
                      <p className="text-xs text-slate-400">Lance le QCM d'entraînement</p>
                    </div>
                    <ChevronRight className="text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all w-5 h-5" />
                  </button>
                </div>
              )}

            </div>

          </div>
        ) : (
          /* SECTION QCM D'ENTRAÎNEMENT - REFAITE ENTIÈREMENT AVEC DESIGN PREMIUM SOMBRE ET 100% DE QUESTIONS CONFORMES */
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            {!quizMode ? (
              /* ÉCRAN DE SÉLECTION DU MODE */
              <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl text-center space-y-6">
                <div className="inline-flex p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <Award className="w-12 h-12 text-[#10b981]" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">QCM d'Évaluation de l'UAA5</h3>
                  <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
                    Prépare-toi au mieux pour ton épreuve de biologie ! Notre système intègre désormais un catalogue de questions théoriques et pratiques rigoureusement conformes à tes fiches de cours, excluant tout hors-programme.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto pt-4">
                  <button
                    onClick={() => startQuiz('quick')}
                    className="flex flex-col items-center gap-2 p-5 bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-white/10 hover:border-indigo-500/40 rounded-xl transition-all hover:scale-[1.02] text-center"
                  >
                    <Sparkles className="w-6 h-6 text-indigo-400" />
                    <span className="font-bold text-sm text-white">Entraînement Rapide (10 Q)</span>
                    <span className="text-[11px] text-slate-400">10 questions d'évaluation piochées au hasard.</span>
                  </button>

                  <button
                    onClick={() => startQuiz('marathon')}
                    className="flex flex-col items-center gap-2 p-5 bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-white/10 hover:border-emerald-500/40 rounded-xl transition-all hover:scale-[1.02] text-center"
                  >
                    <Dna className="w-6 h-6 text-[#10b981]" />
                    <span className="font-bold text-sm text-white">Marathon de l'Évolution (100 Q)</span>
                    <span className="text-[11px] text-slate-400">Relève le défi et réponds aux 100 questions de pure théorie et d'analyse de ton cours d'affilée !</span>
                  </button>
                </div>
              </div>
            ) : !quizComplete ? (
              /* ENTRAÎNEMENT EN COURS */
              <div className={needsTreeDoc ? "grid grid-cols-1 lg:grid-cols-3 gap-6" : "max-w-2xl mx-auto space-y-6"}>
                
                {/* COLONNE GAUCHE : Question & Options (Prend 2/3 si besoins d'arbre, sinon centré) */}
                <div className={needsTreeDoc ? "lg:col-span-2 space-y-6" : "space-y-6"}>
                  {/* Barre d'état */}
                  <div className="flex justify-between items-center bg-[#0e1626]/90 border border-white/10 px-4 py-3 rounded-xl backdrop-blur-md">
                    <span className="text-slate-400 text-xs sm:text-sm font-medium">
                      Question <span className="text-[#10b981] font-bold">{currentQuestion + 1}</span> sur {questionsList.length}
                    </span>
                    <span className="text-slate-300 text-xs sm:text-sm font-semibold bg-white/5 px-3 py-1 rounded-lg border border-white/10">
                      Score : <span className="text-emerald-400 font-bold">{score} pts</span>
                    </span>
                  </div>

                  {/* Carte de Question */}
                  <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-xl relative space-y-6">
                    <div>
                      <span className="inline-flex items-center gap-1 bg-indigo-500/15 text-indigo-400 text-xs font-bold px-3 py-1 rounded-full border border-indigo-500/20 mb-3 animate-pulse">
                        📚 BIOLOGIE ÉVALUATION (Q.{questionsList[currentQuestion].id})
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-relaxed">
                        {questionsList[currentQuestion].question}
                      </h3>
                    </div>

                    {/* Choix des Réponses (Boutons interactifs) */}
                    <div className="space-y-3">
                      {questionsList[currentQuestion].options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === questionsList[currentQuestion].correctAnswer;
                        
                        let btnStyle = "border-white/10 bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/20";
                        
                        if (showFeedback) {
                          if (isCorrect) {
                            btnStyle = "border-emerald-500/50 bg-emerald-500/10 text-emerald-300";
                          } else if (isSelected) {
                            btnStyle = "border-rose-500/50 bg-rose-500/10 text-rose-300";
                          } else {
                            btnStyle = "border-white/5 opacity-40 bg-transparent";
                          }
                        }

                        return (
                          <button
                            key={index}
                            disabled={showFeedback}
                            onClick={() => handleAnswerSelect(index)}
                            className={`w-full flex items-center justify-between p-4 rounded-xl border text-left text-sm font-medium transition-all duration-200 ${btnStyle}`}
                          >
                            <span>{option}</span>
                            {showFeedback && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 ml-2" />}
                            {showFeedback && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Option : Passer la question */}
                    {!showFeedback && (
                      <button
                        onClick={handleSkipQuestion}
                        className="w-full flex items-center justify-center gap-1.5 py-3 px-4 bg-slate-900/60 hover:bg-slate-900 text-slate-400 hover:text-white border border-white/5 hover:border-white/10 rounded-xl transition-all text-sm font-medium"
                      >
                        Passer la question
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}

                    {/* Zone de Correction explicative */}
                    {showFeedback && (
                      <div className="p-4 rounded-xl border border-white/5 bg-[#070b13]/80 backdrop-blur space-y-2 animate-fade-in">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#10b981] flex items-center gap-1">
                          <Heart className="w-3 h-3 text-[#10b981] fill-[#10b981]" />
                          {selectedAnswer === 'skipped' ? "Question passée - Voici la correction :" : "Correction & Explication :"}
                        </p>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {questionsList[currentQuestion].explanation}
                        </p>
                      </div>
                    )}

                    {/* Bouton Suivant / Résultats */}
                    {showFeedback && (
                      <button
                        onClick={handleNextQuestion}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#10b981] text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01]"
                      >
                        {currentQuestion < questionsList.length - 1 ? (
                          <>
                            Question Suivante
                            <ArrowRight className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            Voir les Résultats
                            <Award className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* COLONNE DROITE : Arbre Phylogénétique Interactif SVG (S'affiche UNIQUEMENT si la question requiert l'arbre) */}
                {needsTreeDoc && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-5 backdrop-blur-xl shadow-xl space-y-4">
                      <h4 className="text-xs font-bold tracking-wider text-white uppercase border-b border-white/10 pb-3 flex items-center gap-1.5">
                        <GitFork className="w-4 h-4 text-emerald-400" />
                        DOCUMENT DE RÉFÉRENCE DU COURS
                      </h4>
                      
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Sers-toi de cet arbre du cours pour répondre aux questions d'analyse phylogénétique :
                      </p>

                      {/* Arbre Phylogénétique interactif dessiné en SVG pur */}
                      <div className="bg-slate-950/80 p-3 rounded-xl border border-white/5 flex justify-center items-center">
                        <svg viewBox="0 0 320 480" className="w-full h-auto max-w-[280px]">
                          {/* Grille temporelle */}
                          <line x1="20" y1="40" x2="20" y2="440" stroke="#334155" strokeWidth="1" strokeDasharray="2,4" />
                          <text x="25" y="50" fill="#64748b" fontSize="8" fontWeight="bold">Présent (0 Ma)</text>
                          <text x="25" y="440" fill="#64748b" fontSize="8" fontWeight="bold">Passé (-7 Ma)</text>
                          <path d="M 20 440 L 17 435 M 20 440 L 23 435" stroke="#64748b" strokeWidth="1" />

                          {/* Tronc commun de l'évolution */}
                          <path d="M 160 450 Q 160 380 160 340" fill="none" stroke="#475569" strokeWidth="3" />
                          
                          {/* Branche Chimpanzé */}
                          <path d="M 160 380 Q 70 340 50 120" fill="none" stroke="#64748b" strokeWidth="2" />
                          <circle cx="50" cy="120" r="4" fill="#64748b" />
                          <text x="35" y="110" fill="#94a3b8" fontSize="9" fontWeight="bold" textAnchor="middle">Chimpanzé</text>
                          <text x="100" y="320" fill="#f43f5e" fontSize="7" fontWeight="bold" textAnchor="middle">❤️ Vie sociale</text>

                          {/* Nœud 1 : Bipédie occasionnelle */}
                          <circle cx="160" cy="380" r="5" fill="#f59e0b" />
                          <text x="170" y="385" fill="#f59e0b" fontSize="8" fontWeight="bold">Bipédie occasionnelle</text>

                          {/* Branche Toumaï / Sahelanthropus */}
                          <path d="M 160 380 Q 230 350 240 280" fill="none" stroke="#64748b" strokeWidth="2" />
                          <circle cx="240" cy="280" r="4" fill="#64748b" />
                          <text x="245" y="275" fill="#94a3b8" fontSize="8" fontWeight="bold">Toumaï (-7 Ma)</text>

                          {/* Nœud 2 : Bipédie franche */}
                          <path d="M 160 340 Q 160 260 170 200" fill="none" stroke="#475569" strokeWidth="3" />
                          <circle cx="160" cy="340" r="5" fill="#10b981" />
                          <text x="60" y="350" fill="#10b981" fontSize="8" fontWeight="bold">Bipédie franche / squelette</text>

                          {/* Branche Australopithèque (Lucy) */}
                          <path d="M 160 340 Q 110 260 100 220" fill="none" stroke="#64748b" strokeWidth="2" />
                          <circle cx="100" cy="220" r="4" fill="#64748b" />
                          <text x="75" y="210" fill="#94a3b8" fontSize="8" fontWeight="bold">Australopithèque (-4 Ma)</text>

                          {/* Nœud 3 : Outils */}
                          <circle cx="160" cy="260" r="5" fill="#3b82f6" />
                          <text x="172" y="263" fill="#3b82f6" fontSize="8" fontWeight="bold">Outils</text>

                          {/* Branche Homo habilis */}
                          <path d="M 160 260 Q 130 200 120 160" fill="none" stroke="#64748b" strokeWidth="2" />
                          <circle cx="120" cy="160" r="4" fill="#64748b" />
                          <text x="110" y="150" fill="#94a3b8" fontSize="8" fontWeight="bold">Homo habilis</text>

                          {/* Nœud 4 : Données moléculaires & Cerveau élevé */}
                          <path d="M 160 260 Q 180 180 190 120" fill="none" stroke="#475569" strokeWidth="3" />
                          <circle cx="165" cy="210" r="5" fill="#ec4899" />
                          <text x="175" y="213" fill="#ec4899" fontSize="7" fontWeight="bold">Données mol. / Cerveau</text>

                          {/* Branche Homo erectus */}
                          <path d="M 165 210 Q 145 150 140 120" fill="none" stroke="#64748b" strokeWidth="2" />
                          <circle cx="140" cy="120" r="4" fill="#64748b" />
                          <text x="135" y="110" fill="#94a3b8" fontSize="8" fontWeight="bold">Homo erectus</text>
                          <text x="115" y="130" fill="#f43f5e" fontSize="7" fontWeight="bold">❤️ Feu</text>

                          {/* Nœud 5 : Réduction de la face */}
                          <circle cx="175" cy="150" r="5" fill="#a855f7" />
                          <text x="185" y="153" fill="#a855f7" fontSize="8" fontWeight="bold">Réduction face</text>

                          {/* Branche Aveugle Néandertal */}
                          <path d="M 175 150 Q 220 110 220 70" fill="none" stroke="#f95738" strokeWidth="2" strokeDasharray="3,2" />
                          <circle cx="220" cy="70" r="4" fill="#f95738" />
                          <text x="225" y="65" fill="#f95738" fontSize="8" fontWeight="bold">Néandertal</text>
                          <text x="225" y="80" fill="#94a3b8" fontSize="7" fontStyle="italic">(Éteint)</text>
                          <text x="215" y="100" fill="#f43f5e" fontSize="7" fontWeight="bold">❤️ Culte morts</text>

                          {/* Branche Sapiens */}
                          <path d="M 175 150 Q 170 90 170 50" fill="none" stroke="#10b981" strokeWidth="3" />
                          <circle cx="170" cy="50" r="5" fill="#10b981" />
                          <text x="170" y="38" fill="#10b981" fontSize="9" fontWeight="bold" textAnchor="middle">Homo sapiens</text>
                          <text x="155" y="70" fill="#f43f5e" fontSize="7" fontWeight="bold">❤️ Art / Peinture</text>
                        </svg>
                      </div>

                      <div className="text-[10px] text-slate-500 italic text-center">
                        Consulte les innovations évolutives représentées par un petit cœur rouge (❤️) pour répondre correctement.
                      </div>
                    </div>
                  </div>
                )}

              </div>
            ) : (
              /* ÉCRAN DE RÉSULTATS */
              <div className="bg-[#0e1626]/90 border border-white/10 rounded-2xl p-8 backdrop-blur-xl text-center space-y-6 max-w-2xl mx-auto">
                <div className="inline-flex p-4 bg-[#10b981]/10 border border-[#10b981]/20 rounded-full animate-bounce">
                  <Award className="w-12 h-12 text-[#10b981]" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-bold">Évaluation de Biologie Terminée ! 🧬🌳</h3>
                  <p className="text-slate-400 text-sm sm:text-base">
                    Félicitations pour avoir finalisé ce module d'entraînement sur l'évolution en mode{' '}
                    <span className="text-emerald-400 font-bold">{quizMode === 'quick' ? 'Entraînement Rapide' : 'Marathon de l\'Évolution'}</span>.
                  </p>
                </div>

                <div className="py-4">
                  <div className="inline-block px-8 py-4 bg-slate-900/80 rounded-2xl border border-white/5">
                    <span className="text-4xl sm:text-5xl font-black text-emerald-400">
                      {score}
                    </span>
                    <span className="text-xl font-bold text-slate-400">
                      {" "}/ {questionsList.length} pts
                    </span>
                  </div>
                </div>

                <p className="text-slate-300 text-sm italic max-w-md mx-auto">
                  {score === questionsList.length 
                    ? "Parfait ! Tu as assimilé les notions de biologie de l'UAA5 avec excellence ! Tu es un véritable génie de l'évolution ! 🦖🧪" 
                    : "Bel effort ! Relis les chapitres de la partie théorique et réessaie pour décrocher le score de réussite maximal ! 🧬"}
                </p>

                <div className="pt-4 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <button
                    onClick={() => {
                      resetQuiz();
                      setActiveTab('theory');
                    }}
                    className="flex-1 px-6 py-3.5 bg-slate-900 hover:bg-slate-900 text-white font-semibold rounded-xl border border-white/10 transition-all text-sm"
                  >
                    Retour à la théorie
                  </button>
                  <button
                    onClick={resetQuiz}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#10b981] text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Changer de mode
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 text-center text-xs text-slate-500">
          <p>© 2026 L'Évolution expliquée aux loulous (UAA5 - Biologie). Conçu pour réussir avec brio.</p>
        </div>
      </footer>
    </div>
  );
}