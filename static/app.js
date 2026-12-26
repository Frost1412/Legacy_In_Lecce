(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "lm_theme",
    fontSize: "lm_font_size",
    hideNotes: "lm_hide_notes",
    timerMinutes: "lm_timer_minutes",
  };

  const RENAISSANCE_PAINTINGS = [
    {
      title: "Scuola di Atene",
      artist: "Raffaello Sanzio · 1509–1511",
      image: "/api/painting/school-of-athens",
      source: "https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
    },
    {
      title: "La Nascita di Venere",
      artist: "Sandro Botticelli · c. 1485",
      image: "/api/painting/birth-of-venus",
      source: "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
    },
    {
      title: "La Creazione di Adamo",
      artist: "Michelangelo Buonarroti · c. 1511",
      image: "/api/painting/creation-of-adam",
      source: "https://commons.wikimedia.org/wiki/File:Michelangelo_-_Creation_of_Adam_(cropped).jpg",
    },
    {
      title: "L'Ultima Cena (The Last Supper)",
      artist: "Leonardo da Vinci · c. 1495–1498",
      image: "/api/painting/last-supper",
      source: "https://commons.wikimedia.org/wiki/File:The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg",
    },
    {
      title: "La Primavera",
      artist: "Sandro Botticelli · c. 1482",
      image: "/api/painting/primavera",
      source: "https://commons.wikimedia.org/wiki/File:Botticelli-primavera.jpg",
    },
    {
      title: "Le Nozze di Cana (The Wedding at Cana)",
      artist: "Paolo Veronese · 1563",
      image: "/api/painting/wedding-at-cana",
      source: "https://en.wikipedia.org/wiki/The_Wedding_at_Cana",
    },
    {
      title: "Amor Sacro e Amor Profano",
      artist: "Tiziano Vecellio (Titian) · c. 1514",
      image: "/api/painting/sacred-profane-love",
      source: "https://en.wikipedia.org/wiki/Sacred_and_Profane_Love",
    },
    {
      title: "The Ambassadors",
      artist: "Hans Holbein the Younger · 1533",
      image: "/api/painting/the-ambassadors",
      source: "https://en.wikipedia.org/wiki/The_Ambassadors_(Holbein)",
    },
    {
      title: "The Hunters in the Snow",
      artist: "Pieter Bruegel the Elder · 1565",
      image: "/api/painting/hunters-in-the-snow",
      source: "https://en.wikipedia.org/wiki/The_Hunters_in_the_Snow",
    },
    {
      title: "La Tempesta (The Tempest)",
      artist: "Giorgione · c. 1506–1508",
      image: "/api/painting/the-tempest",
      source: "https://en.wikipedia.org/wiki/The_Tempest_(Giorgione)",
    },
  ];

  const RENAISSANCE_QUOTES = [
    {
      original: "Painting is poetry which is seen and not heard; poetry is painting which is heard but not seen.",
      translation: "Hội họa là thơ được nhìn thấy mà không nghe thấy; thơ là tranh được nghe thấy mà không nhìn thấy.",
      author: "Leonardo da Vinci",
      initials: "LV",
      role: "High Renaissance Polymath · 1452–1519",
      era: "FLORENCE · HIGH RENAISSANCE",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Francesco_Melzi_-_Portrait_of_Leonardo_%28colour_correction%29.png/250px-Francesco_Melzi_-_Portrait_of_Leonardo_%28colour_correction%29.png",
      imageSource: "https://commons.wikimedia.org/wiki/File:Francesco_Melzi_-_Portrait_of_Leonardo_(colour_correction).png",
      authorSource: "https://en.wikipedia.org/wiki/Leonardo_da_Vinci",
      quoteSource: "https://en.wikiquote.org/wiki/Leonardo_da_Vinci",
      quoteSourceLabel: "Trích dẫn · Wikiquote",
    },
    {
      original: "Ognuno vede quel che tu pari; pochi sentono quel che tu sei.",
      translation: "Ai cũng thấy dáng vẻ bên ngoài của ngươi; ít ai cảm nhận con người thật của ngươi.",
      author: "Niccolò Machiavelli",
      initials: "NM",
      role: "Florentine Philosopher & Statesman · 1469–1527",
      era: "IL PRINCIPE · CAPITOLO XVIII",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Portrait_of_Niccol%C3%B2_Machiavelli_by_Santi_di_Tito.jpg/250px-Portrait_of_Niccol%C3%B2_Machiavelli_by_Santi_di_Tito.jpg",
      imageSource: "https://commons.wikimedia.org/wiki/File:Portrait_of_Niccol%C3%B2_Machiavelli_by_Santi_di_Tito.jpg",
      authorSource: "https://en.wikipedia.org/wiki/Niccol%C3%B2_Machiavelli",
      quoteSource: "https://it.wikisource.org/wiki/Il_Principe/Capitolo_XVIII",
      quoteSourceLabel: "Văn bản gốc · Wikisource",
    },
    {
      original: "Fatti non foste a viver come bruti, ma per seguir virtute e canoscenza.",
      translation: "Các ngươi sinh ra không phải để sống như loài vật, mà để theo đuổi đức hạnh và tri thức.",
      author: "Dante Alighieri",
      initials: "DA",
      role: "Il Sommo Poeta · 1265–1321",
      era: "DIVINA COMMEDIA · INFERNO XXVI",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Bargello_-_Kapelle_Fresko_2a.jpg/250px-Bargello_-_Kapelle_Fresko_2a.jpg",
      imageSource: "https://commons.wikimedia.org/wiki/File:Bargello_-_Kapelle_Fresko_2a.jpg",
      authorSource: "https://en.wikipedia.org/wiki/Dante_Alighieri",
      quoteSource: "https://it.wikisource.org/wiki/Divina_Commedia/Inferno/Canto_XXVI",
      quoteSourceLabel: "Văn bản gốc · Wikisource",
    },
    {
      original: "Non est ad astra mollis e terris via.",
      translation: "Từ mặt đất lên tới các vì sao chẳng có con đường nào dễ dàng.",
      author: "Lucius Annaeus Seneca",
      initials: "LS",
      role: "Stoic Philosopher · 4 BC–AD 65",
      era: "HERCULES FURENS · LINE 437",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Licius_Anneus_Seneque_%28BM_1879%2C1213.294%29_%28cropped%29.jpg/250px-Licius_Anneus_Seneque_%28BM_1879%2C1213.294%29_%28cropped%29.jpg",
      imageSource: "https://commons.wikimedia.org/wiki/File:Licius_Anneus_Seneque_(BM_1879,1213.294)_(cropped).jpg",
      authorSource: "https://en.wikipedia.org/wiki/Seneca_the_Younger",
      quoteSource: "https://en.wikiquote.org/wiki/Seneca_the_Younger",
      quoteSourceLabel: "Trích dẫn · Wikiquote",
    },
    {
      original: "Historia vero testis temporum, lux veritatis, vita memoriae, magistra vitae, nuntia vetustatis.",
      translation: "Lịch sử là chứng nhân của thời đại, ánh sáng của chân lý, sức sống của ký ức, người thầy của cuộc đời và sứ giả của quá khứ.",
      author: "Marcus Tullius Cicero",
      initials: "MC",
      role: "Roman Orator & Humanist Ideal · 106–43 BC",
      era: "DE ORATORE · LIBER II",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bust_of_Cicero_%281st-cent._BC%29_-_Palazzo_Nuovo_-_Musei_Capitolini_-_Rome_2016.jpg/250px-Bust_of_Cicero_%281st-cent._BC%29_-_Palazzo_Nuovo_-_Musei_Capitolini_-_Rome_2016.jpg",
      imageSource: "https://commons.wikimedia.org/wiki/File:Bust_of_Cicero_(1st-cent._BC)_-_Palazzo_Nuovo_-_Musei_Capitolini_-_Rome_2016.jpg",
      authorSource: "https://en.wikipedia.org/wiki/Cicero",
      quoteSource: "https://la.wikisource.org/wiki/De_oratore/Liber_II",
      quoteSourceLabel: "Văn bản gốc · Wikisource",
    },
    {
      original: "La filosofia è scritta in questo grandissimo libro che continuamente ci sta aperto innanzi a gli occhi (io dico l'universo)... Egli è scritto in lingua matematica, e i caratteri son triangoli, cerchi, ed altre figure geometriche.",
      translation: "Triết học được viết trong cuốn sách vĩ đại của vũ trụ luôn mở ra trước mắt chúng ta; nó được viết bằng ngôn ngữ toán học với các ký tự là tam giác, đường tròn và những hình hình học.",
      author: "Galileo Galilei",
      initials: "GG",
      role: "Italian Astronomer & Physicist · 1564–1642",
      era: "IL SAGGIATORE · 1623",
      image: "/api/portrait/galileo",
      imageSource: "https://en.wikipedia.org/wiki/Galileo_Galilei",
      authorSource: "https://en.wikipedia.org/wiki/Galileo_Galilei",
      quoteSource: "https://en.wikiquote.org/wiki/Galileo_Galilei",
      quoteSourceLabel: "Trích dẫn · Wikiquote",
    },
    {
      original: "In the country of the blind the one-eyed man is king.",
      translation: "Trong xứ sở của những người mù, kẻ có một mắt làm vua.",
      author: "Desiderius Erasmus",
      initials: "DE",
      role: "Dutch Renaissance Humanist · 1466–1536",
      era: "ADAGIA · NORTHERN RENAISSANCE",
      image: "/api/portrait/erasmus",
      imageSource: "https://en.wikipedia.org/wiki/Erasmus",
      authorSource: "https://en.wikipedia.org/wiki/Erasmus",
      quoteSource: "https://en.wikiquote.org/wiki/Desiderius_Erasmus",
      quoteSourceLabel: "Trích dẫn · Wikiquote",
    },
    {
      original: "I speak the truth, not my fill of it, but as much as I dare speak; and I dare to do so a little more as I grow old.",
      translation: "Tôi nói sự thật, không phải trọn vẹn tất cả, mà nói nhiều nhất trong khả năng dám nói; và càng trưởng thành, tôi càng dám nói thật hơn một chút.",
      author: "Michel de Montaigne",
      initials: "MM",
      role: "French Essayist & Philosopher · 1533–1592",
      era: "ESSAIS · BOOK III",
      image: "/api/portrait/montaigne",
      imageSource: "https://en.wikipedia.org/wiki/Michel_de_Montaigne",
      authorSource: "https://en.wikipedia.org/wiki/Michel_de_Montaigne",
      quoteSource: "https://en.wikiquote.org/wiki/Michel_de_Montaigne",
      quoteSourceLabel: "Trích dẫn · Wikiquote",
    },
    {
      original: "Nam et ipsa scientia potestas est.",
      translation: "Bởi lẽ chính tri thức tự thân nó đã là sức mạnh.",
      author: "Francis Bacon",
      initials: "FB",
      role: "English Philosopher & Statesman · 1561–1626",
      era: "MEDITATIONES SACRÆ · 1597",
      image: "/api/portrait/bacon",
      imageSource: "https://en.wikipedia.org/wiki/Francis_Bacon",
      authorSource: "https://en.wikipedia.org/wiki/Francis_Bacon",
      quoteSource: "https://en.wikiquote.org/wiki/Francis_Bacon",
      quoteSourceLabel: "Trích dẫn · Wikiquote",
    },
    {
      original: "Continued work and application form my soul's nourishment. So soon as I commenced to rest and relax I should cease to live.",
      translation: "Sự lao động và chuyên tâm không ngừng chính là nguồn dưỡng chất của tâm hồn ta. Ngay khoảnh khắc ta buông lơi nghỉ ngơi hoàn toàn, sự sống tinh thần cũng ngừng lại.",
      author: "Francesco Petrarca (Petrarch)",
      initials: "FP",
      role: "Father of Renaissance Humanism · 1304–1374",
      era: "AREZZO · EARLY RENAISSANCE",
      image: "/api/portrait/petrarch",
      imageSource: "https://en.wikipedia.org/wiki/Petrarch",
      authorSource: "https://en.wikipedia.org/wiki/Petrarch",
      quoteSource: "https://en.wikiquote.org/wiki/Petrarch",
      quoteSourceLabel: "Trích dẫn · Wikiquote",
    },
  ];

  const ICONS = {
    eye: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    star: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starFilled: '<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    checkCircle: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    circle: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>',
    calendar: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v16H4z"/><path d="M4 10h16M8 2v5M16 2v5"/></svg>',
    file: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  };

  const state = {
    lessons: [],
    reviewIntervals: [1],
    reviewOutcome: null, // {id, canUndo}: the lesson that was just rescheduled
    reviewHistoryOpen: false,
    calendarDay: "",
    calendarMonth: "",
    tags: [],
    selectedId: null,
    activeTag: "ALL",
    statusFilter: "all", // "all" | "todo" | "pinned"
    searchQuery: "",
    mode: "read", // "read" | "edit" | "create"
    selectedEditTags: [],
    hideNotes: false,
    deleteStep: 0,
    isDirty: false,
    sectionFilter: "all",
    showArchivedSections: false,
    attachmentPreviewUrl: "",
    previewedAttachmentId: "",
    previewedLessonId: "",
    attachmentPreviewRequestId: 0,
    geminiAttachmentIds: [],
    generationController: null,
    fileStudyBusyLessonId: "",
    fileStudyError: "",
    fileStudyErrorLessonId: "",
    fileStudyAttachmentId: "",
    fileStudyQuizSessionId: "",
    hasApiKey: false,
    geminiModel: "gemini-2.5-flash",
    defaultGeminiUrl: "",
    geminiFiles: [],
    chatHistoryByLesson: {},
    timerMinutes: 25,
    timerSeconds: 25 * 60,
    timerRunning: false,
    timerInterval: null,
    timerRunId: "",
    timerEndsAt: 0,
    editing: null,
    draftTimer: 0,
    conflictResolver: null,
    backupFile: null,
    mediaInterval: null,
    mediaPollBusy: false,
    pomodoroSessions: 0,
    lastLessonId: "",
    lastScroll: 0,
    lessonBookmarks: {},
    lessonUpdatePromptResolver: null,
    readingProgressTargets: [],
    readingRailVertical: false,
    readingProgressResizeObserver: null,
    questionAttachment: null,
    materialLibraryCategory: "all",
    materialLibraryType: "all",
    materialLibraryDate: "all",
    materialLibraryQuery: "",
    pendingImportId: null,
    pendingImportMeta: null,
    importContentEdited: false,
  };

  function typesetMath(container) {
    const mathJax = window.MathJax;
    if (!mathJax || typeof mathJax.typesetPromise !== "function") return;
    mathJax.typesetClear([container]);
    mathJax.typesetPromise([container]).catch((error) => {
      console.error("Không thể định dạng công thức toán:", error);
    });
  }

  document.addEventListener("mathjax-ready", () => {
    document.querySelectorAll(".markdown-body, #lesson-quiz-questions, #file-study-questions, #file-study-feedback").forEach(typesetMath);
    requestAnimationFrame(updateLessonReadingProgress);
  });

  // DOM Elements
  const el = {
    sidebar: document.getElementById("sidebar"),
    btnToggleSidebar: document.getElementById("btn-toggle-sidebar"),
    btnNewLesson: document.getElementById("btn-new-lesson"),
    btnNewFileLesson: document.getElementById("btn-new-file-lesson"),
    fileLessonInput: document.getElementById("file-lesson-input"),
    searchInput: document.getElementById("search-input"),
    btnAddSubject: document.getElementById("btn-add-subject"),
    tagFilters: document.getElementById("tag-filters"),
    studyProgress: document.getElementById("study-progress"),
    studyProgressBar: document.getElementById("study-progress-bar"),
    statusTabs: document.querySelectorAll(".status-tab[data-status]"),
    lessonCount: document.getElementById("lesson-count"),
    lessonList: document.getElementById("lesson-list"),

    emptyState: document.getElementById("empty-state"),
    romanticFrameImg: document.getElementById("romantic-frame-img"),
    btnChangeRomanticPhoto: document.getElementById("btn-change-romantic-photo"),
    inputRomanticPhoto: document.getElementById("input-romantic-photo"),
    welcomePaintingImg: document.getElementById("welcome-painting-img"),
    welcomePaintingFallback: document.getElementById("welcome-painting-fallback"),
    paintingTitle: document.getElementById("painting-title"),
    paintingArtist: document.getElementById("painting-artist"),
    paintingSourceLink: document.getElementById("painting-source-link"),
    btnHomeDate: document.getElementById("btn-home-date"),
    homeDue: document.getElementById("home-due"),
    fanDueCount: document.getElementById("fan-due-count"),
    btnHomeDue: document.getElementById("btn-home-due"),
    homeDueCount: document.getElementById("home-due-count"),
    homeDueNote: document.getElementById("home-due-note"),
    readReview: document.getElementById("read-review"),
    reviewNotice: document.getElementById("review-notice"),
    reviewNoticeText: document.getElementById("review-notice-text"),
    reviewGrades: document.getElementById("review-grades"),
    btnReviewQuiz: document.getElementById("btn-review-quiz"),
    btnReviewUndo: document.getElementById("btn-review-undo"),
    btnReviewNext: document.getElementById("btn-review-next"),
    reviewHistory: document.getElementById("review-history"),
    reviewHistoryList: document.getElementById("review-history-list"),
    btnReviewHistoryAll: document.getElementById("btn-review-history-all"),
    btnOpenCalendar: document.getElementById("btn-open-calendar"),
    calendarModal: document.getElementById("calendar-modal"),
    calendarMonth: document.getElementById("calendar-month"),
    calendarGrid: document.getElementById("calendar-grid"),
    calendarDayNumber: document.getElementById("calendar-day-number"),
    calendarDayWeekday: document.getElementById("calendar-day-weekday"),
    calendarDayDistance: document.getElementById("calendar-day-distance"),
    calendarDayBody: document.getElementById("calendar-day-body"),
    calendarStatus: document.getElementById("calendar-status"),
    btnCalendarPrevious: document.getElementById("btn-calendar-previous"),
    btnCalendarNext: document.getElementById("btn-calendar-next"),
    btnCalendarToday: document.getElementById("btn-calendar-today"),
    btnCloseCalendar: document.getElementById("btn-close-calendar"),
    reviewGradeButtons: [...document.querySelectorAll("[data-review-grade]")],
    homeDate: document.getElementById("home-date"),
    homeDay: document.getElementById("home-day"),
    topbarDay: document.getElementById("topbar-day"),
    commandFan: document.getElementById("command-fan"),
    commandHintText: document.getElementById("command-hint-text"),
    fanNewLesson: document.getElementById("fan-new-lesson"),
    fanReview: document.getElementById("fan-review"),
    fanCalendar: document.getElementById("fan-calendar"),
    fanTodoCount: document.getElementById("fan-todo-count"),
    fanLibraryCount: document.getElementById("fan-library-count"),
    royalRankNumeral: document.getElementById("royal-rank-numeral"),
    inkWipe: document.getElementById("ink-wipe"),
    topbarWeekday: document.getElementById("topbar-weekday"),
    topbarFullDate: document.getElementById("topbar-full-date"),
    homeFocusKicker: document.getElementById("home-focus-kicker"),
    homeIntroTitle: document.getElementById("home-intro-title"),
    homeNextTitle: document.getElementById("home-next-title"),
    homeNextMeta: document.getElementById("home-next-meta"),
    homeTodoCount: document.getElementById("home-todo-count"),
    homeUnlearnedCount: document.getElementById("home-unlearned-count"),
    homeFocusSessions: document.getElementById("home-focus-sessions"),
    btnHomeReview: document.getElementById("btn-home-review"),
    btnHomeUnlearned: document.getElementById("btn-home-unlearned"),
    quoteStage: document.getElementById("quote-stage"),
    quoteEra: document.getElementById("quote-era"),
    quoteOriginal: document.getElementById("quote-original"),
    quoteTranslation: document.getElementById("quote-translation"),
    quoteAuthorImg: document.getElementById("quote-author-img"),
    quoteAuthorCard: document.querySelector(".quote-author-card"),
    quoteAuthorFallback: document.getElementById("quote-author-fallback"),
    quoteAuthorName: document.getElementById("quote-author-name"),
    quoteAuthorRole: document.getElementById("quote-author-role"),
    quoteAuthorImageSource: document.getElementById("quote-author-image-source"),
    quoteSourceLink: document.getElementById("quote-source-link"),
    quoteAuthorSourceLink: document.getElementById("quote-author-source-link"),
    btnOpenLatestLesson: document.getElementById("btn-open-latest-lesson"),
    btnShuffleQuote: document.getElementById("btn-shuffle-quote"),
    royalRankBadge: document.getElementById("royal-rank-badge"),
    royalExpText: document.getElementById("royal-exp-text"),
    royalExpBar: document.getElementById("royal-exp-bar"),
    statTotal: document.getElementById("stat-total"),
    statCompleted: document.getElementById("stat-completed"),
    statPomodoro: document.getElementById("stat-pomodoro"),
    statTodo: document.getElementById("stat-todo"),
    statPinned: document.getElementById("stat-pinned"),
    statCardTodo: document.getElementById("stat-card-todo"),
    statCardPinned: document.getElementById("stat-card-pinned"),
    subjectMasteryList: document.getElementById("subject-mastery-list"),
    royalEvaluationBox: document.getElementById("royal-evaluation-box"),
    brandHome: document.querySelector(".brand"),
    readerPane: document.querySelector(".reader-pane"),
    readView: document.getElementById("read-view"),
    folioBreadcrumb: document.getElementById("folio-breadcrumb"),
    btnBackToCover: document.getElementById("btn-back-to-cover"),
    breadcrumbSubject: document.getElementById("breadcrumb-subject"),
    breadcrumbLesson: document.getElementById("breadcrumb-lesson"),
    breadcrumbRankStatus: document.getElementById("breadcrumb-rank-status"),
    breadcrumbReviewStatus: document.getElementById("breadcrumb-review-status"),
    breadcrumbLockStatus: document.getElementById("breadcrumb-lock-status"),
    geminiRefBar: document.getElementById("gemini-ref-bar"),
    notesSection: document.getElementById("notes-section"),
    editView: document.getElementById("edit-view"),
    importReviewBanner: document.getElementById("import-review-banner"),
    importReviewMeta: document.getElementById("import-review-meta"),
    bridgePairingStatus: document.getElementById("bridge-pairing-status"),
    btnGeneratePairingCode: document.getElementById("btn-generate-pairing-code"),
    btnRevokePairing: document.getElementById("btn-revoke-pairing"),
    bridgePairingCodeWrap: document.getElementById("bridge-pairing-code-wrap"),
    bridgePairingCode: document.getElementById("bridge-pairing-code"),
    btnCopyPairingCode: document.getElementById("btn-copy-pairing-code"),

    btnPinLesson: document.getElementById("btn-pin-lesson"),
    btnCompleteLesson: document.getElementById("btn-complete-lesson"),
    btnExportMd: document.getElementById("btn-export-md"),
    geminiLink: document.getElementById("gemini-link"),
    btnViewGeminiTranscript: document.getElementById("btn-view-gemini-transcript"),
    btnAiGenerateLesson: document.getElementById("btn-ai-generate-lesson"),
    btnGenerateLessonQuiz: document.getElementById("btn-generate-lesson-quiz"),
    lessonQuizSection: document.getElementById("lesson-quiz-section"),
    lessonQuizTitle: document.getElementById("lesson-quiz-title"),
    lessonQuizMeta: document.getElementById("lesson-quiz-meta"),
    btnLessonQuizRegenerate: document.getElementById("btn-lesson-quiz-regenerate"),
    btnLessonQuizDelete: document.getElementById("btn-lesson-quiz-delete"),
    lessonQuizResultBanner: document.getElementById("lesson-quiz-result-banner"),
    lessonQuizQuestions: document.getElementById("lesson-quiz-questions"),
    lessonQuizProgressText: document.getElementById("lesson-quiz-progress-text"),
    btnLessonQuizRetry: document.getElementById("btn-lesson-quiz-retry"),
    btnLessonQuizUnderstood: document.getElementById("btn-lesson-quiz-understood"),
    btnLessonQuizSubmit: document.getElementById("btn-lesson-quiz-submit"),
    lessonQuizModal: document.getElementById("lesson-quiz-modal"),
    btnCloseLessonQuizModal: document.getElementById("btn-close-lesson-quiz-modal"),
    lessonQuizCountSelect: document.getElementById("lesson-quiz-count-select"),
    lessonQuizCountCustom: document.getElementById("lesson-quiz-count-custom"),
    lessonQuizFocusSelect: document.getElementById("lesson-quiz-focus-select"),
    lessonQuizCustomInput: document.getElementById("lesson-quiz-custom-input"),
    lessonQuizModalStatus: document.getElementById("lesson-quiz-modal-status"),
    lessonQuizPromptPreview: document.getElementById("lesson-quiz-prompt-preview"),
    btnCopyLessonQuizPrompt: document.getElementById("btn-copy-lesson-quiz-prompt"),
    btnOpenGeminiForQuiz: document.getElementById("btn-open-gemini-for-quiz"),
    lessonQuizPasteInput: document.getElementById("lesson-quiz-paste-input"),
    btnImportLessonQuiz: document.getElementById("btn-import-lesson-quiz"),
    btnCancelLessonQuiz: document.getElementById("btn-cancel-lesson-quiz"),
    btnConfirmLessonQuiz: document.getElementById("btn-confirm-lesson-quiz"),
    readGeminiAnchorWrap: document.getElementById("read-gemini-anchor-wrap"),
    readGeminiAnchor: document.getElementById("read-gemini-anchor"),
    btnEdit: document.getElementById("btn-edit"),
    btnDelete: document.getElementById("btn-delete"),
    readTitle: document.getElementById("read-title"),
    readTags: document.getElementById("read-tags"),
    readUpdated: document.getElementById("read-updated"),
    lessonReadingProgress: document.getElementById("lesson-reading-progress"),
    lessonReadingProgressCurrent: document.getElementById("lesson-reading-progress-current"),
    lessonReadingProgressValue: document.getElementById("lesson-reading-progress-value"),
    lessonReadingProgressStep: document.getElementById("lesson-reading-progress-step"),
    lessonReadingProgressActiveLabel: document.getElementById("lesson-reading-progress-active-label"),
    lessonReadingProgressNextLabel: document.getElementById("lesson-reading-progress-next-label"),
    lessonReadingProgressTrack: document.getElementById("lesson-reading-progress-track"),
    lessonReadingProgressFill: document.getElementById("lesson-reading-progress-fill"),
    lessonReadingProgressMilestones: document.getElementById("lesson-reading-progress-milestones"),
    readContent: document.getElementById("read-content"),
    fileStudyPanel: document.getElementById("file-study-panel"),
    fileStudyHeaderNav: document.querySelector(".file-study-steps-header"),
    fileStudyLoading: document.getElementById("file-study-loading"),
    fileStudyError: document.getElementById("file-study-error"),
    fileStudyEmpty: document.getElementById("file-study-empty"),
    fileStudyEmptyHeading: document.getElementById("file-study-empty-heading"),
    fileStudyGenerateButton: document.getElementById("btn-file-study-generate"),
    fileStudyContent: document.getElementById("file-study-content"),
    fileStudyTopic: document.getElementById("file-study-topic"),
    fileStudySummary: document.getElementById("file-study-summary"),
    fileStudyType: document.getElementById("file-study-type"),
    fileStudySubject: document.getElementById("file-study-subject"),
    fileStudyCategory: document.getElementById("file-study-category"),
    fileStudySourceName: document.getElementById("file-study-source-name"),
    fileStudyTheory: document.getElementById("file-study-theory"),
    fileStudyViewSource: document.getElementById("btn-file-study-view-source"),
    fileStudyStartWrap: document.getElementById("file-study-start-wrap"),
    fileStudyStartButton: document.getElementById("btn-file-study-start"),
    fileStudyQuiz: document.getElementById("file-study-quiz"),
    fileStudyQuizForm: document.getElementById("file-study-quiz-form"),
    fileStudyQuestions: document.getElementById("file-study-questions"),
    fileStudyAnsweredCount: document.getElementById("file-study-answered-count"),
    btnFileStudyRegenerate: document.getElementById("btn-file-study-regenerate"),
    fileStudySubmitHint: document.getElementById("file-study-submit-hint"),
    fileStudySubmitButton: document.getElementById("btn-file-study-submit"),
    fileStudyResults: document.getElementById("file-study-results"),
    fileStudyRankBanner: document.getElementById("file-study-rank-banner"),
    fileStudyFeedback: document.getElementById("file-study-feedback"),
    fileStudyRetryButton: document.getElementById("btn-file-study-retry"),
    fileStudyUnderstoodButton: document.getElementById("btn-file-study-understood"),
    fileStudyCompletionStatus: document.getElementById("file-study-completion-status"),
    studySections: document.getElementById("study-sections"),
    studySectionsProgress: document.getElementById("study-sections-progress"),
    studySectionsList: document.getElementById("study-sections-list"),
    sectionFilterButtons: document.querySelectorAll("[data-section-filter]"),
    btnToggleArchivedSections: document.getElementById("btn-toggle-archived-sections"),
    btnStudySectionsUnderstood: document.getElementById("btn-study-sections-understood"),
    readNotes: document.getElementById("read-notes"),
    notesHiddenNotice: document.getElementById("notes-hidden-notice"),
    btnRevealNotesInline: document.getElementById("btn-reveal-notes-inline"),

    // Attachments
    attachmentFileInput: document.getElementById("attachment-file-input"),
    btnUploadAttachment: document.getElementById("btn-upload-attachment"),
    attachmentsList: document.getElementById("attachments-list"),
    attachmentsSection: document.getElementById("attachments-section"),
    attachmentViewer: document.getElementById("attachment-viewer"),
    attachmentViewerTitle: document.getElementById("attachment-viewer-title"),
    attachmentViewerStatus: document.getElementById("attachment-viewer-status"),
    attachmentViewerFrame: document.getElementById("attachment-viewer-frame"),
    attachmentViewerText: document.getElementById("attachment-viewer-text"),
    attachmentViewerDownload: document.getElementById("attachment-viewer-download"),
    btnCloseAttachmentViewer: document.getElementById("btn-close-attachment-viewer"),
    btnAskGeminiAboutFile: document.getElementById("btn-ask-gemini-about-file"),
    geminiChatSection: document.getElementById("gemini-chat-section"),

    // Direct Gemini Chat
    geminiKeyHint: document.getElementById("gemini-key-hint"),
    btnCopyToGemini: document.getElementById("btn-copy-to-gemini"),
    btnImportFromGemini: document.getElementById("btn-import-from-gemini"),
    btnClearChat: document.getElementById("btn-clear-chat"),
    geminiChatMessages: document.getElementById("gemini-chat-messages"),
    geminiChatForm: document.getElementById("gemini-chat-form"),
    geminiIncludeContext: document.getElementById("gemini-include-context"),
    geminiAutoAppend: document.getElementById("gemini-auto-append"),
    geminiFileInput: document.getElementById("gemini-file-input"),
    btnGeminiAttach: document.getElementById("btn-gemini-attach"),
    geminiSelectedFiles: document.getElementById("gemini-selected-files"),
    geminiPromptInput: document.getElementById("gemini-prompt-input"),
    btnGeminiSend: document.getElementById("btn-gemini-send"),

    // Edit Form
    editModeLabel: document.getElementById("edit-mode-label"),
    lessonForm: document.getElementById("lesson-form"),
    inputTitle: document.getElementById("input-title"),
    editSubjectSelector: document.getElementById("edit-subject-selector"),
    btnEditAddSubject: document.getElementById("btn-edit-add-subject"),
    btnUseDefaultGeminiUrl: document.getElementById("btn-use-default-gemini-url"),
    inputGeminiUrl: document.getElementById("input-gemini-url"),
    inputGeminiAnchor: document.getElementById("input-gemini-anchor"),
    inputContent: document.getElementById("input-content"),
    inputNotes: document.getElementById("input-notes"),
    btnCancel: document.getElementById("btn-cancel"),
    btnSave: document.getElementById("btn-save"),

    // Topbar
    focusTimerBox: document.querySelector(".focus-timer"),
    btnTimerSetup: document.getElementById("btn-timer-setup"),
    focusTimerDisplay: document.getElementById("focus-timer-display"),
    btnTimerToggle: document.getElementById("btn-timer-toggle"),
    timerPlayIcon: document.getElementById("timer-play-icon"),
    btnTimerReset: document.getElementById("btn-timer-reset"),
    systemMediaTitle: document.getElementById("system-media-title"),
    systemMediaDetails: document.getElementById("system-media-details"),
    fontButtons: document.querySelectorAll(".seg-btn[data-font]"),
    btnToggleNotes: document.getElementById("btn-toggle-notes"),
    toggleNotesIcon: document.getElementById("toggle-notes-icon"),
    toggleNotesText: document.getElementById("toggle-notes-text"),
    btnApiSettings: document.getElementById("btn-api-settings"),
    apiStatusDot: document.getElementById("api-status-dot"),
    btnToggleTheme: document.getElementById("btn-toggle-theme"),
    themeIcon: document.getElementById("theme-icon"),
    themeText: document.getElementById("theme-text"),
    btnScrollTop: document.getElementById("btn-scroll-top"),

    // Delete Modal
    deleteModal: document.getElementById("delete-modal"),
    deleteStepBadge: document.getElementById("delete-step-badge"),
    deleteModalTitle: document.getElementById("delete-modal-title"),
    deleteModalMessage: document.getElementById("delete-modal-message"),
    btnDeleteCancel: document.getElementById("btn-delete-cancel"),
    btnDeleteNext: document.getElementById("btn-delete-next"),

    // Subject Modal
    subjectModal: document.getElementById("subject-modal"),
    subjectForm: document.getElementById("subject-form"),
    inputNewSubject: document.getElementById("input-new-subject"),
    btnSubjectCancel: document.getElementById("btn-subject-cancel"),

    // Settings Modal
    settingsModal: document.getElementById("settings-modal"),
    settingsForm: document.getElementById("settings-form"),
    inputDefaultGeminiUrl: document.getElementById("input-default-gemini-url"),
    inputApiKey: document.getElementById("input-api-key"),
    inputGeminiModel: document.getElementById("input-gemini-model"),
    btnSettingsCancel: document.getElementById("btn-settings-cancel"),

    // Import from Gemini Modal
    importGeminiModal: document.getElementById("import-gemini-modal"),
    importGeminiForm: document.getElementById("import-gemini-form"),
    inputImportTarget: document.getElementById("input-import-target"),
    inputImportText: document.getElementById("input-import-text"),
    btnImportCancel: document.getElementById("btn-import-cancel"),
    geminiTranscriptModal: document.getElementById("gemini-transcript-modal"),
    geminiTranscriptBody: document.getElementById("gemini-transcript-body"),
    geminiTranscriptUpdated: document.getElementById("gemini-transcript-updated"),
    btnCloseGeminiTranscript: document.getElementById("btn-close-gemini-transcript"),
    btnUpdateGeminiTranscript: document.getElementById("btn-update-gemini-transcript"),
    btnGenerateFromGeminiTranscript: document.getElementById("btn-generate-from-gemini-transcript"),

    // Timer Modal
    timerModal: document.getElementById("timer-modal"),
    timerForm: document.getElementById("timer-form"),
    inputTimerMinutes: document.getElementById("input-timer-minutes"),
    btnTimerCancel: document.getElementById("btn-timer-cancel"),
    timerPresetBtns: document.querySelectorAll(".timer-preset-btn"),
    lessonUpdatePromptModal: document.getElementById("lesson-update-prompt-modal"),
    lessonUpdatePromptForm: document.getElementById("lesson-update-prompt-form"),
    lessonUpdatePromptInput: document.getElementById("lesson-update-prompt-input"),
    btnLessonUpdatePromptCancel: document.getElementById("btn-lesson-update-prompt-cancel"),
    questionSetModal: document.getElementById("question-set-modal"),
    questionSetForm: document.getElementById("question-set-form"),
    questionSetKind: document.getElementById("question-set-kind"),
    questionSetCount: document.getElementById("question-set-count"),
    questionSetDifficulty: document.getElementById("question-set-difficulty"),
    questionSetCustomFocus: document.getElementById("question-set-custom-focus"),
    btnQuestionSetCancel: document.getElementById("btn-question-set-cancel"),
    btnOpenMaterialLibrary: document.getElementById("btn-open-material-library"),
    materialLibraryCount: document.getElementById("material-library-count"),
    materialLibraryModal: document.getElementById("material-library-modal"),
    btnCloseMaterialLibrary: document.getElementById("btn-close-material-library"),
    materialLibrarySearch: document.getElementById("material-library-search"),
    materialLibraryCategory: document.getElementById("material-library-category"),
    materialLibraryType: document.getElementById("material-library-type"),
    materialLibraryDate: document.getElementById("material-library-date"),
    materialLibraryResultCount: document.getElementById("material-library-result-count"),
    btnResetMaterialFilters: document.getElementById("btn-reset-material-filters"),
    materialLibraryList: document.getElementById("material-library-list"),

    codexConfirmModal: document.getElementById("codex-confirm-modal"),
    draftShelf: document.getElementById("draft-shelf"),
    draftShelfList: document.getElementById("draft-shelf-list"),
    fanDrafts: document.getElementById("fan-drafts"),
    fanDraftCount: document.getElementById("fan-draft-count"),
    draftNotice: document.getElementById("draft-notice"),
    draftNoticeText: document.getElementById("draft-notice-text"),
    btnDraftResume: document.getElementById("btn-draft-resume"),
    btnDraftDiscard: document.getElementById("btn-draft-discard"),
    draftBanner: document.getElementById("draft-banner"),
    draftBannerText: document.getElementById("draft-banner-text"),
    btnDraftReset: document.getElementById("btn-draft-reset"),
    draftStatus: document.getElementById("draft-status"),
    conflictModal: document.getElementById("conflict-modal"),
    conflictFields: document.getElementById("conflict-fields"),
    btnOpenBackup: document.getElementById("btn-open-backup"),
    backupModal: document.getElementById("backup-modal"),
    btnCloseBackup: document.getElementById("btn-close-backup"),
    backupFile: document.getElementById("backup-file"),
    btnPickBackup: document.getElementById("btn-pick-backup"),
    backupPreview: document.getElementById("backup-preview"),
    backupStatus: document.getElementById("backup-status"),
    btnRestoreBackup: document.getElementById("btn-restore-backup"),
    btnReloadAfterRestore: document.getElementById("btn-reload-after-restore"),
    codexConfirmKicker: document.getElementById("codex-confirm-kicker"),
    codexConfirmTitle: document.getElementById("codex-confirm-title"),
    codexConfirmMessage: document.getElementById("codex-confirm-message"),
    btnCodexConfirmCancel: document.getElementById("btn-codex-confirm-cancel"),
    btnCodexConfirmOk: document.getElementById("btn-codex-confirm-ok"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 2600);
  }

  function askCodexConfirm({
    kicker = "CODEX · XÁC NHẬN",
    title = "Xác nhận thao tác",
    message = "",
    confirmLabel = "Xác nhận",
    danger = false,
  } = {}) {
    if (!el.codexConfirmModal) {
      return Promise.resolve(window.confirm(message || title));
    }
    if (el.codexConfirmKicker) el.codexConfirmKicker.textContent = kicker;
    if (el.codexConfirmTitle) el.codexConfirmTitle.textContent = title;
    if (el.codexConfirmMessage) el.codexConfirmMessage.textContent = message;
    if (el.btnCodexConfirmOk) {
      el.btnCodexConfirmOk.textContent = confirmLabel;
      el.btnCodexConfirmOk.className = `btn ${danger ? "btn-danger-outline" : "btn-primary"}`;
    }
    el.codexConfirmModal.classList.remove("hidden");
    el.btnCodexConfirmCancel?.focus();
    return new Promise((resolve) => {
      state.codexConfirmResolver = resolve;
    });
  }

  function closeCodexConfirm(confirmed = false) {
    if (!el.codexConfirmModal) return;
    el.codexConfirmModal.classList.add("hidden");
    if (!state.codexConfirmResolver) return;
    const resolve = state.codexConfirmResolver;
    state.codexConfirmResolver = null;
    resolve(Boolean(confirmed));
  }

  function askLessonUpdatePrompt() {
    el.lessonUpdatePromptInput.value = "";
    el.lessonUpdatePromptModal.classList.remove("hidden");
    el.lessonUpdatePromptInput.focus();
    return new Promise((resolve) => {
      state.lessonUpdatePromptResolver = resolve;
    });
  }

  function closeLessonUpdatePrompt(value = null) {
    el.lessonUpdatePromptModal.classList.add("hidden");
    if (!state.lessonUpdatePromptResolver) return;
    const resolve = state.lessonUpdatePromptResolver;
    state.lessonUpdatePromptResolver = null;
    resolve(value);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatInline(escapedLine) {
    const codeTokens = [];
    const mathTokens = [];

    // Normalize standalone LaTeX arrow tokens commonly emitted by Gemini (including inside inline code spans)
    let normalizedArrows = escapedLine
      .replace(/\\?\$\s*\\(?:rightarrow|to)\s*\\?\$/g, "→")
      .replace(/\\?\$\s*\\leftarrow\s*\\?\$/g, "←")
      .replace(/\\?\$\s*\\leftrightarrow\s*\\?\$/g, "↔")
      .replace(/\\?\$\s*\\Rightarrow\s*\\?\$/g, "⇒");

    let text = normalizedArrows.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code>${code}</code>`);
      return `\u0000CODE${idx}\u0000`;
    });

    // Protect LaTeX inline math \(...\) and $...$ from Markdown bold/italic/link rules
    text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, expr) => {
      const idx = mathTokens.length;
      mathTokens.push(`<span class="formula-inline">\\(${expr}\\)</span>`);
      return `\u0000MATH${idx}\u0000`;
    });

    text = text.replace(/\$([^\s$][^$]*?[^\s$]|[^\s$])\$/g, (_, expr) => {
      const idx = mathTokens.length;
      mathTokens.push(`<span class="formula-inline">\\(${expr}\\)</span>`);
      return `\u0000MATH${idx}\u0000`;
    });

    text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => {
      const cleanUrl = url.trim();
      const isSafe =
        /^(https?:\/\/|\/api\/v1\/import-images\/)/i.test(cleanUrl) ||
        /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(cleanUrl);
      if (!isSafe) return "";
      const cleanAlt = (alt || "").trim();
      const caption =
        cleanAlt && cleanAlt.toLowerCase() !== "image"
          ? `<figcaption class="codex-md-figcaption">${cleanAlt}</figcaption>`
          : "";
      return `<figure class="codex-md-figure"><img class="codex-md-image" src="${cleanUrl}" alt="${cleanAlt || "Hình minh họa"}" loading="lazy" />${caption}</figure>`;
    });

    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const cleanUrl = url.trim();
      if (/^(https?:\/\/|\/|#)/i.test(cleanUrl)) {
        return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      }
      return label;
    });

    text = text.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/\*([^*\n]+?)\*/g, "<em>$1</em>");
    text = text.replace(/&lt;br\s*\/?&gt;/gi, "<br />");
    text = text.replace(/\u0000MATH(\d+)\u0000/g, (_, idx) => mathTokens[Number(idx)]);
    text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);
    return text;
  }

  const LIST_ITEM_RE = /^([-*]|\d{1,9}\.)\s+(.*)$/;
  const indentWidth = (line) => line.match(/^[ \t]*/)[0].replace(/\t/g, "    ").length;

  /**
   * Read the list that starts at lines[start]. Two spaces are enough to belong to the item above:
   * Gemini and hand-written notes rarely follow the stricter CommonMark rule.
   */
  function readMarkdownList(lines, start) {
    const base = indentWidth(lines[start]);
    const isOrdered = (item) => item[1] !== "-" && item[1] !== "*";
    const first = lines[start].trim().match(LIST_ITEM_RE);
    const ordered = isOrdered(first);
    const items = [];
    let i = start;
    let afterBlank = false;

    while (i < lines.length) {
      if (!lines[i].trim()) {
        afterBlank = true;
        i += 1;
        continue;
      }
      const indent = indentWidth(lines[i]);
      const item = lines[i].trim().match(LIST_ITEM_RE);
      const last = items[items.length - 1];
      if (last && indent >= base + 2) {
        const wrapsText = !item && !afterBlank && !last.children.length && !/^(\u0000|>|\||#{1,4}\s)/.test(lines[i].trim());
        if (wrapsText) {
          last.text += ` ${lines[i].trim()}`;
        } else {
          if (afterBlank) last.children.push("");
          last.children.push(lines[i]);
        }
      } else if (item && indent >= base && isOrdered(item) === ordered) {
        items.push({ text: item[2], children: [] });
      } else {
        break;
      }
      afterBlank = false;
      i += 1;
    }
    return { items, ordered, start: ordered ? Number.parseInt(first[1], 10) : 1, next: i };
  }

  /** Indentation that keeps a code block or formula inside the list item it was written in. */
  function blockIndent(source, offset) {
    const before = source.slice(source.lastIndexOf("\n", offset - 1) + 1, offset);
    const [, spaces, marker] = before.match(/^([ \t]*)((?:[-*]|\d{1,9}\.)\s)?/);
    return marker ? `${spaces}  ` : spaces;
  }

  function renderMarkdown(rawMarkdown) {
    if (!rawMarkdown || !rawMarkdown.trim()) {
      return "<p><em>(Chưa có nội dung)</em></p>";
    }

    const codeBlocks = [];
    const formulaBlocks = [];
    const normalized = rawMarkdown
      .replace(/\r\n/g, "\n")
      .replace(/\$\s*\n+ightarrow\$/g, "$\\rightarrow$");

    let withoutBlocks = normalized.replace(/```([a-zA-Z0-9_+-]*)[ \t]*\n([\s\S]*?)```/g, (_, lang, code, offset) => {
      const idx = codeBlocks.length;
      const languageLabel = lang ? escapeHtml(lang) : "code";
      // A fence inside a list item is indented with it; that indentation is not part of the code.
      const indent = blockIndent(normalized, offset);
      const trimmedCode = code
        .split("\n")
        .map((row) => (row.startsWith(indent) ? row.slice(indent.length) : row))
        .join("\n")
        .replace(/\n[ \t]*$/, "");
      codeBlocks.push({
        lang: languageLabel,
        raw: trimmedCode,
        html: `
          <div class="code-block-wrapper">
            <div class="code-block-header">
              <span class="code-lang">${languageLabel}</span>
              <button type="button" class="copy-code-btn" data-code-index="${idx}">Copy code</button>
            </div>
            <pre><code>${escapeHtml(trimmedCode)}</code></pre>
          </div>
        `,
      });
      return `\n${indent}\u0000BLOCK${idx}\u0000\n${indent}`;
    });

    const holdFormula = (_, expr, offset, source) => {
      const idx = formulaBlocks.length;
      const indent = blockIndent(source, offset);
      formulaBlocks.push(`<div class="formula-block">\\[${escapeHtml(expr.trim())}\\]</div>`);
      return `\n${indent}\u0000FORMULA${idx}\u0000\n${indent}`;
    };
    withoutBlocks = withoutBlocks.replace(/\$\$([\s\S]*?)\$\$/g, holdFormula);
    withoutBlocks = withoutBlocks.replace(/\\\[([\s\S]*?)\\\]/g, holdFormula);

    return {
      html: renderBlocks(withoutBlocks.split("\n")),
      codeBlocks,
    };

    function renderBlocks(lines) {
      const htmlParts = [];
      let i = 0;

      while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        if (!trimmed) {
          i += 1;
          continue;
        }

        const blockMatch = trimmed.match(/^\u0000BLOCK(\d+)\u0000$/);
        if (blockMatch) {
          htmlParts.push(codeBlocks[Number(blockMatch[1])].html);
          i += 1;
          continue;
        }

        const formulaMatch = trimmed.match(/^\u0000FORMULA(\d+)\u0000$/);
        if (formulaMatch) {
          htmlParts.push(formulaBlocks[Number(formulaMatch[1])]);
          i += 1;
          continue;
        }

        if (/^([-*_]){3,}$/.test(trimmed)) {
          htmlParts.push("<hr />");
          i += 1;
          continue;
        }

        const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
        if (headingMatch) {
          const level = headingMatch[1].length;
          htmlParts.push(`<h${level}>${formatInline(escapeHtml(headingMatch[2]))}</h${level}>`);
          i += 1;
          continue;
        }

        if (trimmed.startsWith(">")) {
          const quoteLines = [];
          while (i < lines.length && lines[i].trim().startsWith(">")) {
            quoteLines.push(formatInline(escapeHtml(lines[i].trim().replace(/^>\s?/, ""))));
            i += 1;
          }
          htmlParts.push(`<blockquote>${quoteLines.join("<br />")}</blockquote>`);
          continue;
        }

        if (
          trimmed.startsWith("|") &&
          i + 1 < lines.length &&
          /^\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1].trim())
        ) {
          const parseRow = (rowStr) =>
            rowStr
              .trim()
              .replace(/^\|/, "")
              .replace(/\|$/, "")
              .split("|")
              .map((cell) => formatInline(escapeHtml(cell.trim())));

          const headers = parseRow(trimmed);
          i += 2;
          const rows = [];
          while (i < lines.length) {
            const rowLine = lines[i].trim();
            if (!rowLine.startsWith("|")) break;

            let rowBuffer = rowLine;
            i += 1;

            // Support Gemini/HTML-imported table cells that span multiple lines before closing '|'
            while (i < lines.length && !rowBuffer.endsWith("|")) {
              const nextTrim = lines[i].trim();
              if (
                /^\u0000(BLOCK|FORMULA)\d+\u0000$/.test(nextTrim) ||
                /^(#{1,4})\s+/.test(nextTrim) ||
                /^([-*_]){3,}$/.test(nextTrim) ||
                (nextTrim.startsWith("|") && !rowBuffer.includes("|"))
              ) {
                break;
              }
              if (nextTrim.startsWith("|") && rowBuffer.split("|").length >= headers.length + 1) {
                break;
              }
              if (nextTrim) {
                rowBuffer += (rowBuffer.endsWith("<br>") || rowBuffer.endsWith("<br/>") || rowBuffer.endsWith("<br />") ? " " : "<br />") + nextTrim;
              }
              i += 1;
            }

            rows.push(parseRow(rowBuffer));
          }

          const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`;
          const tbody = `<tbody>${rows
            .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
            .join("")}</tbody>`;
          htmlParts.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
          continue;
        }

        if (LIST_ITEM_RE.test(trimmed)) {
          const list = readMarkdownList(lines, i);
          const items = list.items.map((item) => {
            const nested = item.children.length ? renderBlocks(item.children) : "";
            const gloss = /^\*\([^*]+\)\*$/.test(item.text.trim()) ? ' class="gloss"' : "";
            return `<li${gloss}>${formatInline(escapeHtml(item.text))}${nested}</li>`;
          });
          const start = list.start > 1 ? ` start="${list.start}"` : "";
          htmlParts.push(list.ordered ? `<ol${start}>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`);
          i = list.next;
          continue;
        }

        const paraLines = [];
        while (
          i < lines.length &&
          lines[i].trim() &&
          !/^\u0000(BLOCK|FORMULA)\d+\u0000$/.test(lines[i].trim()) &&
          !/^(#{1,4})\s+/.test(lines[i].trim()) &&
          !LIST_ITEM_RE.test(lines[i].trim()) &&
          !lines[i].trim().startsWith(">") &&
          !/^([-*_]){3,}$/.test(lines[i].trim())
        ) {
          paraLines.push(formatInline(escapeHtml(lines[i].trim())));
          i += 1;
        }
        htmlParts.push(`<p>${paraLines.join(" ")}</p>`);
      }

      return htmlParts.join("\n");
    }
  }

  function renderMarkdownInto(container, markdownText) {
    const rendered = renderMarkdown(markdownText);
    if (typeof rendered === "string") {
      container.innerHTML = rendered;
      typesetMath(container);
      return;
    }
    container.innerHTML = rendered.html;
    typesetMath(container);

    const buttons = container.querySelectorAll(".copy-code-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.codeIndex);
        const rawCode = rendered.codeBlocks[idx]?.raw ?? "";
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(rawCode);
          } else {
            const temp = document.createElement("textarea");
            temp.value = rawCode;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          btn.textContent = "✓ Đã copy";
          btn.classList.add("copied");
          showToast("Đã copy đoạn code!");
          setTimeout(() => {
            btn.textContent = "Copy code";
            btn.classList.remove("copied");
          }, 1800);
        } catch {
          showToast("Không thể copy tự động, hãy bôi đen để copy.");
        }
      });
    });
  }

  function normalizeFileStudyMarkdown(markdown) {
    return String(markdown || "")
      .split(/(```[\s\S]*?```)/)
      .map((part, index) => {
        if (index % 2 === 1) return part;
        return part
          .replace(/\\r\\n/g, "\n")
          .replace(/\\n/g, "\n")
          .replace(/\\r/g, "\n");
      })
      .join("");
  }

  function formatDate(isoStr) {
    if (!isoStr) return "";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getSelectedLesson() {
    return state.lessons.find((l) => l.id === state.selectedId) || null;
  }

  // "phoi canh" finds "Phối cảnh": strip tone marks, then fold đ, which has no decomposition.
  function foldText(value) {
    return String(value || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/đ/g, "d");
  }

  function getFilteredLessons() {
    const query = foldText(state.searchQuery.trim());
    return state.lessons.filter((lesson) => {
      const matchesTag =
        state.activeTag === "ALL" ||
        (lesson.tags || []).some((t) => t.toLowerCase() === state.activeTag.toLowerCase());
      const matchesStatus =
        state.statusFilter === "all" ||
        (state.statusFilter === "todo" && !lesson.completed) ||
        (state.statusFilter === "pinned" && Boolean(lesson.pinned));
      const matchesQuery =
        !query ||
        [lesson.title, ...(lesson.tags || []), lesson.content, lesson.notes].some((text) => foldText(text).includes(query));
      return matchesTag && matchesStatus && matchesQuery;
    });
  }

  function renderApiStatus() {
    if (state.hasApiKey) {
      el.apiStatusDot.classList.remove("offline");
      el.apiStatusDot.classList.add("online");
      el.apiStatusDot.title = `Đã cấu hình Gemini API (${state.geminiModel})`;
      el.geminiKeyHint.innerHTML = `Model: <strong>${escapeHtml(state.geminiModel)}</strong>`;
    } else {
      el.apiStatusDot.classList.remove("online");
      el.apiStatusDot.classList.add("offline");
      el.apiStatusDot.title = "Chưa cấu hình API Key";
      el.geminiKeyHint.innerHTML = `Chưa có API Key — <button type="button" id="btn-inline-open-settings">Nhập API Key tại đây</button>`;
      const inlineBtn = document.getElementById("btn-inline-open-settings");
      if (inlineBtn) {
        inlineBtn.addEventListener("click", openSettingsModal);
      }
    }
  }

  function renderTagFilters() {
    el.tagFilters.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `tag-pill${state.activeTag === "ALL" ? " active" : ""}`;
    allBtn.innerHTML = `
      <span class="tag-pill-name">Tất cả lĩnh vực</span>
      <span class="tag-pill-right">
        <span class="tag-pill-count">${state.lessons.length}</span>
      </span>
    `;
    allBtn.addEventListener("click", () => {
      state.activeTag = "ALL";
      renderTagFilters();
      renderLessonList();
    });
    el.tagFilters.appendChild(allBtn);
    allBtn.addEventListener("click", () => syncNavigationState());

    state.tags.forEach((tag) => {
      const count = state.lessons.filter((l) =>
        (l.tags || []).some((t) => t.toLowerCase() === tag.toLowerCase())
      ).length;

      const row = document.createElement("div");
      row.className = `tag-pill tag-pill-row${state.activeTag === tag ? " active" : ""}`;

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "tag-pill-select";

      const labelSpan = document.createElement("span");
      labelSpan.className = "tag-pill-name";
      labelSpan.textContent = tag;

      const countSpan = document.createElement("span");
      countSpan.className = "tag-pill-count";
      countSpan.textContent = String(count);

      selectBtn.append(labelSpan, countSpan);
      selectBtn.addEventListener("click", () => {
        state.activeTag = tag;
        renderTagFilters();
        renderLessonList();
        syncNavigationState();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "tag-pill-del";
      delBtn.textContent = "×";
      delBtn.title = `Xóa môn học "${tag}"`;
      delBtn.setAttribute("aria-label", `Xóa môn học ${tag}`);
      delBtn.addEventListener("click", () => {
        deleteSubject(tag);
      });

      row.append(selectBtn, delBtn);
      el.tagFilters.appendChild(row);
    });
  }

  function renderEditSubjectSelector() {
    el.editSubjectSelector.innerHTML = "";
    if (state.tags.length === 0) {
      el.editSubjectSelector.innerHTML =
        `<div class="subject-empty-hint">Chưa có môn học nào. Hãy bấm <strong>"+ Tạo môn mới"</strong> ở trên để tạo môn học trước.</div>`;
      return;
    }

    state.tags.forEach((tag) => {
      const isSelected = state.selectedEditTags.some((t) => t.toLowerCase() === tag.toLowerCase());
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `subject-option${isSelected ? " selected" : ""}`;
      btn.innerHTML = `${isSelected ? ICONS.checkCircle : ICONS.circle}<span>${escapeHtml(tag)}</span>`;
      btn.addEventListener("click", () => {
        const idx = state.selectedEditTags.findIndex((t) => t.toLowerCase() === tag.toLowerCase());
        if (idx >= 0) {
          state.selectedEditTags.splice(idx, 1);
        } else {
          state.selectedEditTags.push(tag);
        }
        scheduleDraft();
        renderEditSubjectSelector();
      });
      el.editSubjectSelector.appendChild(btn);
    });
  }

  const mobileSidebar = window.matchMedia("(max-width: 860px)");

  function updateSidebarToggle() {
    const isOpen = mobileSidebar.matches
      ? el.sidebar.classList.contains("open")
      : !document.body.classList.contains("sidebar-collapsed");
    el.sidebar.inert = !isOpen;
    el.btnToggleSidebar.setAttribute("aria-expanded", String(isOpen));
  }

  function setStatusFilter(status) {
    state.statusFilter = status;
    el.statusTabs.forEach((tab) => {
      const isActive = tab.dataset.status === status;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
  }

  // Cover shortcuts promise a filtered list, so bring the index into view and land on its first row.
  function revealLessonIndex() {
    document.body.classList.remove("sidebar-collapsed");
    setMobileSidebar(true);
    (el.lessonList.querySelector(".lesson-item") || el.searchInput).focus();
  }

  function setMobileSidebar(isOpen) {
    el.sidebar.classList.toggle("open", isOpen);
    updateSidebarToggle();
  }

  /** Open a lesson where it was left, or from the top when it is due for another look. */
  async function openLesson(lesson, fromTop = false) {
    if (!(await leaveEditor("Hủy thay đổi để chuyển bài?", "Chuyển bài"))) return;
    if (state.selectedId !== lesson.id) {
      state.geminiAttachmentIds = [];
      state.geminiFiles = [];
      state.reviewOutcome = null;
      state.reviewHistoryOpen = false;
    }
    state.selectedId = lesson.id;
    state.mode = "read";
    state.isDirty = false;
    state.lastLessonId = lesson.id;
    state.lastScroll = Number(state.lessonBookmarks[lesson.id] || 0);
    localStorage.setItem("lm_last_lesson_id", lesson.id);
    localStorage.setItem("lm_last_scroll", String(state.lastScroll));
    fetch("/api/stats/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lesson_id: lesson.id, scroll: state.lastScroll }),
    }).catch(() => {});
    closeCalendar();
    setMobileSidebar(false);
    renderLessonList();
    renderMainPane();
    el.readerPane.scrollTop = fromTop ? 0 : state.lastScroll;
  }

  function renderLessonList() {
    const filtered = getFilteredLessons();
    const totalDone = state.lessons.filter((l) => l.completed).length;
    const pct = state.lessons.length > 0 ? Math.round((totalDone / state.lessons.length) * 100) : 0;
    el.studyProgress.textContent = `${totalDone}/${state.lessons.length} đã ôn`;
    el.studyProgressBar.style.width = `${pct}%`;
    el.lessonCount.textContent = String(filtered.length);
    el.lessonList.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "lesson-list-empty";
      empty.textContent = "Không tìm thấy bài học phù hợp.";
      el.lessonList.appendChild(empty);
      return;
    }

    filtered.forEach((lesson) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = `lesson-item${lesson.id === state.selectedId ? " active" : ""}`;
      if (lesson.id === state.selectedId) item.setAttribute("aria-current", "page");

      const topDiv = document.createElement("div");
      topDiv.className = "lesson-item-top";

      const titleDiv = document.createElement("div");
      titleDiv.className = "lesson-item-title";
      titleDiv.textContent = lesson.title;

      const badgesDiv = document.createElement("div");
      badgesDiv.className = "lesson-badges";
      if (lesson.pinned) {
        const p = document.createElement("span");
        p.title = "Đã ghim";
        p.style.color = "var(--edit-text)";
        p.innerHTML = ICONS.starFilled;
        badgesDiv.appendChild(p);
      }
      if (lesson.completed) {
        const c = document.createElement("span");
        c.title = "Đã ôn";
        c.style.color = "var(--lock-text)";
        c.innerHTML = ICONS.checkCircle;
        badgesDiv.appendChild(c);
      }

      if (isDue(lesson)) {
        const due = makeElement("span", "lesson-due-badge");
        due.title = "Đến hạn ôn lại";
        due.innerHTML = `${ICONS.calendar}<span class="visually-hidden">Đến hạn ôn lại</span>`;
        badgesDiv.appendChild(due);
      }

      topDiv.append(titleDiv, badgesDiv);
      item.appendChild(topDiv);

      if (lesson.tags && lesson.tags.length > 0) {
        const tagsDiv = document.createElement("div");
        tagsDiv.className = "lesson-item-tags";
        lesson.tags.forEach((t) => {
          const span = document.createElement("span");
          span.className = "mini-tag";
          span.textContent = t;
          tagsDiv.appendChild(span);
        });
        item.appendChild(tagsDiv);
      }

      item.addEventListener("click", () => openLesson(lesson));

      el.lessonList.appendChild(item);
    });
  }

  function renderNotesVisibility() {
    if (state.hideNotes) {
      el.readNotes.classList.add("hidden");
      el.notesHiddenNotice.classList.remove("hidden");
      el.btnToggleNotes.classList.add("active");
      el.toggleNotesIcon.innerHTML = ICONS.eyeOff;
      el.toggleNotesText.textContent = "Hiện ghi chú";
    } else {
      el.readNotes.classList.remove("hidden");
      el.notesHiddenNotice.classList.add("hidden");
      el.btnToggleNotes.classList.remove("active");
      el.toggleNotesIcon.innerHTML = ICONS.eye;
      el.toggleNotesText.textContent = "Ẩn ghi chú";
    }
  }

  function renderAttachments(lesson) {
    const atts = lesson.attachments || [];
    if (
      state.previewedAttachmentId &&
      (state.previewedLessonId !== lesson.id || !atts.some((att) => att.id === state.previewedAttachmentId))
    ) {
      closeAttachmentPreview();
    }
    el.attachmentsList.innerHTML = "";
    if (atts.length === 0) {
      el.attachmentsList.innerHTML = `<p class="attachments-empty">Chưa có file nào đính kèm. Hỗ trợ xem PDF, DOCX, XLSX, PPTX, ảnh và các file văn bản thông dụng; Gemini có thể đọc file để trả lời câu hỏi.</p>`;
      return;
    }

    atts.forEach((att) => {
      const row = document.createElement("div");
      row.className = "attachment-item";

      const info = document.createElement("div");
      info.className = "attachment-info";
      const uploadedAt = att.uploaded_at || lesson.created_at;
      const classification = att.ai_document_type
        ? `${documentTypeLabel(att.ai_document_type)}${att.ai_category ? ` · ${att.ai_category}` : ""}`
        : "Chưa được AI phân loại";
      info.innerHTML = `
        ${ICONS.file}
        <div>
          <div class="attachment-name">${escapeHtml(att.filename)}</div>
          <div class="attachment-size">${formatBytes(att.size)} · Tải lên ${escapeHtml(formatDate(uploadedAt) || "không rõ ngày")}</div>
          <div class="attachment-classification">${escapeHtml(classification)}${att.ai_subject ? ` · ${escapeHtml(att.ai_subject)}` : ""}${att.ai_topic ? ` · ${escapeHtml(att.ai_topic)}` : ""}</div>
        </div>
      `;

      const actions = document.createElement("div");
      actions.className = "attachment-actions";

      const viewButton = document.createElement("button");
      viewButton.type = "button";
      viewButton.className = "btn btn-secondary btn-sm";
      viewButton.textContent = "Xem";
      viewButton.addEventListener("click", () => openAttachmentPreview(lesson, att));

      const analyzeButton = document.createElement("button");
      analyzeButton.type = "button";
      analyzeButton.className = "btn btn-secondary btn-sm";
      analyzeButton.textContent = "Phân tích";
      analyzeButton.title = `Phân tích nội dung file "${att.filename}" bằng Gemini`;
      analyzeButton.addEventListener("click", () => runGeminiTaskForAttachment(
        lesson,
        att,
        `Hãy phân tích thật kỹ file "${att.filename}" bằng tiếng Việt, không chỉ tóm tắt vài ý. Nhận diện chủ đề, môn/lĩnh vực và phân loại lý thuyết, bài tập hay hỗn hợp từ nội dung file (không dựa vào tên file); sau đó trình bày cấu trúc và giảng lần lượt các khái niệm, thuật ngữ, mối liên hệ và điều kiện áp dụng. Giải nghĩa mọi ký hiệu/đơn vị trong công thức, diễn giải cách hoạt động theo từng bước; với thuật toán nêu mục tiêu, đầu vào/đầu ra, các bước, tham số và giới hạn. Nếu là bài tập, phân nhóm dạng, dạy phương pháp trước rồi chọn ví dụ đại diện để giải từng bước, kiểm tra kết quả và nêu lỗi thường gặp. Dẫn trang/mục chỉ khi có thể xác định từ file; phân biệt thông tin nguồn với phần giải thích bổ sung, báo rõ nội dung thiếu/mờ/mâu thuẫn và tuyệt đối không bịa dữ liệu. Kết thúc bằng kiến thức cốt lõi và các gợi ý học tiếp theo.`
      ));

      const lessonButton = document.createElement("button");
      lessonButton.type = "button";
      lessonButton.className = "btn btn-secondary btn-sm";
      lessonButton.textContent = "Tạo bài học";
      lessonButton.title = `Tạo hoặc cập nhật bài học chỉ từ file "${att.filename}"`;
      lessonButton.addEventListener("click", () => generateLessonFromAttachment(lesson, att));

      const questionButton = document.createElement("button");
      questionButton.type = "button";
      questionButton.className = "btn btn-secondary btn-sm";
      questionButton.textContent = "Tạo bộ câu hỏi";
      questionButton.title = `Tạo bộ câu hỏi riêng từ file "${att.filename}"`;
      questionButton.addEventListener("click", () => openQuestionSetModal(lesson, att));

      const classifyButton = document.createElement("button");
      classifyButton.type = "button";
      classifyButton.className = "btn btn-secondary btn-sm";
      classifyButton.textContent = "Nhận diện AI";
      classifyButton.title = `AI phân loại "${att.filename}" theo lĩnh vực và loại tài liệu`;
      classifyButton.addEventListener("click", () => classifyAttachment(lesson, att, classifyButton));

      const askButton = document.createElement("button");
      askButton.type = "button";
      askButton.className = "btn btn-secondary btn-sm";
      askButton.textContent = "Hỏi Gemini";
      askButton.title = `Đưa "${att.filename}" vào Gemini để đặt câu hỏi`;
      askButton.addEventListener("click", () => prepareGeminiForAttachment(lesson, att));

      const dlLink = document.createElement("a");
      dlLink.className = "btn btn-secondary btn-sm";
      dlLink.href = `/api/lessons/${encodeURIComponent(lesson.id)}/attachments/${encodeURIComponent(att.id)}?download=1`;
      dlLink.textContent = "Tải";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger-outline btn-sm";
      delBtn.textContent = "Xóa";
      delBtn.addEventListener("click", async () => {
        const ok = await askCodexConfirm({
          kicker: "CODEX · TÀI LIỆU ĐÍNH KÈM",
          title: `Xóa file "${att.filename}"?`,
          message: "Tệp này sẽ bị gỡ khỏi bài học hiện tại.",
          confirmLabel: "Xóa file",
          danger: true,
        });
        if (!ok) return;
        try {
          const res = await fetch(
            `/api/lessons/${encodeURIComponent(lesson.id)}/attachments/${encodeURIComponent(att.id)}`,
            { method: "DELETE" }
          );
          if (!res.ok) throw new Error("Delete attachment failed");
          await loadLessons(lesson.id);
          showToast("Đã xóa file đính kèm.");
        } catch {
          showToast("Lỗi khi xóa file đính kèm.");
        }
      });

      if (!att.ai_document_type) actions.appendChild(classifyButton);
      actions.append(viewButton, analyzeButton, lessonButton, questionButton, askButton, dlLink, delBtn);
      row.append(info, actions);
      el.attachmentsList.appendChild(row);
    });
  }

  function documentTypeLabel(type) {
    return {
      theory: "Lý thuyết",
      exercise: "Bài tập",
      mixed: "Lý thuyết + bài tập",
      unknown: "Chưa xác định",
    }[type] || "Chưa phân loại";
  }

  function getMaterialEntries() {
    return state.lessons.flatMap((lesson) => (lesson.attachments || []).map((attachment) => ({
      lesson,
      attachment,
      uploadedAt: attachment.uploaded_at || lesson.created_at || "",
      category: attachment.ai_category || (lesson.tags || [])[0] || "Chưa phân loại",
      type: attachment.ai_document_type || "unclassified",
      topic: attachment.ai_topic || "",
      subject: attachment.ai_subject || "",
    }))).sort((a, b) => new Date(b.uploadedAt || 0) - new Date(a.uploadedAt || 0));
  }

  function renderMaterialLibrary() {
    const entries = getMaterialEntries();
    const monthKey = (date) => Number.isNaN(date.getTime())
      ? ""
      : `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    el.materialLibraryCount.textContent = String(entries.length);
    el.fanLibraryCount.textContent = String(entries.length);
    const selectedCategory = state.materialLibraryCategory;
    const categories = [...new Set(entries.map((entry) => entry.category))]
      .sort((a, b) => a.localeCompare(b, "vi"));
    el.materialLibraryCategory.innerHTML = "";
    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "Tất cả lĩnh vực";
    el.materialLibraryCategory.appendChild(allOption);
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      el.materialLibraryCategory.appendChild(option);
    });
    el.materialLibraryCategory.value = categories.includes(selectedCategory) || selectedCategory === "all"
      ? selectedCategory
      : "all";
    state.materialLibraryCategory = el.materialLibraryCategory.value;

    const monthValues = [...new Set(entries.map((entry) => {
      const date = new Date(entry.uploadedAt);
      return monthKey(date);
    }).filter(Boolean))].sort().reverse();
    const selectedDate = state.materialLibraryDate;
    [...el.materialLibraryDate.options].forEach((option) => {
      if (option.value.startsWith("month:")) option.remove();
    });
    monthValues.forEach((month) => {
      const option = document.createElement("option");
      option.value = `month:${month}`;
      const [year, monthNumber] = month.split("-");
      option.textContent = new Date(Number(year), Number(monthNumber) - 1, 1)
        .toLocaleDateString("vi-VN", { month: "long", year: "numeric" });
      el.materialLibraryDate.appendChild(option);
    });
    el.materialLibraryDate.value = [...el.materialLibraryDate.options].some((option) => option.value === selectedDate)
      ? selectedDate
      : "all";
    state.materialLibraryDate = el.materialLibraryDate.value;

    const query = foldText(state.materialLibraryQuery.trim());
    const now = Date.now();
    const filtered = entries.filter((entry) => {
      const searchable = foldText([
        entry.attachment.filename,
        entry.lesson.title,
        entry.category,
        entry.topic,
        entry.subject,
      ].join(" "));
      const matchesQuery = !query || searchable.includes(query);
      const matchesCategory = state.materialLibraryCategory === "all"
        || entry.category === state.materialLibraryCategory;
      const matchesType = state.materialLibraryType === "all"
        || entry.type === state.materialLibraryType;
      const date = new Date(entry.uploadedAt);
      let matchesDate = true;
      if (state.materialLibraryDate.startsWith("month:")) {
        matchesDate = !Number.isNaN(date.getTime())
          && monthKey(date) === state.materialLibraryDate.slice(6);
      } else if (state.materialLibraryDate !== "all") {
        const days = Number(state.materialLibraryDate);
        matchesDate = !Number.isNaN(date.getTime())
          && date.getTime() >= now - days * 24 * 60 * 60 * 1000;
      }
      return matchesQuery && matchesCategory && matchesType && matchesDate;
    });

    el.materialLibraryResultCount.textContent = `${filtered.length} / ${entries.length} tài liệu`;
    el.materialLibraryList.innerHTML = "";
    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.className = "material-library-empty";
      empty.textContent = entries.length
        ? "Không có tài liệu khớp bộ lọc. Hãy thử đổi lĩnh vực, loại tài liệu hoặc khoảng ngày."
        : "Chưa có file nào. Hãy tải file vào một bài học để lưu tại đây.";
      el.materialLibraryList.appendChild(empty);
      return;
    }

    filtered.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "material-library-item";
      const info = document.createElement("div");
      info.className = "material-library-item-info";
      const title = document.createElement("h4");
      title.textContent = entry.attachment.filename;
      const details = document.createElement("p");
      details.textContent = `${entry.lesson.title} · ${formatDate(entry.uploadedAt) || "Ngày tải lên không rõ"} · ${formatBytes(entry.attachment.size)}`;
      const badges = document.createElement("div");
      badges.className = "material-library-badges";
      [entry.category, documentTypeLabel(entry.type), entry.subject, entry.topic].filter(Boolean).forEach((text) => {
        const badge = document.createElement("span");
        badge.textContent = text;
        badges.appendChild(badge);
      });
      info.append(title, details, badges);

      const actions = document.createElement("div");
      actions.className = "material-library-item-actions";
      const viewButton = document.createElement("button");
      viewButton.type = "button";
      viewButton.className = "btn btn-secondary btn-sm";
      viewButton.textContent = "Xem file";
      viewButton.addEventListener("click", () => openMaterialEntry(entry, "preview"));
      const studyButton = document.createElement("button");
      studyButton.type = "button";
      studyButton.className = "btn btn-primary btn-sm";
      studyButton.textContent = "Học từ file";
      studyButton.addEventListener("click", () => openMaterialEntry(entry, "study"));
      if (entry.type === "unclassified") {
        const classifyButton = document.createElement("button");
        classifyButton.type = "button";
        classifyButton.className = "btn btn-secondary btn-sm";
        classifyButton.textContent = "Nhận diện AI";
        classifyButton.addEventListener("click", () => classifyAttachment(entry.lesson, entry.attachment));
        actions.appendChild(classifyButton);
      }
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "btn btn-danger-outline btn-sm";
      deleteButton.textContent = "Xóa";
      deleteButton.addEventListener("click", () => deleteMaterialEntry(entry));
      actions.append(viewButton, studyButton, deleteButton);
      card.append(info, actions);
      el.materialLibraryList.appendChild(card);
    });
  }

  function openMaterialLibrary() {
    renderMaterialLibrary();
    el.materialLibraryModal.classList.remove("hidden");
    el.materialLibrarySearch.focus();
  }

  function closeMaterialLibrary() {
    el.materialLibraryModal.classList.add("hidden");
  }

  async function openMaterialEntry(entry, action) {
    if (!(await leaveEditor("Hủy thay đổi để mở tài liệu?", "Mở tài liệu"))) return;
    state.selectedId = entry.lesson.id;
    state.mode = "read";
    state.isDirty = false;
    closeMaterialLibrary();
    renderLessonList();
    renderMainPane();
    if (action === "study") {
      generateFileStudy(entry.lesson, entry.attachment);
    } else {
      openAttachmentPreview(entry.lesson, entry.attachment);
    }
  }

  async function deleteMaterialEntry(entry) {
    const ok = await askCodexConfirm({
      kicker: "CODEX · KHO TÀI LIỆU",
      title: `Xóa file "${entry.attachment.filename}"?`,
      message: `Tài liệu này sẽ bị xóa khỏi bài học "${entry.lesson.title}".`,
      confirmLabel: "Xóa file",
      danger: true,
    });
    if (!ok) return;
    try {
      const response = await fetch(
        `/api/lessons/${encodeURIComponent(entry.lesson.id)}/attachments/${encodeURIComponent(entry.attachment.id)}`,
        { method: "DELETE" }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể xóa file.");
      await loadLessons(entry.lesson.id);
      renderMaterialLibrary();
      showToast("Đã xóa tài liệu.");
    } catch (error) {
      showToast(error.message || "Không thể xóa tài liệu.");
    }
  }

  async function requestAttachmentClassification(lesson, attachment) {
    const response = await fetch(
      `/api/lessons/${encodeURIComponent(lesson.id)}/attachments/${encodeURIComponent(attachment.id)}/classify`,
      { method: "POST" }
    );
    const data = await response.json().catch(() => null);
    if (!data) throw new Error("Server trả về dữ liệu phân loại không hợp lệ.");
    if (!response.ok) throw new Error(data.error || "Không thể nhận diện tài liệu.");
    return data;
  }

  async function classifyAttachment(lesson, attachment, button = null) {
    if (button) {
      button.disabled = true;
      button.textContent = "Đang nhận diện...";
    }
    try {
      const result = await requestAttachmentClassification(lesson, attachment);
      if (lesson.file_lesson && result.category) state.activeTag = result.category;
      await loadLessons(lesson.id);
      showToast(`AI nhận diện: ${result.topic}${result.category ? ` · ${result.category}` : " · chưa ghép lĩnh vực"}`);
    } catch (error) {
      showToast(error.message || "Không thể nhận diện tài liệu.");
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Nhận diện AI";
      }
    }
  }

  async function openAttachmentPreview(lesson, attachment) {
    const url = `/api/lessons/${encodeURIComponent(lesson.id)}/attachments/${encodeURIComponent(attachment.id)}/preview`;
    const requestId = ++state.attachmentPreviewRequestId;
    state.previewedAttachmentId = attachment.id;
    state.previewedLessonId = lesson.id;
    el.attachmentViewerTitle.textContent = attachment.filename;
    el.attachmentViewerStatus.textContent = "Đang tải bản xem...";
    el.attachmentViewerFrame.classList.add("hidden");
    el.attachmentViewerFrame.src = "about:blank";
    el.attachmentViewerText.classList.add("hidden");
    el.attachmentViewerText.textContent = "";
    el.attachmentViewer.classList.remove("hidden");
    el.attachmentViewerDownload.href = `/api/lessons/${encodeURIComponent(lesson.id)}/attachments/${encodeURIComponent(attachment.id)}?download=1`;
    el.attachmentViewerDownload.setAttribute("download", attachment.filename);
    el.attachmentViewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (state.attachmentPreviewUrl) {
      URL.revokeObjectURL(state.attachmentPreviewUrl);
      state.attachmentPreviewUrl = "";
    }

    try {
      const response = await fetch(url);
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || "Không thể mở file.");
      }
      if (requestId !== state.attachmentPreviewRequestId) return;
      if ((response.headers.get("content-type") || "").includes("application/json")) {
        const data = await response.json();
        if (requestId !== state.attachmentPreviewRequestId) return;
        el.attachmentViewerText.textContent = data.text || "Tài liệu không có nội dung văn bản.";
        el.attachmentViewerText.classList.remove("hidden");
      } else {
        const blob = await response.blob();
        if (requestId !== state.attachmentPreviewRequestId) return;
        state.attachmentPreviewUrl = URL.createObjectURL(blob);
        el.attachmentViewerFrame.src = state.attachmentPreviewUrl;
        el.attachmentViewerFrame.classList.remove("hidden");
      }
      el.attachmentViewerStatus.textContent = "";
    } catch (error) {
      if (requestId !== state.attachmentPreviewRequestId) return;
      el.attachmentViewerStatus.textContent = error.message || "Không thể mở file.";
      showToast(error.message || "Không thể mở file.");
    }
  }

  function closeAttachmentPreview() {
    state.attachmentPreviewRequestId += 1;
    el.attachmentViewer.classList.add("hidden");
    el.attachmentViewerFrame.src = "about:blank";
    el.attachmentViewerText.textContent = "";
    el.attachmentViewerStatus.textContent = "";
    el.attachmentViewerDownload.removeAttribute("href");
    el.attachmentViewerDownload.removeAttribute("download");
    state.previewedAttachmentId = "";
    state.previewedLessonId = "";
    if (state.attachmentPreviewUrl) {
      URL.revokeObjectURL(state.attachmentPreviewUrl);
      state.attachmentPreviewUrl = "";
    }
  }

  function askGeminiAboutPreviewedFile() {
    const lesson = getSelectedLesson();
    const attachment = lesson && (lesson.attachments || []).find(
      (item) => item.id === state.previewedAttachmentId
    );
    if (!lesson || !attachment) {
      showToast("Không tìm thấy file đang mở.");
      return;
    }

    prepareGeminiForAttachment(
      lesson,
      attachment,
      `Hãy phân tích nội dung file "${attachment.filename}" và giải thích các ý chính bằng tiếng Việt.`
    );
  }

  function prepareGeminiForAttachment(lesson, attachment, prompt = "", notify = true) {
    const selectedLesson = getSelectedLesson();
    if (!selectedLesson || selectedLesson.id !== lesson.id) {
      showToast("Hãy mở đúng bài học trước khi gửi file cho Gemini.");
      return false;
    }
    if (!(selectedLesson.attachments || []).some((item) => item.id === attachment.id)) {
      showToast("File này không còn trong bài học.");
      return false;
    }
    state.geminiAttachmentIds = [attachment.id];
    renderGeminiSelectedFiles();
    el.geminiPromptInput.value = prompt;
    el.geminiIncludeContext.checked = true;
    el.geminiChatSection.scrollIntoView({ behavior: "smooth", block: "center" });
    el.geminiPromptInput.focus();
    if (notify) {
      showToast(`Đã chọn "${attachment.filename}" cho Gemini. Kiểm tra yêu cầu rồi bấm Gửi.`);
    }
    return true;
  }

  function runGeminiTaskForAttachment(lesson, attachment, prompt) {
    const queuedPrompt = el.geminiPromptInput.value;
    const queuedAttachmentIds = state.geminiAttachmentIds;
    const queuedFiles = state.geminiFiles;
    const includeContext = el.geminiIncludeContext.checked;
    const autoAppend = el.geminiAutoAppend.checked;
    if (!prepareGeminiForAttachment(lesson, attachment, prompt, false)) return;
    state.geminiFiles = [];
    renderGeminiSelectedFiles();
    el.geminiIncludeContext.checked = false;
    el.geminiAutoAppend.checked = false;
    el.geminiChatForm.requestSubmit();
    el.geminiPromptInput.value = queuedPrompt;
    state.geminiAttachmentIds = queuedAttachmentIds;
    state.geminiFiles = queuedFiles;
    renderGeminiSelectedFiles();
    el.geminiIncludeContext.checked = includeContext;
    el.geminiAutoAppend.checked = autoAppend;
    showToast(`Đang gửi "${attachment.filename}" cho Gemini...`);
  }

  function openQuestionSetModal(lesson, attachment) {
    state.questionAttachment = { lessonId: lesson.id, attachmentId: attachment.id };
    el.questionSetKind.value = "adaptive";
    el.questionSetCount.value = "5";
    el.questionSetDifficulty.value = "adaptive";
    if (el.questionSetCustomFocus) el.questionSetCustomFocus.value = "";
    el.questionSetModal.classList.remove("hidden");
    el.questionSetKind.focus();
  }

  function closeQuestionSetModal() {
    el.questionSetModal.classList.add("hidden");
    state.questionAttachment = null;
  }

  function createQuestionSet(event) {
    event.preventDefault();
    const selection = state.questionAttachment;
    const lesson = getSelectedLesson();
    if (!selection || !lesson || lesson.id !== selection.lessonId) {
      closeQuestionSetModal();
      showToast("Không tìm thấy bài học hoặc file đang chọn.");
      return;
    }

    const attachment = (lesson.attachments || []).find((item) => item.id === selection.attachmentId);
    if (!attachment) {
      closeQuestionSetModal();
      showToast("File này không còn trong bài học.");
      return;
    }

    closeQuestionSetModal();
    generateFileStudy(lesson, attachment, {
      questionCount: Number(el.questionSetCount.value) || 5,
      kind: el.questionSetKind.value,
      difficulty: el.questionSetDifficulty.value,
      customFocus: (el.questionSetCustomFocus?.value || "").trim(),
    });
  }

  function generateLessonFromAttachment(lesson, attachment) {
    const prompt = [
      `Tạo hoặc cập nhật bài học dựa trên file "${attachment.filename}" đã chọn; không dùng các file đính kèm khác làm nguồn.`,
      "Trước tiên nhận diện môn/chuyên ngành, chủ đề, phạm vi và loại tài liệu (lý thuyết, bài tập hay hỗn hợp) từ nội dung thật; không suy đoán theo tên file.",
      "Biến tài liệu thành bài giảng tự học chi tiết, không chỉ tóm tắt. Đi theo trình tự logic của tài liệu; nêu mục tiêu và kiến thức tiên quyết; giải nghĩa thuật ngữ; giải thích riêng từng khái niệm và mối liên hệ; nêu cách hoạt động theo bước, trường hợp áp dụng, giả định và giới hạn.",
      "Với công thức, định nghĩa mọi ký hiệu/đơn vị/điều kiện và minh họa phép tính từng bước nếu file có đủ dữ kiện. Với code, giải thích mục đích, đầu vào/đầu ra và phần quan trọng.",
      "Với bài tập, phân nhóm dạng bài, dạy phương pháp trước, giải mẫu từng bước, kiểm tra kết quả và chỉ ra lỗi thường gặp; với file hỗn hợp, nối phần lý thuyết với ví dụ tương ứng.",
      "Kết thúc bằng phần tổng kết kiến thức và các câu tự kiểm tra không kèm đáp án. Dẫn trang/mục chỉ khi xác định được từ tài liệu; nêu rõ nội dung mờ/thiếu/mâu thuẫn, tuyệt đối không bịa dữ kiện hoặc đáp án.",
      "Nội dung bài học hiện có chỉ để tránh lặp và giữ tiến độ, không dùng làm nguồn kiến thức; file đã chọn là nguồn tài liệu duy nhất.",
      "Không chép nguyên văn cả file, không tự bịa nội dung nguồn. Giữ nguyên tiến độ đã học; phần mới dùng tiêu đề Markdown cấp ## riêng.",
    ].join("\n");
    generateLessonWithGemini(prompt, [attachment.id]);
  }

  function renderGeminiSelectedFiles() {
    el.geminiSelectedFiles.innerHTML = "";
    const lesson = getSelectedLesson();
    const selectedAttachments = state.geminiAttachmentIds
      .map((id) => (lesson && lesson.attachments || []).find((attachment) => attachment.id === id))
      .filter(Boolean);
    if (state.geminiFiles.length === 0 && selectedAttachments.length === 0) {
      el.geminiSelectedFiles.classList.add("hidden");
      return;
    }
    el.geminiSelectedFiles.classList.remove("hidden");
    state.geminiFiles.forEach((file, idx) => {
      const chip = document.createElement("span");
      chip.className = "file-chip";
      chip.innerHTML = `<span>📎 ${escapeHtml(file.name)} (${formatBytes(file.size)})</span>`;
      const rm = document.createElement("button");
      rm.type = "button";
      rm.textContent = "×";
      rm.title = "Bỏ file này";
      rm.addEventListener("click", () => {
        state.geminiFiles.splice(idx, 1);
        renderGeminiSelectedFiles();
      });
      chip.appendChild(rm);
      el.geminiSelectedFiles.appendChild(chip);
    });
    selectedAttachments.forEach((attachment) => {
      const chip = document.createElement("span");
      chip.className = "file-chip";
      chip.innerHTML = `<span>📎 ${escapeHtml(attachment.filename)} (đã lưu)</span>`;
      const rm = document.createElement("button");
      rm.type = "button";
      rm.textContent = "×";
      rm.title = "Bỏ file này";
      rm.addEventListener("click", () => {
        state.geminiAttachmentIds = state.geminiAttachmentIds.filter((id) => id !== attachment.id);
        renderGeminiSelectedFiles();
      });
      chip.appendChild(rm);
      el.geminiSelectedFiles.appendChild(chip);
    });
  }

  async function appendTextToLesson(field, textToAppend) {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    const currentVal = (lesson[field] || "").trim();
    const updatedVal = currentVal ? `${currentVal}\n\n${textToAppend}` : textToAppend;

    const payload = {
      title: lesson.title,
      tags: lesson.tags || [],
      gemini_url: lesson.gemini_url || "",
      gemini_anchor: lesson.gemini_anchor || "",
      content: field === "content" ? updatedVal : lesson.content || "",
      notes: field === "notes" ? updatedVal : lesson.notes || "",
    };

    try {
      const res = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Update failed");
      await loadLessons(lesson.id);
      showToast(field === "content" ? "Đã chèn vào Nội dung bài học!" : "Đã chèn vào Ghi chú cá nhân!");
    } catch {
      showToast("Không thể lưu nội dung vào bài học.");
    }
  }

  function renderGeminiChat(lessonId) {
    const lesson = state.lessons.find((l) => l.id === lessonId);
    const history = (lesson && lesson.chat_history) || state.chatHistoryByLesson[lessonId] || [];
    el.geminiChatMessages.innerHTML = "";
    if (history.length === 0) {
      el.geminiChatMessages.innerHTML = `
        <div class="gemini-empty-msg">
          Đặt câu hỏi, đính kèm PDF/ảnh/văn bản hoặc hỏi về file đã lưu trong bài học này.
        </div>
      `;
      return;
    }

    history.forEach((msg) => {
      const bubble = document.createElement("div");
      bubble.className = `chat-bubble ${msg.role}`;

      const meta = document.createElement("div");
      meta.className = "chat-bubble-meta";
      meta.textContent = msg.role === "user" ? "Bạn" : "Gemini";
      bubble.appendChild(meta);

      if (msg.files && msg.files.length > 0) {
        const filesDiv = document.createElement("div");
        filesDiv.className = "chat-bubble-files";
        msg.files.forEach((fname) => {
          const tag = document.createElement("span");
          tag.className = "mini-tag";
          tag.textContent = fname;
          filesDiv.appendChild(tag);
        });
        bubble.appendChild(filesDiv);
      }

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "markdown-body";
      renderMarkdownInto(bodyDiv, msg.text);
      bubble.appendChild(bodyDiv);

      if (msg.role === "assistant") {
        const actions = document.createElement("div");
        actions.className = "chat-bubble-actions";

        const btnToContent = document.createElement("button");
        btnToContent.type = "button";
        btnToContent.className = "btn btn-secondary btn-sm";
        btnToContent.textContent = "Chèn vào Nội dung";
        btnToContent.addEventListener("click", () => appendTextToLesson("content", msg.text));

        const btnToNotes = document.createElement("button");
        btnToNotes.type = "button";
        btnToNotes.className = "btn btn-secondary btn-sm";
        btnToNotes.textContent = "Chèn vào Ghi chú";
        btnToNotes.addEventListener("click", () => appendTextToLesson("notes", msg.text));

        actions.append(btnToContent, btnToNotes);
        bubble.appendChild(actions);
      }

      el.geminiChatMessages.appendChild(bubble);
    });

    el.geminiChatMessages.scrollTop = el.geminiChatMessages.scrollHeight;
  }

  // Display type is huge; long Vietnamese titles step down instead of filling the screen.
  function setTitleScale(element, title) {
    const length = (title || "").length;
    element.dataset.scale = length > 60 ? "sm" : length > 30 ? "md" : "lg";
  }

  function selectFanCommand(command) {
    el.commandFan.querySelectorAll(".fan-command").forEach((item) => {
      item.classList.toggle("is-current", item === command);
    });
    el.commandHintText.textContent = command.dataset.hint || "";
  }

  function bindCommandFan() {
    const commands = [...el.commandFan.querySelectorAll(".fan-command")];
    commands.forEach((command) => {
      command.addEventListener("pointerenter", () => selectFanCommand(command));
      command.addEventListener("focus", () => selectFanCommand(command));
      if (command.dataset.proxy) {
        command.title = command.dataset.hint;
        command.addEventListener("click", () => document.getElementById(command.dataset.proxy).click());
      }
    });
    el.commandFan.addEventListener("keydown", (event) => {
      const visible = commands.filter((command) => !command.classList.contains("hidden"));
      const index = visible.indexOf(document.activeElement);
      const next = {
        ArrowDown: (index + 1) % visible.length,
        ArrowUp: (index - 1 + visible.length) % visible.length,
        Home: 0,
        End: visible.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      visible[next].focus();
    });
  }

  function renderRoyalProgressReport() {
    const total = state.lessons.length;
    const completed = state.lessons.filter((l) => l.completed).length;
    const todo = total - completed;
    const pinned = state.lessons.filter((l) => l.pinned).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const exp = completed * 40 + state.pomodoroSessions * 25;

    el.statTotal.textContent = String(total);
    el.statCompleted.textContent = `${completed} (${pct}%)`;
    el.statPomodoro.textContent = String(state.pomodoroSessions);
    el.statTodo.textContent = String(todo);
    el.statPinned.textContent = String(pinned);
    const now = new Date();
    if (el.homeDate) {
      el.homeDay.textContent = String(now.getDate());
      const weekday = document.createElement("strong");
      weekday.textContent = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(now);
      const day = document.createElement("span");
      day.className = "visually-hidden";
      day.textContent = `, ngày ${now.getDate()} `;
      const month = document.createElement("span");
      month.textContent = `Tháng ${now.getMonth() + 1} · ${now.getFullYear()}`;
      el.homeDate.replaceChildren(weekday, day, month);
    }
    if (el.topbarWeekday && el.topbarFullDate) {
      updateTopbarClock();
    }
    renderReviewSummary();
    el.homeTodoCount.textContent = String(todo);
    el.homeFocusSessions.textContent = String(state.pomodoroSessions);

    const unlearnedSections = state.lessons.reduce(
      (count, lesson) => count + (lesson.study_sections || []).filter(
        (section) => !section.learned && !section.archived
      ).length,
      0
    );
    el.homeUnlearnedCount.textContent = String(unlearnedSections);
    el.btnHomeUnlearned.disabled = unlearnedSections === 0;
    el.btnHomeUnlearned.title = unlearnedSections
      ? "Mở bài học đầu tiên có phần chưa học"
      : "Chưa có phần học nào cần theo dõi";

    const ranks = [
      { min: 0, max: 80, name: "Novice Scribe", next: "Scholar" },
      { min: 80, max: 200, name: "Scholar", next: "Archivist" },
      { min: 200, max: 400, name: "Archivist", next: "Grand Magister" },
      { min: 400, max: null, name: "Grand Magister", next: null },
    ];
    const currentRank = ranks.find((r) => r.max === null || exp < r.max) || ranks[ranks.length - 1];
    el.royalRankBadge.textContent = currentRank.name;
    el.royalRankNumeral.textContent = ["I", "II", "III", "IV"][ranks.indexOf(currentRank)];

    if (currentRank.next) {
      const span = currentRank.max - currentRank.min;
      const gained = exp - currentRank.min;
      const barPct = Math.max(4, Math.min(100, Math.round((gained / span) * 100)));
      el.royalExpText.textContent = `${exp} / ${currentRank.max} EXP · Tiếp theo: ${currentRank.next}`;
      el.royalExpBar.style.width = `${barPct}%`;
    } else {
      el.royalExpText.textContent = `${exp} EXP · Cấp bậc tối đa`;
      el.royalExpBar.style.width = "100%";
    }

    el.subjectMasteryList.innerHTML = "";
    if (state.tags.length === 0) {
      el.subjectMasteryList.innerHTML = `<div class="subject-empty-hint">Chưa có môn học nào. Hãy thêm môn học ở thanh bên trái.</div>`;
    } else {
      state.tags.forEach((tag) => {
        const subLessons = state.lessons.filter((l) =>
          (l.tags || []).some((t) => t.toLowerCase() === tag.toLowerCase())
        );
        const subDone = subLessons.filter((l) => l.completed).length;
        const subTotal = subLessons.length;
        const subPct = subTotal > 0 ? Math.round((subDone / subTotal) * 100) : 0;

        const row = document.createElement("button");
        row.type = "button";
        row.className = "mastery-row";
        row.title = `Lọc danh sách bài học theo môn "${tag}"`;
        row.innerHTML = `
          <div class="mastery-row-top">
            <span class="mastery-name">${escapeHtml(tag)}</span>
            <span class="mastery-meta">${subDone}/${subTotal} · ${subPct}%</span>
          </div>
          <div class="mastery-bar-track">
            <div class="mastery-bar-fill" style="width: ${subPct}%"></div>
          </div>
        `;
        row.addEventListener("click", () => {
          state.activeTag = tag;
          setStatusFilter("all");
          renderTagFilters();
          renderLessonList();
          revealLessonIndex();
          showToast(`Đang lọc môn học: ${tag}`);
        });
        el.subjectMasteryList.appendChild(row);
      });
    }

    const resumeLesson = state.lessons.find((l) => l.id === state.lastLessonId);
    const nextLesson = resumeLesson || state.lessons.find((l) => !l.completed) || state.lessons[0];
    el.homeIntroTitle.classList.toggle("hidden", Boolean(nextLesson));
    el.homeNextTitle.classList.toggle("hidden", !nextLesson);
    el.homeFocusKicker.classList.toggle("hidden", !nextLesson);
    el.fanNewLesson.classList.toggle("hidden", !nextLesson);
    el.fanCalendar.classList.toggle("hidden", !nextLesson);
    el.fanReview.classList.toggle("hidden", todo === 0);
    el.fanTodoCount.textContent = String(todo);
    if (nextLesson) {
      setTitleScale(el.homeNextTitle, nextLesson.title);
      const tags = (nextLesson.tags || []).join(" · ");
      el.homeFocusKicker.textContent = resumeLesson ? "Trang đã đánh dấu" : "Bài học đề xuất";
      el.homeNextTitle.textContent = nextLesson.title;
      el.homeNextMeta.textContent = [
        tags || "Bài học trong thư viện",
        nextLesson.completed ? "Đã ôn · có thể xem lại" : "Chưa đánh dấu đã ôn",
      ].join("  /  ");
      el.btnOpenLatestLesson.textContent = resumeLesson ? "Tiếp tục bài học" : "Bắt đầu học";
      el.btnOpenLatestLesson.title = resumeLesson
        ? `Quay lại bài "${resumeLesson.title}" tại vị trí đã lưu`
        : `Mở bài học "${nextLesson.title}"`;
      el.btnOpenLatestLesson.dataset.hint = resumeLesson
        ? "Mở lại bài tại đúng chỗ đã đánh dấu."
        : "Mở bài chưa ôn đầu tiên trong Sổ học.";
    } else {
      el.homeNextMeta.textContent = "Tạo bài học đầu tiên hoặc nhập tài liệu để bắt đầu.";
      el.btnOpenLatestLesson.textContent = "Tạo bài học đầu tiên";
      el.btnOpenLatestLesson.title = "";
      el.btnOpenLatestLesson.dataset.hint = "Soạn nhan đề, nội dung Markdown và ghi chú riêng.";
    }
    selectFanCommand(el.commandFan.querySelector(".fan-command.is-current:not(.hidden)") || el.btnOpenLatestLesson);

    if (total === 0) {
      el.royalEvaluationBox.textContent =
        "“Hành trình vạn dặm bắt đầu từ trang sách đầu tiên — hãy tạo bài học đầu tiên của bạn.”";
    } else if (todo === 0) {
      el.royalEvaluationBox.textContent =
        "“Xuất sắc! Toàn bộ bài học hiện tại đều đã được ôn tập trọn vẹn — sẵn sàng chinh phục kiến thức mới.”";
    } else if (pct >= 50) {
      el.royalEvaluationBox.textContent =
        `“Tiến độ rất tốt (${pct}%). Chỉ còn ${todo} bài chưa ôn — hãy bật đồng hồ tập trung để hoàn tất nốt hôm nay.”`;
    } else {
      el.royalEvaluationBox.textContent =
        `“Hiện có ${todo} bài cần ôn tập${pinned > 0 ? ` (trong đó ${pinned} bài đang ghim ưu tiên)` : ""}. Hãy chọn một bài ở bên trái để bắt đầu.”`;
    }
  }

  function renderStudySections(lesson) {
    const sections = lesson.study_sections || [];
    const learnedCount = sections.filter((section) => section.learned).length;
    el.studySectionsProgress.textContent = `${learnedCount}/${sections.length} phần đã học`;
    el.btnToggleArchivedSections.textContent = state.showArchivedSections ? "Ẩn phần đã gỡ" : "Phần đã gỡ";
    if (el.btnStudySectionsUnderstood) {
      const canConfirm = sections.length > 0 && (learnedCount === sections.length || lesson.completed);
      el.btnStudySectionsUnderstood.classList.toggle("hidden", !canConfirm);
      el.btnStudySectionsUnderstood.textContent = lesson.completed
        ? "✓ Đã hiểu — học bài tiếp"
        : "✓ Đã hiểu — hoàn tất bài";
    }
    el.studySectionsList.innerHTML = "";
    el.studySections.classList.toggle("hidden", sections.length === 0);

    const visibleSections = sections.filter((section) => {
      if (section.archived) return state.showArchivedSections;
      if (state.sectionFilter === "todo") return !section.learned;
      if (state.sectionFilter === "learned") return Boolean(section.learned);
      return true;
    });

    if (visibleSections.length === 0) {
      const empty = document.createElement("p");
      empty.className = "attachments-empty";
      empty.textContent = state.showArchivedSections
        ? "Chưa có phần học nào được gỡ."
        : "Không có phần học trong bộ lọc này.";
      el.studySectionsList.appendChild(empty);
      return;
    }

    visibleSections.forEach((section) => {
      const row = document.createElement("div");
      row.className = `study-section-row${section.archived ? " archived" : ""}`;
      const title = document.createElement("strong");
      title.innerHTML = formatInline(escapeHtml(section.title));
      const status = document.createElement("span");
      status.className = "study-section-status";
      status.textContent = section.archived ? "Đã gỡ · tiến độ được giữ" : section.learned ? "Đã học" : "Chưa học";

      const actions = document.createElement("div");
      actions.className = "attachment-actions";
      const statusButton = document.createElement("button");
      statusButton.type = "button";
      statusButton.className = "btn btn-secondary btn-sm";
      statusButton.textContent = section.archived
        ? "Khôi phục"
        : section.learned ? "Đánh dấu chưa học" : "Đánh dấu đã học";
      statusButton.addEventListener("click", () => {
        updateStudySection(section, section.archived
          ? { archived: false }
          : { learned: !section.learned });
      });
      actions.appendChild(statusButton);

      if (section.learned && !section.archived) {
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "btn btn-danger-outline btn-sm";
        removeButton.textContent = "Gỡ khỏi bài";
        removeButton.title = "Ẩn nội dung đã học nhưng vẫn giữ trạng thái để theo dõi";
        removeButton.addEventListener("click", () => {
          updateStudySection(section, { archived: true });
        });
        actions.appendChild(removeButton);
      }

      row.append(title, status, actions);
      el.studySectionsList.appendChild(row);
    });
  }

  async function updateStudySection(section, updates) {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    try {
      const response = await fetch(
        `/api/lessons/${encodeURIComponent(lesson.id)}/sections/${encodeURIComponent(section.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể cập nhật tiến độ phần học.");
      await loadLessons(lesson.id);
      showToast(updates.archived ? "Đã gỡ nội dung và giữ lại trạng thái đã học." : "Đã cập nhật tiến độ phần học.");
    } catch (error) {
      showToast(error.message || "Không thể cập nhật tiến độ phần học.");
    }
  }

  function playInkWipe() {
    const pane = el.readerPane.getBoundingClientRect();
    el.inkWipe.style.left = `${pane.left}px`;
    el.inkWipe.style.top = `${pane.top}px`;
    el.inkWipe.classList.remove("is-running");
    void el.inkWipe.offsetWidth;
    el.inkWipe.classList.add("is-running");
  }

  function triggerGrimoireTransition(element, className = "grimoire-enter") {
    if (!element) return;
    playInkWipe();
    element.classList.remove("grimoire-enter", "grimoire-cover-enter");
    void element.offsetWidth;
    element.classList.add(className);
    const cleanup = () => {
      element.classList.remove("grimoire-enter", "grimoire-cover-enter");
      if (element === el.readView) {
        updateLessonReadingProgress();
      }
    };
    element.addEventListener("animationend", cleanup, { once: true });
    setTimeout(cleanup, 320);
  }

  function renderFolioBreadcrumb(lesson) {
    if (!el.folioBreadcrumb || !lesson) return;
    const subjectText = (lesson.tags && lesson.tags.length > 0)
      ? lesson.tags.join(" · ")
      : "Chung";
    if (el.breadcrumbSubject) el.breadcrumbSubject.textContent = subjectText;
    if (el.breadcrumbLesson) {
      el.breadcrumbLesson.textContent = lesson.title || "Bài học chưa đặt tên";
      el.breadcrumbLesson.title = lesson.title || "";
    }
    if (el.breadcrumbRankStatus) {
      let pct = null;
      const attempt = lesson.lesson_quiz && lesson.lesson_quiz.last_attempt;
      const fileResult = lesson.file_study && lesson.file_study.result;
      if (attempt && Number(attempt.total) > 0) {
        pct = Math.round((Number(attempt.score || 0) / Number(attempt.total)) * 100);
      } else if (fileResult && Number(fileResult.question_count) > 0) {
        pct = Math.round((Number(fileResult.correct_count || 0) / Number(fileResult.question_count)) * 100);
      }
      const rank = pct !== null
        ? RENAISSANCE_QUIZ_RANKS.find((r) => pct >= r.minPct && pct <= r.maxPct)
        : null;
      if (rank) {
        el.breadcrumbRankStatus.textContent = `${rank.shortTitle} · ${pct}%`;
        el.breadcrumbRankStatus.title = `${rank.title} (${pct}%)`;
        el.breadcrumbRankStatus.classList.remove("hidden");
      } else {
        el.breadcrumbRankStatus.classList.add("hidden");
      }
    }
    if (el.breadcrumbReviewStatus) {
      const done = Boolean(lesson.completed);
      el.breadcrumbReviewStatus.textContent = done ? "✓ Đã ôn" : "○ Chưa ôn";
      el.breadcrumbReviewStatus.className = `folio-status-chip ${done ? "is-reviewed" : "is-pending"}`;
    }
    if (el.breadcrumbLockStatus) {
      const editing = state.mode === "edit" || state.mode === "create";
      el.breadcrumbLockStatus.textContent = editing ? "Đang sửa" : "Chỉ đọc";
      el.breadcrumbLockStatus.className = `folio-status-chip ${editing ? "is-editing" : "is-locked"}`;
    }
  }

  function getSelectedLessonQuizCount() {
    if (el.lessonQuizCountSelect?.value === "custom") {
      const val = Number(el.lessonQuizCountCustom?.value || 10);
      return Number.isFinite(val) ? Math.max(1, Math.min(50, Math.round(val))) : 10;
    }
    return Number(el.lessonQuizCountSelect?.value || 8);
  }

  function buildLessonQuizPromptPreview(lesson) {
    if (!lesson) return "";
    const count = getSelectedLessonQuizCount();
    const focusMode = el.lessonQuizFocusSelect?.value || "toan_dien";
    const customFocus = (el.lessonQuizCustomInput?.value || "").trim();

    const focusDesc = {
      toan_dien: "Toàn diện — phân bố đều qua mọi mục, bảng biểu, ví dụ và các điểm dễ nhầm lẫn trong bài.",
      chi_tiet: "Cực kỳ chi tiết — soi kỹ từng ngoại lệ, bảng đối chiếu, ghi chú nhỏ và bẫy thường gặp.",
      van_dung: "Vận dụng thực tế — đặt tình huống, điền khuyết hoặc phân tích câu mẫu/code theo đúng lý thuyết.",
    }[focusMode] || "Toàn diện";

    const tags = (lesson.tags || []).join(", ") || "Chung";
    const content = (lesson.content || "").trim();
    const notes = (lesson.notes || "").trim();
    const extra = customFocus ? `\n- Trọng tâm ưu tiên: ${customFocus}` : "";
    const notesPart = notes ? `\n\n### GHI CHÚ CÁ NHÂN:\n${notes}` : "";

    return `Bạn là trợ giảng chuyên sâu. Hãy đọc thật kỹ toàn bộ NỘI DUNG BÀI HỌC bên dưới và tạo đúng ${count} câu hỏi trắc nghiệm 4 lựa chọn bám sát từng chi tiết nhỏ trong bài.

Thông tin yêu cầu:
- Bài học: ${lesson.title || "Bài học"} (${tags})
- Độ sâu: ${focusDesc}${extra}
- Yêu cầu nội dung: Mọi câu hỏi phải lấy từ chi tiết thực tế trong bài (giữ nguyên thuật ngữ, từ vựng, công thức/code), không hỏi chung chung; đáp án nhiễu phải phản ánh đúng lỗi hay nhầm.
- Phân bổ đáp án: PHẢI phân bổ vị trí đáp án đúng đồng đều, ngẫu nhiên qua cả 4 vị trí 0, 1, 2, 3 (A, B, C, D) — TUYỆT ĐỐI KHÔNG đặt toàn bộ đáp án đúng ở 0 (A). Phần giải thích hãy giải thích theo nội dung, không ghi "phương án A/đầu tiên".

BẮT BUỘC trả về duy nhất 1 code block JSON hợp lệ theo đúng cấu trúc sau để tôi dán trực tiếp vào ứng dụng học tập (không cần thêm giải thích dài dòng bên ngoài JSON):
\`\`\`json
{
  "quiz_title": "Ôn tập: ${lesson.title || "Bài học"}",
  "questions": [
    {
      "source_section": "Tên mục / quy tắc đang kiểm tra trong bài",
      "question": "Nội dung câu hỏi chi tiết",
      "options": ["Phương án A", "Phương án B", "Phương án C", "Phương án D"],
      "correct_index": 2,
      "explanation": "Giải thích chi tiết bằng tiếng Việt vì sao đáp án này đúng và các đáp án khác sai dựa trên bài học."
    }
  ]
}
\`\`\`
Lưu ý: \`correct_index\` là số nguyên 0, 1, 2 hoặc 3 tương ứng với vị trí trong \`options\`.

### NỘI DUNG BÀI HỌC:
${content}${notesPart}`;
  }

  function refreshLessonQuizPromptPreview() {
    const lesson = getSelectedLesson();
    if (!lesson || !el.lessonQuizPromptPreview) return;
    el.lessonQuizPromptPreview.value = buildLessonQuizPromptPreview(lesson);
    if (el.btnOpenGeminiForQuiz) {
      el.btnOpenGeminiForQuiz.href = lesson.gemini_url || state.defaultGeminiUrl || "https://gemini.google.com/app";
    }
  }

  function openLessonQuizModal() {
    const lesson = getSelectedLesson();
    if (!lesson || !el.lessonQuizModal) return;
    if (el.lessonQuizModalStatus) {
      el.lessonQuizModalStatus.classList.add("hidden");
      el.lessonQuizModalStatus.textContent = "";
    }
    if (el.lessonQuizPasteInput) el.lessonQuizPasteInput.value = "";
    if (el.btnConfirmLessonQuiz) el.btnConfirmLessonQuiz.disabled = false;
    if (el.btnImportLessonQuiz) el.btnImportLessonQuiz.disabled = false;
    refreshLessonQuizPromptPreview();
    el.lessonQuizModal.classList.remove("hidden");
  }

  function closeLessonQuizModal() {
    if (!el.lessonQuizModal) return;
    el.lessonQuizModal.classList.add("hidden");
  }

  function renderQuizOptions(options, { chosen, correctIndex, graded, onSelect }) {
    const group = document.createElement("div");
    group.className = "lesson-quiz-options";

    options.forEach((text, index) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "lesson-quiz-option";
      option.disabled = graded;
      option.classList.toggle("selected", index === chosen);

      const letter = document.createElement("span");
      letter.className = "lesson-quiz-option-letter";
      letter.textContent = "ABCD"[index] || String(index + 1);

      const label = document.createElement("span");
      label.className = "lesson-quiz-option-label";
      label.innerHTML = formatInline(escapeHtml(text));
      option.append(letter, label);

      if (graded) {
        const correct = index === correctIndex;
        if (correct || index === chosen) {
          option.classList.add(correct ? "is-correct" : "is-wrong");
          const status = document.createElement("span");
          status.className = "lesson-quiz-option-status";
          status.textContent = correct ? "✓ Đáp án đúng" : "✕ Bạn chọn sai";
          option.appendChild(status);
        }
      } else {
        option.setAttribute("aria-pressed", String(index === chosen));
        option.addEventListener("click", () => {
          const previous = group.querySelector(".selected");
          if (previous === option) return;
          if (previous) {
            previous.classList.remove("selected", "is-picking");
            previous.setAttribute("aria-pressed", "false");
          }
          option.classList.add("selected", "is-picking");
          option.setAttribute("aria-pressed", "true");
          onSelect(index);
        });
      }

      group.appendChild(option);
    });

    return group;
  }

  function updateLessonQuizAnswerProgress(questions) {
    const answered = questions.filter((question) => Number.isInteger(state.lessonQuizDraftAnswers[question.id])).length;
    el.lessonQuizProgressText.textContent = `Đã chọn ${answered}/${questions.length} câu`;
    el.btnLessonQuizSubmit.disabled = answered < questions.length;
  }

  function renderLessonQuiz(lesson) {
    if (!el.lessonQuizSection) return;
    const quiz = lesson && lesson.lesson_quiz;
    const questions = quiz && Array.isArray(quiz.questions) ? quiz.questions : [];
    const hasQuiz = questions.length > 0;
    el.lessonQuizSection.classList.toggle("hidden", !hasQuiz);

    if (el.btnGenerateLessonQuiz) {
      el.btnGenerateLessonQuiz.textContent = hasQuiz
        ? "✦ Tạo lại câu hỏi ôn tập"
        : "✦ Tạo câu hỏi ôn tập";
    }

    if (!hasQuiz) return;

    if (state.lessonQuizActiveLessonId !== lesson.id || state.lessonQuizCreatedAt !== quiz.created_at) {
      state.lessonQuizActiveLessonId = lesson.id;
      state.lessonQuizCreatedAt = quiz.created_at || "";
      const attempt = quiz.last_attempt;
      const unfinished = readQuizDraft("lesson", lesson.id, state.lessonQuizCreatedAt, questions);
      if (unfinished) {
        state.lessonQuizDraftAnswers = unfinished;
        state.lessonQuizSubmitted = false;
      } else if (attempt && attempt.answers && typeof attempt.answers === "object") {
        state.lessonQuizDraftAnswers = { ...attempt.answers };
        state.lessonQuizSubmitted = true;
      } else {
        state.lessonQuizDraftAnswers = {};
        state.lessonQuizSubmitted = false;
      }
    }

    const focusLabels = {
      toan_dien: "Toàn diện",
      chi_tiet: "Cực kỳ chi tiết",
      van_dung: "Vận dụng thực tế",
    };
    if (el.lessonQuizTitle) {
      el.lessonQuizTitle.textContent = quiz.quiz_title || "Câu hỏi ôn tập chi tiết";
    }
    if (el.lessonQuizMeta) {
      const modeLabel = focusLabels[quiz.focus_mode] || "Toàn diện";
      el.lessonQuizMeta.textContent = `${questions.length} câu hỏi · Chế độ: ${modeLabel}`;
    }

    const answers = state.lessonQuizDraftAnswers || {};
    const submitted = Boolean(state.lessonQuizSubmitted);

    if (submitted) {
      const score = questions.filter((question) => answers[question.id] === question.correct_index).length;
      renderLessonQuizResultBanner(lesson, score, questions.length);
    } else {
      el.lessonQuizResultBanner.classList.add("hidden");
      el.lessonQuizResultBanner.replaceChildren();
    }

    el.btnLessonQuizSubmit.classList.toggle("hidden", submitted);
    if (submitted) {
      el.lessonQuizProgressText.textContent = lesson.completed
        ? "Bài học đã được xác nhận là đã ôn. Bạn có thể làm lại hoặc chuyển sang bài tiếp theo."
        : "Đã chấm điểm. Bấm 'Đã hiểu — hoàn tất' để xác nhận đã học xong bài này.";
    } else {
      updateLessonQuizAnswerProgress(questions);
    }
    if (el.btnLessonQuizRetry) {
      el.btnLessonQuizRetry.classList.toggle("hidden", !submitted);
    }
    if (el.btnLessonQuizUnderstood) {
      el.btnLessonQuizUnderstood.classList.toggle("hidden", !submitted);
      el.btnLessonQuizUnderstood.textContent = lesson.completed
        ? "✓ Đã hiểu — chuyển sang bài tiếp theo"
        : "✓ Đã hiểu — hoàn tất & học bài tiếp";
    }

    el.lessonQuizQuestions.replaceChildren();
    questions.forEach((q, idx) => {
      const card = document.createElement("article");
      card.className = "lesson-quiz-item";

      const top = document.createElement("div");
      top.className = "lesson-quiz-item-top";

      const num = document.createElement("span");
      num.className = "lesson-quiz-number";
      num.innerHTML = `Câu <b>${String(idx + 1).padStart(2, "0")}</b>`;
      top.appendChild(num);

      if (q.source_section) {
        const src = document.createElement("span");
        src.className = "lesson-quiz-source-tag";
        src.textContent = q.source_section;
        top.appendChild(src);
      }

      const qText = document.createElement("div");
      qText.className = "lesson-quiz-question-text";
      qText.innerHTML = formatInline(escapeHtml(q.question || ""));

      const optsWrap = renderQuizOptions(q.options || [], {
        chosen: answers[q.id],
        correctIndex: q.correct_index,
        graded: submitted,
        onSelect: (index) => {
          state.lessonQuizDraftAnswers[q.id] = index;
          writeQuizDraft("lesson", lesson.id, state.lessonQuizCreatedAt, state.lessonQuizDraftAnswers);
          updateLessonQuizAnswerProgress(questions);
        },
      });

      card.append(top, qText, optsWrap);

      if (submitted && q.explanation) {
        const exp = document.createElement("div");
        exp.className = "lesson-quiz-explanation";
        exp.innerHTML = `<strong>Giải thích:</strong> ${formatInline(escapeHtml(q.explanation))}`;
        card.appendChild(exp);
      }

      el.lessonQuizQuestions.appendChild(card);
    });

    typesetMath(el.lessonQuizQuestions);
  }

  async function generateLessonQuizFromContent() {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    const questionCount = getSelectedLessonQuizCount();
    const focusMode = el.lessonQuizFocusSelect?.value || "toan_dien";
    const customFocus = (el.lessonQuizCustomInput?.value || "").trim();

    if (el.btnConfirmLessonQuiz) el.btnConfirmLessonQuiz.disabled = true;
    if (el.lessonQuizModalStatus) {
      el.lessonQuizModalStatus.textContent = `Gemini đang đọc chi tiết bài "${lesson.title}" và soạn ${questionCount} câu hỏi ôn tập...`;
      el.lessonQuizModalStatus.classList.remove("hidden");
    }

    try {
      const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/generate-quiz`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question_count: questionCount,
          focus_mode: focusMode,
          custom_focus: customFocus,
        }),
      });
      const rawText = await response.text();
      let data = null;
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        if (response.status === 404) {
          throw new Error("Server Flask chưa nạp API mới (HTTP 404). Hãy tắt và chạy lại server (app.py / file .bat) rồi thử lại.");
        }
        throw new Error(`Server trả về phản hồi không hợp lệ (HTTP ${response.status}).`);
      }
      if (!response.ok) throw new Error(data.error || "Không thể tạo bộ câu hỏi.");

      closeLessonQuizModal();
      state.lessonQuizDraftAnswers = {};
      state.lessonQuizSubmitted = false;
      await loadLessons(lesson.id);
      showToast(`Đã tạo ${data.lesson?.lesson_quiz?.questions?.length || questionCount} câu hỏi ôn tập từ bài học!`);
      requestAnimationFrame(() => {
        el.lessonQuizSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (error) {
      if (el.lessonQuizModalStatus) {
        el.lessonQuizModalStatus.textContent = error.message || "Không thể tạo câu hỏi.";
        el.lessonQuizModalStatus.classList.remove("hidden");
      }
    } finally {
      if (el.btnConfirmLessonQuiz) el.btnConfirmLessonQuiz.disabled = false;
    }
  }

  function parsePastedLessonQuiz(rawText, lesson, focusMode, customFocus) {
    let cleaned = String(rawText || "").trim();
    if (!cleaned) {
      throw new Error("Bạn chưa dán nội dung câu hỏi từ Gemini vào ô Bước 2.");
    }

    const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch && fenceMatch[1]) {
      cleaned = fenceMatch[1].trim();
    } else {
      const firstObj = cleaned.indexOf("{");
      const lastObj = cleaned.lastIndexOf("}");
      const firstArr = cleaned.indexOf("[");
      const lastArr = cleaned.lastIndexOf("]");
      if (firstObj !== -1 && lastObj > firstObj && (firstArr === -1 || firstObj < firstArr)) {
        cleaned = cleaned.slice(firstObj, lastObj + 1);
      } else if (firstArr !== -1 && lastArr > firstArr) {
        cleaned = cleaned.slice(firstArr, lastArr + 1);
      }
    }

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error("Không đọc được định dạng JSON từ nội dung đã dán. Hãy đảm bảo bạn copy trọn vẹn khối ```json ... ``` mà Gemini trả về.");
    }

    const rawQuestions = Array.isArray(parsed) ? parsed : parsed?.questions;
    if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) {
      throw new Error("Không tìm thấy danh sách câu hỏi (`questions`) trong nội dung đã dán.");
    }

    const letterMap = { A: 0, B: 1, C: 2, D: 3 };
    const normalized = [];
    rawQuestions.forEach((q, idx) => {
      if (!q || typeof q !== "object") return;
      const question = String(q.question || "").trim();
      const options = Array.isArray(q.options) ? q.options.map((o) => String(o || "").trim()) : [];
      let correctIdx = q.correct_index;
      if (typeof correctIdx === "string") {
        const up = correctIdx.trim().toUpperCase();
        if (up in letterMap) correctIdx = letterMap[up];
        else if (/^[0-3]$/.test(up)) correctIdx = Number(up);
      }
      if (
        !question ||
        options.length !== 4 ||
        options.some((o) => !o) ||
        !Number.isInteger(correctIdx) ||
        correctIdx < 0 ||
        correctIdx > 3
      ) {
        return;
      }
      const hasPositionalOption = options.some((opt) =>
        /tất cả|cả\s+[a-d]\s+và\s+[a-d]|không có đáp án nào/i.test(opt)
      );
      let finalOptions = options;
      let finalCorrectIdx = correctIdx;
      if (!hasPositionalOption) {
        const paired = options.map((opt, optIndex) => ({ opt, isCorrect: optIndex === correctIdx }));
        for (let i = paired.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = paired[i];
          paired[i] = paired[j];
          paired[j] = tmp;
        }
        finalOptions = paired.map((entry) => entry.opt);
        finalCorrectIdx = paired.findIndex((entry) => entry.isCorrect);
      }

      normalized.push({
        id: `lq${normalized.length + 1}`,
        source_section: String(q.source_section || "").trim() || `Mục ${idx + 1}`,
        question,
        options: finalOptions,
        correct_index: finalCorrectIdx,
        explanation: String(q.explanation || "").trim() || "Xem lại phần lý thuyết tương ứng trong bài học.",
      });
    });

    if (!normalized.length) {
      throw new Error("Không có câu hỏi nào đủ 4 đáp án hợp lệ. Hãy kiểm tra lại JSON từ Gemini.");
    }

    return {
      quiz_title: (!Array.isArray(parsed) && String(parsed?.quiz_title || "").trim()) || `Ôn tập: ${lesson.title || "Bài học"}`,
      focus_mode: focusMode,
      custom_focus: customFocus,
      questions: normalized,
    };
  }

  async function importLessonQuizFromPaste() {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    const focusMode = el.lessonQuizFocusSelect?.value || "toan_dien";
    const customFocus = (el.lessonQuizCustomInput?.value || "").trim();

    let quizPayload;
    try {
      quizPayload = parsePastedLessonQuiz(
        el.lessonQuizPasteInput?.value || "",
        lesson,
        focusMode,
        customFocus
      );
    } catch (error) {
      if (el.lessonQuizModalStatus) {
        el.lessonQuizModalStatus.textContent = error.message;
        el.lessonQuizModalStatus.classList.remove("hidden");
      }
      return;
    }

    if (el.btnImportLessonQuiz) el.btnImportLessonQuiz.disabled = true;
    try {
      const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/import-quiz`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lesson_quiz: quizPayload }),
      });
      const rawText = await response.text();
      let data = null;
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        throw new Error(
          response.status === 404
            ? "Server Flask chưa nạp API mới (HTTP 404). Hãy tắt và chạy lại server rồi thử lại."
            : `Server trả về phản hồi không hợp lệ (HTTP ${response.status}).`
        );
      }
      if (!response.ok) throw new Error(data.error || "Không thể lưu bộ câu hỏi.");

      closeLessonQuizModal();
      state.lessonQuizDraftAnswers = {};
      state.lessonQuizSubmitted = false;
      await loadLessons(lesson.id);
      showToast(`Đã tạo ngay ${quizPayload.questions.length} câu hỏi ôn tập từ Gemini!`);
      requestAnimationFrame(() => {
        el.lessonQuizSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (error) {
      if (el.lessonQuizModalStatus) {
        el.lessonQuizModalStatus.textContent = error.message || "Không thể lưu bộ câu hỏi.";
        el.lessonQuizModalStatus.classList.remove("hidden");
      }
    } finally {
      if (el.btnImportLessonQuiz) el.btnImportLessonQuiz.disabled = false;
    }
  }

  const RENAISSANCE_QUIZ_RANKS = [
    {
      tier: 1,
      minPct: 0,
      maxPct: 29,
      rangeLabel: "< 30%",
      title: "Học Việc (Apprendista)",
      shortTitle: "Apprendista",
      icon: "📜",
      proclamation:
        "Ánh sáng tri thức nơi thư viện Florence chỉ vừa hé mở trước mắt bạn. Mọi bậc thầy vĩ đại nhất thời Phục Hưng đều từng khởi đầu từ vị trí người học việc — hãy đọc kỹ lại phần giải thích bên dưới và rèn lại tay nghề ở lượt tiếp theo!",
    },
    {
      tier: 2,
      minPct: 30,
      maxPct: 49,
      rangeLabel: "30%–49%",
      title: "Thị Dân (Cittadino)",
      shortTitle: "Cittadino",
      icon: "🏛️",
      proclamation:
        "Bạn đã nắm được những quy tắc nền tảng của thành bang tri thức và đang từng bước tiến bộ rõ rệt. Chỉ cần củng cố thêm các ngoại lệ và ví dụ cốt lõi, xưởng chế tác của bạn sẽ sớm bứt phá.",
    },
    {
      tier: 3,
      minPct: 50,
      maxPct: 69,
      rangeLabel: "50%–69%",
      title: "Nghệ Nhân (Artigiano)",
      shortTitle: "Artigiano",
      icon: "🎨",
      proclamation:
        "Tay nghề vững vàng! Bạn đã tạo ra được nhiều câu trả lời chuẩn xác như một nghệ nhân thực thụ trong xưởng vẽ Florence. Hãy tinh chỉnh thêm những chi tiết dễ nhầm để vươn lên hàng ngũ hiền triết.",
    },
    {
      tier: 4,
      minPct: 70,
      maxPct: 84,
      rangeLabel: "70%–84%",
      title: "Học Giả (Umanista)",
      shortTitle: "Umanista",
      icon: "✒️",
      proclamation:
        "Tư duy sắc bén và am hiểu sâu sắc! Bạn đang tiếp thu tinh hoa kiến thức với phong thái của một bậc hiền triết Nhân Văn tại Florence, vượt qua phần lớn cạm bẫy trong bài.",
    },
    {
      tier: 5,
      minPct: 85,
      maxPct: 94,
      rangeLabel: "85%–94%",
      title: "Bậc Thầy (Maestro)",
      shortTitle: "Maestro",
      icon: "⚜️",
      proclamation:
        "Xuất sắc tuyệt vời! Bạn đã chạm tới trình độ tinh hoa, xứng danh những bậc thầy nghệ thuật và khoa học vĩ đại thời Phục Hưng. Vương miện vinh quang tối thượng chỉ còn cách bạn một bước chân nữa!",
    },
    {
      tier: 6,
      minPct: 95,
      maxPct: 100,
      rangeLabel: "95%–100%",
      title: "Hoàng Đế Phục Hưng (Imperatore del Rinascimento)",
      shortTitle: "Imperatore",
      icon: "👑",
      proclamation:
        "Vinh quang bất diệt! Với sự chuẩn xác gần như tuyệt đối, bạn đã thống trị hoàn toàn kho tàng tri thức của bài học này và chính thức đăng quang ngôi vị Hoàng Đế Phục Hưng!",
    },
  ];

  function focusQuizContent(target) {
    if (!target) return;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    target.scrollIntoView({ behavior, block: "start" });
  }

  function revealQuizRank(banner) {
    requestAnimationFrame(() => {
      if (banner.classList.contains("hidden") || !banner.getClientRects().length) return;
      banner.classList.add("is-revealing");
      focusQuizContent(banner);
    });
  }

  function renderRenaissanceRankBannerInto(banner, score, total, feedback, handlers = {}) {
    if (!banner || !total) return;

    const pct = Math.round((score / total) * 100);
    const rankIndex = RENAISSANCE_QUIZ_RANKS.findIndex(
      (r) => pct >= r.minPct && pct <= r.maxPct
    );
    const currentRank = RENAISSANCE_QUIZ_RANKS[rankIndex >= 0 ? rankIndex : 0];
    const nextRank = rankIndex >= 0 && rankIndex < RENAISSANCE_QUIZ_RANKS.length - 1
      ? RENAISSANCE_QUIZ_RANKS[rankIndex + 1]
      : null;

    banner.className = `lesson-quiz-result-banner rank-${currentRank.tier}`;

    let nextHintHtml = "";
    if (nextRank) {
      const neededTotal = Math.ceil((nextRank.minPct / 100) * total);
      const neededMore = Math.max(1, neededTotal - score);
      nextHintHtml = `Chỉ cần đúng thêm <strong>${neededMore} câu</strong> nữa ở lượt tới, bạn sẽ chính thức được sắc phong lên bậc <strong>${escapeHtml(nextRank.title)}</strong>!`;
    } else if (pct < 100) {
      const toPerfect = total - score;
      nextHintHtml = `Bạn đã bước lên ngai vàng <strong>Hoàng Đế Phục Hưng</strong>! Chỉ còn <strong>${toPerfect} câu</strong> nữa để đạt điểm tuyệt đối 100% — hãy bảo vệ ngôi vị ở lượt thử nâng cao nhé.`;
    } else {
      nextHintHtml = `Điểm số tuyệt đối <strong>100%</strong>! Hãy bảo vệ ngai vàng Hoàng Đế Phục Hưng bằng một bộ đề <em>Cực kỳ chi tiết</em> hoặc bài học mới tiếp theo.`;
    }

    const numerals = ["I", "II", "III", "IV", "V", "VI"];
    const ladderHtml = RENAISSANCE_QUIZ_RANKS.map((r, idx) => {
      const stateCls = idx === rankIndex ? "current" : idx < rankIndex ? "reached" : "";
      return `
        <div class="quiz-rank-node ${stateCls}" ${idx === rankIndex ? 'aria-current="true"' : ""} title="${escapeHtml(r.title)} (${r.rangeLabel})">
          <span class="quiz-rank-node-icon" aria-hidden="true">${numerals[idx]}</span>
          <span class="quiz-rank-node-name">${escapeHtml(r.shortTitle)}</span>
          <span class="quiz-rank-node-pct">${r.rangeLabel}</span>
        </div>
      `;
    }).join("");

    const [rankName, rankItalian] = currentRank.title.slice(0, -1).split(" (");

    banner.innerHTML = `
      <div class="quiz-honor-top">
        <div class="quiz-honor-title-wrap">
          <div class="quiz-honor-emblem" aria-hidden="true"><span>${numerals[currentRank.tier - 1]}</span></div>
          <div>
            <span class="quiz-honor-kicker">Bảng vàng phong tước</span>
            <h3 class="quiz-honor-rank-name">${escapeHtml(rankName)}</h3>
            <span class="quiz-honor-italian" lang="it">${escapeHtml(rankItalian)}</span>
          </div>
        </div>
        <div class="quiz-honor-score-box">
          <span class="quiz-honor-score-value">${pct}%</span>
          <span class="quiz-honor-score-label">${score}/${total} câu đúng</span>
        </div>
      </div>
      <div class="quiz-honor-invite-actions">
        <button type="button" class="btn btn-primary btn-sm quiz-feedback-btn" data-quiz-action="feedback">Xem lời giải <span aria-hidden="true">↓</span></button>
        <button type="button" class="btn btn-secondary btn-sm" data-quiz-action="retry">Làm lại</button>
        <button type="button" class="btn btn-secondary btn-sm" data-quiz-action="regenerate">Tạo bộ đề mới</button>
        ${typeof handlers.onUnderstood === "function" ? `<button type="button" class="btn btn-secondary btn-sm" data-quiz-action="understood">${escapeHtml(handlers.understoodLabel || "✓ Đã hiểu — hoàn tất & học bài tiếp")}</button>` : ""}
      </div>
      <p class="quiz-honor-proclamation">${escapeHtml(currentRank.proclamation)}</p>
      <div class="quiz-rank-progression">
        <div class="quiz-rank-ladder">${ladderHtml}</div>
        <p class="quiz-rank-next-hint">${nextHintHtml}</p>
      </div>
    `;

    banner.querySelector('[data-quiz-action="feedback"]').addEventListener("click", () => {
      focusQuizContent(feedback.firstElementChild);
    });
    const retryBtn = banner.querySelector('[data-quiz-action="retry"]');
    if (retryBtn && typeof handlers.onRetry === "function") {
      retryBtn.addEventListener("click", handlers.onRetry);
    }
    const regenBtn = banner.querySelector('[data-quiz-action="regenerate"]');
    if (regenBtn && typeof handlers.onRegenerate === "function") {
      regenBtn.addEventListener("click", handlers.onRegenerate);
    }
    const understoodBtn = banner.querySelector('[data-quiz-action="understood"]');
    if (understoodBtn && typeof handlers.onUnderstood === "function") {
      understoodBtn.addEventListener("click", () => handlers.onUnderstood(understoodBtn));
    }
  }

  function renderLessonQuizResultBanner(lesson, score, total) {
    renderRenaissanceRankBannerInto(el.lessonQuizResultBanner, score, total, el.lessonQuizQuestions, {
      understoodLabel: lesson.completed
        ? "✓ Đã hiểu — chuyển sang bài tiếp theo"
        : "✓ Đã hiểu — hoàn tất & học bài tiếp",
      onRetry: () => {
        state.lessonQuizDraftAnswers = {};
        state.lessonQuizSubmitted = false;
        renderLessonQuiz(lesson);
        requestAnimationFrame(() => {
          const target = el.lessonQuizQuestions?.firstElementChild || el.lessonQuizSection;
          target?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      },
      onRegenerate: openLessonQuizModal,
      onUnderstood: (btn) => completeLessonAndContinue(lesson, btn),
    });
  }

  async function submitLessonQuizAttempt() {
    const lesson = getSelectedLesson();
    if (!lesson || !lesson.lesson_quiz) return;
    state.lessonQuizSubmitted = true;
    renderLessonQuiz(lesson);

    const questions = lesson.lesson_quiz.questions || [];
    const answers = state.lessonQuizDraftAnswers || {};
    const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correct_index ? 1 : 0), 0);
    renderFolioBreadcrumb(lesson);
    showToast(`Đã chấm điểm: ${score}/${questions.length} câu đúng!`);
    revealQuizRank(el.lessonQuizResultBanner);

    try {
      const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/quiz-attempt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: state.lessonQuizDraftAnswers || {} }),
      });
      const data = await response.json();
      if (!response.ok || !data.lesson) throw new Error("Attempt was not stored");
      forget(quizDraftKey("lesson", lesson.id));
      const wasDue = isDue(lesson);
      storeLesson(data.lesson);
      const reviewNote = announceQuizReview(data.lesson, wasDue);
      if (reviewNote) showToast(`Đã chấm điểm: ${score}/${questions.length} câu đúng!${reviewNote}`);
      if (state.selectedId === data.lesson.id) {
        renderFolioBreadcrumb(data.lesson);
      }
      refreshReviewViews();
    } catch {
      // The grade is already on screen; the kept answers let it be submitted again after a reload.
      showToast("Chưa lưu được điểm. Câu trả lời vẫn được giữ: hãy tải lại trang rồi nộp lại.");
    }
  }

  async function deleteLessonQuiz() {
    const lesson = getSelectedLesson();
    if (!lesson || !lesson.lesson_quiz) return;
    const ok = await askCodexConfirm({
      kicker: "CODEX · BỘ CÂU HỎI ÔN TẬP",
      title: "Xóa bộ câu hỏi ôn tập?",
      message: "Bộ câu hỏi và lời giải hiện tại của bài học này sẽ bị xóa. Điểm các lần trước vẫn còn ở mục Các lần ôn.",
      confirmLabel: "Xóa bộ câu hỏi",
      danger: true,
    });
    if (!ok) return;

    try {
      const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/lesson-quiz`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể xóa bộ câu hỏi.");
      state.lessonQuizDraftAnswers = {};
      state.lessonQuizSubmitted = false;
      await loadLessons(lesson.id);
      showToast("Đã xóa bộ câu hỏi ôn tập.");
    } catch (error) {
      showToast(error.message || "Không thể xóa bộ câu hỏi.");
    }
  }

  function syncNavigationState() {
    try {
      const navPayload = {
        selectedId: state.selectedId || null,
        activeTag: state.activeTag || "ALL",
        statusFilter: state.statusFilter || "all",
      };
      sessionStorage.setItem("lm_nav_state", JSON.stringify(navPayload));
      let targetHash = state.selectedId
        ? `#lesson=${encodeURIComponent(state.selectedId)}`
        : "#cover";
      if (state.pendingImportId && state.mode === "create") {
        targetHash = `#import=${encodeURIComponent(state.pendingImportId)}`;
      }
      if (window.location.hash !== targetHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", targetHash);
      }
    } catch {
      // Ignore storage/history errors
    }
  }

  function readPersistedNavigationState() {
    let saved = {};
    try {
      const raw = sessionStorage.getItem("lm_nav_state");
      if (raw) saved = JSON.parse(raw) || {};
    } catch {
      saved = {};
    }
    const hash = window.location.hash || "";
    if (hash === "#cover") {
      saved.selectedId = null;
      saved.importId = null;
    } else if (hash.startsWith("#import=")) {
      const importId = decodeURIComponent(hash.slice("#import=".length)).trim();
      if (importId) {
        saved.importId = importId;
        saved.selectedId = null;
      }
    } else if (hash.startsWith("#lesson=")) {
      const idFromHash = decodeURIComponent(hash.slice("#lesson=".length)).trim();
      if (idFromHash) saved.selectedId = idFromHash;
      saved.importId = null;
    }
    return saved;
  }

  function renderMainPane() {
    const lesson = getSelectedLesson();

    if (state.mode === "edit" || state.mode === "create") {
      const viewChanged = state.lastRenderedView !== "edit";
      state.lastRenderedView = "edit";
      el.emptyState.classList.add("hidden");
      el.readView.classList.add("hidden");
      el.editView.classList.remove("hidden");
      if (viewChanged) {
        triggerGrimoireTransition(el.editView, "grimoire-enter");
      }
      return;
    }

    if (!lesson) {
      const viewChanged = state.lastRenderedView !== "cover";
      state.lastRenderedView = "cover";
      state.lastRenderedLessonId = null;
      el.emptyState.classList.remove("hidden");
      el.readView.classList.add("hidden");
      el.editView.classList.add("hidden");
      if (viewChanged && !state.skipNextTransition) {
        triggerGrimoireTransition(el.emptyState, "grimoire-cover-enter");
      }
      state.skipNextTransition = false;
      syncNavigationState();
      renderRoyalProgressReport();
      renderDraftShelf();
      return;
    }

    const lessonChanged = state.lastRenderedView !== "read" || state.lastRenderedLessonId !== lesson.id;
    state.lastRenderedView = "read";
    state.lastRenderedLessonId = lesson.id;

    el.emptyState.classList.add("hidden");
    el.editView.classList.add("hidden");
    el.readView.classList.remove("hidden");
    renderFolioBreadcrumb(lesson);
    if (lessonChanged && !state.skipNextTransition) {
      triggerGrimoireTransition(el.readView, "grimoire-enter");
    }
    state.skipNextTransition = false;
    syncNavigationState();

    el.readTitle.textContent = lesson.title;
    setTitleScale(el.readTitle, lesson.title);
    renderDraftNotice(lesson);
    renderReview(lesson);
    el.readTags.innerHTML = "";
    (lesson.tags || []).forEach((tag) => {
      const badge = document.createElement("span");
      badge.className = "tag-badge";
      badge.textContent = tag;
      el.readTags.appendChild(badge);
    });

    const updatedText = formatDate(lesson.updated_at || lesson.created_at);
    el.readUpdated.textContent = updatedText ? `Cập nhật: ${updatedText}` : "";

    el.btnPinLesson.innerHTML = `${lesson.pinned ? ICONS.starFilled : ICONS.star}<span>${lesson.pinned ? "Đã ghim" : "Ghim"}</span>`;
    el.btnPinLesson.classList.toggle("btn-pinned", Boolean(lesson.pinned));

    el.btnCompleteLesson.innerHTML = `${lesson.completed ? ICONS.checkCircle : ICONS.circle}<span>${lesson.completed ? "Đã ôn" : "Chưa ôn"}</span>`;
    el.btnCompleteLesson.classList.toggle("btn-completed", Boolean(lesson.completed));

    const url = (lesson.gemini_url || "").trim();
    if (url && /^https?:\/\//i.test(url)) {
      el.geminiLink.href = url;
      el.geminiLink.classList.remove("disabled");
      el.geminiLink.title = `Mở: ${url}`;
    } else {
      el.geminiLink.href = "#";
      el.geminiLink.classList.add("disabled");
      el.geminiLink.title = "Bài học này chưa gắn link Gemini";
    }

    const anchor = (lesson.gemini_anchor || "").trim();
    if (anchor) {
      el.readGeminiAnchor.textContent = anchor;
      el.readGeminiAnchorWrap.classList.remove("hidden");
    } else {
      el.readGeminiAnchor.textContent = "Chưa có mốc tra cứu (bấm Mở khóa sửa để thêm)";
      el.readGeminiAnchorWrap.classList.remove("hidden");
    }

    renderMarkdownInto(el.readContent, lesson.content || "");
    renderFileStudy(lesson);
    renderLessonQuiz(lesson);
    renderStudySections(lesson);
    renderMarkdownInto(el.readNotes, lesson.notes || "*Chưa có ghi chú cá nhân.*");
    renderNotesVisibility();
    renderAttachments(lesson);
    renderGeminiChat(lesson.id);
    renderGeminiSelectedFiles();
    renderImportedGeminiTranscript(lesson);
    renderApiStatus();
    renderLessonReadingProgress(lesson);
  }

  function readingRailFits() {
    const space = el.readView.getBoundingClientRect().left - el.readerPane.getBoundingClientRect().left;
    return space >= 240 && window.innerWidth > 1100;
  }

  function renderLessonReadingProgress(lesson) {
    const nav = el.lessonReadingProgress;
    state.readingRailVertical = readingRailFits();
    const milestones = [];
    const addMilestone = (target, label, action = null) => {
      if (!target || (!action && (target.classList.contains("hidden") || target.getClientRects().length === 0))) return;
      if (milestones.some((item) => item.target === target)) return;
      milestones.push({ target, label, action });
    };

    addMilestone(el.readView.querySelector(".lesson-header"), "Bắt đầu");

    if (!el.fileStudyPanel.classList.contains("hidden")) {
      if (state.fileStudyBusyLessonId === lesson.id) {
        addMilestone(el.fileStudyLoading, "Đang đọc file");
      } else if (state.fileStudyErrorLessonId === lesson.id && state.fileStudyError) {
        addMilestone(el.fileStudyError, "Thông báo");
      } else if (!lesson.file_study) {
        addMilestone(el.fileStudyEmpty, "Chuẩn bị bài học");
      } else {
        addMilestone(
          el.fileStudyTopic.closest(".file-study-identification"),
          "Nhận diện"
        );
        addMilestone(
          el.fileStudyTheory.closest(".file-study-theory"),
          "Lý thuyết"
        );
        if (lesson.file_study.questions && lesson.file_study.questions.length) {
          const quizAnchor = !el.fileStudyQuiz.classList.contains("hidden")
            ? el.fileStudyQuiz
            : !el.fileStudyStartWrap.classList.contains("hidden")
              ? el.fileStudyStartWrap
              : el.fileStudyResults;
          addMilestone(
            quizAnchor,
            "Luyện tập",
            () => navigateFileStudyStep("quiz")
          );
        }
        if (lesson.file_study.result) {
          const resultsAnchor = !el.fileStudyResults.classList.contains("hidden")
            ? el.fileStudyResults
            : !el.fileStudyQuiz.classList.contains("hidden")
              ? el.fileStudyQuiz
              : el.fileStudyTheory.closest(".file-study-theory");
          addMilestone(
            resultsAnchor,
            "Kết quả",
            () => navigateFileStudyStep("results")
          );
        }
      }
    }

    if (!el.readContent.classList.contains("hidden") && (lesson.content || "").trim()) {
      // Many Gemini lessons start their sections at ###, so use the first level that really divides the text.
      const levels = ["h2", "h3", "h4"].map((level) => Array.from(el.readContent.querySelectorAll(level)));
      const headings = levels.find((found) => found.length > 1) || levels.find((found) => found.length) || [];
      if (headings.length) {
        const limit = state.readingRailVertical ? 10 : 5;
        const selectedHeadings = headings.length > limit
          ? Array.from({ length: limit }, (_, index) => headings[Math.round((index * (headings.length - 1)) / (limit - 1))])
          : headings;
        selectedHeadings.forEach((heading) => {
          // The rail numbers its own steps, so "1. Mở đầu" would read as two numbers.
          const label = heading.textContent.trim().replace(/^\d+(?:(?:\.\d+)+[.)]?|[.)])\s+/, "");
          addMilestone(heading, label || "Phần học");
        });
      } else {
        addMilestone(el.readContent, "Nội dung");
      }
    }

    if (!el.studySections.classList.contains("hidden")) {
      addMilestone(el.studySections, "Tiến độ học");
    }
    if (!el.notesSection.classList.contains("hidden")) {
      addMilestone(el.notesSection, "Ghi chú");
    }
    if ((lesson.attachments || []).length) {
      addMilestone(document.getElementById("attachments-section"), "Tài liệu");
    }
    addMilestone(document.getElementById("gemini-chat-section"), "Trao đổi AI");

    nav.classList.toggle("hidden", state.mode !== "read" || milestones.length < 2);
    if (nav.classList.contains("hidden")) {
      state.readingProgressTargets = [];
      return;
    }

    state.readingProgressTargets = milestones;
    el.lessonReadingProgressMilestones.replaceChildren();
    milestones.forEach((milestone) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "lesson-reading-progress-milestone";
      const label = document.createElement("span");
      label.textContent = milestone.label;
      button.append(label);
      button.title = `Đến phần: ${milestone.label}`;
      button.setAttribute("aria-label", `Đến phần ${milestone.label}`);
      button.addEventListener("click", () => {
        if (milestone.action) {
          milestone.action();
        } else {
          milestone.target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      el.lessonReadingProgressMilestones.appendChild(button);
    });

    updateLessonReadingProgress();
    if (!state.readingProgressResizeObserver && "ResizeObserver" in window) {
      state.readingProgressResizeObserver = new ResizeObserver(updateLessonReadingProgress);
      state.readingProgressResizeObserver.observe(el.readView);
      state.readingProgressResizeObserver.observe(el.readerPane);
      state.readingProgressResizeObserver.observe(el.sidebar);
    }
  }

  function updateLessonReadingProgress() {
    const nav = el.lessonReadingProgress;
    if (!nav || nav.classList.contains("hidden") || state.mode !== "read") return;

    const pane = el.readerPane;
    const article = el.readView;
    if (!article.getClientRects().length) return;
    const paneRect = pane.getBoundingClientRect();
    const articleRect = article.getBoundingClientRect();
    const start = articleRect.top - paneRect.top + pane.scrollTop;
    const end = articleRect.bottom - paneRect.top + pane.scrollTop - pane.clientHeight;
    const range = Math.max(1, end - start);
    const progress = Math.round(Math.max(0, Math.min(1, (pane.scrollTop - start) / range)) * 100);
    const leftSpace = articleRect.left - paneRect.left;
    const useVertical = readingRailFits();
    if (useVertical !== state.readingRailVertical) {
      // The side rail has room for more sections than the bar above the text.
      const lesson = getSelectedLesson();
      if (lesson) renderLessonReadingProgress(lesson);
      return;
    }

    nav.classList.toggle("is-vertical", useVertical);
    if (useVertical) {
      const top = Math.max(paneRect.top + 16, 76);
      const width = Math.min(290, leftSpace - 36);
      nav.style.left = `${articleRect.left - width - 20}px`;
      nav.style.top = `${top}px`;
      nav.style.width = `${width}px`;
      nav.style.maxHeight = `${paneRect.bottom - top - 20}px`;
      nav.classList.toggle(
        "progress-outside-article",
        articleRect.bottom <= paneRect.top || articleRect.top >= paneRect.bottom
      );
    } else {
      nav.style.removeProperty("left");
      nav.style.removeProperty("top");
      nav.style.removeProperty("width");
      nav.style.removeProperty("max-height");
      nav.classList.remove("progress-outside-article");
    }

    nav.style.setProperty("--reading-progress", `${progress}%`);
    el.lessonReadingProgressTrack.setAttribute("aria-valuenow", String(progress));
    el.lessonReadingProgressTrack.setAttribute("aria-orientation", useVertical ? "vertical" : "horizontal");
    el.lessonReadingProgressValue.textContent = `${progress}%`;
    const buttons = el.lessonReadingProgressMilestones.querySelectorAll("button");
    let currentLabel = "Bắt đầu";
    let activeMilestoneIndex = 0;
    const readingCursor = pane.scrollTop + Math.min(120, pane.clientHeight * 0.2);
    const tops = state.readingProgressTargets.map(
      (milestone) => milestone.target.getBoundingClientRect().top - paneRect.top + pane.scrollTop
    );

    state.readingProgressTargets.forEach((milestone, index) => {
      const button = buttons[index];
      if (!button) return;
      // The last sections can be too short to ever reach the top of the window.
      const isPassed = tops[index] <= readingCursor || progress === 100;
      button.classList.toggle("passed", isPassed);
      if (isPassed) {
        activeMilestoneIndex = index;
        currentLabel = milestone.label;
      }
    });
    buttons.forEach((button, index) => {
      const isCurrent = index === activeMilestoneIndex;
      button.classList.toggle("current", isCurrent);
      if (isCurrent) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    if (useVertical) {
      // Steps are listed evenly, so the paint moves from one name to the next and not by raw distance.
      const centre = (button) => button.offsetTop + button.offsetHeight / 2;
      const last = buttons.length - 1;
      const railTop = centre(buttons[0]);
      const from = centre(buttons[activeMilestoneIndex]);
      const next = Math.min(last, activeMilestoneIndex + 1);
      const share = (readingCursor - tops[activeMilestoneIndex]) / Math.max(1, tops[next] - tops[activeMilestoneIndex]);
      const painted = from + (centre(buttons[next]) - from) * Math.max(0, Math.min(1, share));
      nav.style.setProperty("--rail-start", `${railTop - buttons[0].offsetTop}px`);
      nav.style.setProperty("--rail-length", `${centre(buttons[last]) - railTop}px`);
      nav.style.setProperty("--rail-progress", `${painted - railTop}px`);
      if (from < nav.scrollTop + 60 || from > nav.scrollTop + nav.clientHeight - 40) nav.scrollTop = from - nav.clientHeight / 2;
    }
    el.lessonReadingProgressCurrent.textContent = currentLabel;
    el.lessonReadingProgressActiveLabel.textContent = currentLabel;
    el.lessonReadingProgressStep.textContent = `${String(activeMilestoneIndex + 1).padStart(2, "0")} / ${String(state.readingProgressTargets.length).padStart(2, "0")}`;
    el.lessonReadingProgressNextLabel.textContent = state.readingProgressTargets[activeMilestoneIndex + 1]
      ? state.readingProgressTargets[activeMilestoneIndex + 1].label
      : "Hoàn thành bài học";
  }

  function renderFileStudy(lesson) {
    const showPanel = Boolean(
      lesson.file_lesson
      || lesson.file_study
      || state.fileStudyBusyLessonId === lesson.id
      || state.fileStudyErrorLessonId === lesson.id
    );
    el.fileStudyPanel.classList.toggle("hidden", !showPanel);
    el.fileStudyHeaderNav.classList.toggle("hidden", !showPanel);
    el.readView.classList.toggle("file-study-active", showPanel);
    el.readContent.classList.toggle("hidden", Boolean(showPanel && !(lesson.content || "").trim()));
    el.geminiRefBar.classList.toggle("hidden", showPanel);
    el.notesSection.classList.toggle("hidden", Boolean(showPanel && !(lesson.notes || "").trim()));

    if (!showPanel) return;
    const isBusy = state.fileStudyBusyLessonId === lesson.id;
    const study = lesson.file_study;
    const hasError = state.fileStudyErrorLessonId === lesson.id && Boolean(state.fileStudyError);
    el.fileStudyLoading.classList.toggle("hidden", !isBusy);
    el.fileStudyError.classList.toggle("hidden", !hasError || isBusy);
    el.fileStudyError.textContent = hasError ? state.fileStudyError : "";
    el.fileStudyEmpty.classList.toggle("hidden", Boolean(study) || isBusy);
    el.fileStudyContent.classList.toggle("hidden", !study || isBusy);
    if (isBusy || !study) {
      updateFileStudySteps("theory");
      el.fileStudyEmptyHeading.textContent = lesson.file_study
        ? "Tạo phiên ôn tập mới từ file"
        : "Bắt đầu từ chính nội dung tài liệu";
      el.fileStudyGenerateButton.textContent = lesson.file_study
        ? "Phân tích lại & tạo bộ câu hỏi mới"
        : "Đọc & chuẩn bị bài học";
      return;
    }

    el.fileStudyTopic.textContent = study.topic || study.title || "Chủ đề chưa xác định";
    el.fileStudySummary.textContent = study.summary || "";
    el.fileStudyType.textContent = {
      theory: "Tài liệu lý thuyết",
      exercise: "Tài liệu bài tập",
      mixed: "Lý thuyết + bài tập",
      unknown: "Nội dung chưa phân loại",
    }[study.document_type] || "Tài liệu học tập";
    const subjText = study.subject || "Chưa xác định môn học";
    const catText = study.category || "";
    el.fileStudySubject.textContent = subjText;
    if (catText && catText.toLowerCase() !== subjText.toLowerCase()) {
      el.fileStudyCategory.textContent = catText;
      el.fileStudyCategory.classList.remove("hidden");
    } else {
      el.fileStudyCategory.classList.add("hidden");
    }
    el.fileStudySourceName.textContent = study.source_filename || "";
    renderMarkdownInto(el.fileStudyTheory, normalizeFileStudyMarkdown(study.theory_markdown));

    const result = study.result;
    const showQuiz = state.fileStudyQuizSessionId === study.session_id;
    const showResults = Boolean(result && !showQuiz);
    updateFileStudySteps(showResults ? "results" : showQuiz ? "quiz" : "theory", study, showQuiz);
    el.fileStudyStartWrap.classList.toggle("hidden", showQuiz || showResults);
    const unfinished = readQuizDraft("file", lesson.id, study.session_id, study.questions || []);
    el.fileStudyStartButton.textContent = unfinished
      ? `Làm tiếp (${Object.keys(unfinished).length}/${study.questions.length} câu)`
      : "Bắt đầu luyện tập";
    el.fileStudyQuiz.classList.toggle("hidden", !showQuiz);
    el.fileStudyResults.classList.toggle("hidden", !showResults);
    el.fileStudyCompletionStatus.textContent = lesson.completed
      ? "Bài học này đã được xác nhận là đã ôn."
      : "Kết quả đã lưu, nhưng bài học chưa được đánh dấu là đã ôn.";
    el.fileStudyUnderstoodButton.textContent = lesson.completed
      ? "Đã hiểu — chuyển sang bài tiếp theo"
      : "Đã hiểu — hoàn tất & học bài tiếp";
    if (showQuiz) renderFileStudyQuiz(study);
    if (showResults) renderFileStudyResults(study);
  }

  function updateFileStudySteps(activeStep, study, showQuiz) {
    const steps = ["theory", "quiz", "results"];
    const activeIndex = steps.indexOf(activeStep);
    document.querySelectorAll("[data-study-step]").forEach((step) => {
      const stepIndex = steps.indexOf(step.dataset.studyStep);
      step.classList.toggle("active", stepIndex === activeIndex);
      step.classList.toggle("complete", stepIndex >= 0 && stepIndex < activeIndex);
      if (step.dataset.studyStep === "quiz") {
        step.disabled = !study || !Array.isArray(study.questions) || !study.questions.length;
      } else if (step.dataset.studyStep === "results") {
        step.disabled = !study || !study.result || Boolean(showQuiz);
      }
      if (stepIndex === activeIndex) {
        step.setAttribute("aria-current", "step");
      } else {
        step.removeAttribute("aria-current");
      }
    });
  }

  function navigateFileStudyStep(step) {
    const lesson = getSelectedLesson();
    const study = lesson && lesson.file_study;
    if (!lesson) return;
    document.querySelectorAll("[data-study-step]").forEach((stepButton) => {
      const isActive = stepButton.dataset.studyStep === step;
      stepButton.classList.toggle("active", isActive);
      if (isActive) {
        stepButton.setAttribute("aria-current", "step");
      } else {
        stepButton.removeAttribute("aria-current");
      }
    });

    if (step === "quiz" && study) {
      if (state.fileStudyQuizSessionId !== study.session_id) {
        startFileStudyQuiz();
      } else {
        el.fileStudyQuiz.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    let target;
    if (step === "results" && study) {
      target = el.fileStudyResults;
    } else if (step === "theory" && study) {
      target = el.fileStudyTheory.closest(".file-study-theory");
    } else if (state.fileStudyBusyLessonId === lesson.id) {
      target = el.fileStudyLoading;
    } else if (state.fileStudyErrorLessonId === lesson.id && state.fileStudyError) {
      target = el.fileStudyError;
    } else {
      target = el.fileStudyEmpty;
    }
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderFileStudyQuiz(study) {
    if (!state.fileStudyDraftAnswers || state.fileStudyDraftSessionId !== study.session_id) {
      state.fileStudyDraftAnswers = readQuizDraft("file", state.selectedId, study.session_id, study.questions || []) || {};
      state.fileStudyDraftSessionId = study.session_id || "";
    }
    const questions = study.questions || [];
    const answers = state.fileStudyDraftAnswers;

    el.fileStudyQuestions.replaceChildren();
    questions.forEach((question, questionIndex) => {
      const card = document.createElement("article");
      card.className = "lesson-quiz-item";

      const top = document.createElement("div");
      top.className = "lesson-quiz-item-top";

      const num = document.createElement("span");
      num.className = "lesson-quiz-number";
      num.innerHTML = `Câu <b>${String(questionIndex + 1).padStart(2, "0")}</b>`;
      top.appendChild(num);

      const srcLabel = study.topic || study.source_filename || "Tài liệu";
      const src = document.createElement("span");
      src.className = "lesson-quiz-source-tag";
      src.textContent = srcLabel;
      top.appendChild(src);

      const qText = document.createElement("div");
      qText.className = "lesson-quiz-question-text";
      qText.innerHTML = formatInline(escapeHtml(question.question || ""));

      const optsWrap = renderQuizOptions(question.options || [], {
        chosen: answers[question.id],
        graded: false,
        onSelect: (optionIndex) => {
          state.fileStudyDraftAnswers[question.id] = optionIndex;
          writeQuizDraft("file", state.selectedId, study.session_id, state.fileStudyDraftAnswers);
          updateFileStudyAnswerProgress(questions.length);
        },
      });

      card.append(top, qText, optsWrap);
      el.fileStudyQuestions.appendChild(card);
    });

    typesetMath(el.fileStudyQuestions);
    updateFileStudyAnswerProgress(questions.length);
  }

  function updateFileStudyAnswerProgress(total) {
    const answers = state.fileStudyDraftAnswers || {};
    const answered = Object.values(answers).filter((v) => Number.isInteger(v)).length;
    el.fileStudyAnsweredCount.textContent = `${answered}/${total} đã trả lời`;
    const complete = total > 0 && answered === total;
    el.fileStudySubmitButton.disabled = !complete;
    el.fileStudySubmitHint.textContent = complete
      ? "Đã đủ câu trả lời — bạn có thể nộp bài."
      : `Còn ${Math.max(0, total - answered)} câu chưa trả lời.`;
  }

  function renderFileStudyResults(study) {
    const result = study.result;
    if (!result) return;
    const lesson = getSelectedLesson();
    const sourceAttachment = lesson && (lesson.attachments || []).find((a) => a.id === study.attachment_id);
    renderRenaissanceRankBannerInto(
      el.fileStudyRankBanner,
      Number(result.correct_count || 0),
      Number(result.question_count || (study.questions || []).length || 1),
      el.fileStudyFeedback,
      {
        onRetry: startFileStudyQuiz,
        onRegenerate: () => {
          if (lesson && sourceAttachment) {
            openQuestionSetModal(lesson, sourceAttachment);
          }
        },
      }
    );

    el.fileStudyFeedback.replaceChildren();
    const questionsById = new Map((study.questions || []).map((question) => [question.id, question]));
    result.results.forEach((item, index) => {
      const question = questionsById.get(item.question_id);
      if (!question) return;

      const card = document.createElement("article");
      card.className = "lesson-quiz-item";

      const top = document.createElement("div");
      top.className = "lesson-quiz-item-top";

      const num = document.createElement("span");
      num.className = "lesson-quiz-number";
      num.innerHTML = `Câu <b>${String(index + 1).padStart(2, "0")}</b>`;

      const statusTag = document.createElement("span");
      statusTag.className = `folio-status-chip ${item.is_correct ? "is-reviewed" : "is-pending"}`;
      statusTag.textContent = item.is_correct ? "✓ Chính xác" : "✗ Cần xem lại";
      top.append(num, statusTag);

      const qText = document.createElement("div");
      qText.className = "lesson-quiz-question-text";
      qText.innerHTML = formatInline(escapeHtml(question.question || ""));

      const optsWrap = renderQuizOptions(question.options || [], {
        chosen: item.selected_index,
        correctIndex: item.correct_index,
        graded: true,
      });

      card.append(top, qText, optsWrap);

      if (item.explanation) {
        const exp = document.createElement("div");
        exp.className = "lesson-quiz-explanation";
        exp.innerHTML = `<strong>Giải thích:</strong> ${formatInline(escapeHtml(item.explanation))}`;
        card.appendChild(exp);
      }

      el.fileStudyFeedback.appendChild(card);
    });
    typesetMath(el.fileStudyFeedback);
  }

  async function generateFileStudy(lesson, attachment, options = {}) {
    if (!lesson || !attachment) return;
    if (!state.hasApiKey) {
      state.fileStudyError = "Hãy cấu hình Gemini API Key để AI có thể nhận diện và phân tích tài liệu.";
      state.fileStudyErrorLessonId = lesson.id;
      state.fileStudyAttachmentId = attachment.id;
      renderFileStudy(lesson);
      renderLessonReadingProgress(lesson);
      showToast(state.fileStudyError);
      return;
    }

    state.fileStudyBusyLessonId = lesson.id;
    state.fileStudyError = "";
    state.fileStudyQuizSessionId = "";
    state.fileStudyErrorLessonId = lesson.id;
    state.fileStudyAttachmentId = attachment.id;
    renderFileStudy(lesson);
    renderLessonReadingProgress(lesson);
    el.fileStudyPanel.scrollIntoView({ behavior: "smooth", block: "start" });

    try {
      const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/file-study`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attachment_id: attachment.id,
          question_count: options.questionCount || 5,
          kind: options.kind || "adaptive",
          difficulty: options.difficulty || "adaptive",
          custom_focus: options.customFocus || "",
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể tạo bài ôn tập từ file.");
      state.fileStudyBusyLessonId = "";
      state.fileStudyError = "";
      if (lesson.file_lesson && data.study.category) state.activeTag = data.study.category;
      await loadLessons(lesson.id);
      el.fileStudyPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`AI đã nhận diện chủ đề: ${data.study.topic}`);
    } catch (error) {
      state.fileStudyBusyLessonId = "";
      state.fileStudyError = error.message || "Không thể tạo bài ôn tập từ file.";
      state.fileStudyErrorLessonId = lesson.id;
      const currentLesson = getSelectedLesson() || lesson;
      renderFileStudy(currentLesson);
      renderLessonReadingProgress(currentLesson);
      showToast(state.fileStudyError);
    }
  }

  function startFileStudyQuiz() {
    const lesson = getSelectedLesson();
    const study = lesson && lesson.file_study;
    state.fileStudyDraftAnswers = (study && readQuizDraft("file", lesson.id, study.session_id, study.questions || [])) || {};
    state.fileStudyDraftSessionId = lesson && lesson.file_study
      ? lesson.file_study.session_id
      : "";
    state.fileStudyQuizSessionId = state.fileStudyDraftSessionId;
    if (lesson) {
      renderFileStudy(lesson);
      renderLessonReadingProgress(lesson);
    }
    requestAnimationFrame(() => {
      const target = el.fileStudyQuestions?.firstElementChild || el.fileStudyQuiz;
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  async function submitFileStudyQuiz(event) {
    event.preventDefault();
    const lesson = getSelectedLesson();
    const study = lesson && lesson.file_study;
    if (!lesson || !study || !study.questions) return;
    const answers = {};
    const draft = state.fileStudyDraftAnswers || {};
    for (const question of study.questions) {
      if (!Number.isInteger(draft[question.id])) {
        showToast("Hãy trả lời tất cả câu hỏi trước khi nộp.");
        return;
      }
      answers[question.id] = draft[question.id];
    }
    el.fileStudySubmitButton.disabled = true;
    el.fileStudySubmitButton.textContent = "Đang chấm...";
    try {
      const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/file-study/grade`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: study.session_id, answers }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể chấm bài.");
      forget(quizDraftKey("file", lesson.id));
      state.fileStudyQuizSessionId = "";
      const wasDue = isDue(lesson);
      if (wasDue) state.reviewOutcome = { id: lesson.id, canUndo: false };
      await loadLessons(lesson.id);
      const graded = getSelectedLesson()?.file_study?.result;
      if (graded) {
        const reviewNote = announceQuizReview(getSelectedLesson(), wasDue);
        showToast(`Đã chấm điểm: ${graded.correct_count}/${graded.question_count} câu đúng!${reviewNote}`);
      }
      revealQuizRank(el.fileStudyRankBanner);
    } catch (error) {
      showToast(error.message || "Không thể chấm bài.");
      el.fileStudySubmitButton.disabled = false;
    } finally {
      el.fileStudySubmitButton.textContent = "Nộp bài & chấm điểm";
    }
  }

  async function completeLessonAndContinue(lesson, triggerBtn = null) {
    if (!lesson) return;
    const btn = triggerBtn || el.fileStudyUnderstoodButton;
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Đang lưu tiến độ...";
    }
    try {
      const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Không thể lưu trạng thái đã ôn.");

      await loadLessons(lesson.id);
      const currentLesson = getSelectedLesson();
      const nextBySubject = state.activeTag === "ALL"
        ? []
        : state.lessons.filter((item) =>
          item.id !== lesson.id
          && !item.completed
          && (item.tags || []).some((tag) => tag.toLowerCase() === state.activeTag.toLowerCase())
        );
      let nextLesson = nextBySubject[0] || state.lessons.find(
        (item) => item.id !== lesson.id && !item.completed
      );

      if (nextLesson) {
        if (state.activeTag !== "ALL"
          && !(nextLesson.tags || []).some((tag) => tag.toLowerCase() === state.activeTag.toLowerCase())) {
          state.activeTag = nextLesson.tags && nextLesson.tags[0] || "ALL";
        }
        if (state.statusFilter === "pinned" && !nextLesson.pinned) state.statusFilter = "all";
        if (!getFilteredLessons().some((item) => item.id === nextLesson.id)) {
          state.searchQuery = "";
          el.searchInput.value = "";
          state.statusFilter = "all";
        }
        state.selectedId = nextLesson.id;
        state.lastLessonId = nextLesson.id;
        state.lastScroll = Number(state.lessonBookmarks[nextLesson.id] || 0);
        localStorage.setItem("lm_last_lesson_id", nextLesson.id);
        localStorage.setItem("lm_last_scroll", String(state.lastScroll));
        fetch("/api/stats/bookmark", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lesson_id: nextLesson.id, scroll: state.lastScroll }),
        }).catch(() => {});
        renderTagFilters();
        renderLessonList();
        renderMainPane();
        el.readerPane.scrollTop = state.lastScroll;
        showToast(`Đã xác nhận hoàn thành và chuyển sang bài tiếp theo: ${nextLesson.title}`);
      } else if (currentLesson) {
        renderMainPane();
        showToast("Đã xác nhận bạn đã ôn xong bài học. Không còn bài chưa ôn khác.");
      }
    } catch (error) {
      showToast(error.message || "Không thể xác nhận hoàn thành bài học.");
    } finally {
      if (btn) {
        btn.disabled = false;
        const selectedLesson = getSelectedLesson();
        btn.textContent = selectedLesson && selectedLesson.completed
          ? "✓ Đã hiểu — chuyển sang bài tiếp theo"
          : "✓ Đã hiểu — hoàn tất & học bài tiếp";
      }
    }
  }

  async function completeFileStudyAndContinue() {
    const lesson = getSelectedLesson();
    if (!lesson || !lesson.file_study || !lesson.file_study.result) return;
    await completeLessonAndContinue(lesson, el.fileStudyUnderstoodButton);
  }

  // Unsaved writing is kept in this browser, so a reload, a closed tab or a crash cannot lose it.
  // Each page load writes under its own key: two tabs on the same lesson never overwrite each other.
  const DRAFT_PREFIX = "lm_draft:";
  const PAGE_ID = Math.random().toString(36).slice(2, 10);

  function newRequestId() {
    return window.crypto && window.crypto.randomUUID
      ? window.crypto.randomUUID()
      : `${Date.now().toString(36)}-${PAGE_ID}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function storedJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }

  function storeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function forget(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Storage is unavailable, so there is nothing to remove
    }
  }

  function allDrafts() {
    const drafts = [];
    try {
      Object.keys(localStorage).filter((key) => key.startsWith(DRAFT_PREFIX)).forEach((key) => {
        const draft = storedJson(key);
        if (draft && draft.fields && typeof draft.fields.content === "string" && draft.target) {
          drafts.push({ ...draft, key });
        }
      });
    } catch {
      // Storage is unavailable
    }
    return drafts.sort((a, b) => String(b.saved_at).localeCompare(String(a.saved_at)));
  }

  function newestDraft(target) {
    return allDrafts().find((draft) => draft.target === target) || null;
  }

  function forgetDrafts(target) {
    allDrafts().filter((draft) => draft.target === target).forEach((draft) => forget(draft.key));
  }

  function readEditorForm() {
    return {
      title: el.inputTitle.value,
      tags: [...state.selectedEditTags],
      gemini_url: el.inputGeminiUrl.value,
      gemini_anchor: el.inputGeminiAnchor.value,
      content: el.inputContent.value,
      notes: el.inputNotes.value,
    };
  }

  function fillEditorForm(fields) {
    el.inputTitle.value = fields.title || "";
    state.selectedEditTags = (fields.tags || []).filter((t) =>
      state.tags.some((s) => s.toLowerCase() === String(t).toLowerCase())
    );
    el.inputGeminiUrl.value = fields.gemini_url || "";
    el.inputGeminiAnchor.value = fields.gemini_anchor || "";
    el.inputContent.value = fields.content || "";
    el.inputNotes.value = fields.notes || "";
  }

  function renderDraftStatus(text = "", failed = false) {
    el.draftStatus.textContent = text;
    el.draftStatus.classList.toggle("is-failed", failed);
  }

  function scheduleDraft() {
    if (!state.editing) return;
    state.isDirty = true;
    clearTimeout(state.draftTimer);
    state.draftTimer = setTimeout(flushDraft, 400);
  }

  // Returns "kept", "clean" (nothing differs from the saved version) or "failed".
  function flushDraft() {
    clearTimeout(state.draftTimer);
    const editing = state.editing;
    if (!editing || !state.isDirty) return "clean";
    const fields = readEditorForm();
    const snapshot = JSON.stringify(fields);
    if (snapshot === editing.pristine) {
      forget(editing.key);
      if (editing.adopted) forget(editing.adopted);
      editing.adopted = "";
      editing.stored = "";
      renderDraftStatus();
      return "clean";
    }
    if (snapshot === editing.stored) return "kept";
    const now = new Date();
    const kept = storeJson(editing.key, {
      target: editing.target,
      saved_at: now.toISOString(),
      fields,
      base: editing.base,
      request_id: editing.requestId,
    });
    if (!kept) {
      renderDraftStatus("Trình duyệt hết chỗ nên chưa giữ được bản nháp. Hãy bấm Lưu sớm.", true);
      return "failed";
    }
    if (editing.adopted) forget(editing.adopted);
    editing.adopted = "";
    editing.stored = snapshot;
    renderDraftStatus(`Bản nháp giữ trên máy này lúc ${now.toLocaleTimeString("vi-VN")}`);
    return "kept";
  }

  function endEditing({ keepDraft }) {
    clearTimeout(state.draftTimer);
    if (!keepDraft && state.editing) {
      forget(state.editing.key);
      if (state.editing.adopted) forget(state.editing.adopted);
    }
    state.editing = null;
    state.isDirty = false;
    clearPendingImportState();
  }

  function confirmLosingDraft(title, confirmLabel) {
    return askCodexConfirm({
      kicker: "CODEX · CHƯA LƯU THAY ĐỔI",
      title,
      message: "Trình duyệt không giữ được bản nháp, nên phần vừa viết sẽ mất nếu bạn rời trang này.",
      confirmLabel,
      danger: true,
    });
  }

  // Moving elsewhere keeps the writing. Only a browser that cannot store it needs a warning first.
  async function leaveEditor(title, confirmLabel) {
    if (state.mode !== "edit" && state.mode !== "create") return true;
    const outcome = flushDraft();
    if (outcome === "failed") {
      if (!(await confirmLosingDraft(title, confirmLabel))) return false;
    } else if (outcome === "kept") {
      showToast("Đã giữ bản nháp. Mở lại từ Trang bìa để viết tiếp.");
    }
    endEditing({ keepDraft: true });
    return true;
  }

  function draftLesson(draft) {
    return draft.target.startsWith("lesson:")
      ? state.lessons.find((lesson) => lesson.id === draft.target.slice("lesson:".length)) || null
      : null;
  }

  function resumeDraft(draft) {
    const lesson = draftLesson(draft);
    if (draft.target.startsWith("import:")) {
      openImportSession(draft.target.slice("import:".length));
    } else if (lesson) {
      state.selectedId = lesson.id;
      renderLessonList();
      openEditMode(false, { draft });
    } else {
      openEditMode(true, { draft });
    }
  }

  async function discardDraft(draft) {
    const ok = await askCodexConfirm({
      kicker: "CODEX · BẢN NHÁP",
      title: "Bỏ bản nháp này?",
      message: draftLesson(draft)
        ? "Phần chưa lưu sẽ mất. Bài học đã lưu vẫn giữ nguyên."
        : "Phần chưa lưu sẽ mất và không lấy lại được.",
      confirmLabel: "Bỏ bản nháp",
      danger: true,
    });
    if (!ok) return;
    forget(draft.key);
    renderMainPane();
  }

  function renderDraftShelf() {
    const seen = new Set();
    const drafts = allDrafts().filter((draft) => !seen.has(draft.target) && seen.add(draft.target));
    el.draftShelf.classList.toggle("hidden", drafts.length === 0);
    el.fanDrafts.classList.toggle("hidden", drafts.length === 0);
    el.fanDraftCount.textContent = String(drafts.length);
    if (!drafts.length && el.fanDrafts.classList.contains("is-current")) {
      selectFanCommand(el.commandFan.querySelector(".fan-command"));
    }
    el.fanDrafts.onclick = () => {
      if (drafts.length === 1) {
        resumeDraft(drafts[0]);
      } else {
        el.draftShelf.scrollIntoView({ behavior: "smooth", block: "start" });
        el.draftShelfList.querySelector(".btn")?.focus({ preventScroll: true });
      }
    };
    el.draftShelfList.replaceChildren(...drafts.map((draft) => {
      const lesson = draftLesson(draft);
      const kind = lesson
        ? "Đang sửa bài đã lưu"
        : draft.target.startsWith("import:") ? "Nhập từ Gemini" : draft.target === "new" ? "Bài mới" : "Bài gốc đã bị xóa";
      const item = document.createElement("li");
      item.className = "draft-item";
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = draft.fields.title.trim() || (lesson && lesson.title) || "Bài chưa đặt tên";
      const meta = document.createElement("small");
      meta.textContent = `${kind} · giữ lúc ${formatDate(draft.saved_at)}`;
      copy.append(title, meta);
      const resume = document.createElement("button");
      resume.type = "button";
      resume.className = "btn btn-primary btn-sm";
      resume.textContent = "Viết tiếp";
      resume.setAttribute("aria-label", `Viết tiếp bản nháp ${title.textContent}`);
      resume.addEventListener("click", () => resumeDraft(draft));
      const discard = document.createElement("button");
      discard.type = "button";
      discard.className = "link-btn";
      discard.textContent = "Bỏ";
      discard.setAttribute("aria-label", `Bỏ bản nháp ${title.textContent}`);
      discard.addEventListener("click", () => discardDraft(draft));
      item.append(copy, resume, discard);
      return item;
    }));
  }

  function renderDraftNotice(lesson) {
    const draft = newestDraft(`lesson:${lesson.id}`);
    el.draftNotice.classList.toggle("hidden", !draft);
    if (!draft) return;
    el.draftNoticeText.textContent = `Bản nháp chưa lưu, giữ lúc ${formatDate(draft.saved_at)}`;
    el.btnDraftResume.onclick = () => resumeDraft(draft);
    el.btnDraftDiscard.onclick = () => discardDraft(draft);
  }

  // Answers belong to one question set; the stamp stops them from landing in a newer one.
  function quizDraftKey(kind, lessonId) {
    return `lm_quiz_draft:${kind}:${lessonId}`;
  }

  function readQuizDraft(kind, lessonId, stamp, questions) {
    const draft = storedJson(quizDraftKey(kind, lessonId));
    if (!draft || !stamp || draft.stamp !== stamp || !draft.answers) return null;
    const answers = {};
    questions.forEach((question) => {
      const chosen = draft.answers[question.id];
      if (Number.isInteger(chosen) && chosen >= 0 && chosen < (question.options || []).length) {
        answers[question.id] = chosen;
      }
    });
    return Object.keys(answers).length ? answers : null;
  }

  function writeQuizDraft(kind, lessonId, stamp, answers) {
    if (stamp) storeJson(quizDraftKey(kind, lessonId), { stamp, answers });
  }

  function clearPendingImportState() {
    state.pendingImportId = null;
    state.pendingImportMeta = null;
    if (el.importReviewBanner) el.importReviewBanner.classList.add("hidden");
  }

  async function openImportSession(importId) {
    if (!importId) return;
    try {
      const res = await fetch(`/api/v1/imports/${encodeURIComponent(importId)}`, { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (res.status === 409 && data.lesson_id) {
        forgetDrafts(`import:${importId}`);
        await leaveEditor("Mở bài đã lưu?", "Mở bài");
        state.mode = "read";
        showToast("Phiên import này đã được lưu thành bài học.");
        await loadLessons(data.lesson_id);
        return;
      }
      if (!res.ok) {
        const draft = newestDraft(`import:${importId}`);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "#cover");
        }
        if (draft) {
          openEditMode(true, { draft });
          showToast("Phiên import đã hết hạn, nhưng bản nháp của bạn vẫn còn.");
          return;
        }
        showToast(data.error || "Không thể mở phiên import.");
        if (state.mode === "read") renderMainPane();
        return;
      }
      if (!(await leaveEditor("Mở phần nhập từ Gemini?", "Mở phần nhập"))) return;
      openEditMode(true, { importSession: data });
    } catch (err) {
      console.error(err);
      showToast("Không thể kết nối tới phiên import.");
    }
  }

  function openEditMode(isCreate, options = {}) {
    const importSession = options.importSession || null;
    const lesson = isCreate ? null : getSelectedLesson();
    if (!isCreate && !lesson) return;
    // An import can arrive while something else is being written, so put that away first.
    flushDraft();
    endEditing({ keepDraft: true });
    state.mode = isCreate ? "create" : "edit";

    let target = "new";
    let base = null;
    let initial = {
      tags: state.activeTag !== "ALL" && state.tags.includes(state.activeTag) ? [state.activeTag] : [],
      gemini_url: state.defaultGeminiUrl || "",
    };
    if (importSession) {
      const conversation = importSession.conversation || {};
      target = `import:${importSession.import_id}`;
      state.pendingImportId = importSession.import_id;
      state.pendingImportMeta = importSession;
      el.editModeLabel.textContent = "Royal Import Bridge — Chọn môn học rồi kiểm tra & bấm Lưu";
      if (el.importReviewBanner && el.importReviewMeta) {
        const count = Number(importSession.response_count || 1);
        const modeLabel = importSession.mode === "collection" ? "Collection" : "Quick Import";
        el.importReviewMeta.textContent = `Nguồn: Gemini (${modeLabel}) · ${count} phản hồi`;
        el.importReviewBanner.classList.remove("hidden");
      }
      // Manual subject selection only: tags start empty.
      initial = {
        title: importSession.title || "Bài học từ Gemini",
        tags: [],
        gemini_url: conversation.url || state.defaultGeminiUrl || "",
        gemini_anchor: conversation.prompt_text || conversation.title || "",
        content: importSession.combined_markdown || "",
      };
    } else if (isCreate) {
      el.editModeLabel.textContent = "Tạo bài học mới — Chọn môn học rồi nhập nội dung";
    } else {
      target = `lesson:${lesson.id}`;
      base = Object.fromEntries(
        ["title", "tags", "gemini_url", "gemini_anchor", "content", "notes"].map((field) => [field, lesson[field]])
      );
      initial = base;
      el.editModeLabel.textContent = "Đang mở khóa chỉnh sửa — Bấm Lưu để cập nhật hoặc Hủy để khóa lại";
    }

    fillEditorForm(initial);
    const pristine = JSON.stringify(readEditorForm());
    const draft = options.draft || newestDraft(target);
    state.editing = {
      target,
      base,
      initial,
      pristine,
      key: `${DRAFT_PREFIX}${target}:${PAGE_ID}`,
      adopted: "",
      stored: "",
      requestId: newRequestId(),
    };
    renderDraftStatus();
    let restored = false;
    if (draft) {
      fillEditorForm(draft.fields);
      const snapshot = JSON.stringify(readEditorForm());
      restored = snapshot !== pristine;
      if (restored) {
        // The draft remembers the version it started from, so saving still notices newer changes.
        Object.assign(state.editing, {
          adopted: draft.key,
          stored: snapshot,
          base: isCreate ? null : draft.base || base,
          requestId: draft.request_id || state.editing.requestId,
        });
        state.isDirty = true;
        el.draftBannerText.textContent = `Đang viết tiếp bản nháp giữ lúc ${formatDate(draft.saved_at)}.`;
      } else {
        forget(draft.key);
      }
    }
    el.draftBanner.classList.toggle("hidden", !restored);
    el.btnDraftReset.textContent = isCreate && !importSession ? "Bỏ và viết bài trống" : "Bỏ và dùng bản gốc";
    state.importContentEdited = Boolean(importSession) && el.inputContent.value !== (importSession.combined_markdown || "");

    renderEditSubjectSelector();
    setMobileSidebar(false);
    renderMainPane();
    if (isCreate && importSession) {
      syncNavigationState();
    }
    el.inputTitle.focus();
  }

  async function resetEditorDraft() {
    const ok = await askCodexConfirm({
      kicker: "CODEX · BẢN NHÁP",
      title: "Bỏ bản nháp này?",
      message: "Phần chưa lưu sẽ mất và không lấy lại được.",
      confirmLabel: "Bỏ bản nháp",
      danger: true,
    });
    if (!ok || !state.editing) return;
    const importSession = state.pendingImportMeta;
    const isCreate = state.mode === "create";
    endEditing({ keepDraft: false });
    openEditMode(isCreate, importSession ? { importSession } : {});
  }

  let lastQuoteIndex = -1;
  let lastPaintingIndex = -1;
  let quoteRotateTimer = null;
  let isAnimatingQuote = false;

  function renderRandomPainting(animate = true) {
    if (!RENAISSANCE_PAINTINGS.length) return;
    let idx = Math.floor(Math.random() * RENAISSANCE_PAINTINGS.length);
    if (RENAISSANCE_PAINTINGS.length > 1 && idx === lastPaintingIndex) {
      idx = (idx + 1) % RENAISSANCE_PAINTINGS.length;
    }
    lastPaintingIndex = idx;
    const p = RENAISSANCE_PAINTINGS[idx];

    const applyImg = () => {
      el.paintingTitle.textContent = p.title;
      el.paintingArtist.textContent = p.artist;
      el.paintingSourceLink.href = p.source;
      el.welcomePaintingFallback.classList.add("hidden");
      el.welcomePaintingImg.classList.remove("hidden");
      el.welcomePaintingImg.alt = `${p.title} - ${p.artist}`;
      el.welcomePaintingImg.onerror = () => {
        el.welcomePaintingImg.classList.add("hidden");
        el.welcomePaintingFallback.classList.remove("hidden");
      };
      el.welcomePaintingImg.src = p.image;
      el.welcomePaintingImg.classList.remove("fading");
    };

    if (!animate || !el.welcomePaintingImg.getAttribute("src")) {
      applyImg();
      return;
    }

    el.welcomePaintingImg.classList.add("fading");
    setTimeout(applyImg, 260);
  }

  function renderDustWords(container, text, animClass, stepMs = 24) {
    container.innerHTML = "";
    const words = text.split(/\s+/).filter(Boolean);
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = `dust-word ${animClass}`;
      span.textContent = word;
      span.style.animationDelay = `${Math.min(i * stepMs, 360)}ms`;
      if (animClass === "snap-out") {
        const dx = (14 + Math.random() * 34).toFixed(1);
        const dy = (-10 - Math.random() * 28).toFixed(1);
        const rot = (-14 + Math.random() * 28).toFixed(1);
        span.style.setProperty("--dx", `${dx}px`);
        span.style.setProperty("--dy", `${dy}px`);
        span.style.setProperty("--rot", `${rot}deg`);
      }
      container.appendChild(span);
      if (i < words.length - 1) {
        container.appendChild(document.createTextNode(" "));
      }
    });
  }

  function triggerDustOut(container, stepMs = 20) {
    const spans = container.querySelectorAll(".dust-word");
    spans.forEach((span, i) => {
      span.classList.remove("snap-in");
      span.style.animationDelay = `${Math.min(i * stepMs, 320)}ms`;
      const dx = (14 + Math.random() * 36).toFixed(1);
      const dy = (-12 - Math.random() * 28).toFixed(1);
      const rot = (-16 + Math.random() * 32).toFixed(1);
      span.style.setProperty("--dx", `${dx}px`);
      span.style.setProperty("--dy", `${dy}px`);
      span.style.setProperty("--rot", `${rot}deg`);
      span.classList.add("snap-out");
    });
  }

  function applyQuoteContent(q) {
    el.quoteEra.textContent = q.era;
    renderDustWords(el.quoteOriginal, `“${q.original}”`, "snap-in", 22);
    renderDustWords(el.quoteTranslation, `“${q.translation}”`, "snap-in", 18);
    el.quoteAuthorName.textContent = q.author;
    el.quoteAuthorName.href = q.authorSource;
    el.quoteAuthorRole.textContent = q.role;
    el.quoteAuthorImageSource.href = q.imageSource;
    el.quoteSourceLink.href = q.quoteSource;
    el.quoteSourceLink.textContent = q.quoteSourceLabel;
    el.quoteAuthorSourceLink.href = q.authorSource;

    el.quoteAuthorCard.classList.remove("snap-out");
    void el.quoteAuthorCard.offsetWidth;
    el.quoteAuthorCard.classList.add("snap-in");

    el.quoteAuthorFallback.textContent = q.initials;
    el.quoteAuthorFallback.classList.add("hidden");
    el.quoteAuthorImg.classList.remove("hidden");
    el.quoteAuthorImg.alt = q.author;
    el.quoteAuthorImg.onerror = () => {
      el.quoteAuthorImg.classList.add("hidden");
      el.quoteAuthorFallback.classList.remove("hidden");
    };
    el.quoteAuthorImg.src = q.image;
  }

  function renderRandomQuote(animate = true) {
    if (!RENAISSANCE_QUOTES.length || isAnimatingQuote) return;
    let idx = Math.floor(Math.random() * RENAISSANCE_QUOTES.length);
    if (RENAISSANCE_QUOTES.length > 1 && idx === lastQuoteIndex) {
      idx = (idx + 1) % RENAISSANCE_QUOTES.length;
    }
    lastQuoteIndex = idx;
    const q = RENAISSANCE_QUOTES[idx];

    if (!animate || !el.quoteOriginal.textContent.trim()) {
      applyQuoteContent(q);
      renderRandomPainting(false);
      return;
    }

    isAnimatingQuote = true;
    renderRandomPainting(true);
    triggerDustOut(el.quoteOriginal, 20);
    triggerDustOut(el.quoteTranslation, 15);
    el.quoteAuthorCard.classList.remove("snap-in");
    void el.quoteAuthorCard.offsetWidth;
    el.quoteAuthorCard.classList.add("snap-out");

    setTimeout(() => {
      applyQuoteContent(q);
      isAnimatingQuote = false;
    }, 660);
  }

  function resetQuoteAutoRotate() {
    clearInterval(quoteRotateTimer);
    quoteRotateTimer = setInterval(() => {
      if (state.selectedId === null && state.mode === "read" && !el.emptyState.classList.contains("hidden")) {
        renderRandomQuote(true);
      }
    }, 20000);
  }

  async function loadLessons(preferSelectedId = null, keepWelcome = false, isInitialLoad = false) {
    try {
      const res = await fetch("/api/lessons");
      if (!res.ok) throw new Error("Failed to load lessons");
      const data = await res.json().catch(() => ({}));
      state.lessons = data.lessons || [];
      state.reviewIntervals = data.review_intervals || state.reviewIntervals;
      state.tags = data.tags || [];
      state.hasApiKey = Boolean(data.has_api_key);
      state.geminiModel = data.gemini_model || "gemini-2.5-flash";
      state.defaultGeminiUrl = data.default_gemini_url || "";
      state.pomodoroSessions = Number(data.pomodoro_sessions || 0);
      state.lastLessonId = data.last_lesson_id || localStorage.getItem("lm_last_lesson_id") || "";
      state.lessonBookmarks = data.lesson_bookmarks || {};
      state.lastScroll = Number(
        Object.prototype.hasOwnProperty.call(state.lessonBookmarks, state.lastLessonId)
          ? state.lessonBookmarks[state.lastLessonId]
          : data.last_scroll || localStorage.getItem("lm_last_scroll") || 0
      );

      if (keepWelcome) {
        state.selectedId = null;
      } else if (preferSelectedId && state.lessons.some((l) => l.id === preferSelectedId)) {
        state.selectedId = preferSelectedId;
      } else if (isInitialLoad) {
        state.selectedId = null;
      } else if (!state.selectedId || !state.lessons.some((l) => l.id === state.selectedId)) {
        state.selectedId = state.lessons.length > 0 ? state.lessons[0].id : null;
      }

      if (state.activeTag !== "ALL" && !state.tags.includes(state.activeTag)) {
        state.activeTag = "ALL";
      }

      if (isInitialLoad) {
        state.skipNextTransition = true;
      }
      renderApiStatus();
      renderTagFilters();
      renderLessonList();
      renderMainPane();
      renderMaterialLibrary();
      if (isInitialLoad && state.selectedId && el.readerPane) {
        const savedScroll = Number(state.lessonBookmarks[state.selectedId] || state.lastScroll || 0);
        if (savedScroll > 0) {
          requestAnimationFrame(() => {
            el.readerPane.scrollTop = savedScroll;
          });
        }
      }
    } catch (err) {
      console.error(err);
      showToast("Lỗi tải dữ liệu từ server.");
    }
  }

  const EDIT_FIELD_LABELS = {
    title: "Tiêu đề",
    tags: "Môn học",
    gemini_url: "Link Gemini",
    gemini_anchor: "Mốc tra cứu",
    content: "Nội dung bài học",
    notes: "Ghi chú",
  };

  function askConflict(fields, mine, saved) {
    const asText = (value) => (Array.isArray(value) ? value.join(", ") : String(value || "").replace(/\r\n/g, "\n"));
    const column = (label, text, other) => {
      const box = document.createElement("div");
      const heading = document.createElement("h5");
      heading.textContent = label;
      const body = document.createElement("pre");
      body.tabIndex = 0;
      body.setAttribute("aria-label", label);
      const known = new Set(other.split("\n"));
      text.split("\n").forEach((line, index) => {
        if (index) body.append("\n");
        if (known.has(line)) {
          body.append(line);
        } else {
          const mark = document.createElement("mark");
          mark.textContent = line || " ";
          body.append(mark);
        }
      });
      if (!text) body.textContent = "(để trống)";
      box.append(heading, body);
      return box;
    };
    el.conflictFields.replaceChildren(...fields.map((field) => {
      const section = document.createElement("section");
      section.className = "conflict-field";
      const heading = document.createElement("h4");
      heading.textContent = EDIT_FIELD_LABELS[field] || field;
      const pair = document.createElement("div");
      pair.className = "conflict-pair";
      const [ours, theirs] = [asText(mine[field]), asText(saved[field])];
      pair.append(column("Bản của bạn", ours, theirs), column("Bản đang lưu", theirs, ours));
      section.append(heading, pair);
      return section;
    }));
    el.conflictModal.classList.remove("hidden");
    el.conflictFields.querySelectorAll("pre").forEach((body) => {
      const mark = body.querySelector("mark");
      if (mark) body.scrollTop = Math.max(0, mark.offsetTop - body.offsetTop - 24);
    });
    return new Promise((resolve) => {
      state.conflictResolver = resolve;
    });
  }

  function closeConflict(choice = "") {
    el.conflictModal.classList.add("hidden");
    const resolve = state.conflictResolver;
    state.conflictResolver = null;
    if (resolve) resolve(choice);
  }

  async function saveLesson(event) {
    event.preventDefault();
    if (el.btnSave.disabled || !state.editing) return;
    const editing = state.editing;
    const readPayload = () => ({
      ...readEditorForm(),
      title: el.inputTitle.value.trim(),
      gemini_url: el.inputGeminiUrl.value.trim(),
      gemini_anchor: el.inputGeminiAnchor.value.trim(),
    });
    let payload = readPayload();

    if (!payload.title) {
      showToast("Vui lòng nhập tiêu đề bài học.");
      el.inputTitle.focus();
      return;
    }

    if (payload.tags.length === 0) {
      showToast("Vui lòng chọn ít nhất 1 môn học cho bài học này.");
      return;
    }

    let isCreate = state.mode === "create";
    let requestId = editing.requestId;
    const importId = isCreate ? state.pendingImportId : null;
    if (importId) {
      payload.import_id = importId;
      const fullImported = state.pendingImportMeta && state.pendingImportMeta.combined_markdown;
      if (
        !state.importContentEdited &&
        typeof fullImported === "string" &&
        fullImported.length > payload.content.length &&
        fullImported.startsWith(payload.content)
      ) {
        payload.content = fullImported;
      }
    }

    // A second submit while the first is in flight would create the lesson twice.
    el.btnSave.disabled = true;
    flushDraft();
    try {
      let data = null;
      while (!data) {
        const res = await fetch(isCreate ? "/api/lessons" : `/api/lessons/${encodeURIComponent(editing.target.slice("lesson:".length))}`, {
          method: isCreate ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(isCreate ? { ...payload, client_request_id: requestId } : { ...payload, base: editing.base }),
        });
        const body = await res.json();
        let choice = "";
        if (res.ok) {
          data = body;
        } else if (res.status === 409 && body.conflict_fields) {
          choice = await askConflict(body.conflict_fields, payload, body.lesson);
          if (!choice) return;
        } else if (res.status === 404 && !isCreate) {
          const ok = await askCodexConfirm({
            kicker: "CODEX · BÀI ĐÃ BỊ XÓA",
            title: "Lưu thành bài mới?",
            message: "Bài này đã bị xóa ở nơi khác. Nội dung bạn đang viết vẫn còn và có thể lưu thành một bài mới.",
            confirmLabel: "Lưu thành bài mới",
          });
          if (!ok) return;
          isCreate = true;
        } else {
          showToast(body.error || "Không thể lưu bài học.");
          return;
        }
        if (choice === "copy") {
          isCreate = true;
          requestId = editing.copyRequestId = editing.copyRequestId || newRequestId();
          payload = { ...payload, title: `${payload.title} (bản của tôi)` };
        } else if (choice) {
          const saved = Object.fromEntries(body.conflict_fields.map((field) => [field, body.lesson[field]]));
          // From here on the other version is known, so it is no longer a surprise to the server.
          editing.base = { ...editing.base, ...saved };
          if (choice === "theirs") {
            fillEditorForm({ ...readEditorForm(), ...saved });
            renderEditSubjectSelector();
            payload = readPayload();
          }
        }
      }

      if (importId) {
        try {
          await fetch(`/api/v1/imports/${encodeURIComponent(importId)}/complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lesson_id: data.id }),
          });
        } catch {
          // Non-fatal: lesson is already saved
        }
      }
      endEditing({ keepDraft: false });
      state.mode = "read";
      await loadLessons(data.id);
      const kept = (data.kept_fields || []).map((field) => (EDIT_FIELD_LABELS[field] || field).toLowerCase());
      showToast(
        isCreate
          ? "Đã tạo bài học mới!"
          : kept.length
            ? `Đã lưu và gộp với thay đổi ở nơi khác: ${kept.join(", ")}.`
            : "Đã lưu thay đổi & khóa lại chế độ Chỉ Đọc."
      );
    } catch (err) {
      console.error(err);
      showToast("Lỗi kết nối khi lưu bài học. Phần đang viết vẫn còn, hãy thử lại.");
    } finally {
      el.btnSave.disabled = false;
    }
  }

  async function uploadLessonFiles(files) {
    const lesson = getSelectedLesson();
    if (!lesson || !files || files.length === 0) return;

    let uploadedCount = 0;
    let unclassifiedCount = 0;
    const errors = [];
    showToast(state.hasApiKey ? "Đang tải file và nhờ AI nhận diện..." : "Đang tải file lên bài học...");
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      try {
        const res = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/attachments`, {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          errors.push(`${file.name}: ${data.error || "không tải lên được"}`);
          continue;
        }
        uploadedCount += 1;
        if (state.hasApiKey && data.attachment) {
          try {
            const classification = await requestAttachmentClassification(lesson, data.attachment);
            if (lesson.file_lesson && classification.category) state.activeTag = classification.category;
          } catch (error) {
            errors.push(`${file.name}: đã tải lên nhưng AI chưa phân loại (${error.message})`);
          }
        } else {
          unclassifiedCount += 1;
        }
      } catch {
        errors.push(`${file.name}: lỗi kết nối khi tải lên`);
      }
    }

    await loadLessons(lesson.id);
    if (errors.length > 0) {
      showToast(`Đã tải ${uploadedCount}/${files.length} file. ${errors[0]}`);
    } else if (unclassifiedCount > 0) {
      showToast(`Đã tải ${uploadedCount} file. Cấu hình Gemini để AI nhận diện lĩnh vực và loại tài liệu.`);
    } else {
      showToast(`Đã tải và AI phân loại ${uploadedCount} tài liệu.`);
    }
  }

  async function createFileLesson(file, options = {}) {
    const formData = new FormData();
    formData.append("file", file);
    try {
      const response = await fetch("/api/file-lessons", { method: "POST", body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể tạo bài học từ file.");
      flushDraft();
      endEditing({ keepDraft: true });
      state.selectedId = data.id;
      state.mode = "read";
      await loadLessons(data.id);
      if (options.generateQuestions) {
        const lesson = getSelectedLesson();
        const attachment = lesson && (lesson.attachments || []).find((item) => item.filename === file.name);
        if (!lesson || !attachment) {
          showToast("Đã lưu file nhưng không tìm thấy tài liệu để tạo bài tập.");
          return;
        }
        if (!state.hasApiKey) {
          state.fileStudyError = "Đã lưu file. Hãy cấu hình Gemini API Key để AI nhận diện chủ đề, giải thích lý thuyết và tạo câu hỏi.";
          state.fileStudyErrorLessonId = lesson.id;
          state.fileStudyAttachmentId = attachment.id;
          renderFileStudy(lesson);
          showToast(state.fileStudyError);
          return;
        }
        openQuestionSetModal(lesson, attachment);
      } else {
        showToast(`Đã tạo bài học riêng từ "${file.name}".`);
      }
    } catch (error) {
      showToast(error.message || "Lỗi khi tạo bài học từ file.");
    }
  }

  async function sendGeminiChat(event) {
    event.preventDefault();
    const lesson = getSelectedLesson();
    if (!lesson) return;

    const prompt = el.geminiPromptInput.value.trim();
    const lessonAttachments = lesson.attachments || [];
    const explicitlySelectedAttachments = state.geminiAttachmentIds
      .map((id) => lessonAttachments.find((attachment) => attachment.id === id))
      .filter(Boolean);
    const persistedAttachments = state.geminiAttachmentIds.length > 0
      ? explicitlySelectedAttachments
      : lesson.file_lesson ? lessonAttachments : [];
    if (!prompt && state.geminiFiles.length === 0 && persistedAttachments.length === 0) {
      showToast("Hãy nhập câu hỏi hoặc chọn file để gửi.");
      return;
    }

    const attachmentIds = persistedAttachments.map((attachment) => attachment.id);
    const fileNames = [
      ...state.geminiFiles.map((file) => file.name),
      ...persistedAttachments.map((attachment) => attachment.filename),
    ];
    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("lesson_id", lesson.id);
    formData.append("include_context", String(el.geminiIncludeContext.checked));
    formData.append("include_history", String(el.geminiIncludeContext.checked));
    formData.append("auto_append", String(el.geminiAutoAppend.checked));
    formData.append("attachment_ids", JSON.stringify(attachmentIds));
    state.geminiFiles.forEach((f) => formData.append("files", f));

    if (!lesson.chat_history) lesson.chat_history = [];
    lesson.chat_history.push({
      role: "user",
      text: prompt || "(Gửi file đính kèm để phân tích)",
      files: fileNames,
    });
    renderGeminiChat(lesson.id);

    el.geminiPromptInput.value = "";
    state.geminiFiles = [];
    state.geminiAttachmentIds = [];
    renderGeminiSelectedFiles();
    el.btnGeminiSend.disabled = true;
    el.btnGeminiSend.textContent = "Đang hỏi...";

    try {
      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        lesson.chat_history.push({
          role: "assistant",
          text: `⚠️ **Lỗi:** ${data.error || "Không thể gọi Gemini API."}`,
        });
      } else {
        await loadLessons(lesson.id);
      }
    } catch {
      lesson.chat_history.push({
        role: "assistant",
        text: "⚠️ **Lỗi kết nối:** Không thể liên hệ server local.",
      });
    } finally {
      el.btnGeminiSend.disabled = false;
      el.btnGeminiSend.textContent = "Gửi 🚀";
      renderGeminiChat(lesson.id);
    }
  }

  // Modals: Delete 2-Step
  function openDeleteModal() {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    state.deleteStep = 1;
    el.deleteStepBadge.textContent = "Bước 1 / 2";
    el.deleteModalTitle.textContent = "Bạn muốn xóa bài học này?";
    el.deleteModalMessage.textContent = `Bài học "${lesson.title}" sẽ được đưa vào bước xác nhận xóa cuối cùng.`;
    el.btnDeleteNext.textContent = "Tiếp tục xóa";
    el.deleteModal.classList.remove("hidden");
  }

  function closeDeleteModal() {
    state.deleteStep = 0;
    el.deleteModal.classList.add("hidden");
  }

  async function handleDeleteNext() {
    const lesson = getSelectedLesson();
    if (!lesson) {
      closeDeleteModal();
      return;
    }

    if (state.deleteStep === 1) {
      state.deleteStep = 2;
      el.deleteStepBadge.textContent = "Bước 2 / 2 — Xác nhận cuối cùng";
      el.deleteModalTitle.textContent = "Chắc chắn xóa vĩnh viễn?";
      el.deleteModalMessage.textContent = `Hành động này sẽ xóa vĩnh viễn "${lesson.title}" khỏi data/study_notes.json và không thể hoàn tác.`;
      el.btnDeleteNext.textContent = "Xác nhận xóa vĩnh viễn";
      return;
    }

    if (state.deleteStep === 2) {
      try {
        const res = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Delete failed");
        forgetDrafts(`lesson:${lesson.id}`);
        ["lesson", "file"].forEach((kind) => forget(quizDraftKey(kind, lesson.id)));
        closeDeleteModal();
        state.selectedId = null;
        state.mode = "read";
        await loadLessons();
        showToast("Đã xóa bài học.");
      } catch (err) {
        console.error(err);
        showToast("Lỗi khi xóa bài học.");
      }
    }
  }

  // Modal: Add Subject
  function openSubjectModal() {
    el.inputNewSubject.value = "";
    el.subjectModal.classList.remove("hidden");
    el.inputNewSubject.focus();
  }

  function closeSubjectModal() {
    el.subjectModal.classList.add("hidden");
  }

  async function saveNewSubject(event) {
    event.preventDefault();
    const name = el.inputNewSubject.value.trim();
    if (!name) return;

    try {
      const res = await fetch("/api/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Không thể thêm môn học.");
        return;
      }
      state.tags = data.tags || state.tags;
      renderTagFilters();
      if (state.mode === "edit" || state.mode === "create") {
        if (!state.selectedEditTags.some((t) => t.toLowerCase() === name.toLowerCase())) {
          state.selectedEditTags.push(name);
          scheduleDraft();
        }
        renderEditSubjectSelector();
      }
      closeSubjectModal();
      showToast(`Đã thêm môn học "${name}"!`);
    } catch {
      showToast("Lỗi khi thêm môn học.");
    }
  }

  async function deleteSubject(name) {
    const ok = await askCodexConfirm({
      kicker: "CODEX · QUẢN LÝ MÔN HỌC",
      title: `Xóa môn học "${name}"?`,
      message: "Lưu ý: Thẻ môn học này cũng sẽ được gỡ khỏi các bài học đang gắn nó.",
      confirmLabel: "Xóa môn học",
      danger: true,
    });
    if (!ok) return;

    try {
      const res = await fetch("/api/subjects", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) throw new Error("Delete subject failed");
      if (state.activeTag.toLowerCase() === name.toLowerCase()) {
        state.activeTag = "ALL";
      }
      await loadLessons(state.selectedId, !state.selectedId);
      if (state.mode === "edit" || state.mode === "create") {
        state.selectedEditTags = state.selectedEditTags.filter((t) => t.toLowerCase() !== name.toLowerCase());
        renderEditSubjectSelector();
      }
      showToast(`Đã xóa môn học "${name}".`);
    } catch {
      showToast("Lỗi khi xóa môn học.");
    }
  }

  async function toggleLessonStatus(field) {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    const nextVal = !lesson[field];

    try {
      const res = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: nextVal }),
      });
      if (!res.ok) throw new Error("Status update failed");
      await loadLessons(lesson.id);
      if (field === "pinned") {
        showToast(nextVal ? "Đã ghim bài học lên đầu danh sách!" : "Đã bỏ ghim bài học.");
      } else {
        const updated = getSelectedLesson();
        showToast(nextVal
          ? `Đã đánh dấu đã ôn xong! Ôn lại ${describeWait(reviewOf(updated).wait)}.`
          : "Đã chuyển về trạng thái chưa ôn.");
      }
    } catch {
      showToast("Không thể cập nhật trạng thái bài học.");
    }
  }

  async function generateLessonWithGemini(promptOverride = null, attachmentIds = null) {
    if (state.generationController) {
      state.generationController.abort();
      return;
    }
    const lesson = getSelectedLesson();
    if (!lesson) return;
    let updatePrompt = promptOverride || "";
    if (promptOverride === null && ((lesson.content || "").trim() || (lesson.study_sections || []).length > 0)) {
      updatePrompt = await askLessonUpdatePrompt();
      if (updatePrompt === null) return;
    }

    const originalHtml = el.btnAiGenerateLesson.innerHTML;
    const controller = new AbortController();
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 52000);
    state.generationController = controller;
    el.btnAiGenerateLesson.disabled = false;
    el.btnAiGenerateLesson.textContent = "Dừng soạn bài";
    el.btnAiGenerateLesson.title = "Bấm để dừng yêu cầu Gemini";
    try {
      const res = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: updatePrompt,
          ...(attachmentIds ? { attachment_ids: attachmentIds } : {}),
        }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Không thể tạo nội dung bằng Gemini.");
        return;
      }
      const currentSelection = state.selectedId;
      await loadLessons(currentSelection, currentSelection === null);
      showToast(data.notes_updated
        ? "Đã cập nhật bài học, ghi chú và tiến độ từng phần."
        : "Đã cập nhật nội dung; ghi chú cũ được giữ nguyên vì Gemini không trả về ghi chú mới.");
    } catch (error) {
      showToast(error.name === "AbortError" && !timedOut
        ? "Đã dừng yêu cầu soạn bài. Ghi chú hiện tại vẫn được giữ nguyên."
        : timedOut
          ? "Gemini phản hồi quá lâu; yêu cầu đã được dừng. Bạn có thể thử lại, ghi chú cũ vẫn được giữ nguyên."
        : "Lỗi kết nối khi gọi Gemini. Ghi chú hiện tại vẫn được giữ nguyên.");
    } finally {
      window.clearTimeout(timeoutId);
      state.generationController = null;
      el.btnAiGenerateLesson.innerHTML = originalHtml;
      el.btnAiGenerateLesson.title = "Dùng Gemini để soạn hoặc cập nhật bài học";
    }
  }

  function exportCurrentMarkdown() {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    const tagsLine = (lesson.tags || []).length > 0 ? `**Môn học:** ${lesson.tags.join(", ")}\n` : "";
    const geminiLine = lesson.gemini_url ? `**Link Gemini:** ${lesson.gemini_url}\n` : "";
    const md =
      `# ${lesson.title}\n\n` +
      `${tagsLine}${geminiLine}\n` +
      `---\n\n` +
      `${lesson.content || ""}\n\n` +
      `---\n\n` +
      `## Ghi chú cá nhân / Điểm cần nhớ\n\n` +
      `${lesson.notes || ""}\n`;

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeFile = (lesson.title || "lesson").replace(/[\\/:*?"<>|]/g, "_").trim();
    a.href = url;
    a.download = `${safeFile}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Đã xuất file Markdown (.md)!");
  }

  async function copyLessonContextToGemini() {
    const lesson = getSelectedLesson();
    if (!lesson) return;

    const history = (lesson.chat_history || [])
      .slice(-6)
      .map((m) => `${m.role === "user" ? "Tôi" : "Gemini"}: ${m.text}`)
      .join("\n\n");

    const bundle = [
      `Tôi đang học bài: "${lesson.title}"`,
      (lesson.tags || []).length ? `Môn học: ${lesson.tags.join(", ")}` : "",
      lesson.content ? `\n--- NỘI DUNG BÀI HỌC ---\n${lesson.content}` : "",
      lesson.notes ? `\n--- GHI CHÚ CÁ NHÂN ---\n${lesson.notes}` : "",
      history ? `\n--- TRAO ĐỔI GẦN ĐÂY ---\n${history}` : "",
      "\nHãy giúp tôi tiếp tục bài học này nhé.",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(bundle);
      showToast("Đã copy ngữ cảnh bài học! Hãy dán (Ctrl+V) vào tab Gemini.");
    } catch {
      showToast("Không thể copy tự động.");
    }
  }

  function renderImportedGeminiTranscript(lesson) {
    const transcript = (lesson.gemini_transcript || "").trim();
    el.geminiTranscriptBody.innerHTML = "";
    if (transcript) {
      renderMarkdownInto(el.geminiTranscriptBody, transcript);
      const updated = formatDate(lesson.gemini_transcript_updated_at);
      el.geminiTranscriptUpdated.textContent = updated ? `Nhập lần cuối: ${updated}` : "";
    } else {
      el.geminiTranscriptBody.textContent =
        "Chưa có hội thoại được nhập. Hãy sao chép toàn bộ chat từ Gemini.com, chọn “Nhập / cập nhật chat” rồi dán vào đây.";
      el.geminiTranscriptUpdated.textContent = "Chưa nhập hội thoại";
    }
    el.btnGenerateFromGeminiTranscript.disabled = !transcript;
  }

  function openGeminiTranscriptModal() {
    const lesson = getSelectedLesson();
    if (!lesson) return;
    renderImportedGeminiTranscript(lesson);
    el.geminiTranscriptModal.classList.remove("hidden");
  }

  function closeGeminiTranscriptModal() {
    el.geminiTranscriptModal.classList.add("hidden");
  }

  function openImportGeminiModal(target = "transcript") {
    el.inputImportText.value = "";
    el.inputImportTarget.value = target;
    el.importGeminiModal.classList.remove("hidden");
    el.inputImportText.focus();
  }

  function closeImportGeminiModal() {
    el.importGeminiModal.classList.add("hidden");
  }

  async function saveImportFromGemini(event) {
    event.preventDefault();
    const lesson = getSelectedLesson();
    if (!lesson) return;
    const text = el.inputImportText.value.trim();
    const target = el.inputImportTarget.value;
    if (!text) return;

    try {
      const res = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/sync-gemini`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, target }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể lưu nội dung nhập.");
      closeImportGeminiModal();
      await loadLessons(lesson.id);
      if (target === "transcript") {
        openGeminiTranscriptModal();
        showToast("Đã nhập toàn bộ hội thoại Gemini; bản cũ đã được thay thế.");
      } else {
        showToast("Đã lưu nội dung từ Gemini vào bài học.");
      }
    } catch (error) {
      showToast(error.message || "Lỗi khi lưu nội dung đồng bộ.");
    }
  }

  async function refreshBridgePairingStatus() {
    if (!el.bridgePairingStatus) return;
    try {
      const res = await fetch("/api/v1/pairing/status", { cache: "no-store" });
      if (!res.ok) throw new Error("status failed");
      const data = await res.json();
      const count = Number(data.paired_count || 0);
      el.bridgePairingStatus.textContent = count > 0 ? `Đã kết nối (${count} tiện ích)` : "Chưa ghép nối";
      if (el.btnRevokePairing) el.btnRevokePairing.classList.toggle("hidden", count === 0);
    } catch {
      el.bridgePairingStatus.textContent = "Không kiểm tra được";
    }
  }

  // Modal: Gemini Settings (Default Link & API Key)
  function openSettingsModal() {
    el.inputDefaultGeminiUrl.value = state.defaultGeminiUrl || "";
    el.inputApiKey.value = "";
    el.inputApiKey.placeholder = state.hasApiKey
      ? "Đã có API Key (nhập mới để thay đổi, hoặc để trống nếu giữ nguyên)"
      : "AIzaSy...";
    const validModels = Array.from(el.inputGeminiModel.options).map((o) => o.value);
    el.inputGeminiModel.value = validModels.includes(state.geminiModel) ? state.geminiModel : "gemini-3.8-flash";
    if (el.bridgePairingCodeWrap) el.bridgePairingCodeWrap.classList.add("hidden");
    refreshBridgePairingStatus();
    el.settingsModal.classList.remove("hidden");
    el.inputDefaultGeminiUrl.focus();
  }

  function closeSettingsModal() {
    el.settingsModal.classList.add("hidden");
  }

  async function saveApiSettings(event) {
    event.preventDefault();
    const payload = {
      default_gemini_url: el.inputDefaultGeminiUrl.value.trim(),
      gemini_model: el.inputGeminiModel.value,
    };
    const keyVal = el.inputApiKey.value.trim();
    if (keyVal) {
      payload.gemini_api_key = keyVal;
    }

    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error("Save settings failed");
      state.hasApiKey = Boolean(data.has_api_key);
      state.geminiModel = data.gemini_model || "gemini-2.5-flash";
      state.defaultGeminiUrl = data.default_gemini_url || "";
      state.pomodoroSessions = Number(data.pomodoro_sessions || 0);
      state.lastLessonId = data.last_lesson_id || localStorage.getItem("lm_last_lesson_id") || "";
      state.lastScroll = Number(data.last_scroll || localStorage.getItem("lm_last_scroll") || 0);
      renderApiStatus();
      closeSettingsModal();
      showToast("Đã lưu cài đặt Gemini!");
    } catch {
      showToast("Lỗi khi lưu cấu hình.");
    }
  }

  async function pollSystemMedia() {
    if (state.mediaPollBusy) return;
    state.mediaPollBusy = true;
    try {
      const response = await fetch("/api/system-media", { cache: "no-store" });
      if (!response.ok) throw new Error(`Media status request failed (${response.status})`);
      const media = await response.json();
      if (!media.available) {
        el.systemMediaTitle.textContent = "Media không khả dụng";
        el.systemMediaDetails.textContent = media.message || "Không thể đọc phiên phát trên máy.";
        return;
      }
      if (!media.has_session) {
        el.systemMediaTitle.textContent = "Không có nhạc đang phát";
        el.systemMediaDetails.textContent = "Windows Media";
        return;
      }
      const statuses = {
        playing: "Đang phát",
        paused: "Tạm dừng",
        stopped: "Đã dừng",
        opened: "Đã mở",
        changing: "Đang chuyển",
      };
      el.systemMediaTitle.textContent = media.title || "Không rõ tên bài";
      el.systemMediaDetails.textContent = [
        media.artist,
        media.source,
        statuses[media.status] || "",
      ].filter(Boolean).join(" · ") || "Windows Media";
    } catch (error) {
      console.error("Không thể cập nhật thông tin media:", error);
      el.systemMediaTitle.textContent = "Không thể đọc media";
      el.systemMediaDetails.textContent = "Kiểm tra ứng dụng và kết nối cục bộ.";
    } finally {
      state.mediaPollBusy = false;
    }
  }

  // Focus Timer (25:00 Pomodoro)
  function renderTimer() {
    const mins = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
    const secs = String(state.timerSeconds % 60).padStart(2, "0");
    el.focusTimerDisplay.textContent = `${mins}:${secs}`;
    el.timerPlayIcon.innerHTML = state.timerRunning ? ICONS.pause : ICONS.play;
    el.focusTimerBox.classList.toggle("running", state.timerRunning);
  }

  // The clock follows the wall clock, not a tick count: browsers slow ticks in background tabs,
  // and a stored end time lets a running session survive a reload.
  const TIMER_RUN_KEY = "lm_timer_run";
  const TIMER_GRACE_MS = 5 * 60 * 1000;

  function storeTimerRun() {
    storeJson(TIMER_RUN_KEY, {
      id: state.timerRunId,
      running: state.timerRunning,
      ends_at: state.timerEndsAt,
      seconds: state.timerSeconds,
    });
  }

  function tickTimer() {
    const left = Math.max(0, Math.ceil((state.timerEndsAt - Date.now()) / 1000));
    if (left === state.timerSeconds) return;
    state.timerSeconds = left;
    if (left > 0) {
      renderTimer();
      return;
    }
    // Every open tab shows the same session. Two can get here at once, so the server counts each run once.
    const runId = state.timerRunId;
    const stored = storedJson(TIMER_RUN_KEY);
    const counts = Boolean(stored) && stored.id === runId;
    resetTimer();
    if (counts) completeTimer(runId);
  }

  function completeTimer(runId) {
    fetch("/api/stats/pomodoro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ run_id: runId }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.pomodoro_sessions === "number") {
          state.pomodoroSessions = data.pomodoro_sessions;
          if (!getSelectedLesson()) {
            renderRoyalProgressReport();
          }
        }
      })
      .catch(() => {});
    showToast(`Hoàn thành phiên tập trung ${state.timerMinutes} phút (+25 EXP)!`);
  }

  function runTimer(running) {
    clearInterval(state.timerInterval);
    state.timerRunning = running;
    if (running) state.timerInterval = setInterval(tickTimer, 250);
    renderTimer();
  }

  function toggleTimer() {
    if (state.timerRunning) {
      state.timerSeconds = Math.max(1, Math.ceil((state.timerEndsAt - Date.now()) / 1000));
    } else {
      state.timerRunId = state.timerRunId || newRequestId();
      state.timerEndsAt = Date.now() + state.timerSeconds * 1000;
    }
    runTimer(!state.timerRunning);
    storeTimerRun();
  }

  function resetTimer({ store = true } = {}) {
    state.timerSeconds = state.timerMinutes * 60;
    state.timerRunId = "";
    state.timerEndsAt = 0;
    if (store) forget(TIMER_RUN_KEY);
    runTimer(false);
  }

  // Picks up the session of a previous page load, or the one another tab just changed.
  function resumeTimerRun() {
    const run = storedJson(TIMER_RUN_KEY);
    if (!run || !run.id || !(run.seconds > 0)) {
      resetTimer({ store: false });
      return;
    }
    state.timerRunId = run.id;
    state.timerEndsAt = Number(run.ends_at) || 0;
    state.timerSeconds = run.seconds;
    if (run.running && Date.now() - state.timerEndsAt > TIMER_GRACE_MS) {
      resetTimer();
      showToast("Phiên tập trung trước hết giờ khi Codex đang đóng nên không được tính.");
      return;
    }
    runTimer(Boolean(run.running));
    if (run.running) tickTimer();
  }

  function openTimerModal() {
    el.inputTimerMinutes.value = String(state.timerMinutes);
    el.timerModal.classList.remove("hidden");
    el.inputTimerMinutes.focus();
  }

  function closeTimerModal() {
    el.timerModal.classList.add("hidden");
  }

  function applyCustomTimerMinutes(minutes) {
    const val = Math.max(1, Math.min(240, Number(minutes) || 25));
    state.timerMinutes = val;
    localStorage.setItem(STORAGE_KEYS.timerMinutes, String(val));
    resetTimer();
    closeTimerModal();
    showToast(`Đã đặt đồng hồ tập trung: ${val} phút.`);
  }

  // Preferences
  function applyTheme(theme) {
    const safeTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", safeTheme);
    localStorage.setItem(STORAGE_KEYS.theme, safeTheme);
    if (safeTheme === "dark") {
      el.themeIcon.innerHTML = ICONS.sun;
      el.themeText.textContent = "Nền giấy sáng";
    } else {
      el.themeIcon.innerHTML = ICONS.moon;
      el.themeText.textContent = "Nền mực tối";
    }
  }

  function applyFontSize(size) {
    const valid = ["sm", "md", "lg"].includes(size) ? size : "md";
    document.documentElement.setAttribute("data-font-size", valid);
    localStorage.setItem(STORAGE_KEYS.fontSize, valid);
    el.fontButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.font === valid);
    });
  }

  function updateTopbarClock() {
    if (!el.topbarWeekday || !el.topbarFullDate) return;
    const now = new Date();
    const today = dayKey(now);
    const dayPassed = state.clockDay && state.clockDay !== today;
    state.clockDay = today;
    if (dayPassed) refreshReviewViews();
    el.topbarWeekday.textContent = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(now);
    const dateStr = new Intl.DateTimeFormat("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(now);
    const timeStr = new Intl.DateTimeFormat("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);
    el.topbarDay.textContent = String(now.getDate());
    el.topbarFullDate.textContent = `${dateStr} · ${timeStr}`;
  }

  function initPreferences() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "light";
    const savedFont = localStorage.getItem(STORAGE_KEYS.fontSize) || "md";
    const savedHideNotes = localStorage.getItem(STORAGE_KEYS.hideNotes) === "true";
    const savedMinutes = Number(localStorage.getItem(STORAGE_KEYS.timerMinutes)) || 25;

    state.timerMinutes = Math.max(1, Math.min(240, savedMinutes));
    state.timerSeconds = state.timerMinutes * 60;
    state.hideNotes = savedHideNotes;
    applyTheme(savedTheme);
    applyFontSize(savedFont);
    renderNotesVisibility();
    resumeTimerRun();
    updateTopbarClock();
    if (!state.clockInterval) {
      state.clockInterval = setInterval(updateTopbarClock, 1000);
    }
  }

  // ---------- Review calendar ----------
  // Days are local calendar days written as YYYY-MM-DD, the same form the server stores.
  const REVIEW_GRADES = { again: "Quên nhiều", hard: "Nhớ một phần", good: "Nhớ rõ" };
  const REVIEW_KINDS = { read: "Đánh dấu đã ôn", quiz: "Bộ câu hỏi", file: "Học từ file", self: "Tự đánh giá" };
  const REVIEW_HISTORY_PREVIEW = 5;

  const dayKey = (date) => [
    date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0"),
  ].join("-");
  // Noon keeps day arithmetic clear of daylight-saving changes.
  const dayDate = (key) => {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day, 12);
  };
  const daysBetween = (from, to) => Math.round((dayDate(to) - dayDate(from)) / 86400000);
  const shiftDay = (key, days) => {
    const date = dayDate(key);
    date.setDate(date.getDate() + days);
    return dayKey(date);
  };
  const weekdayName = (key) => {
    const name = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(dayDate(key));
    return name.charAt(0).toUpperCase() + name.slice(1);
  };
  const shortDay = (key) => key.split("-").reverse().slice(0, 2).join("/");
  const longDay = (key) => key.split("-").reverse().join("/");

  function makeElement(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function reviewOf(lesson) {
    const stored = lesson.review || {};
    const today = dayKey(new Date());
    let history = Array.isArray(stored.history) ? stored.history : null;
    if (!history) {
      // Lessons from before the calendar only carry the latest result of each question set.
      const attempt = lesson.lesson_quiz && lesson.lesson_quiz.last_attempt;
      const result = lesson.file_study && lesson.file_study.result;
      history = [
        attempt && { at: attempt.submitted_at, kind: "quiz", score: attempt.score, total: attempt.total },
        result && { at: result.graded_at, kind: "file", score: result.correct_count, total: result.question_count },
      ].filter((item) => item && item.at).sort((a, b) => new Date(a.at) - new Date(b.at));
    }
    const due = lesson.completed ? stored.due || today : "";
    return {
      history,
      due,
      wait: due ? daysBetween(today, due) : null,
      stage: Number(stored.stage) || 0,
      scheduled: Boolean(stored.due),
    };
  }

  const isDue = (lesson) => lesson.completed && reviewOf(lesson).wait <= 0;

  function dueLessons() {
    return state.lessons
      .filter(isDue)
      .map((lesson) => ({ lesson, review: reviewOf(lesson) }))
      .sort((a, b) => a.review.wait - b.review.wait || a.review.stage - b.review.stage)
      .map((item) => item.lesson);
  }

  function describeWait(wait) {
    if (wait < 0) return `quá hạn ${-wait} ngày`;
    return ["hôm nay", "ngày mai"][wait] || `còn ${wait} ngày`;
  }

  function describeEntry(entry) {
    if (Number(entry.total) > 0) {
      return `${entry.score}/${entry.total} · ${Math.round((entry.score / entry.total) * 100)}%`;
    }
    return REVIEW_GRADES[entry.grade] || "";
  }

  function gradeInterval(review, grade) {
    const intervals = state.reviewIntervals;
    const stage = { again: 0, hard: review.stage, good: Math.min(review.stage + 1, intervals.length - 1) }[grade];
    return intervals[stage];
  }

  async function sendReview(lesson, body) {
    const response = await fetch(`/api/lessons/${encodeURIComponent(lesson.id)}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.lesson) throw new Error(data.error || "Không thể cập nhật lịch ôn.");
    storeLesson(data.lesson);
    return data.lesson;
  }

  function storeLesson(lesson) {
    const index = state.lessons.findIndex((item) => item.id === lesson.id);
    if (index >= 0) state.lessons[index] = lesson;
  }

  // The schedule shows in the Sổ học, on the cover, inside the lesson and in the calendar.
  function refreshReviewViews() {
    renderLessonList();
    const selected = getSelectedLesson();
    if (state.mode === "read" && selected) renderReview(selected);
    if (state.mode === "read" && !selected) renderRoyalProgressReport();
    if (!el.calendarModal.classList.contains("hidden")) renderCalendar();
  }

  function renderReviewSummary() {
    const due = dueLessons().length;
    const next = state.lessons
      .filter((lesson) => lesson.completed && !isDue(lesson))
      .map((lesson) => reviewOf(lesson).wait)
      .sort((a, b) => a - b)[0];
    el.homeDueCount.textContent = String(due);
    el.fanDueCount.textContent = String(due);
    el.fanDueCount.classList.toggle("hidden", due === 0);
    const upcoming = next === undefined ? "" : next === 1 ? "Lần ôn tới: ngày mai" : `Còn ${next} ngày tới lần ôn`;
    el.homeDue.textContent = due ? `${due} bài đến hạn ôn` : upcoming;
    el.homeDue.classList.toggle("is-due", due > 0);
    el.homeDueNote.textContent = due
      ? "Mở lịch và ôn lần lượt"
      : upcoming || "Bài vào lịch sau khi bạn đánh dấu đã ôn";
  }

  function renderReview(lesson) {
    const review = reviewOf(lesson);
    const outcome = state.reviewOutcome && state.reviewOutcome.id === lesson.id ? state.reviewOutcome : null;
    const due = lesson.completed && review.wait <= 0;

    el.readReview.classList.toggle("hidden", !lesson.completed);
    if (lesson.completed) {
      el.readReview.textContent = due
        ? review.wait < 0 ? `Quá hạn ôn ${-review.wait} ngày` : "Đến hạn ôn hôm nay"
        : `Ôn lại ${shortDay(review.due)}, ${describeWait(review.wait)}`;
      el.readReview.classList.toggle("is-due", due);
      el.readReview.onclick = () => openCalendar(due ? dayKey(new Date()) : review.due);
    }

    el.reviewNotice.classList.toggle("hidden", !due && !outcome);
    el.reviewGrades.classList.toggle("hidden", !due);
    el.btnReviewUndo.classList.toggle("hidden", due || !outcome || !outcome.canUndo);
    const nextLesson = dueLessons().find((item) => item.id !== lesson.id);
    el.btnReviewNext.classList.toggle("hidden", due || !outcome || !nextLesson);
    if (due) {
      const questions = ((lesson.lesson_quiz || {}).questions || []).length;
      const fileQuestions = ((lesson.file_study || {}).questions || []).length;
      el.reviewNoticeText.textContent = !review.scheduled
        ? "Bài này chưa có lịch ôn. Bạn còn nhớ đến đâu?"
        : review.wait < 0
          ? `Quá hạn ${-review.wait} ngày. Bạn còn nhớ đến đâu?`
          : "Đến hạn ôn lại. Bạn còn nhớ đến đâu?";
      el.btnReviewQuiz.classList.toggle("hidden", !questions && !fileQuestions);
      el.btnReviewQuiz.textContent = `Làm ${questions || fileQuestions} câu hỏi`;
      el.btnReviewQuiz.onclick = () => startReviewQuiz(lesson, Boolean(questions));
      el.reviewGradeButtons.forEach((button) => {
        const days = gradeInterval(review, button.dataset.reviewGrade);
        button.querySelector("small").textContent = days === 1 ? "ngày mai" : `${days} ngày`;
        button.onclick = () => gradeReview(lesson, button.dataset.reviewGrade);
      });
    } else if (outcome) {
      el.reviewNoticeText.textContent = `Đã xếp lịch: ôn lại ${longDay(review.due)}, ${describeWait(review.wait)}.`;
      el.btnReviewUndo.onclick = () => undoReview(lesson);
      el.btnReviewNext.onclick = () => nextLesson && openLesson(nextLesson, true);
    }
    renderReviewHistory(review.history);
  }

  function renderReviewHistory(history) {
    el.reviewHistory.classList.toggle("hidden", history.length === 0);
    const newest = [...history].reverse();
    const shown = state.reviewHistoryOpen ? newest : newest.slice(0, REVIEW_HISTORY_PREVIEW);
    el.reviewHistoryList.replaceChildren(...shown.map((entry) => {
      const row = makeElement("li", "review-entry");
      const time = makeElement("time", "", longDay(dayKey(new Date(entry.at))));
      time.dateTime = entry.at;
      row.append(time, makeElement("span", "review-entry-kind", REVIEW_KINDS[entry.kind] || ""));
      const share = Number(entry.total) > 0 ? Math.round((entry.score / entry.total) * 100) : null;
      const meter = makeElement("span", "review-entry-meter");
      if (share !== null) {
        const fill = makeElement("i");
        fill.style.width = `${share}%`;
        meter.append(fill);
      } else {
        meter.classList.add("is-empty");
      }
      meter.setAttribute("aria-hidden", "true");
      row.append(meter, makeElement("strong", "", describeEntry(entry)));
      return row;
    }));
    const hiddenCount = history.length - REVIEW_HISTORY_PREVIEW;
    el.btnReviewHistoryAll.classList.toggle("hidden", hiddenCount <= 0);
    el.btnReviewHistoryAll.textContent = state.reviewHistoryOpen ? "Thu gọn" : `Xem cả ${history.length} lần`;
    el.btnReviewHistoryAll.setAttribute("aria-expanded", String(Boolean(state.reviewHistoryOpen)));
  }

  function startReviewQuiz(lesson, isLessonQuiz) {
    if (!isLessonQuiz) {
      startFileStudyQuiz();
      return;
    }
    if (state.lessonQuizSubmitted) {
      state.lessonQuizDraftAnswers = {};
      state.lessonQuizSubmitted = false;
      renderLessonQuiz(lesson);
    }
    el.lessonQuizSection.scrollIntoView({ behavior: "smooth", block: "start" });
    el.lessonQuizQuestions.querySelector("button")?.focus({ preventScroll: true });
  }

  function setReviewBusy(busy) {
    el.reviewGradeButtons.forEach((button) => { button.disabled = busy; });
    el.btnReviewUndo.disabled = busy;
  }

  async function gradeReview(lesson, grade) {
    setReviewBusy(true);
    try {
      const updated = await sendReview(lesson, { grade });
      state.reviewOutcome = { id: lesson.id, canUndo: true };
      refreshReviewViews();
      setReviewBusy(false); // A disabled button cannot take the focus.
      showToast(`${REVIEW_GRADES[grade]}: ôn lại ${describeWait(reviewOf(updated).wait)}.`);
      (el.btnReviewNext.classList.contains("hidden") ? el.btnReviewUndo : el.btnReviewNext).focus({ preventScroll: true });
    } catch (error) {
      showToast(error.message || "Không thể cập nhật lịch ôn.");
    } finally {
      setReviewBusy(false);
    }
  }

  async function undoReview(lesson) {
    setReviewBusy(true);
    try {
      await sendReview(lesson, { undo: true });
      state.reviewOutcome = null;
      refreshReviewViews();
      showToast("Đã hoàn tác, lịch ôn trở lại như trước.");
    } catch (error) {
      showToast(error.message || "Không thể hoàn tác.");
    } finally {
      setReviewBusy(false);
    }
    el.reviewGradeButtons[0].focus({ preventScroll: true });
  }

  /** A graded question set has just moved the schedule on the server. */
  function announceQuizReview(lesson, wasDue) {
    if (!lesson.completed) return "";
    if (wasDue) state.reviewOutcome = { id: lesson.id, canUndo: false };
    const review = reviewOf(lesson);
    return ` Ôn lại ${describeWait(review.wait)} (${shortDay(review.due)}).`;
  }

  function openCalendar(day) {
    const today = dayKey(new Date());
    state.calendarDay = typeof day === "string" ? day : today;
    state.calendarMonth = state.calendarDay.slice(0, 7);
    setCalendarStatus("");
    el.calendarModal.classList.remove("hidden");
    renderCalendar();
    focusCalendarDay();
  }

  function closeCalendar() {
    el.calendarModal.classList.add("hidden");
  }

  function setCalendarStatus(text, onUndo = null) {
    el.calendarStatus.replaceChildren();
    if (!text) return;
    el.calendarStatus.append(text);
    if (onUndo) {
      const undo = makeElement("button", "link-btn", "Hoàn tác");
      undo.type = "button";
      undo.addEventListener("click", onUndo);
      el.calendarStatus.append(" ", undo);
    }
  }

  function focusCalendarDay() {
    el.calendarGrid.querySelector(`[data-day="${state.calendarDay}"]`)?.focus({ preventScroll: true });
  }

  function selectCalendarDay(day, focus = true) {
    state.calendarDay = day;
    state.calendarMonth = day.slice(0, 7);
    renderCalendar();
    if (focus) focusCalendarDay();
  }

  function shiftCalendarMonth(step, focus = false) {
    const [year, month] = state.calendarMonth.split("-").map(Number);
    const lastDay = new Date(year, month - 1 + step + 1, 0, 12).getDate();
    const day = Math.min(Number(state.calendarDay.slice(8)), lastDay);
    selectCalendarDay(dayKey(new Date(year, month - 1 + step, day, 12)), focus);
  }

  function calendarEntries() {
    const today = dayKey(new Date());
    const days = new Map();
    const at = (day) => {
      if (!days.has(day)) days.set(day, { due: [], done: [] });
      return days.get(day);
    };
    state.lessons.forEach((lesson) => {
      const review = reviewOf(lesson);
      // Overdue lessons wait on today's page instead of hiding on a day that has passed.
      if (review.due) at(review.wait < 0 ? today : review.due).due.push({ lesson, review });
      review.history.forEach((entry) => at(dayKey(new Date(entry.at))).done.push({ lesson, entry }));
    });
    days.forEach((day) => {
      day.due.sort((a, b) => a.review.wait - b.review.wait || a.review.stage - b.review.stage);
      day.done.sort((a, b) => new Date(b.entry.at) - new Date(a.entry.at));
    });
    return days;
  }

  function renderCalendar() {
    const today = dayKey(new Date());
    const entries = calendarEntries();
    const [year, month] = state.calendarMonth.split("-").map(Number);
    el.calendarMonth.replaceChildren(makeElement("strong", "", `Tháng ${month}`), makeElement("span", "", String(year)));

    const first = dayKey(new Date(year, month - 1, 1, 12));
    const lead = (dayDate(first).getDay() + 6) % 7;
    const length = new Date(year, month, 0, 12).getDate();
    const weeks = Math.ceil((lead + length) / 7);
    const rows = [];
    for (let week = 0; week < weeks; week += 1) {
      const row = makeElement("tr");
      for (let column = 0; column < 7; column += 1) {
        const day = shiftDay(first, week * 7 + column - lead);
        row.append(calendarCell(day, today, entries.get(day)));
      }
      rows.push(row);
    }
    el.calendarGrid.replaceChildren(...rows);
    renderCalendarDay(today, entries);
  }

  function calendarCell(day, today, entry = { due: [], done: [] }) {
    const selected = day === state.calendarDay;
    const cell = makeElement("td");
    cell.setAttribute("aria-selected", String(selected));
    const button = makeElement("button", "calendar-cell");
    button.type = "button";
    button.dataset.day = day;
    button.tabIndex = selected ? 0 : -1;
    button.classList.toggle("is-selected", selected);
    button.classList.toggle("is-outside", !day.startsWith(state.calendarMonth));
    button.classList.toggle("is-past", day < today);
    button.classList.toggle("is-today", day === today);
    button.classList.toggle("has-due", entry.due.length > 0);
    button.classList.toggle("has-done", entry.done.length > 0);
    if (day === today) button.setAttribute("aria-current", "date");
    button.setAttribute("aria-label", [
      `${weekdayName(day)} ${longDay(day)}`,
      day === today && "hôm nay",
      entry.due.length && `${entry.due.length} bài đến hạn`,
      entry.done.length && `đã ôn ${entry.done.length} lần`,
    ].filter(Boolean).join(", "));
    button.append(makeElement("b", "", String(Number(day.slice(8)))));
    const note = makeElement("span");
    if (entry.due.length) note.append(String(entry.due.length), makeElement("i", "", " bài"));
    else if (entry.done.length) note.append(`✓${entry.done.length > 1 ? ` ${entry.done.length}` : ""}`);
    else if (day === today) note.append("nay");
    button.append(note);
    button.addEventListener("click", () => selectCalendarDay(day));
    cell.append(button);
    return cell;
  }

  function renderCalendarDay(today, entries) {
    const day = state.calendarDay;
    const { due, done } = entries.get(day) || { due: [], done: [] };
    const distance = daysBetween(today, day);
    el.calendarDayNumber.textContent = String(Number(day.slice(8)));
    el.calendarDayWeekday.textContent = weekdayName(day);
    el.calendarDayDistance.textContent = distance === 0
      ? "Hôm nay"
      : distance > 0 ? (distance === 1 ? "Ngày mai" : `Còn ${distance} ngày`) : distance === -1 ? "Hôm qua" : `${-distance} ngày trước`;

    const parts = [];
    if (due.length) {
      const list = makeElement("ul", "calendar-list");
      list.append(...due.map((item) => calendarDueItem(item)));
      parts.push(makeElement("h4", "", distance > 0 ? "Sẽ ôn" : "Cần ôn"), list);
    }
    if (done.length) {
      const list = makeElement("ul", "calendar-list");
      list.append(...done.map(({ lesson, entry }) => {
        const item = makeElement("li", "calendar-item is-done");
        const open = makeElement("button", "calendar-item-title", lesson.title);
        open.type = "button";
        open.addEventListener("click", () => openLesson(lesson, true));
        const detail = [REVIEW_KINDS[entry.kind], describeEntry(entry)].filter(Boolean).join(" · ");
        item.append(open, makeElement("small", "", detail));
        return item;
      }));
      parts.push(makeElement("h4", "", "Đã ôn"), list);
    }
    if (!parts.length) {
      const enrolled = state.lessons.some((lesson) => lesson.completed);
      parts.push(makeElement("p", "calendar-empty", enrolled
        ? distance < 0 ? "Ngày này không có lần ôn nào." : "Không có bài đến hạn."
        : "Đánh dấu “Đã ôn” ở một bài học, bài sẽ quay lại sau 1, 3, 7 ngày rồi thưa dần."));
      const upcoming = [...entries.keys()].filter((key) => key > day && entries.get(key).due.length).sort()[0];
      if (upcoming && distance >= 0) {
        const jump = makeElement("button", "link-btn", `Tới ngày ôn kế tiếp: ${shortDay(upcoming)}`);
        jump.type = "button";
        jump.addEventListener("click", () => selectCalendarDay(upcoming));
        parts.push(jump);
      }
    }
    el.calendarDayBody.replaceChildren(...parts);
  }

  function calendarDueItem({ lesson, review }) {
    const item = makeElement("li", "calendar-item");
    const last = [...review.history].reverse().find((entry) => describeEntry(entry));
    const detail = [
      (lesson.tags || []).join(" · "),
      review.wait < 0 && `Quá hạn ${-review.wait} ngày`,
      last && `Lần trước: ${describeEntry(last)}`,
    ].filter(Boolean).join(" · ");
    const steps = makeElement("span", "calendar-steps");
    steps.setAttribute("role", "img");
    steps.setAttribute("aria-label", `Nấc ${review.stage + 1} trên ${state.reviewIntervals.length}`);
    steps.title = `Nấc ${review.stage + 1}/${state.reviewIntervals.length}: cách nhau ${state.reviewIntervals[review.stage]} ngày`;
    state.reviewIntervals.forEach((_, index) => steps.append(makeElement("i", index <= review.stage ? "is-on" : "")));

    const open = makeElement("button", `btn btn-sm ${review.wait <= 0 ? "btn-primary" : "btn-secondary"}`, review.wait <= 0 ? "Ôn bài" : "Ôn sớm");
    open.type = "button";
    open.setAttribute("aria-label", `${open.textContent}: ${lesson.title}`);
    open.addEventListener("click", () => openLesson(lesson, true));
    const later = makeElement("button", "link-btn", "Dời 1 ngày");
    later.type = "button";
    later.setAttribute("aria-label", `Dời 1 ngày: ${lesson.title}`);
    later.addEventListener("click", () => postponeReview(lesson, later));
    const actions = makeElement("div", "calendar-item-actions");
    actions.append(open, later);
    item.append(makeElement("strong", "calendar-item-title", lesson.title), makeElement("small", "", detail), steps, actions);
    return item;
  }

  async function postponeReview(lesson, button) {
    button.disabled = true;
    try {
      const updated = await sendReview(lesson, { postpone_days: 1 });
      refreshReviewViews();
      setCalendarStatus(`Đã dời “${lesson.title}” sang ${shortDay(reviewOf(updated).due)}.`, async () => {
        try {
          await sendReview(lesson, { undo: true });
          setCalendarStatus("Đã hoàn tác.");
          refreshReviewViews();
        } catch (error) {
          setCalendarStatus(error.message);
        }
        focusCalendarDay();
      });
      focusCalendarDay();
    } catch (error) {
      button.disabled = false;
      setCalendarStatus(error.message || "Không thể dời lịch ôn.");
    }
  }

  function bindCalendar() {
    [el.btnOpenCalendar, el.btnHomeDate, el.btnHomeDue].forEach((button) => {
      button.addEventListener("click", () => openCalendar());
    });
    el.btnCloseCalendar.addEventListener("click", closeCalendar);
    el.btnCalendarPrevious.addEventListener("click", () => shiftCalendarMonth(-1));
    el.btnCalendarNext.addEventListener("click", () => shiftCalendarMonth(1));
    el.btnCalendarToday.addEventListener("click", () => selectCalendarDay(dayKey(new Date())));
    el.calendarModal.addEventListener("click", (event) => {
      if (event.target === el.calendarModal) closeCalendar();
    });
    el.calendarGrid.addEventListener("keydown", (event) => {
      const weekday = (dayDate(state.calendarDay).getDay() + 6) % 7;
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -weekday, End: 6 - weekday }[event.key];
      if (step !== undefined) {
        event.preventDefault();
        selectCalendarDay(shiftDay(state.calendarDay, step));
      } else if (event.key === "PageUp" || event.key === "PageDown") {
        event.preventDefault();
        shiftCalendarMonth(event.key === "PageUp" ? -1 : 1, true);
      }
    });
    el.btnReviewHistoryAll.addEventListener("click", () => {
      state.reviewHistoryOpen = !state.reviewHistoryOpen;
      const lesson = getSelectedLesson();
      if (lesson) renderReviewHistory(reviewOf(lesson).history);
    });
  }

  function openBackupModal() {
    state.backupFile = null;
    el.backupFile.value = "";
    el.backupPreview.classList.add("hidden");
    el.btnRestoreBackup.classList.add("hidden");
    el.btnReloadAfterRestore.classList.add("hidden");
    setBackupStatus("");
    el.backupModal.classList.remove("hidden");
  }

  function closeBackupModal() {
    el.backupModal.classList.add("hidden");
  }

  function setBackupStatus(text, failed = false) {
    el.backupStatus.textContent = text;
    el.backupStatus.classList.toggle("is-failed", failed);
  }

  async function sendBackup(action) {
    const form = new FormData();
    form.append("file", state.backupFile);
    let response;
    try {
      response = await fetch(`/api/backup/${action}`, { method: "POST", headers: { "X-Codex-Action": "backup" }, body: form });
    } catch {
      throw new Error("Không gửi được gói. Kiểm tra Codex Regia còn chạy và tệp chưa bị đổi, rồi chọn lại.");
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `Máy chủ không nhận gói này (HTTP ${response.status}).`);
    return data;
  }

  function renderBackupPreview(summary) {
    const rows = [
      ["Tạo lúc", formatDate(summary.created_at) || "Không rõ"],
      ["Bài học", `${summary.lessons} (hiện có ${summary.current.lessons})`],
      ["Tệp đính kèm", `${summary.attachments} (hiện có ${summary.current.attachments})`],
    ];
    if (summary.kind === "full") {
      rows.push(["Phiên Học từ file", summary.file_study_sessions], ["Ảnh đã nhập", summary.images]);
    }
    const list = document.createElement("dl");
    rows.forEach(([label, value]) => {
      const term = document.createElement("dt");
      term.textContent = label;
      const detail = document.createElement("dd");
      detail.textContent = String(value);
      list.append(term, detail);
    });
    const titles = document.createElement("p");
    const more = summary.lessons - summary.titles.length;
    titles.textContent = summary.titles.length
      ? `Gồm: ${summary.titles.join("; ")}${more > 0 ? ` và ${more} bài khác` : ""}.`
      : "Gói này không có bài học nào.";
    const notes = [];
    if (summary.kind === "lessons") {
      notes.push("Đây là bản xuất JSON: chỉ thay danh sách bài học, tệp đính kèm trên máy được giữ nguyên.");
    }
    if (summary.missing_attachments) {
      notes.push(`${summary.missing_attachments} tệp đính kèm không có trong gói nên sẽ không mở được.`);
    }
    el.backupPreview.replaceChildren(list, titles, ...notes.map((text) => {
      const note = document.createElement("p");
      note.className = "backup-note";
      note.textContent = text;
      return note;
    }));
    el.backupPreview.classList.remove("hidden");
  }

  async function inspectBackup(file) {
    state.backupFile = file;
    el.backupPreview.classList.add("hidden");
    el.btnRestoreBackup.classList.add("hidden");
    setBackupStatus("Đang đọc gói...");
    try {
      const summary = await sendBackup("inspect");
      if (state.backupFile !== file) return;
      renderBackupPreview(summary);
      el.btnRestoreBackup.classList.remove("hidden");
      setBackupStatus("Chưa có gì thay đổi. Xem lại rồi bấm Khôi phục.");
    } catch (error) {
      setBackupStatus(error.message, true);
    }
  }

  async function restoreBackup() {
    const ok = await askCodexConfirm({
      kicker: "CODEX · KHÔI PHỤC",
      title: "Thay dữ liệu hiện tại?",
      message: `Bài học hiện có sẽ được thay bằng nội dung của “${state.backupFile.name}”. Codex tự cất một bản của dữ liệu hiện tại trước khi thay.`,
      confirmLabel: "Khôi phục",
      danger: true,
    });
    if (!ok) return;
    el.btnRestoreBackup.disabled = true;
    setBackupStatus("Đang khôi phục, đừng đóng Codex...");
    try {
      const result = await sendBackup("restore");
      el.btnRestoreBackup.classList.add("hidden");
      el.btnReloadAfterRestore.classList.remove("hidden");
      setBackupStatus(`Đã khôi phục ${result.lessons} bài học. Dữ liệu trước đó nằm ở data/backups/${result.safety_copy}.`);
      el.btnReloadAfterRestore.focus();
    } catch (error) {
      setBackupStatus(error.message, true);
    } finally {
      el.btnRestoreBackup.disabled = false;
    }
  }

  const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]';

  // Every dialog keeps Tab inside itself and hands focus back to whatever opened it.
  function bindDialogFocus() {
    const dialogs = [...document.querySelectorAll(".modal-backdrop")];
    const openDialogs = () => dialogs.filter((dialog) => !dialog.classList.contains("hidden"));
    let opener = null;

    document.addEventListener("focusin", (event) => {
      if (event.target.closest(".modal-backdrop")) return;
      // Menu items vanish with their menu, so return to the button that opened it.
      const menu = event.target.closest("[popover]");
      opener = menu ? document.querySelector(`[popovertarget="${menu.id}"]`) : event.target;
    });

    const observer = new MutationObserver((records) => {
      records.forEach(({ target, oldValue }) => {
        const wasHidden = oldValue.split(/\s+/).includes("hidden");
        const isHidden = target.classList.contains("hidden");
        const active = document.activeElement;
        if (wasHidden && !isHidden && !target.contains(active)) {
          target.querySelector(FOCUSABLE)?.focus();
        } else if (!wasHidden && isHidden && !openDialogs().length && opener?.isConnected) {
          if (!active || active === document.body || target.contains(active)) opener.focus();
        }
      });
    });
    dialogs.forEach((dialog) => observer.observe(dialog, { attributeFilter: ["class"], attributeOldValue: true }));

    document.addEventListener("keydown", (event) => {
      const dialog = event.key === "Tab" && openDialogs().at(-1);
      if (!dialog) return;
      const items = [...dialog.querySelectorAll(FOCUSABLE)].filter((item) => item.getClientRects().length);
      const [first, last] = [items[0], items.at(-1)];
      if (document.activeElement === (event.shiftKey ? first : last) || !dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    });
  }

  function bindEvents() {
    bindCommandFan();
    bindCalendar();
    bindDialogFocus();
    el.btnShuffleQuote.addEventListener("click", () => {
      renderRandomQuote(true);
      resetQuoteAutoRotate();
    });

    if (el.btnChangeRomanticPhoto && el.inputRomanticPhoto) {
      // The photo stays on this machine, so a fresh copy of the project starts with an empty frame.
      const showPhotoState = (empty) => {
        el.romanticFrameImg.parentElement.classList.toggle("is-empty", empty);
        el.btnChangeRomanticPhoto.textContent = empty ? "Thêm ảnh" : "Đổi ảnh";
      };
      el.romanticFrameImg.addEventListener("error", () => showPhotoState(true));
      if (el.romanticFrameImg.complete && !el.romanticFrameImg.naturalWidth) showPhotoState(true);
      el.btnChangeRomanticPhoto.addEventListener("click", () => el.inputRomanticPhoto.click());
      el.inputRomanticPhoto.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const fd = new FormData();
        fd.append("file", file);
        try {
          const res = await fetch("/api/romantic-photo", { method: "POST", body: fd });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Upload failed");
          el.romanticFrameImg.src = data.url;
          showPhotoState(false);
          showToast("Đã cập nhật ảnh khung kỷ niệm!");
        } catch {
          showToast("Không thể cập nhật ảnh.");
        } finally {
          e.target.value = "";
        }
      });
    }

    el.statCardTodo.addEventListener("click", () => {
      state.activeTag = "ALL";
      setStatusFilter("todo");
      renderTagFilters();
      renderLessonList();
      revealLessonIndex();
      showToast("Đang lọc các bài học chưa ôn.");
    });
    el.btnHomeReview.addEventListener("click", () => el.statCardTodo.click());

    el.btnHomeUnlearned.addEventListener("click", () => {
      const targetLesson = state.lessons.find((lesson) =>
        (lesson.study_sections || []).some((section) => !section.learned && !section.archived)
      );
      if (!targetLesson) return;
      state.selectedId = targetLesson.id;
      state.mode = "read";
      state.isDirty = false;
      state.sectionFilter = "todo";
      el.sectionFilterButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.sectionFilter === "todo");
      });
      renderLessonList();
      renderMainPane();
      requestAnimationFrame(() => {
        el.studySections.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    el.statCardPinned.addEventListener("click", () => {
      state.activeTag = "ALL";
      setStatusFilter("pinned");
      renderTagFilters();
      renderLessonList();
      revealLessonIndex();
      showToast("Đang lọc các bài học đã ghim.");
    });
    el.btnOpenLatestLesson.addEventListener("click", () => {
      const resumeLesson = state.lessons.find((l) => l.id === state.lastLessonId);
      const targetLesson = resumeLesson || state.lessons.find((l) => !l.completed) || state.lessons[0];
      if (targetLesson) {
        state.selectedId = targetLesson.id;
        state.mode = "read";
        renderLessonList();
        renderMainPane();
        const resumeScroll = Number(
          Object.prototype.hasOwnProperty.call(state.lessonBookmarks, targetLesson.id)
            ? state.lessonBookmarks[targetLesson.id]
            : resumeLesson ? state.lastScroll : 0
        );
        persistBookmark(targetLesson.id, resumeScroll);
        if (resumeLesson && resumeScroll > 0) {
          requestAnimationFrame(() => {
            el.readerPane.scrollTop = resumeScroll;
          });
          showToast(`Đã khôi phục vị trí học dở: "${targetLesson.title}"`);
        }
      } else {
        openEditMode(true);
      }
    });

    let bookmarkScrollTimer = null;
    const persistBookmark = (lessonId, scrollPos) => {
      if (!lessonId) return;
      state.lastLessonId = lessonId;
      state.lastScroll = Math.max(0, Math.round(scrollPos || 0));
      state.lessonBookmarks[lessonId] = state.lastScroll;
      localStorage.setItem("lm_last_lesson_id", state.lastLessonId);
      localStorage.setItem("lm_last_scroll", String(state.lastScroll));
      fetch("/api/stats/bookmark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lesson_id: state.lastLessonId, scroll: state.lastScroll }),
      }).catch(() => {});
    };

    const updateScrollTopVisibility = () => {
      if (!el.btnScrollTop) return;
      const paneScroll = el.readerPane ? el.readerPane.scrollTop : 0;
      const winScroll = window.scrollY || document.documentElement.scrollTop || 0;
      el.btnScrollTop.classList.toggle("hidden", Math.max(paneScroll, winScroll) < 150);
    };

    el.readerPane.addEventListener("scroll", () => {
      updateLessonReadingProgress();
      updateScrollTopVisibility();
      if (state.selectedId && state.mode === "read") {
        const lessonId = state.selectedId;
        clearTimeout(bookmarkScrollTimer);
        bookmarkScrollTimer = setTimeout(() => {
          if (state.selectedId === lessonId) {
            persistBookmark(lessonId, el.readerPane.scrollTop);
          }
        }, 450);
      }
    });
    el.sidebar.addEventListener("transitionend", (event) => {
      if (["width", "min-width", "flex-basis"].includes(event.propertyName)) {
        updateLessonReadingProgress();
      }
    });
    window.addEventListener("scroll", updateScrollTopVisibility, { passive: true });
    if (el.btnScrollTop) {
      el.btnScrollTop.addEventListener("click", () => {
        if (el.readerPane) {
          el.readerPane.scrollTo({ top: 0, behavior: "smooth" });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    window.addEventListener("resize", updateLessonReadingProgress);

    window.addEventListener("beforeunload", () => {
      if (state.selectedId && state.mode === "read") {
        localStorage.setItem("lm_last_lesson_id", state.selectedId);
        localStorage.setItem("lm_last_scroll", String(Math.round(el.readerPane.scrollTop)));
      }
    });

    const goToCodexCover = async () => {
      if (!(await leaveEditor("Quay về Trang Bìa?", "Về Trang Bìa"))) return;
      state.selectedId = null;
      state.mode = "read";
      state.isDirty = false;
      renderRandomQuote(false);
      resetQuoteAutoRotate();
      renderLessonList();
      renderMainPane();
      if (el.readerPane) el.readerPane.scrollTo({ top: 0, behavior: "smooth" });
    };

    el.brandHome.addEventListener("click", goToCodexCover);

    if (el.btnBackToCover) {
      el.btnBackToCover.addEventListener("click", goToCodexCover);
    }

    updateSidebarToggle();
    mobileSidebar.addEventListener("change", updateSidebarToggle);
    el.btnToggleSidebar.addEventListener("click", () => {
      if (mobileSidebar.matches) {
        setMobileSidebar(!el.sidebar.classList.contains("open"));
      } else {
        document.body.classList.toggle("sidebar-collapsed");
        updateSidebarToggle();
      }
      requestAnimationFrame(updateLessonReadingProgress);
    });

    el.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderLessonList();
    });

    el.btnNewLesson.addEventListener("click", async () => {
      if (!(await leaveEditor("Tạo bài học mới?", "Tiếp tục"))) return;
      openEditMode(true);
    });
    el.btnNewFileLesson.addEventListener("click", () => el.fileLessonInput.click());
    el.fileLessonInput.addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      // The editor stays open until a file is really chosen and stored.
      if (!file) return;
      if (flushDraft() === "failed" && !(await confirmLosingDraft("Học từ file mới?", "Tiếp tục"))) return;
      createFileLesson(file, { generateQuestions: true });
    });

    el.btnEdit.addEventListener("click", () => openEditMode(false));

    el.btnCancel.addEventListener("click", async () => {
      if (flushDraft() !== "clean") {
        const ok = await askCodexConfirm({
          kicker: "CODEX · CHƯA LƯU THAY ĐỔI",
          title: "Hủy bỏ các thay đổi?",
          message: "Phần bạn vừa viết và bản nháp của nó sẽ bị bỏ. Trang khóa lại ở chế độ Chỉ Đọc.",
          confirmLabel: "Hủy thay đổi",
          danger: true,
        });
        if (!ok) return;
      }
      endEditing({ keepDraft: false });
      state.mode = "read";
      renderMainPane();
    });

    [el.inputTitle, el.inputGeminiUrl, el.inputGeminiAnchor, el.inputContent, el.inputNotes].forEach((input) => {
      input.addEventListener("input", () => {
        if (input === el.inputContent) {
          state.importContentEdited = true;
        }
        scheduleDraft();
      });
    });
    el.btnDraftReset.addEventListener("click", resetEditorDraft);
    window.addEventListener("pagehide", flushDraft);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flushDraft();
    });
    window.addEventListener("storage", (event) => {
      if (event.key === TIMER_RUN_KEY) {
        resumeTimerRun();
      } else if (event.key && event.key.startsWith(DRAFT_PREFIX) && state.mode === "read") {
        const lesson = getSelectedLesson();
        if (lesson) renderDraftNotice(lesson);
        else renderDraftShelf();
      }
    });

    el.conflictModal.querySelectorAll("[data-conflict-choice]").forEach((button) => {
      button.addEventListener("click", () => closeConflict(button.dataset.conflictChoice));
    });

    el.btnOpenBackup.addEventListener("click", openBackupModal);
    el.btnCloseBackup.addEventListener("click", closeBackupModal);
    el.btnPickBackup.addEventListener("click", () => el.backupFile.click());
    el.backupFile.addEventListener("change", () => {
      const file = el.backupFile.files && el.backupFile.files[0];
      if (file) inspectBackup(file);
      el.backupFile.value = "";
    });
    el.btnRestoreBackup.addEventListener("click", restoreBackup);
    el.btnReloadAfterRestore.addEventListener("click", () => {
      window.history.replaceState(null, "", "#cover");
      window.location.reload();
    });

    el.btnUseDefaultGeminiUrl.addEventListener("click", () => {
      if (!state.defaultGeminiUrl) {
        showToast("Chưa cài đặt Link Gemini mặc định. Hãy vào 'Cài đặt Gemini' trên thanh công cụ.");
        return;
      }
      el.inputGeminiUrl.value = state.defaultGeminiUrl;
      scheduleDraft();
      showToast("Đã điền Link Gemini mặc định!");
    });

    el.btnEditAddSubject.addEventListener("click", openSubjectModal);

    el.statusTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setStatusFilter(tab.dataset.status);
        renderLessonList();
      });
    });

    el.sectionFilterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        state.sectionFilter = button.dataset.sectionFilter;
        el.sectionFilterButtons.forEach((item) => item.classList.toggle("active", item === button));
        renderStudySections(getSelectedLesson() || { study_sections: [] });
      });
    });
    el.btnToggleArchivedSections.addEventListener("click", () => {
      state.showArchivedSections = !state.showArchivedSections;
      renderStudySections(getSelectedLesson() || { study_sections: [] });
    });

    el.btnTimerSetup.addEventListener("click", openTimerModal);
    el.btnTimerCancel.addEventListener("click", closeTimerModal);
    el.timerModal.addEventListener("click", (e) => {
      if (e.target === el.timerModal) closeTimerModal();
    });
    el.timerPresetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyCustomTimerMinutes(btn.dataset.minutes);
      });
    });
    el.timerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      applyCustomTimerMinutes(el.inputTimerMinutes.value);
    });
    el.btnLessonUpdatePromptCancel.addEventListener("click", () => closeLessonUpdatePrompt());
    el.lessonUpdatePromptForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeLessonUpdatePrompt(el.lessonUpdatePromptInput.value.trim());
    });
    el.lessonUpdatePromptModal.addEventListener("click", (e) => {
      if (e.target === el.lessonUpdatePromptModal) closeLessonUpdatePrompt();
    });
    el.btnQuestionSetCancel.addEventListener("click", closeQuestionSetModal);
    el.questionSetForm.addEventListener("submit", createQuestionSet);
    el.questionSetModal.addEventListener("click", (e) => {
      if (e.target === el.questionSetModal) closeQuestionSetModal();
    });
    el.btnOpenMaterialLibrary.addEventListener("click", openMaterialLibrary);
    el.btnCloseMaterialLibrary.addEventListener("click", closeMaterialLibrary);
    el.materialLibraryModal.addEventListener("click", (event) => {
      if (event.target === el.materialLibraryModal) closeMaterialLibrary();
    });
    el.materialLibrarySearch.addEventListener("input", (event) => {
      state.materialLibraryQuery = event.target.value;
      renderMaterialLibrary();
    });
    el.materialLibraryCategory.addEventListener("change", (event) => {
      state.materialLibraryCategory = event.target.value;
      renderMaterialLibrary();
    });
    el.materialLibraryType.addEventListener("change", (event) => {
      state.materialLibraryType = event.target.value;
      renderMaterialLibrary();
    });
    el.materialLibraryDate.addEventListener("change", (event) => {
      state.materialLibraryDate = event.target.value;
      renderMaterialLibrary();
    });
    el.btnResetMaterialFilters.addEventListener("click", () => {
      state.materialLibraryCategory = "all";
      state.materialLibraryType = "all";
      state.materialLibraryDate = "all";
      state.materialLibraryQuery = "";
      el.materialLibrarySearch.value = "";
      renderMaterialLibrary();
    });
    el.fileStudyGenerateButton.addEventListener("click", () => {
      const lesson = getSelectedLesson();
      const attachmentId = lesson && (
        lesson.file_study && lesson.file_study.attachment_id
        || state.fileStudyAttachmentId
      );
      const attachment = lesson && (lesson.attachments || []).find((item) => item.id === attachmentId)
        || lesson && (lesson.attachments || [])[0];
      if (!lesson || !attachment) {
        showToast("Không tìm thấy file nguồn. Hãy tải file lên trước.");
        return;
      }
      openQuestionSetModal(lesson, attachment);
    });
    el.fileStudyViewSource.addEventListener("click", () => {
      const lesson = getSelectedLesson();
      const study = lesson && lesson.file_study;
      const attachment = lesson && (lesson.attachments || []).find(
        (item) => item.id === (study && study.attachment_id || state.fileStudyAttachmentId)
      );
      if (lesson && attachment) openAttachmentPreview(lesson, attachment);
    });
    el.fileStudyStartButton.addEventListener("click", startFileStudyQuiz);
    if (el.btnFileStudyRegenerate) {
      el.btnFileStudyRegenerate.addEventListener("click", () => {
        const lesson = getSelectedLesson();
        const study = lesson && lesson.file_study;
        const attachment = lesson && (lesson.attachments || []).find(
          (item) => item.id === (study && study.attachment_id || state.fileStudyAttachmentId)
        ) || (lesson && lesson.attachments && lesson.attachments[0]);
        if (lesson && attachment) openQuestionSetModal(lesson, attachment);
      });
    }
    el.fileStudyQuizForm.addEventListener("submit", submitFileStudyQuiz);
    el.fileStudyRetryButton.addEventListener("click", startFileStudyQuiz);
    el.fileStudyUnderstoodButton.addEventListener("click", completeFileStudyAndContinue);
    document.querySelectorAll("[data-study-step]").forEach((stepButton) => {
      stepButton.addEventListener("click", () => navigateFileStudyStep(stepButton.dataset.studyStep));
    });
    el.btnTimerToggle.addEventListener("click", toggleTimer);
    el.btnTimerReset.addEventListener("click", resetTimer);

    el.lessonForm.addEventListener("submit", saveLesson);

    // Attachments
    el.btnUploadAttachment.addEventListener("click", () => el.attachmentFileInput.click());
    el.btnCloseAttachmentViewer.addEventListener("click", closeAttachmentPreview);
    el.btnAskGeminiAboutFile.addEventListener("click", askGeminiAboutPreviewedFile);
    el.attachmentFileInput.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        uploadLessonFiles(Array.from(e.target.files));
        e.target.value = "";
      }
    });

    // Gemini Direct Chat
    el.btnGeminiAttach.addEventListener("click", () => el.geminiFileInput.click());
    el.geminiFileInput.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        state.geminiFiles.push(...Array.from(e.target.files));
        renderGeminiSelectedFiles();
        e.target.value = "";
      }
    });
    el.geminiChatForm.addEventListener("submit", sendGeminiChat);
    el.btnCopyToGemini.addEventListener("click", copyLessonContextToGemini);
    el.btnImportFromGemini.addEventListener("click", () => openImportGeminiModal());
    el.btnViewGeminiTranscript.addEventListener("click", openGeminiTranscriptModal);
    el.btnImportCancel.addEventListener("click", closeImportGeminiModal);
    el.importGeminiForm.addEventListener("submit", saveImportFromGemini);
    el.importGeminiModal.addEventListener("click", (e) => {
      if (e.target === el.importGeminiModal) closeImportGeminiModal();
    });
    el.btnCloseGeminiTranscript.addEventListener("click", closeGeminiTranscriptModal);
    el.geminiTranscriptModal.addEventListener("click", (e) => {
      if (e.target === el.geminiTranscriptModal) closeGeminiTranscriptModal();
    });
    el.btnUpdateGeminiTranscript.addEventListener("click", () => {
      closeGeminiTranscriptModal();
      openImportGeminiModal("transcript");
    });
    el.btnGenerateFromGeminiTranscript.addEventListener("click", () => {
      const lesson = getSelectedLesson();
      if (!lesson || !(lesson.gemini_transcript || "").trim()) return;
      closeGeminiTranscriptModal();
      generateLessonWithGemini(
        "Dùng toàn bộ đoạn chat Gemini đã nhập làm tài liệu nguồn. Chắt lọc thành bài học có cấu trúc bằng tiếng Việt, không chép nguyên văn các lượt trao đổi. Nếu bài học chưa có nội dung, hãy soạn phần nền tảng cần thiết; nếu đã có nội dung, chỉ bổ sung kiến thức còn thiếu, tránh lặp lại và giữ nguyên trạng thái các phần đã học."
      );
    });

    el.btnClearChat.addEventListener("click", async () => {
      if (!state.selectedId) return;
      const ok = await askCodexConfirm({
        kicker: "CODEX · LỊCH SỬ CHAT",
        title: "Xóa lịch sử chat Gemini trong ứng dụng?",
        message: "Đoạn chat đã nhập từ Gemini.com vẫn được giữ nguyên.",
        confirmLabel: "Xóa lịch sử",
        danger: true,
      });
      if (!ok) return;
      try {
        const res = await fetch(`/api/lessons/${encodeURIComponent(state.selectedId)}/chat-history`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Clear failed");
        await loadLessons(state.selectedId);
        showToast("Đã xóa lịch sử chat.");
      } catch {
        showToast("Lỗi khi xóa lịch sử chat.");
      }
    });

    // Delete Modal
    el.btnDelete.addEventListener("click", openDeleteModal);
    el.btnDeleteCancel.addEventListener("click", closeDeleteModal);
    el.btnDeleteNext.addEventListener("click", handleDeleteNext);
    el.deleteModal.addEventListener("click", (e) => {
      if (e.target === el.deleteModal) closeDeleteModal();
    });

    // Subject Modal
    el.btnAddSubject.addEventListener("click", openSubjectModal);
    el.btnSubjectCancel.addEventListener("click", closeSubjectModal);
    el.subjectForm.addEventListener("submit", saveNewSubject);
    el.subjectModal.addEventListener("click", (e) => {
      if (e.target === el.subjectModal) closeSubjectModal();
    });

    // Settings Modal
    el.btnApiSettings.addEventListener("click", openSettingsModal);
    el.btnSettingsCancel.addEventListener("click", closeSettingsModal);
    el.settingsForm.addEventListener("submit", saveApiSettings);
    el.settingsModal.addEventListener("click", (e) => {
      if (e.target === el.settingsModal) closeSettingsModal();
    });

    el.btnPinLesson.addEventListener("click", () => toggleLessonStatus("pinned"));
    el.btnCompleteLesson.addEventListener("click", () => toggleLessonStatus("completed"));
    el.btnAiGenerateLesson.addEventListener("click", () => generateLessonWithGemini());
    if (el.btnGenerateLessonQuiz) {
      el.btnGenerateLessonQuiz.addEventListener("click", openLessonQuizModal);
    }
    if (el.btnLessonQuizRegenerate) {
      el.btnLessonQuizRegenerate.addEventListener("click", openLessonQuizModal);
    }
    if (el.btnCodexConfirmCancel) {
      el.btnCodexConfirmCancel.addEventListener("click", () => closeCodexConfirm(false));
    }
    if (el.btnCodexConfirmOk) {
      el.btnCodexConfirmOk.addEventListener("click", () => closeCodexConfirm(true));
    }
    if (el.codexConfirmModal) {
      el.codexConfirmModal.addEventListener("click", (e) => {
        if (e.target === el.codexConfirmModal) closeCodexConfirm(false);
      });
    }
    if (el.btnCloseLessonQuizModal) {
      el.btnCloseLessonQuizModal.addEventListener("click", closeLessonQuizModal);
    }
    if (el.btnCancelLessonQuiz) {
      el.btnCancelLessonQuiz.addEventListener("click", closeLessonQuizModal);
    }
    if (el.lessonQuizModal) {
      el.lessonQuizModal.addEventListener("click", (e) => {
        if (e.target === el.lessonQuizModal) closeLessonQuizModal();
      });
    }
    if (el.btnConfirmLessonQuiz) {
      el.btnConfirmLessonQuiz.addEventListener("click", generateLessonQuizFromContent);
    }
    if (el.btnImportLessonQuiz) {
      el.btnImportLessonQuiz.addEventListener("click", importLessonQuizFromPaste);
    }
    if (el.btnCopyLessonQuizPrompt) {
      el.btnCopyLessonQuizPrompt.addEventListener("click", async () => {
        const text = el.lessonQuizPromptPreview?.value || "";
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          const orig = el.btnCopyLessonQuizPrompt.textContent;
          el.btnCopyLessonQuizPrompt.textContent = "✓ Đã copy Prompt!";
          showToast("Đã copy Prompt! Hãy dán sang Gemini rồi copy kết quả JSON vào Bước 2.");
          setTimeout(() => {
            if (el.btnCopyLessonQuizPrompt) el.btnCopyLessonQuizPrompt.textContent = orig;
          }, 2000);
        } catch {
          el.lessonQuizPromptPreview?.select();
          document.execCommand("copy");
          showToast("Đã copy Prompt!");
        }
      });
    }
    [el.lessonQuizCountSelect, el.lessonQuizCountCustom, el.lessonQuizFocusSelect, el.lessonQuizCustomInput].forEach((ctrl) => {
      if (!ctrl) return;
      const evt = ctrl.tagName === "INPUT" ? "input" : "change";
      ctrl.addEventListener(evt, () => {
        if (ctrl === el.lessonQuizCountSelect && el.lessonQuizCountCustom) {
          const isCustom = el.lessonQuizCountSelect.value === "custom";
          el.lessonQuizCountCustom.classList.toggle("hidden", !isCustom);
          if (isCustom) el.lessonQuizCountCustom.focus();
        }
        refreshLessonQuizPromptPreview();
      });
    });
    if (el.btnLessonQuizSubmit) {
      el.btnLessonQuizSubmit.addEventListener("click", submitLessonQuizAttempt);
    }
    if (el.btnLessonQuizRetry) {
      el.btnLessonQuizRetry.addEventListener("click", () => {
        const lesson = getSelectedLesson();
        if (!lesson) return;
        state.lessonQuizDraftAnswers = {};
        state.lessonQuizSubmitted = false;
        renderLessonQuiz(lesson);
        requestAnimationFrame(() => {
          const target = el.lessonQuizQuestions?.firstElementChild || el.lessonQuizSection;
          target?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }
    if (el.btnLessonQuizUnderstood) {
      el.btnLessonQuizUnderstood.addEventListener("click", () => {
        const lesson = getSelectedLesson();
        if (lesson) completeLessonAndContinue(lesson, el.btnLessonQuizUnderstood);
      });
    }
    if (el.btnStudySectionsUnderstood) {
      el.btnStudySectionsUnderstood.addEventListener("click", () => {
        const lesson = getSelectedLesson();
        if (lesson) completeLessonAndContinue(lesson, el.btnStudySectionsUnderstood);
      });
    }
    if (el.btnLessonQuizDelete) {
      el.btnLessonQuizDelete.addEventListener("click", deleteLessonQuiz);
    }
    if (el.btnGeneratePairingCode) {
      el.btnGeneratePairingCode.addEventListener("click", async () => {
        try {
          const res = await fetch("/api/v1/pairing/code", { method: "POST" });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Lỗi tạo mã");
          if (el.bridgePairingCode) el.bridgePairingCode.textContent = data.code || "";
          if (el.bridgePairingCodeWrap) el.bridgePairingCodeWrap.classList.remove("hidden");
          showToast("Đã tạo mã ghép nối! Dán vào trang Options của extension.");
        } catch (err) {
          showToast(err.message || "Không thể tạo mã ghép nối.");
        }
      });
    }
    if (el.btnCopyPairingCode) {
      el.btnCopyPairingCode.addEventListener("click", async () => {
        const code = (el.bridgePairingCode && el.bridgePairingCode.textContent || "").trim();
        if (!code) return;
        try {
          await navigator.clipboard.writeText(code);
          showToast("Đã copy mã ghép nối!");
        } catch {
          showToast(`Mã ghép nối: ${code}`);
        }
      });
    }
    if (el.btnRevokePairing) {
      el.btnRevokePairing.addEventListener("click", async () => {
        const ok = await askCodexConfirm({
          kicker: "ROYAL IMPORT BRIDGE",
          title: "Thu hồi tất cả kết nối extension?",
          message: "Tiện ích trình duyệt đã ghép nối sẽ cần nhập mã ghép nối mới để tiếp tục import.",
          confirmLabel: "Thu hồi",
          danger: true,
        });
        if (!ok) return;
        try {
          const res = await fetch("/api/v1/pairing/revoke", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
          if (!res.ok) throw new Error("Revoke failed");
          await refreshBridgePairingStatus();
          showToast("Đã thu hồi kết nối extension.");
        } catch {
          showToast("Không thể thu hồi kết nối.");
        }
      });
    }

    el.btnExportMd.addEventListener("click", exportCurrentMarkdown);

    // Keyboard shortcuts: Ctrl+S to save in edit/create mode, Esc to close modals
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        if (state.mode === "edit" || state.mode === "create") {
          e.preventDefault();
          el.lessonForm.requestSubmit();
        }
      } else if (e.key === "Escape") {
        const dialogOpen = document.querySelector(".modal-backdrop:not(.hidden)");
        if (!dialogOpen && mobileSidebar.matches && el.sidebar.classList.contains("open")) {
          setMobileSidebar(false);
          el.btnToggleSidebar.focus();
        }
        closeDeleteModal();
        closeSubjectModal();
        closeSettingsModal();
        closeImportGeminiModal();
        closeGeminiTranscriptModal();
        closeAttachmentPreview();
        closeTimerModal();
        closeLessonUpdatePrompt();
        closeQuestionSetModal();
        closeLessonQuizModal();
        closeMaterialLibrary();
        closeBackupModal();
        closeCalendar();
        closeConflict();
        closeCodexConfirm(false);
      }
    });

  // Preferences
    el.btnToggleTheme.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    el.fontButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyFontSize(btn.dataset.font));
    });

    const toggleNotes = () => {
      state.hideNotes = !state.hideNotes;
      localStorage.setItem(STORAGE_KEYS.hideNotes, String(state.hideNotes));
      renderNotesVisibility();
    };

    el.btnToggleNotes.addEventListener("click", toggleNotes);
    el.btnRevealNotesInline.addEventListener("click", toggleNotes);
  }

  initPreferences();
  renderRandomQuote(false);
  resetQuoteAutoRotate();
  bindEvents();
  pollSystemMedia();
  state.mediaInterval = setInterval(pollSystemMedia, 12000);
  {
    const savedNav = readPersistedNavigationState();
    if (savedNav.activeTag) state.activeTag = savedNav.activeTag;
    if (savedNav.statusFilter && ["all", "todo", "pinned"].includes(savedNav.statusFilter)) {
      setStatusFilter(savedNav.statusFilter);
    }
    const initialLessonId = savedNav.selectedId || null;
    loadLessons(initialLessonId, !initialLessonId, true).then(() => {
      if (savedNav.importId) {
        openImportSession(savedNav.importId);
      }
    });
    window.addEventListener("hashchange", () => {
      const nav = readPersistedNavigationState();
      if (nav.importId && nav.importId !== state.pendingImportId) {
        openImportSession(nav.importId);
      }
    });
  }
})();
