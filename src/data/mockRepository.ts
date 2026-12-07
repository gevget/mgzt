import type {
  Asset,
  EditorialModule,
  EditorialTag,
  EditorialTopic,
  HomeData,
  Issue,
  LibraryDocument,
  InformationPage,
  LongReadPage,
  Publication,
  SearchGroup,
  SearchResult,
} from "@/types/content";

const unsplash = "https://unsplash.com/photos";

const media = {
  leadClinician: {
    id: "lead-clinician",
    src: "/assets/editorial/lead-clinician.jpg",
    alt: "Врач работает за компьютером в кабинете",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.56, y: 0.48 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/doctor-typing-on-computer-in-office-vHm47nsCBkM`,
    license: "Unsplash License",
  },
  teamScan: {
    id: "clinician-team-scan",
    src: "/assets/editorial/clinician-team-scan.jpg",
    alt: "Два врача рассматривают медицинское изображение на планшете",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.5, y: 0.52 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/two-doctors-looking-at-a-medical-scan-on-tablet-vJHBwF4-DW0`,
    license: "Unsplash License",
  },
  professorLecture: {
    id: "professor-lecture",
    src: "/assets/editorial/professor-lecture.jpg",
    alt: "Преподаватель ведёт занятие в аудитории",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.45, y: 0.5 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/professor-lecturing-to-students-in-a-classroom-setting-vyuiyIyboc0`,
    license: "Unsplash License",
  },
  doctorPortrait: {
    id: "doctor-portrait",
    src: "/assets/editorial/doctor-portrait.jpg",
    alt: "Врач в белом халате за столом в клинике",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.55, y: 0.4 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/doctor-wearing-a-white-coat-sits-at-a-desk-XuB10o8080c`,
    license: "Unsplash License",
  },
  patientXray: {
    id: "patient-xray",
    src: "/assets/editorial/patient-xray.jpg",
    alt: "Врач показывает пациенту рентгеновский снимок",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.52, y: 0.48 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/doctor-shows-x-ray-scan-to-an-elderly-patient-Tn0fjekZemA`,
    license: "Unsplash License",
  },
  deskStethoscope: {
    id: "desk-stethoscope",
    src: "/assets/editorial/desk-stethoscope.jpg",
    alt: "Руки врача у клавиатуры и стетоскоп на столе",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.52, y: 0.56 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/doctor-typing-on-keyboard-with-stethoscope-nearby-FQQoUPVb_1c`,
    license: "Unsplash License",
  },
  mriTablet: {
    id: "mri-tablet",
    src: "/assets/editorial/mri-tablet.jpg",
    alt: "Врач рассматривает медицинские снимки на планшете",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.5, y: 0.56 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/doctor-examining-mri-scans-on-a-tablet-screen-Wz4Mx3JbnzE`,
    license: "Unsplash License",
  },
  medicalNotes: {
    id: "medical-notes",
    src: "/assets/editorial/medical-notes.jpg",
    alt: "Врач делает запись в медицинской карте",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.53, y: 0.56 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/doctor-writing-on-clipboard-in-office-xDNwySMfR5I`,
    license: "Unsplash License",
  },
  patientConsult: {
    id: "patient-consult",
    src: "/assets/editorial/patient-consult.jpg",
    alt: "Врач разговаривает с пациенткой в кабинете",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.5, y: 0.48 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/doctor-consults-with-patient-in-modern-office-7-l5EL7YHI4`,
    license: "Unsplash License",
  },
  labPipette: {
    id: "lab-pipette",
    src: "/assets/editorial/lab-pipette.jpg",
    alt: "Лабораторная работа с микропипеткой и пробирками",
    width: 1800,
    height: 2700,
    focalPoint: { x: 0.5, y: 0.42 },
    credit: "Nathan Rimoux",
    sourceUrl: `${unsplash}/scientist-is-using-a-pipette-in-a-laboratory-lgkareDEqKg`,
    license: "Unsplash License",
  },
  libraryBooks: {
    id: "library-books",
    src: "/assets/editorial/library-books.jpg",
    alt: "Ряды книг на полках библиотеки",
    width: 1800,
    height: 1200,
    focalPoint: { x: 0.5, y: 0.5 },
    credit: "Zoshua Colah",
    sourceUrl: `${unsplash}/a-library-filled-with-numerous-books-D986zlYJSAc`,
    license: "Unsplash License",
  },
  editorialNotebook: {
    id: "editorial-notebook",
    src: "/assets/editorial/editorial-notebook.jpg",
    alt: "Открытый блокнот и ручки на столе",
    width: 1800,
    height: 1200,
    focalPoint: { x: 0.55, y: 0.54 },
    credit: "Kelly Sikkema",
    sourceUrl: `${unsplash}/an-open-notebook-and-pens-on-a-desk-hBdaqrr5Z3k`,
    license: "Unsplash License",
  },
  studentsLecture: {
    id: "students-lecture",
    src: "/assets/editorial/students-lecture.jpg",
    alt: "Слушатели записывают материал во время лекции",
    width: 1800,
    height: 1013,
    focalPoint: { x: 0.55, y: 0.5 },
    credit: "Vitaly Gariev",
    sourceUrl: `${unsplash}/students-listen-to-a-lecture-in-a-classroom-8c0ndhIXDzQ`,
    license: "Unsplash License",
  },
  microscope: {
    id: "microscope-research",
    src: "/assets/editorial/microscope-research.jpg",
    alt: "Исследователь работает с микроскопом",
    width: 1800,
    height: 1198,
    focalPoint: { x: 0.54, y: 0.48 },
    credit: "Bermix Studio",
    sourceUrl: `${unsplash}/a-person-using-a-microscope-to-examine-a-piece-of-metal-JlVqUaGW2A0`,
    license: "Unsplash License",
  },
  libraryRoom: {
    id: "library-reading-room",
    src: "/assets/editorial/library-reading-room.jpg",
    alt: "Читальный зал с книжными полками",
    width: 1800,
    height: 1204,
    focalPoint: { x: 0.52, y: 0.5 },
    credit: "T",
    sourceUrl: `${unsplash}/curved-library-shelves-filled-with-books-p3uwa0zddxM`,
    license: "Unsplash License",
  },
  labDevice: {
    id: "lab-device",
    src: "/assets/editorial/lab-device.jpg",
    alt: "Специалист работает с лабораторным прибором",
    width: 1800,
    height: 1200,
    focalPoint: { x: 0.5, y: 0.55 },
    credit: "Malcolm Choong",
    sourceUrl: `${unsplash}/a-scientist-works-with-a-complex-laboratory-device-VnLPHpy7PDs`,
    license: "Unsplash License",
  },
  researcherLab: {
    id: "researcher-lab",
    src: "/assets/editorial/researcher-lab.jpg",
    alt: "Исследовательница работает у лабораторного оборудования",
    width: 1800,
    height: 2700,
    focalPoint: { x: 0.53, y: 0.4 },
    credit: "Chidera Faustina Okeke",
    sourceUrl: `${unsplash}/young-woman-in-lab-coat-working-with-equipment-Vo-yfAZmoAs`,
    license: "Unsplash License",
  },
  cdcPipette: {
    id: "cdc-pipette",
    src: "/assets/editorial/cdc-pipette.jpg",
    alt: "Специалист лаборатории работает с дозатором и пробиркой",
    width: 1800,
    height: 2492,
    focalPoint: { x: 0.5, y: 0.45 },
    credit: "CDC",
    sourceUrl: `${unsplash}/person-using-pipette-in-laboratory-wDxFn_dBEC0`,
    license: "Unsplash License",
  },
  cleanroomResearch: {
    id: "cleanroom-research",
    src: "/assets/editorial/cleanroom-research.jpg",
    alt: "Специалист проводит лабораторную работу в защитной одежде",
    width: 1800,
    height: 1200,
    focalPoint: { x: 0.52, y: 0.58 },
    credit: "TECNIC Bioprocess Solutions",
    sourceUrl: `${unsplash}/a-scientist-works-in-a-lab-hood-conducting-research-wR7Nyhx0QVM`,
    license: "Unsplash License",
  },
} satisfies Record<string, Asset>;

const demoAuthor = { id: "demo-editorial", name: "Редакция", role: "Демонстрационный материал" };

function publication(
  id: string,
  slug: string,
  kind: Publication["kind"],
  title: string,
  lead: string,
  category: string,
  image: Asset | undefined,
  publishedAt: string,
  tags: string[],
): Publication {
  return {
    id,
    slug,
    kind,
    title,
    lead,
    publishedAt,
    category: { slug: category.toLowerCase().replaceAll(" ", "-"), name: category },
    authors: [demoAuthor],
    ...(image ? { image } : {}),
    tags,
    isDemo: true,
  };
}

const slides = [
  publication(
    "slide-digital-clinic",
    "digital-clinic-workflow",
    "news",
    "Как меняется работа врача в цифровой клинике",
    "Демонстрационный материал о рабочих процессах и профессиональной коммуникации в здравоохранении.",
    "Профессиональная среда",
    media.leadClinician,
    "2026-12-07T10:15:00+03:00",
    ["цифровая среда", "практика"],
  ),
  publication(
    "slide-research-dialogue",
    "research-to-publication",
    "news",
    "Научная публикация: от исследования до профессиональной дискуссии",
    "Макет редакционного материала о подготовке исследовательской работы и обмене опытом.",
    "Наука и практика",
    media.teamScan,
    "2026-12-07T09:40:00+03:00",
    ["исследование", "публикация"],
  ),
  publication(
    "slide-medical-education",
    "medical-education",
    "news",
    "Медицинское образование и непрерывное развитие специалистов",
    "Демонстрационная редакционная тема об обучении и профессиональном развитии.",
    "Образование",
    media.professorLecture,
    "2026-12-07T09:05:00+03:00",
    ["образование", "профессиональное развитие"],
  ),
  publication(
    "slide-clinical-experience",
    "clinical-experience",
    "news",
    "Как организовать профессиональный обмен опытом в клинике",
    "Макет публикации о совместном обсуждении рабочих вопросов медицинской команды.",
    "Профессиональная среда",
    media.cleanroomResearch,
    "2026-12-07T08:30:00+03:00",
    ["команда", "опыт"],
  ),
];

const mainNews = publication(
  "main-diagnostics",
  "diagnostics-discussion",
  "news",
  "Современная диагностика: какие вопросы обсуждает медицинское сообщество",
  "Демонстрационный материал показывает формат редакционного обзора темы без медицинских выводов и рекомендаций.",
  "Наука и практика",
  media.patientXray,
  "2026-12-07T08:00:00+03:00",
  ["диагностика", "обсуждение"],
);

const secondaryNews = [
  publication(
    "secondary-outpatient",
    "outpatient-workflow",
    "news",
    "Организация работы амбулаторного звена",
    "Тема демонстрационной заметки о взаимодействии специалистов и организации приёма.",
    "Организация помощи",
    media.deskStethoscope,
    "2026-12-07T07:40:00+03:00",
    ["организация", "амбулаторная помощь"],
  ),
  publication(
    "secondary-medical-data",
    "medical-data",
    "news",
    "Работа с медицинскими данными: вопросы для профессионального обсуждения",
    "Макет заметки о цифровых инструментах и ответственном обмене данными.",
    "Цифровая среда",
    media.mriTablet,
    "2026-12-07T07:10:00+03:00",
    ["данные", "цифровая среда"],
  ),
  publication(
    "secondary-team-communication",
    "team-communication",
    "news",
    "Профессиональная коммуникация в медицинской команде",
    "Демо-анонс о форматах обмена опытом в многопрофильной команде.",
    "Профессиональная среда",
    undefined,
    "2026-12-07T06:35:00+03:00",
    ["коммуникация", "команда"],
  ),
];

const latestNews = [
  ["latest-documentation", "medical-documentation", "Медицинская документация: темы для профессионального разговора", "Документы"],
  ["latest-conference", "conference-preparation", "Подготовка к научной конференции: редакционный чек-лист", "Образование"],
  ["latest-learning", "learning-materials", "Образовательные материалы и форматы для специалистов", "Образование"],
  ["latest-safety", "safety-culture", "Культура безопасности: вопросы командной работы", "Организация помощи"],
  ["latest-visit", "visit-organization", "Организация приёма: опыт и рабочие процессы", "Профессиональная среда"],
  ["latest-rubrics", "editorial-rubrics", "Как устроены тематические рубрики профессионального издания", "О газете"],
].map(([id, slug, title, category], index) =>
  publication(
    id,
    slug,
    "news",
    title,
    "Демонстрационная запись макета; текст не описывает реальное событие или клиническую рекомендацию.",
    category,
    undefined,
    `2026-12-06T${String(23 - index).padStart(2, "0")}:20:00+03:00`,
    [category.toLowerCase()],
  ),
);

const editorPicks = [
  publication(
    "pick-medical-records",
    "medical-records-editor-pick",
    "news",
    "Медицинская документация: как подготовить материал к обсуждению",
    "Макет заметки для демонстрации редакционной подборки и компактной карточки.",
    "Выбор редакции",
    media.medicalNotes,
    "2026-12-06T17:20:00+03:00",
    ["документация", "выбор редакции"],
  ),
  publication(
    "pick-professional-reading",
    "professional-reading-editor-pick",
    "news",
    "Профессиональное чтение: журналы, книги и обмен опытом",
    "Демонстрационная тема для текстового варианта карточки.",
    "Выбор редакции",
    undefined,
    "2026-12-06T15:50:00+03:00",
    ["чтение", "выбор редакции"],
  ),
  publication(
    "pick-editorial-calendar",
    "editorial-calendar-editor-pick",
    "news",
    "Редакционный календарь: от идеи до публикации",
    "Демо-тема об этапах подготовки профессионального материала.",
    "Выбор редакции",
    undefined,
    "2026-12-06T13:15:00+03:00",
    ["публикация", "выбор редакции"],
  ),
];

const trends = [
  publication(
    "trend-professional-conversation",
    "professional-conversation",
    "news",
    "Профессиональный разговор врача и пациента",
    "Демонстрационная тема о коммуникации в клинической практике.",
    "Тренды",
    media.patientConsult,
    "2026-12-06T18:00:00+03:00",
    ["коммуникация", "тренды"],
  ),
  publication(
    "trend-lab-work",
    "laboratory-workflow",
    "news",
    "Работа лаборатории: люди, оборудование и рабочие процессы",
    "Макет редакционной темы без сведений о конкретном исследовании.",
    "Тренды",
    media.labPipette,
    "2026-12-06T16:30:00+03:00",
    ["лаборатория", "тренды"],
  ),
  publication(
    "trend-professional-literature",
    "professional-literature",
    "article",
    "Профессиональная литература и культура чтения",
    "Демонстрационная подборка материалов о чтении и профессиональном обмене.",
    "Тренды",
    media.libraryBooks,
    "2026-12-06T14:10:00+03:00",
    ["литература", "тренды"],
  ),
  publication(
    "trend-conference-notes",
    "conference-notes",
    "article",
    "Как готовить тезисы и заметки к профессиональному событию",
    "Демо-материал об организации заметок и планировании публикации.",
    "Тренды",
    media.editorialNotebook,
    "2026-12-06T11:40:00+03:00",
    ["конференция", "тренды"],
  ),
];

const articles = [
  publication(
    "article-continuing-education",
    "continuing-education",
    "article",
    "Непрерывное образование: как выстроить индивидуальный план развития",
    "Демо-тема о выборе образовательных форматов и профессиональном чтении.",
    "Образование",
    media.studentsLecture,
    "2026-12-05T13:00:00+03:00",
    ["образование", "развитие"],
  ),
  publication(
    "article-research-methods",
    "research-methods-overview",
    "article",
    "Работа с научной литературой: от поиска источника к редакционному обзору",
    "Демонстрационная статья о внимательном чтении и редакционной подготовке.",
    "Наука и практика",
    media.microscope,
    "2026-12-04T12:20:00+03:00",
    ["исследование", "редактура"],
  ),
  publication(
    "article-reading-room",
    "professional-reading-room",
    "article",
    "Профессиональное чтение и обмен знаниями в медицинской среде",
    "Макет статьи о библиотеках, журналах и обмене профессиональным опытом.",
    "Профессиональная среда",
    media.libraryRoom,
    "2026-12-03T11:10:00+03:00",
    ["чтение", "опыт"],
  ),
  publication(
    "article-laboratory-communication",
    "laboratory-communication",
    "article",
    "Как рассказать о лабораторной работе без потери контекста",
    "Демо-текст о точной редакционной подаче лабораторных тем.",
    "Наука и практика",
    media.cdcPipette,
    "2026-12-02T10:20:00+03:00",
    ["лаборатория", "редактура"],
  ),
];

const technologies = [
  publication(
    "technology-cleanroom",
    "cleanroom-workflow",
    "technology",
    "Лабораторные пространства и организация исследовательской работы",
    "Макет тематического материала о рабочем оборудовании и лабораторной среде.",
    "Новые технологии",
    media.cleanroomResearch,
    "2026-12-05T09:15:00+03:00",
    ["технологии", "лаборатория"],
  ),
  publication(
    "technology-instruments",
    "laboratory-instruments",
    "technology",
    "Лабораторное оборудование: что важно для профессионального обзора",
    "Демонстрационная тема о том, как редакция описывает технические материалы.",
    "Новые технологии",
    media.labDevice,
    "2026-12-04T15:30:00+03:00",
    ["технологии", "оборудование"],
  ),
  publication(
    "technology-research-space",
    "research-space",
    "technology",
    "Исследовательская среда: оборудование, команда и методика",
    "Демо-обзор редакционного формата без оценки конкретных медицинских методов.",
    "Новые технологии",
    media.researcherLab,
    "2026-12-03T16:00:00+03:00",
    ["технологии", "исследование"],
  ),
];

const legalDocs: LibraryDocument[] = [
  {
    id: "document-card-demo",
    slug: "document-card-demo",
    title: "Образец карточки нормативного материала",
    documentNumber: "ДЕМО",
    source: "Демонстрационный макет",
    description: "Это образец структуры записи. Документ, номер и дата не относятся к реальному нормативному акту.",
    isDemo: true,
  },
  {
    id: "document-guidelines-demo",
    slug: "guidelines-description-demo",
    title: "Шаблон описания клинических рекомендаций",
    documentNumber: "ДЕМО",
    source: "Демонстрационный макет",
    description: "Макет карточки раздела. Текст не является клинической рекомендацией и не содержит медицинских советов.",
    isDemo: true,
  },
  {
    id: "document-review-demo",
    slug: "legal-review-demo",
    title: "Пример связанной правовой заметки",
    documentNumber: "ДЕМО",
    source: "Демонстрационный макет",
    description: "Демо-страница показывает поля заголовка, источника и описания без ссылки на реальный документ.",
    isDemo: true,
  },
  {
    id: "document-no-file-demo",
    slug: "document-without-file-demo",
    title: "Макет записи без приложенного файла",
    documentNumber: "ДЕМО",
    source: "Демонстрационный макет",
    description: "Файл намеренно не приложен. Перед публикацией запись должна получить проверенный источник и права.",
    isDemo: true,
  },
];

const newspaperIssues: Issue[] = [
  {
    id: "issue-2026-47",
    slug: "47-2026",
    numberLabel: "№ 47 · 2026",
    publishedAt: "2026-12-02T00:00:00+03:00",
    title: "От идеи до пациента",
    description: "На странице текущего выпуска на mgzt.ru приведены материалы о сотрудничестве в медицине, профессиональной среде и истории издания.",
    highlights: ["От идеи до пациента", "С ними трудно, без них невозможно", "Железный колпак"],
    sourceUrl: "https://mgzt.ru/",
    sourceLabel: "Страница выпуска на mgzt.ru",
    cover: media.leadClinician,
    purchasable: false,
    isDemo: true,
  },
  {
    id: "issue-2023-12",
    slug: "12-2023",
    numberLabel: "№ 12 (8081) · 2023",
    publishedAt: "2023-03-29T00:00:00+03:00",
    title: "Амбулаторно-поликлиническая помощь — форпост борьбы за женское здоровье",
    description: "В электронной версии номера есть анонсы материалов и полная полоса профессиональных публикаций.",
    highlights: ["Амбулаторно-поликлиническая помощь — форпост борьбы за женское здоровье", "Материал об устройстве онкологической службы", "Разговор о профессиональной этике"],
    sourceUrl: "https://mgzt.ru/sites/default/files/nomer%2012.pdf",
    sourceLabel: "PDF на mgzt.ru",
    cover: media.libraryBooks,
    purchasable: false,
    isDemo: true,
  },
  {
    id: "issue-2023-06",
    slug: "6-2023",
    numberLabel: "№ 6 (8075) · 2023",
    publishedAt: "2023-02-15T00:00:00+03:00",
    title: "Работают мастера",
    description: "Выпуск содержит материалы об истории издания, профессиональном сообществе и редакционной повестке.",
    highlights: ["Случай из области казуистики", "85 лет газете «Медицинский работник»", "Материалы о профессиональном сообществе"],
    sourceUrl: "https://mgzt.ru/sites/default/files/nomer%206.pdf",
    sourceLabel: "PDF на mgzt.ru",
    cover: media.editorialNotebook,
    purchasable: false,
    isDemo: true,
  },
];

const topicDescriptions: Record<string, string> = {
  "организация-помощи": "Рабочие модели, организация процессов и взаимодействие в системе медицинской помощи.",
  "профессиональная-среда": "Материалы о профессиональном общении, командах и обмене опытом.",
  "наука-и-практика": "Научная повестка и редакционные материалы о связи исследований с практикой.",
  "образование": "Профессиональное обучение, развитие и образовательные форматы.",
  "цифровая-среда": "Цифровые инструменты, данные и рабочая среда специалистов.",
  "новые-технологии": "Оборудование, лабораторные пространства и новые технологические решения.",
};

const topicNames: Record<string, string> = {
  "организация-помощи": "Организация помощи",
  "профессиональная-среда": "Профессиональная среда",
  "наука-и-практика": "Наука и практика",
  "образование": "Образование",
  "цифровая-среда": "Цифровая среда",
  "новые-технологии": "Новые технологии",
};

const primaryTopicSlugs = new Set(Object.keys(topicDescriptions));

function normalizedTopicText(value: string) {
  return value.toLocaleLowerCase("ru-RU").replaceAll("ё", "е").trim();
}

const homeData: HomeData = {
  slides,
  mainNews,
  secondaryNews,
  latestNews,
  editorPicks,
  trends,
  articles,
  about: {
    text: [
      "«Медицинская газета» — профессиональное издание о работе медицинского сообщества, научной дискуссии и развитии практики. На этой демонстрационной странице тексты показывают редакционные форматы, а не реальные публикации.",
      "Проект собирает новости, статьи, документы и материалы для профессионального чтения. Содержание, сведения об издании и контактные данные перед публикацией должны быть подтверждены редакцией.",
    ],
    image: media.doctorPortrait,
  },
  legalDocs,
  technologies,
  cardShowcase: [...new Map([...slides, mainNews, ...secondaryNews, ...latestNews, ...editorPicks, ...trends, ...articles, ...technologies].map((item) => [item.id, item] as const)).values()].filter((item) => Boolean(item.image)),
  latestIssue: newspaperIssues[0],
  quotes: [
    {
      id: "quote-demo-1",
      text: "Это демонстрационный текст блока цитат; он не является высказыванием реального человека.",
      speaker: { id: "speaker-demo-1", name: "Редакционный макет", role: "Демо-контент" },
      isDemo: true,
    },
    {
      id: "quote-demo-2",
      text: "Здесь показан вариант длинной цитаты для проверки переноса строк и масштаба типографики.",
      speaker: { id: "speaker-demo-2", name: "Редакционный макет", role: "Демо-контент" },
      isDemo: true,
    },
    {
      id: "quote-demo-3",
      text: "Содержание, автор и должность этой цитаты требуют подтверждения перед публикацией.",
      speaker: { id: "speaker-demo-3", name: "Редакционный макет", role: "Демо-контент" },
      isDemo: true,
    },
  ],
  ads: [
    {
      id: "home-banner-demo",
      placement: "home-banner-01",
      enabled: false,
      advertiser: "Демонстрационный слот",
      isDemo: true,
    },
    {
      id: "desktop-right-ear-demo",
      placement: "desktop-right-ear",
      enabled: false,
      advertiser: "Демонстрационный слот",
      isDemo: true,
    },
  ],
};

const allPublications = [
  ...slides,
  mainNews,
  ...secondaryNews,
  ...latestNews,
  ...editorPicks,
  ...trends,
  ...articles,
  ...technologies,
];

const informationPages: Record<string, InformationPage> = {
  newspaper: {
    slug: "newspaper", title: "О газете",
    lead: "«Медицинская газета» освещает работу здравоохранения, профессиональное сообщество и развитие медицинской науки. Цифровая платформа объединяет новостную ленту, статьи, тематические направления и архив выпусков.",
    sections: [
      { heading: "История издания", paragraphs: ["История «Медицинской газеты» связана с «Врачебной газетой»: её первый номер вышел в 1893 году. Исторический очерк на сайте издания рассказывает о продолжении этой традиции и о роли профессиональной прессы в разговоре о здравоохранении.", "Современная редакционная повестка обращена к специалистам и тем, кто принимает решения в системе медицинской помощи. Тексты этой страницы описывают цифровую структуру проекта; персональные сведения о редакции и контакты добавляются после подтверждения владельцем."] },
      { heading: "Редакционные разделы", paragraphs: ["Платформа собирает материалы в нескольких форматах: оперативные новости, длинные статьи, тематические подборки, справочные записи и выпуски газеты. Направления помогают переходить между публикациями по теме."], bullets: ["Новости и редакционные подборки", "Статьи с развёрнутым контекстом, фотографиями и источниками", "Правотека, новые технологии и цифровой архив"] },
      { heading: "Как читать цифровую платформу", paragraphs: ["Главная страница даёт быстрый обзор редакционной ленты, а поиск и раздел «Направления» помогают сузить её по теме. На странице материала можно перейти к меткам, связанным публикациям или источнику.", "Каталог номеров показывает выпуск, дату и содержание. В этом прототипе часть ссылок ведёт на прежний сайт издателя; состав архива и права доступа будут уточняться во время переноса."] },
    ],
    modules: [
      { type: "summary", heading: "Что есть на платформе", items: ["Новости, статьи, тематические направления и справочные материалы.", "Поиск по публикациям и переходы по меткам.", "Архив выпусков с датой, номером, содержанием и ссылкой на источник."] },
      { type: "image", image: media.libraryRoom, caption: "Читальный зал — иллюстративная фотография для страницы об издании." },
      { type: "steps", heading: "С чего начать", items: [{ heading: "Выбрать формат", body: "Откройте новость, статью или выпуск газеты." }, { heading: "Найти тему", body: "Перейдите по направлению или воспользуйтесь поиском." }, { heading: "Продолжить чтение", body: "Используйте метки и связанные публикации." }] },
      { type: "link-list", heading: "Разделы платформы", items: [{ label: "Новости", href: "/news", description: "Общая редакционная лента и её фильтры." }, { label: "Направления", href: "/topics", description: "Рубрики и популярные тематические метки." }, { label: "Статьи", href: "/articles", description: "Развёрнутые материалы для профессионального чтения." }, { label: "Архив номеров", href: "/newspaper/archive", description: "Выпуски газеты и ссылки на сайт издателя." }] },
      { type: "faq", heading: "О цифровой версии", items: [{ question: "Откуда берутся сведения об издании?", answer: "Исторические сведения сверяются с публичными страницами mgzt.ru. Редакционные реквизиты и персональные данные появятся после подтверждения." }, { question: "Можно ли оформить подписку на этом сайте?", answer: "Нет. В прототипе доступны навигация и демонстрационные формы; покупка, авторизация и обработка персональных данных не подключены." }] },
    ],
    cta: { label: "Перейти к подписке", href: "/subscription" }, isDemo: true,
  },
  subscription: {
    slug: "subscription", title: "Подписка",
    lead: "На этой странице собрана понятная схема читательского пути: от выбора формата до доступа к выпуску. Действующие сроки, стоимость и условия подтверждает издатель перед запуском подписки.",
    sections: [
      { heading: "Электронная версия", paragraphs: ["Публичная страница mgzt.ru указывает стартовые цены на PDF-версию, собранные в таблице ниже. Издатель предупреждает, что итоговая стоимость может отличаться для частных и корпоративных читателей.", "Перед запуском нового интерфейса редакции нужно подтвердить стоимость, срок, состав доступа и действующий порядок оформления."] },
      { heading: "Путь читателя", paragraphs: ["Читатель сравнивает подтверждённые варианты, изучает условия и переходит к оформлению. После запуска профиль должен показывать доступные ему материалы и вести к выбранному выпуску.", "В текущем макете можно открыть архив и карточку номера. Формы не принимают оплату и не сохраняют данные."] },
      { heading: "Что необходимо утвердить", paragraphs: ["До запуска нужно согласовать формат и срок подписки, стоимость, продление и отмену, порядок возврата, документы и канал поддержки. Эти сведения показываются рядом с кнопкой оформления, до передачи данных или оплаты."] },
      { heading: "Архив и цифровой номер", paragraphs: ["На странице подписки mgzt.ru сказано, что авторизованным читателям доступен архив выпусков с 2006 года. В новом интерфейсе номер получает собственную карточку с датой, содержанием, источником и понятным состоянием доступа.", "В прототипе показаны три проверенных примера выпуска. Полный перенос архива и защищённое хранилище ещё не подключены; ссылки открывают исходный сайт издателя."] },
      { heading: "Персональные данные и оплата", paragraphs: ["Подключение аккаунта и эквайринга потребует утверждённой политики обработки данных, пользовательских условий и понятного срока хранения. Формы прототипа работают локально и ничего не отправляют."] },
    ],
    modules: [
      { type: "summary", heading: "Перед подпиской важно понимать", items: ["Какой выпуск или набор материалов входит в предложение.", "Как долго действует доступ и как его продлить или отменить.", "Как получить чек и куда обратиться по вопросу оплаты.", "Какие персональные данные потребуются и как они обрабатываются."] },
      { type: "image", image: media.libraryBooks, caption: "Иллюстрация будущего цифрового архива; снимок не изображает реальный номер газеты." },
      { type: "steps", heading: "Как будет выглядеть оформление после запуска", items: [{ heading: "Выбор", body: "Читатель сравнивает только подтверждённые редакцией варианты." }, { heading: "Проверка условий", body: "До оплаты показаны срок, состав доступа, итоговая стоимость и юридические условия." }, { heading: "Доступ к материалам", body: "После подтверждения оплаты профиль получает доступ к включённым выпускам." }] },
      { type: "table", caption: "Стартовые цены электронной версии на mgzt.ru · проверено 7 декабря 2026 года", headers: ["Срок доступа", "Цена на странице издателя", "Примечание"], rows: [["1 месяц", "935 ₽", "Стартовая цена"], ["6 месяцев", "5 600 ₽", "Стартовая цена"], ["12 месяцев", "11 200 ₽", "Стартовая цена"], ["Частные и корпоративные условия", "Могут отличаться", "Уточнить у издателя"], ["Архив выпусков", "С 2006 года", "После авторизации на mgzt.ru"]] },
      { type: "faq", heading: "Частые вопросы", items: [{ question: "Сколько стоит подписка?", answer: "На mgzt.ru указаны стартовые цены: 935 ₽ на месяц, 5 600 ₽ на шесть месяцев и 11 200 ₽ на год. Издатель уточняет, что итоговая цена может отличаться; перед запуском её нужно подтвердить." }, { question: "Можно ли оформить подписку сейчас?", answer: "Нет. Макет не принимает платежи и не сохраняет контактные данные." }, { question: "Где открыть номер?", answer: "В архиве можно посмотреть карточку выпуска и перейти к доступному материалу на сайте издателя." }, { question: "Как отменить подписку?", answer: "Порядок отмены и обращения по подписке нужно согласовать и показать до её оформления." }] },
      { type: "link-list", heading: "Связанные страницы", items: [{ label: "О газете", href: "/newspaper", description: "История и редакционные форматы." }, { label: "Архив номеров", href: "/newspaper/archive", description: "Выпуски газеты и ссылки на издателя." }, { label: "Последний номер", href: "/newspaper/issues/47-2026", description: "Карточка выпуска с датой и содержанием." }, { label: "Текущие условия на mgzt.ru", href: "https://mgzt.ru/subscription", description: "Публичная страница издателя; условия нужно проверить перед переносом." }, { label: "Написать в редакцию", href: "/contacts#feedback", description: "Локальная форма обращения." }] },
      { type: "callout", heading: "Условия до запуска", paragraphs: ["Тарифы показаны как снимок действующей публичной страницы mgzt.ru. Издатель отмечает, что цена может различаться; условия нужно подтвердить перед оформлением.", "В этом проекте нет оплаты, авторизации или обработки данных. Ссылка на сайт издателя открывает его текущую страницу подписки."] },
    ],
    cta: { label: "Перейти к архиву номеров", href: "/newspaper/archive" }, isDemo: true,
  },
  contests: {
    slug: "contests", title: "Конкурсы",
    lead: "Раздел для редакционных и профессиональных инициатив, которые будут подтверждены организаторами.",
    sections: [
      { heading: "Информация об инициативах", paragraphs: ["Карточка конкурса может содержать организатора, тему, условия участия, календарь и контакты. Сейчас таких подтверждённых данных нет, поэтому сроки и правила не указаны."] },
      { heading: "Подготовка материалов", paragraphs: ["После утверждения положения раздел сможет показывать требования к материалам и ответы на типовые вопросы. Форма отправки работ в прототипе отсутствует."] },
      { heading: "Редакционная проверка", paragraphs: ["Перед публикацией каждая карточка должна получить ссылку на официальный источник правил и отметку о дате последнего обновления."] },
    ], cta: { label: "Связаться с редакцией", href: "/contacts#feedback" }, isDemo: true,
  },
  "clinical-guidelines": {
    slug: "clinical-guidelines", title: "Клинические рекомендации",
    lead: "Макет каталога для проверенных документов с источником, датой и областью применения.",
    sections: [
      { heading: "Каталог документов", paragraphs: ["В этой версии нет клинических текстов, файлов или медицинских советов. Страница показывает структуру будущего каталога и не заменяет официальные источники."] },
      { heading: "Поля записи", paragraphs: ["Для каждой записи потребуется указать точное название, утверждённый источник, дату версии и способ перехода к первичному документу. Эти поля будут заполняться только после редакционной проверки."], bullets: ["Название и тематическая рубрика", "Источник и дата актуальной версии", "Ссылка на первичный документ"] },
      { heading: "Связанные материалы", paragraphs: ["Образцы нейтральной карточки и структуры документа доступны в демонстрационной Правотеке."] },
    ], cta: { label: "Открыть Правотеку", href: "/pravoteka" }, isDemo: true,
  },
  multimedia: {
    slug: "multimedia", title: "Мультимедиа",
    lead: "Раздел для видео, фотогалерей и других редакционных форматов с подписями и источниками.",
    sections: [
      { heading: "Форматы материалов", paragraphs: ["Мультимедийная публикация может объединять текст, фотогалерею, видео, подписи и ссылки на исходные материалы. В текущем проекте видеофайл не приложен, поэтому интерактивный пример показывает корректное состояние отсутствующего файла."] },
      { heading: "Фотографии и подписи", paragraphs: ["Для изображений предусмотрены авторство, ссылка на источник, альтернативный текст и адаптивные пропорции. Галерея в статье-примере работает локально."] },
      { heading: "Доступность", paragraphs: ["Управление галереей доступно с клавиатуры, а подписи остаются видимыми рядом с изображениями. Видео в будущем должно иметь субтитры и текстовое описание."] },
    ], cta: { label: "Открыть статью с галереей", href: "/articles/research-methods-overview" }, isDemo: true,
  },
  "legal/privacy": {
    slug: "legal/privacy", title: "Политика конфиденциальности",
    lead: "Структурный макет страницы. Он не является юридическим документом и не описывает реальные процессы обработки данных.",
    sections: [
      { heading: "Содержание для утверждения", paragraphs: ["Владелец сайта должен предоставить и утвердить текст о целях, составе, основаниях и сроках обработки данных, а также о правах пользователей и способах обращения."] },
      { heading: "Функции демонстрационной версии", paragraphs: ["В прототипе формы обратной связи не отправляют и не сохраняют введённый текст. Регистрация, аналитические интеграции и платежи не подключены."] },
      { heading: "Публикация документа", paragraphs: ["Этот экран сохраняет место в интерфейсе до получения юридически проверенного текста. Его нельзя использовать как действующую политику."] },
    ], isDemo: true,
  },
  "legal/terms": {
    slug: "legal/terms", title: "Пользовательское соглашение",
    lead: "Структурный макет страницы для документа, который должен предоставить и утвердить владелец проекта.",
    sections: [
      { heading: "Документ требует подготовки", paragraphs: ["В этой демонстрационной версии отсутствуют оферта, условия подписки, правила предоставления доступа и юридически значимые обязательства."] },
      { heading: "Сценарии прототипа", paragraphs: ["Переходы по страницам и локальные формы предназначены только для проверки пользовательского интерфейса. Они не создают аккаунт, заказ или договор."] },
      { heading: "Перед запуском", paragraphs: ["Утверждённый текст соглашения, дату вступления в силу и ссылки на связанные документы необходимо внести после правовой проверки."] },
    ], isDemo: true,
  },
};

const additionalInformationSections: Record<string, InformationPage["sections"]> = {
  newspaper: [
    { heading: "Редакционная работа", paragraphs: ["Профессиональное издание сочетает короткие новости, разборы, интервью и тематические подборки. Для каждого формата важны ясный жанр, дата, авторство и ссылки на источники.", "В этой версии подписи авторов и часть редакционного наполнения демонстрационные. Их можно заменить данными CMS, не меняя композицию страниц."] },
    { heading: "Что читатель найдёт на сайте", paragraphs: ["Навигация ведёт к общей новостной ленте, статьям, направлениям, Правотеке, новым технологиям, мультимедиа и архиву выпусков. Главная страница соединяет новости с развёрнутыми редакционными форматами.", "С мобильного экрана доступны те же разделы, поиск и фильтрация. Метки публикаций связывают материалы между собой и поддерживают тематический маршрут чтения."] },
  ],
  subscription: [
    { heading: "Путь читателя", paragraphs: ["Читатель выбирает формат, проверяет срок и состав доступа, затем переходит к оформлению. В личном кабинете должна быть видна активная подписка и доступные выпуски.", "Сейчас работают только информационные маршруты и демонстрационные состояния. Оплата, регистрация и выдача прав доступа не подключены."] },
    { heading: "Условия, которые нужно утвердить", paragraphs: ["Издателю предстоит подтвердить виды подписки, стоимость, срок, правила продления и отмены, порядок возврата и канал поддержки. Необходимо также согласовать документы и объяснить обработку персональных данных.", "Эти сведения появятся до оформления, чтобы читатель видел полные условия заранее. На макете тарифов и юридически значимых формулировок нет."] },
  ],
  contests: [
    { heading: "Карточка инициативы", paragraphs: ["Подробная страница конкурса должна объяснять цель, организатора, кому адресовано приглашение, какие материалы принимаются и где опубликованы правила. Без этих сведений участник не сможет оценить условия.", "В демо нет конкретного конкурса, сроков, состава жюри, призов или обещаний. Здесь показаны только разделы, которые редакция заполнит после подтверждения организатором."] },
    { heading: "Подача и редакционная проверка", paragraphs: ["Форма отправки появится после согласования порядка обработки материалов, требований к файлам и контактного адреса. Участнику потребуется заранее сообщить, какие сведения будут запрошены и кто сможет их просматривать.", "До запуска должны быть опубликованы действующие правила и дата их редакции. Ссылку на первичный документ и ответы на вопросы редакция сможет добавить рядом с условиями конкурса."] },
  ],
  "clinical-guidelines": [
    { heading: "Метаданные каталога", paragraphs: ["Карточка документа должна вести к первоисточнику и показывать точное название, издателя, дату версии и область применения. При наличии нескольких редакций важно не смешивать их и ясно обозначать актуальную запись.", "В демонстрационной коллекции нет клинических рекомендаций и не предлагается медицинская интерпретация. Карточки ведут только на макет Правотеки."] },
    { heading: "Проверка версии и границы использования", paragraphs: ["Сведения о версии и статусе документа проверяются по официальному источнику перед публикацией. Если редакция не может подтвердить актуальность, страница должна сообщать об этом прямо.", "Сайт будет показывать документы и редакционные описания, но содержание каталога необходимо сверять с первичными материалами. Макет не заменяет профессиональную оценку и не является медицинским советом."] },
  ],
  multimedia: [
    { heading: "Фотографии и подписи", paragraphs: ["Галерея помогает рассмотреть серию кадров в контексте публикации. Под каждой фотографией сохраняются альтернативное описание, подпись, авторство и ссылка на источник; просмотр полноразмерного кадра закрывается клавишей Escape.", "У изображений могут быть разные пропорции, поэтому сетка не растягивает вертикальные снимки до одинакового формата. Подпись остаётся рядом с кадром и не накладывается на важные детали."] },
    { heading: "Аудио, видео и доступность", paragraphs: ["Видеоплеер работает с локальной демонстрационной заставкой и русскими субтитрами. Аудиопример использует синтез речи браузера и показывает текстовую расшифровку; он не передаёт фрагмент на сервер.", "В реальной публикации редакция должна предоставить права на медиа, текст субтитров, описание содержания и альтернативный способ ознакомиться с информацией. Демо-вставки не содержат записи настоящего события."] },
  ],
  "legal/privacy": [
    { heading: "Что должен описывать документ", paragraphs: ["Утверждённая политика должна соответствовать реальным процессам владельца сайта и перечислять цели, состав, основания и сроки обработки данных, а также способы реализации прав пользователя.", "В этом проекте юридические формулировки и реальные контактные реквизиты не придуманы. Текущая страница показывает структуру, которую нужно наполнить текстом владельца и проверить у юриста."] },
    { heading: "Согласование и публикация", paragraphs: ["Перед выпуском необходимо проверить, какие формы и сервисы действительно будут получать сведения, где они хранятся и кто имеет к ним доступ. Текст документа должен совпадать с работающими процессами.", "Демо-формы не отправляют персональные данные и не создают запись. Поэтому этот макет нельзя использовать как действующую политику конфиденциальности."] },
  ],
  "legal/terms": [
    { heading: "Какие условия предстоит описать", paragraphs: ["Документ должен объяснять порядок использования сайта, доступ к публикациям, правила подписки, разрешённые способы использования материалов и порядок обращения в редакцию. Его содержание зависит от утверждённой модели сервиса.", "В прототипе нет оферты, тарифов, платёжных условий, гарантии доступа или юридических обязательств. Такие положения нельзя подменять демонстрационным текстом."] },
    { heading: "Подготовка актуальной редакции", paragraphs: ["Для опубликованного соглашения владельцу нужно указать дату вступления в силу, ответственное лицо и способ сообщать об изменениях. Ссылки на связанные документы должны вести на утверждённые страницы.", "Текущий экран оставлен как структурный макет и требует юридической проверки перед использованием. Нажатия на демонстрационные кнопки не создают договор и не подтверждают согласие."] },
  ],
};

for (const [slug, sections] of Object.entries(additionalInformationSections)) {
  informationPages[slug]?.sections.push(...sections);
}

informationPages["information-page-example"] = {
  slug: "information-page-example",
  title: "Пример информационной страницы",
  lead: "Полный демонстрационный макет показывает уровни заголовков, наборный текст, списки, цитату, галерею, аудио, видео, статистические карточки и таблицу.",
  sections: [
    {
      heading: "Как устроена структура страницы",
      paragraphs: ["Здесь собраны все основные текстовые уровни и редакционные вставки, чтобы проверить типографику и ритм длинного материала на настольном и мобильном экране.", "Каждый абзац набран шрифтом Literata размером 16 пикселей с единым межстрочным интервалом. Заголовки используют Golos Text и подчиняются общей шкале проекта."],
      subsections: [
        { heading: "Подзаголовок третьего уровня", level: 3, paragraphs: ["Заголовок h3 делит крупную тему на самостоятельные части. После него остаётся достаточный отступ, чтобы основная мысль не слипалась с заглавием."] },
        { heading: "Подзаголовок четвёртого уровня", level: 4, paragraphs: ["Уровень h4 подходит для небольшой вложенной темы внутри раздела. Он меньше заголовка раздела, но сохраняет ясную иерархию и читаемость."] },
      ],
    },
    {
      heading: "Основной текст, списки и выделения",
      paragraphs: ["Информационная страница может объяснять процесс последовательно: сначала обозначить тему, затем раскрыть детали и в конце собрать полезные ссылки. В этом примере текст нужен для оценки композиции, а не для публикации как проверенная информация.", "Списки помогают быстро увидеть состав раздела. Вложенные уровни заголовков используются только там, где они отражают реальное содержание, а не ради визуального эффекта."],
      bullets: ["Заголовок страницы h1", "Разделы h2 и подразделы h3", "Вложенный уровень h4", "Основной текст, подписи и отдельные редакционные блоки"],
      subsections: [{ heading: "Маркированный список", level: 3, paragraphs: ["Каждый пункт написан как законченная мысль. Отступы между пунктами и текстом едины по всей странице."], bullets: ["Назначение страницы", "Проверяемые ссылки и подписи", "Доступные элементы управления"] }],
    },
    {
      heading: "Мультимедиа и редакционные вставки",
      paragraphs: ["Галерея, аудио и видео занимают разные места в чтении, но не заменяют текстовый контекст. Все фотографии сопровождаются альтернативными описаниями и сведениями об источнике.", "Демо-аудио озвучивается средствами браузера и имеет расшифровку. Видеоролик создан для проверки локального воспроизведения и субтитров."],
    },
    {
      heading: "Таблица и числовые блоки",
      paragraphs: ["Таблица подходит для сопоставления однотипных сведений. Её заголовки остаются видимыми, а на узком экране каждая ячейка получает подпись столбца.", "Статистический блок ниже считает элементы демонстрационного макета. Он не содержит медицинских показателей и не описывает реальное исследование."],
    },
  ],
  modules: [
    { type: "summary", heading: "Что покажет этот пример", items: ["Иерархию текста от заголовка страницы до вложенного подзаголовка.", "Разные редакционные блоки: от фото с подписью до таблицы и списка ссылок.", "Работу локальных аудио- и видеовставок без отправки данных."] },
    { type: "image", image: media.editorialNotebook, caption: "Одиночное изображение с подписью, авторством и ссылкой на источник." },
    { type: "steps", heading: "Сценарий чтения информационной страницы", items: [{ heading: "Оценить страницу", body: "Заголовок и вводный абзац помогают понять назначение материала." }, { heading: "Перейти к разделу", body: "Содержание ведёт к нужному фрагменту без длинной прокрутки." }, { heading: "Изучить детали", body: "Вставки поддерживают объяснение и не подменяют основной текст." }] },
    { type: "gallery", heading: "Фотогалерея с разными пропорциями", images: [media.medicalNotes, media.professorLecture, media.libraryBooks] },
    { type: "audio", heading: "Пример аудиовставки", caption: "Озвучивание работает локально в браузере.", transcript: "Это демонстрационный аудиофрагмент для страницы «Пример информационной страницы». Текст можно прослушать или прочитать в расшифровке под плеером." },
    { type: "video", heading: "Пример видеовставки", src: "/assets/media/editorial-demo.mp4", poster: media.professorLecture, caption: "Локальная редакционная заставка с русскими субтитрами." },
    { type: "quote", text: "Каждая вставка должна помогать читателю понять материал и сохранять связь с основным текстом.", attribution: "Демонстрационная цитата; не принадлежит реальному человеку" },
    { type: "stats", heading: "Состав демонстрационного примера", values: [{ value: "4", label: "уровня заголовков" }, { value: "3", label: "фотографии" }, { value: "1", label: "видео и аудиовставка" }], note: "Это перечень элементов данной страницы, а не исследовательские или клинические показатели." },
    { type: "table", caption: "Уровни текста и их роль", headers: ["Элемент", "Назначение", "Пример в макете"], rows: [["H1", "Заголовок страницы", "Пример информационной страницы"], ["H2", "Основной раздел", "Мультимедиа и редакционные вставки"], ["H3", "Подраздел", "Маркированный список"], ["H4", "Вложенная тема", "Подзаголовок четвёртого уровня"]] },
    { type: "faq", heading: "Частые вопросы о макете", items: [{ question: "Этот текст можно сразу публиковать?", answer: "Нет. Материалы, подписи, числа и ссылки служат для проверки интерфейса и требуют редакционного подтверждения." }, { question: "Аудио и видео загружаются с внешнего сервиса?", answer: "Нет. Аудио синтезируется браузером, видеофайл хранится в проекте и доступен локально." }, { question: "Что произойдёт на узком экране?", answer: "Сетка галереи станет вертикальной, а таблица сохранит подписи столбцов в ячейках." }] },
    { type: "link-list", heading: "Связанные примеры", items: [{ label: "О газете", href: "/newspaper", description: "Подробная страница о редакционных разделах и платформе." }, { label: "Подписка", href: "/subscription", description: "Схема условий и будущего пути к выпуску." }, { label: "Мультимедиа", href: "/multimedia", description: "Страница о видео, фотогалереях и подписях." }] },
    { type: "callout", heading: "Демонстрационный контент", paragraphs: ["Здесь показана структура и работа компонентов. Перед публикацией замените тексты, подписи и медиа на материалы, проверенные редакцией.", "Цитата вымышленная и не приписана реальному человеку; значения в статистическом блоке относятся только к составу макета."] },
  ],
  cta: { label: "Вернуться к разделу «О газете»", href: "/newspaper" },
  isDemo: true,
};

const longReadPages: Record<string, LongReadPage> = {
  "research-methods-overview": {
    publicationSlug: "research-methods-overview",
    dek: "Редакционный разбор того, как собрать материалы для публикации: от формулировки темы до проверки источников и подготовки иллюстраций.",
    intro: [
      "Эта подробная страница — демонстрация редакционного формата, а не научный обзор и не медицинская рекомендация. Весь текст ниже описывает процесс работы с материалом и не содержит клинических выводов.",
      "Структура показывает, как в одной публикации могут сочетаться длинное чтение, фотографии с указанием авторства, видеоблок, данные и связанные материалы.",
    ],
    sections: [
      { heading: "Сначала — тема и границы материала", paragraphs: ["Редакторская подготовка начинается с ясного вопроса: о чём именно будет материал и для кого он предназначен. На этом этапе полезно обозначить формат публикации, ожидаемую длину и тип источников.", "Заголовок «Работа с научной литературой: от поиска источника к редакционному обзору» задаёт учебный пример, а не пересказывает конкретное исследование. Его задача здесь — показать, как редакция может обозначить тему и не обещать читателю больше, чем подтверждают материалы.", "Рабочая рамка помогает разделить описание темы, разбор первоисточника и авторский комментарий. Эти части могут соседствовать, но читателю важно понимать, где заканчивается одна и начинается другая."] },
      { heading: "Источники и контекст", paragraphs: ["Каждое фактическое утверждение будущей публикации должно иметь проверяемый первоисточник. В этом макете библиографические ссылки и выводы исследований намеренно отсутствуют: их нельзя безопасно подменить общими формулировками.", "Для каждого источника редактору полезно записать автора, название, дату, издателя и постоянную ссылку, а затем сверить цитируемый фрагмент с оригиналом. Одной аннотации или пересказа недостаточно, если материал будет опираться на детали полного текста.", "Подписи к иллюстрациям, сведения об авторстве и права на размещение проверяются отдельно. Если происхождение изображения неизвестно или подпись создаёт неверное впечатление, материал остаётся в черновике до уточнения."] },
      { heading: "Как устроить редакционный обзор", paragraphs: ["Обзор удобно строить от вопроса к источникам и затем к ограничениям. Читатель сначала понимает, почему выбрана тема, после этого видит, на каких материалах основан текст, и только затем знакомится с редакционным выводом.", "Подзаголовки помогают ориентироваться в длинном чтении. Они должны описывать содержание следующего фрагмента, а не повторять тезис статьи крупными буквами. Короткий лид задаёт направление, но не заменяет основного текста.", "Если публикация сравнивает несколько материалов, критерии сравнения нужно назвать заранее. Макет не задаёт универсального набора критериев: редакция определяет его по теме и указывает, что именно было доступно для проверки."] },
      { heading: "Визуальные материалы и дополнительные форматы", paragraphs: ["Фотография, аудио или видеоролик могут добавить контекст, если ясно объяснено, что именно они показывают и как связаны с текстом. Иллюстрация сама по себе не подтверждает фактический тезис.", "Каждый снимок снабжается альтернативным описанием и сведениями об авторстве. Подпись сообщает наблюдаемое содержание кадра и не приписывает изображённым людям роль или мнение, которые не подтверждены.", "Таблица ниже — схема состава редакционного макета, а не методика исследования и не производственный регламент. Её значения описывают только элементы этой страницы."] },
      { heading: "Проверка перед публикацией", paragraphs: ["Перед выпуском редактор сверяет заголовок и лид с содержанием, проверяет ссылки, подписи и цитаты, а затем перечитывает материал на предмет пропусков и двусмысленностей. Для этой демонстрации такая проверка ещё не проводилась.", "Если первоисточник недоступен, дата версии неясна или права на медиа не подтверждены, это ограничение нужно показать читателю или убрать соответствующий фрагмент. Прозрачная пометка точнее, чем уверенная формулировка без основания.", "Реальная редакционная статья должна завершаться понятным контекстом: кто подготовил материал, какие источники использованы и где искать их оригиналы. Эти сведения добавляются после подтверждения редакцией и не имитируются в макете."] },
    ],
    gallery: [media.microscope, media.libraryBooks, media.editorialNotebook],
    videoPoster: media.professorLecture,
    quote: { text: "Сильная редакционная подача начинается с ясного вопроса и проверяемого источника.", attribution: "Демо-цитата для проверки типографики; не принадлежит реальному человеку" },
    table: {
      caption: "Пример структуры редакционного материала",
      headers: ["Этап", "Что готовит редакция", "Статус в макете"],
      rows: [
        ["Тема", "Формулировка вопроса и границ", "Демонстрация"],
        ["Источники", "Список ссылок для проверки", "Не приложены"],
        ["Текст", "Лид, разделы и подписи", "Демо-контент"],
        ["Публикация", "Финальная проверка и выпуск", "Не подключено"],
      ],
    },
    modules: [
      { type: "gallery", heading: "Рабочие материалы", images: [media.microscope, media.libraryBooks, media.editorialNotebook] },
      { type: "video", heading: "Демо-видеоматериал: редакционная заставка", src: "/assets/media/editorial-demo.mp4", poster: media.professorLecture, caption: "Короткая заставка создана для проверки видеоблока и субтитров." },
      { type: "audio", heading: "Аудиоверсия фрагмента", caption: "Короткое демо-озвучивание вводного текста.", transcript: "Это демонстрационный аудиофрагмент. Он показывает, как читатель может переключиться на прослушивание основного текста публикации." },
      { type: "quote", text: "Сильная редакционная подача начинается с ясного вопроса и проверяемого источника.", attribution: "Демонстрационная цитата; не принадлежит реальному человеку" },
      { type: "stats", heading: "Состав этого макета", values: [{ value: "5", label: "текстовых разделов" }, { value: "3", label: "фотографии" }, { value: "1", label: "демо-видео" }], note: "Это подсчёт элементов страницы, а не медицинские или исследовательские показатели." },
      { type: "table", caption: "Пример структуры редакционного материала", headers: ["Этап", "Что готовит редакция", "Статус в макете"], rows: [["Тема", "Формулировка вопроса и границ", "Демонстрация"], ["Источники", "Список ссылок для проверки", "Не приложены"], ["Текст", "Лид, разделы и подписи", "Демо-контент"], ["Публикация", "Финальная проверка и выпуск", "Не подключено"]] },
      { type: "callout", heading: "Перед публикацией", paragraphs: ["Нужны редакционная проверка содержания, первоисточники и подтверждение прав на каждое изображение.", "Текст на этой странице не является научным обзором или медицинской рекомендацией."] },
    ],
    isDemo: true,
  },
};

const articleLongReads: Record<string, LongReadPage> = {
  "continuing-education": {
    publicationSlug: "continuing-education",
    dek: "Редакционный разбор: как превратить интерес к теме в последовательный план профессионального чтения и обучения.",
    intro: [
      "Профессиональное развитие легче планировать, когда оно начинается с конкретного вопроса из повседневной работы. Вместо длинного списка курсов можно выбрать одну тему, определить желаемый результат и подобрать подходящий формат знакомства с ней.",
      "Эта статья — редакционный демонстрационный материал. Она говорит о том, как организовать самостоятельное обучение, и не содержит медицинских рекомендаций или утверждений о клинической практике.",
    ],
    sections: [
      { heading: "Начать с задачи, а не с каталога курсов", paragraphs: [
        "Полезный план отвечает на три простых вопроса: что именно хочется понять, где это пригодится и какой результат покажет, что время потрачено не зря. Так широкий интерес превращается в ясный фокус — например, разобраться в терминологии новой темы или научиться критически читать публикации.",
        "Затем стоит ограничить план по времени и объёму. Несколько последовательных шагов проще встроить в рабочий график, чем абстрактную цель «учиться больше». В макете не предлагаются нормативы или обязательная периодичность: каждый читатель выбирает её сам.",
        "Полезно сразу записать, чем именно завершится выбранный этап: коротким конспектом, списком новых вопросов или обсуждением с коллегой. Осязаемый результат защищает план от бесконечного накопления ссылок и помогает понять, когда поиск можно остановить.",
        "Если тема слишком широка, её можно разбить на несколько самостоятельных вопросов. Такой порядок делает чтение последовательным и не заставляет проходить большой набор материалов прежде, чем станет понятен практический запрос.",
      ], subsections: [{ heading: "Записать исходную точку", paragraphs: [
        "Короткая заметка о том, что уже известно и какие вопросы остаются открытыми, помогает вернуться к теме после перерыва. Она же даёт основу для итоговой рефлексии.",
        "В этой заметке лучше отделить собственные предположения от сведений, найденных в источнике. Позже это уменьшит риск принять первоначальное впечатление за вывод автора материала.",
      ] }] },
      { heading: "Подобрать формат под способ чтения", paragraphs: [
        "Книга или обзор помогают увидеть широкий контекст; статья отвечает на более узкий вопрос; лекция и обсуждение дают возможность сверить понимание с другими. Форматы могут дополнять друг друга, но каждый пункт плана должен быть связан с исходной задачей.",
        "Перед началом полезно посмотреть на автора, дату и источник материала. Если план включает применение новых сведений в профессиональной работе, решение о таком применении относится к профильным правилам учреждения и компетенции специалиста.",
        "Одна и та же тема может быть раскрыта в учебном курсе, профессиональной статье или первичном исследовании. Список для чтения стоит собирать от общего контекста к более узкому вопросу, каждый раз сверяя, отвечает ли источник поставленной задаче.",
      ] },
      { heading: "Сохранить результат и пересмотреть план", paragraphs: [
        "После каждого этапа достаточно зафиксировать главное: какой вопрос прояснился, что осталось неясным и где искать следующий источник. Такой конспект остаётся компактным и помогает не собирать одну и ту же подборку заново.",
        "В конце выбранного периода план можно обновить: убрать утратившие актуальность пункты, добавить новый вопрос или передать материал коллегам для обсуждения. Обучение становится устойчивой практикой, когда его результат виден в работе и не измеряется количеством открытых вкладок.",
        "К следующему циклу достаточно перенести только те вопросы, которые по-прежнему важны. Завершённые темы лучше закрыть коротким итогом и сохранить вместе с источниками, чтобы к ним можно было вернуться без повторного поиска.",
      ] },
    ],
    gallery: [media.studentsLecture, media.libraryBooks, media.editorialNotebook],
    videoPoster: media.professorLecture,
    quote: { text: "Хороший план обучения начинается с вопроса, на который читатель действительно хочет ответить.", attribution: "Редакционная формулировка для демонстрационного материала" },
    table: {
      caption: "Пример структуры индивидуального плана",
      headers: ["Шаг", "Вопрос", "Результат"],
      rows: [["Фокус", "Что хочу понять?", "Одна тема"], ["Формат", "Как удобнее изучить?", "Подходящий источник"], ["Итог", "Что изменилось?", "Короткая заметка"], ["Продолжение", "Что ещё проверить?", "Следующий шаг"]],
    },
    modules: [
      { type: "summary", heading: "План обучения в четырёх шагах", items: ["Назвать конкретный вопрос.", "Подобрать надёжный формат и источник.", "Сохранить ключевые выводы и вопросы.", "Пересмотреть план после завершения этапа."] },
      { type: "audio", heading: "Аудиоверсия введения", caption: "Демо-озвучивание синтезируется браузером.", transcript: "Начните учебный план с конкретного вопроса. Выберите ограниченный объём материала, заранее определите ожидаемый результат и после чтения запишите, какие вопросы остались." },
      { type: "table", ...{ caption: "Пример структуры индивидуального плана", headers: ["Шаг", "Вопрос", "Результат"], rows: [["Фокус", "Что хочу понять?", "Одна тема"], ["Формат", "Как удобнее изучить?", "Подходящий источник"], ["Итог", "Что изменилось?", "Короткая заметка"], ["Продолжение", "Что ещё проверить?", "Следующий шаг"]] } },
    ],
    isDemo: true,
  },
  "professional-reading-room": {
    publicationSlug: "professional-reading-room",
    dek: "Как превратить библиотеку, журнал и обмен заметками в удобную среду для профессионального чтения.",
    intro: [
      "В профессиональной среде чтение редко заканчивается последней страницей. Важны и условия, в которых человек находит материал, и способ вернуться к нему позже, и возможность обсудить прочитанное с коллегами.",
      "Этот демонстрационный материал описывает читательские практики и организацию информации. Он не приписывает конкретным учреждениям несуществующие программы и не заменяет профильные источники.",
    ],
    sections: [
      { heading: "Сделать материалы доступными", paragraphs: [
        "Удобная читательская среда начинается с понятной полки: бумажные и электронные издания расположены по ясным темам, а новые поступления заметны без отдельного поиска. В цифровом каталоге этому помогают единые названия, авторство, дата и короткое описание содержания.",
        "Ссылки на первоисточники важно сохранять рядом с заметками. Это позволяет быстро проверить цитату, открыть актуальную версию документа или увидеть, в каком контексте обсуждалась тема.",
        "При формировании подборки стоит различать первичный текст, редакционный обзор и комментарий. Читатель тогда понимает, к какому типу источника он обращается и какую задачу тот помогает решить.",
        "Каталог не должен скрывать ограничения доступа. Если для полного текста нужна подписка или регистрация на сайте издателя, это лучше сообщить до перехода, сохранив открытые библиографические сведения.",
      ] },
      { heading: "Собирать заметки, которыми можно поделиться", paragraphs: [
        "Заметка не обязана пересказывать весь текст. Достаточно зафиксировать вопрос, несколько ключевых мыслей и собственные комментарии отдельно от авторских формулировок. Тогда спустя время легче восстановить контекст.",
        "Если подборка предназначена для команды, к ней полезно добавить цель чтения, предполагаемую аудиторию и дату обновления. Эти поля помогают отличить рабочую коллекцию от бессрочного списка ссылок.",
        "К общей заметке можно приложить несколько вопросов для обсуждения, но не следует сливать их с авторскими выводами. Отдельные поля для цитаты и комментария сохраняют границу между источником и читательской интерпретацией.",
      ], subsections: [{ heading: "Разговор после чтения", paragraphs: [
        "Обсуждение становится предметным, если участники заранее знают, какой вопрос рассматривают. Можно сравнить подходы к одной теме, отметить разногласия и записать, что требует отдельной проверки.",
        "Короткий итог встречи — не протокол и не рекомендация к действию. Это указатель на темы, к которым группа может вернуться, и на материалы, необходимые для следующего разговора.",
      ] }] },
      { heading: "Поддерживать каталог в порядке", paragraphs: [
        "Тематические метки ускоряют поиск, когда они короткие, последовательные и не дублируют друг друга. Для каждой подборки стоит определить ответственного редактора и простой способ сообщить об устаревшей ссылке.",
        "В цифровой платформе эту задачу решают разделы, теги и связанные материалы. В печатном каталоге ту же роль выполняют оглавление, предметный указатель и регулярная редактура списка.",
        "Если подборка устарела, её можно обновить или снять с выдачи, сохранив дату последней проверки. Так читатель видит не только содержание полки, но и то, когда редакция в последний раз сверяла её ссылки.",
      ] },
    ],
    gallery: [media.libraryRoom, media.libraryBooks, media.editorialNotebook],
    videoPoster: media.libraryRoom,
    quote: { text: "Каталог полезен тогда, когда от названия темы можно быстро перейти к первоисточнику.", attribution: "Редакционная формулировка для демонстрационного материала" },
    table: {
      caption: "Метаданные читательской подборки",
      headers: ["Поле", "Зачем оно нужно", "Пример"],
      rows: [["Тема", "Помогает найти материалы", "Профессиональное чтение"], ["Источник", "Даёт доступ к оригиналу", "Ссылка на публикацию"], ["Дата", "Показывает актуальность", "Дата просмотра"], ["Комментарий", "Фиксирует контекст", "Вопрос для обсуждения"]],
    },
    modules: [
      { type: "gallery", heading: "Пространство для чтения", images: [media.libraryRoom, media.libraryBooks, media.editorialNotebook] },
      { type: "quote", text: "Каталог полезен тогда, когда от названия темы можно быстро перейти к первоисточнику.", attribution: "Редакционная формулировка для демонстрационного материала" },
      { type: "link-list", heading: "Материалы платформы", items: [{ label: "Направления", href: "/topics", description: "Просмотр рубрик и тематических меток." }, { label: "Все статьи", href: "/articles", description: "Длинные редакционные материалы." }, { label: "Архив выпусков", href: "/newspaper/archive", description: "Номера газеты и ссылки на издателя." }] },
    ],
    isDemo: true,
  },
  "laboratory-communication": {
    publicationSlug: "laboratory-communication",
    dek: "Редакционный разбор того, как объяснять лабораторную работу: обозначить задачу, описать метод и не отделять результат от ограничений.",
    intro: [
      "Лабораторный материал требует точности языка и последовательности. Читателю важно понять, какую задачу решает команда, как устроена работа и какие сведения ещё нельзя считать выводом.",
      "Здесь показана структура объяснительного текста, а не описание конкретной лаборатории, прибора или исследования. Любые фактические данные должны поступить из проверяемого первоисточника.",
    ],
    sections: [
      { heading: "Назвать задачу и контекст", paragraphs: [
        "В начале стоит дать рабочее название задачи и объяснить, почему её рассматривают. Текст не должен заранее обещать практический эффект или переносить результат одного проекта на другую ситуацию.",
        "Если в материале есть специальная терминология, её можно объяснить при первом упоминании. Короткое пояснение помогает неспециалисту следить за логикой, не упрощая сам предмет обсуждения.",
        "Контекст включает предмет работы, её цель и точку, на которой заканчивается описание. Не нужно заполнять вводную историческими отступлениями, если они не помогают понять дальнейшие шаги.",
        "Заголовок и лид должны совпадать с масштабом материала. Если публикация описывает только устройство лабораторной работы, в них не следует обещать обзор всей отрасли или готовый вывод для клинической практики.",
      ] },
      { heading: "Показать ход работы", paragraphs: [
        "Методический раздел описывает последовательность действий и условия, необходимые для понимания результата. Он не превращается в инструкцию к работе с оборудованием, если публикация не предназначена для этой задачи и не прошла отдельную проверку.",
        "Подписи к фотографиям и схемам должны сообщать, что именно изображено. Если снимок иллюстративный, это нужно обозначить; нельзя выдавать его за документальное изображение конкретного эксперимента.",
        "Описание метода стоит разбить на последовательные этапы, если это улучшает понимание. Для каждого этапа нужно решить, какой термин необходимо пояснить, а какую техническую подробность лучше оставить в первоисточнике.",
      ], subsections: [{ heading: "Разделять наблюдение и интерпретацию", paragraphs: [
        "В описании полезно отдельно назвать, что было зарегистрировано, и как авторы интерпретируют эти наблюдения. Такое разделение помогает не смешивать данные, предположение и редакционный комментарий.",
        "Цифры и обозначения переносятся только вместе с единицами измерения и контекстом, указанными источником. Редактор не должен дополнять недостающие значения догадкой или выводить их из иллюстрации.",
      ] }] },
      { heading: "Обозначить ограничения", paragraphs: [
        "У любого исследования есть рамки, которые влияют на то, какие выводы можно обсуждать. Редакционный текст должен сохранить их рядом с результатом, а не прятать в короткой сноске в конце.",
        "Перед публикацией проверяются версия источника, названия организаций, подписи, согласия на использование изображений и терминология. Если ключевой фрагмент не подтверждён, его следует убрать до получения необходимых сведений.",
        "Финальная читательская проверка задаёт простой вопрос: может ли человек отличить наблюдение от интерпретации и понять, где найти подтверждение каждого фактического тезиса. Если нет, тексту нужна дополнительная редактура.",
      ] },
    ],
    gallery: [media.cdcPipette, media.microscope, media.researcherLab],
    videoPoster: media.researcherLab,
    quote: { text: "У лабораторной истории есть три части: вопрос, способ работы и границы интерпретации.", attribution: "Редакционная формулировка для демонстрационного материала" },
    table: {
      caption: "Что нужно проверить в лабораторном материале",
      headers: ["Часть", "Редакционный вопрос", "Подтверждение"],
      rows: [["Задача", "Какой вопрос рассматривают?", "Первичный материал"], ["Метод", "Какие условия важны для контекста?", "Описание авторов"], ["Наблюдение", "Что именно было зафиксировано?", "Источник данных"], ["Ограничения", "Где заканчивается вывод?", "Авторы и редактор"]],
    },
    modules: [
      { type: "image", image: media.cdcPipette, caption: "Иллюстративная фотография лабораторной работы; снимок не связан с описанным в тексте исследованием." },
      { type: "video", heading: "Видео для проверки редакционного формата", src: "/assets/media/editorial-demo.mp4", poster: media.researcherLab, caption: "Локальная демонстрационная заставка с субтитрами." },
      { type: "table", caption: "Что нужно проверить в лабораторном материале", headers: ["Часть", "Редакционный вопрос", "Подтверждение"], rows: [["Задача", "Какой вопрос рассматривают?", "Первичный материал"], ["Метод", "Какие условия важны для контекста?", "Описание авторов"], ["Наблюдение", "Что именно было зафиксировано?", "Источник данных"], ["Ограничения", "Где заканчивается вывод?", "Авторы и редактор"]] },
      { type: "callout", heading: "Перед публикацией", paragraphs: ["Требуются первоисточники, точные подписи и подтверждённые права на изображения."] },
    ],
    isDemo: true,
  },
  "professional-literature": {
    publicationSlug: "professional-literature",
    dek: "Культура чтения складывается из трёх привычек: замечать источник, сохранять контекст и возвращаться к вопросам, которые он оставляет.",
    intro: [
      "Профессиональная литература помогает следить за языком и повесткой специальности, но сама по себе коллекция ссылок ещё не становится рабочим знанием. Нужны понятные критерии отбора и аккуратный способ сохранять прочитанное.",
      "Эта статья — демонстрационный редакционный материал о работе с источниками. В ней нет оценки конкретных медицинских исследований или рекомендаций к клиническому применению.",
    ],
    sections: [
      { heading: "Сначала определить задачу чтения", paragraphs: [
        "Начать можно с вопроса, для которого ищется материал. Один запрос требует общего введения, другой — обзора мнений, третий — проверки конкретного первоисточника. Чем точнее сформулирована задача, тем легче остановиться на подходящей глубине поиска.",
        "Полезно обозначить временные рамки и аудиторию будущей подборки. Личный список для чтения, рабочая библиотека команды и публичная тематическая страница требуют разной полноты описаний.",
        "При просмотре результата важно различать публикацию, редакционный пересказ и обсуждение. У каждого типа источника своя функция; заголовок поисковой выдачи не заменяет знакомство с содержанием.",
        "Если материал ссылается на более раннюю работу, стоит пройти по ссылке и проверить оригинал. Такая проверка помогает увидеть контекст цитаты и не строить пересказ только на чужом кратком изложении.",
      ] },
      { heading: "Сохранять контекст вместе с заметкой", paragraphs: [
        "В карточке прочитанного материала пригодятся название, авторство, дата, ссылка и короткая формулировка вопроса. Эти сведения дают возможность найти оригинал даже после смены каталога или устройства.",
        "К собственным выводам лучше добавить отметку, что это комментарий читателя. Цитату, пересказ и оценку автора заметки можно визуально разделить, чтобы не приписать источнику чужую формулировку.",
        "Не каждая находка должна попасть в общую подборку. Если источник не отвечает исходному вопросу или его нельзя проверить, достаточно оставить его в личных заметках либо отказаться от него.",
        "Подборка должна обновляться. Дата последней проверки, отметка о доступности и ссылка на актуальную версию снижают риск пользоваться ссылкой, которая уже ведёт на другой материал.",
      ] },
      { heading: "Обсуждать прочитанное без потери авторства", paragraphs: [
        "Разговор о материале становится яснее, если группа заранее знает его тему и задачу встречи. Участники могут сравнить аргументацию, уточнить терминологию и сформулировать вопросы, на которые ещё не найден ответ.",
        "Краткое резюме после обсуждения помогает сохранить общий контекст. В нём стоит отдельно перечислить тезисы источника и вопросы команды, не смешивая их в один безличный вывод.",
        "Если заметка превращается в публичный текст, авторство и ссылки нужно перепроверить. Обмен знаниями не отменяет уважения к исходной публикации и не даёт права воспроизводить её целиком.",
        "В результате чтение становится не отчётом о количестве изученных материалов, а способом поддержать профессиональный диалог. Ценность подборки определяется тем, насколько легко читателю понять её границы и продолжить поиск.",
      ] },
    ],
    gallery: [media.libraryBooks, media.libraryRoom, media.editorialNotebook],
    videoPoster: media.libraryRoom,
    quote: { text: "Хорошая подборка ведёт к оригиналу и сохраняет вопрос, ради которого этот источник был найден.", attribution: "Редакционная формулировка для демонстрационного материала" },
    table: {
      caption: "Карточка источника для личной или командной подборки",
      headers: ["Поле", "Что записать", "Зачем"],
      rows: [["Библиография", "Автор, название и дата", "Найти первоисточник"], ["Ссылка", "Проверяемый адрес", "Открыть оригинал"], ["Задача", "Вопрос для чтения", "Сохранить контекст"], ["Заметка", "Цитата и комментарий отдельно", "Не смешивать голоса"]],
    },
    modules: [
      { type: "summary", heading: "Пять опор читательской культуры", items: ["Формулировать задачу чтения.", "Проверять первоисточник и дату.", "Сохранять библиографический контекст.", "Разделять цитату, пересказ и мнение.", "Обновлять тематические подборки."] },
      { type: "gallery", heading: "Рабочая читательская среда", images: [media.libraryBooks, media.libraryRoom, media.editorialNotebook] },
      { type: "table", caption: "Карточка источника для подборки", headers: ["Поле", "Что записать", "Зачем"], rows: [["Библиография", "Автор, название и дата", "Найти первоисточник"], ["Ссылка", "Проверяемый адрес", "Открыть оригинал"], ["Задача", "Вопрос для чтения", "Сохранить контекст"], ["Заметка", "Цитата и комментарий отдельно", "Не смешивать голоса"]] },
    ],
    isDemo: true,
  },
  "conference-notes": {
    publicationSlug: "conference-notes",
    dek: "Практичная структура заметок до, во время и после профессионального события — без подмены первичных выступлений пересказом.",
    intro: [
      "Заметки к профессиональному событию помогают подготовиться к разговору, удержать его контекст и после встречи найти нужную тему. Для этого не требуется записывать всё подряд: полезнее заранее определить, на какие вопросы хочется получить ответ.",
      "Материал демонстрирует редакционный формат подготовки к событию. Название, программа, участники и выводы конкретной конференции здесь не придуманы.",
    ],
    sections: [
      { heading: "Подготовить ориентиры до начала", paragraphs: [
        "До события можно просмотреть подтверждённую программу и отметить темы, которые относятся к рабочему запросу. В списке полезно сохранить ссылку на организатора и дату, когда программа была проверена.",
        "Ожидаемый результат стоит сформулировать как вопрос, а не как вывод, который нужно подтвердить. Это оставляет место для новых сведений и снижает риск слушать только знакомые аргументы.",
        "Если планируется редакционный материал, заранее следует определить его аудиторию, формат и правила цитирования. Эти решения помогают понять, какие сведения нужно будет перепроверить после выступления.",
        "Для каждой встречи достаточно выделить несколько тем. Слишком длинный перечень ориентиров трудно использовать, поэтому приоритеты можно сгруппировать по сессиям или вопросам.",
      ] },
      { heading: "Записывать тезисы и источник раздельно", paragraphs: [
        "Во время выступления удобно кратко фиксировать тему, формулировки спикера и собственные вопросы в разных полях. Так авторская мысль не смешивается с заметкой слушателя.",
        "Для цитаты нужны точные слова, имя выступающего, название сессии и проверяемый способ подтвердить формулировку. Если запись или стенограмма недоступна, цитату лучше не восстанавливать по памяти как дословную.",
        "Фотографии слайдов требуют подписи и контекста: название доклада, последовательность и право на публикацию. Сам снимок не заменяет ссылку на материалы организатора.",
        "Неясные фрагменты стоит пометить вопросом для последующей проверки. Это честнее, чем превращать незавершённую заметку в уверенное утверждение.",
      ] },
      { heading: "После встречи проверить и собрать материал", paragraphs: [
        "После завершения события заметки можно сгруппировать по теме, добавить официальные ссылки и перепроверить имена, названия и даты. Пока память свежа, проще отделить точную цитату от краткого пересказа.",
        "Будущая публикация должна передавать контекст выступления и позицию автора, если она подтверждена. Участие в одном событии не означает согласия с каждым тезисом, прозвучавшим на площадке.",
        "Редакторская вычитка проверяет последовательность, точность ссылок и подписи к визуальным материалам. В итоговом тексте остаются только сведения, которые автор может подтвердить.",
        "Наконец, заметку можно превратить в компактную подборку: что было в программе, какие вопросы прозвучали и где найти продолжение темы. Такой формат помогает читателям, которые не присутствовали на встрече, перейти к первичным материалам.",
      ] },
    ],
    gallery: [media.professorLecture, media.editorialNotebook, media.studentsLecture],
    videoPoster: media.professorLecture,
    quote: { text: "Заметка помогает продолжить разговор, если рядом с тезисом сохранён его источник.", attribution: "Редакционная формулировка для демонстрационного материала" },
    table: {
      caption: "Поля заметки к профессиональному событию",
      headers: ["Этап", "Что сохранить", "Проверка"],
      rows: [["До встречи", "Вопрос и ссылка на программу", "Актуальность программы"], ["Во время", "Тезис и источник", "Имя и сессия"], ["После", "Краткий пересказ и вопросы", "Цитаты и контекст"], ["Публикация", "Подписи и ссылки", "Финальная вычитка"]],
    },
    modules: [
      { type: "steps", heading: "Работа с заметкой", items: [{ heading: "До", body: "Сформулировать вопрос и открыть программу." }, { heading: "Во время", body: "Фиксировать тезис, автора и собственный комментарий раздельно." }, { heading: "После", body: "Проверить цитаты, ссылки, имена и подписи." }] },
      { type: "audio", heading: "Краткое аудио-напоминание", caption: "Синтезированная демонстрационная озвучка.", transcript: "До начала определите вопрос. Во время события отделяйте тезисы выступающего от собственных заметок. После встречи проверьте цитаты и источники." },
      { type: "table", caption: "Поля заметки к профессиональному событию", headers: ["Этап", "Что сохранить", "Проверка"], rows: [["До встречи", "Вопрос и ссылка на программу", "Актуальность программы"], ["Во время", "Тезис и источник", "Имя и сессия"], ["После", "Краткий пересказ и вопросы", "Цитаты и контекст"], ["Публикация", "Подписи и ссылки", "Финальная вычитка"]] },
    ],
    isDemo: true,
  },
};

function createGeneratedLongRead(item: Publication): LongReadPage {
  const image = item.image ?? media.editorialNotebook;
  const secondaryImage = item.image?.id === media.libraryBooks.id ? media.editorialNotebook : media.libraryBooks;
  const thirdImage = item.image?.id === media.microscope.id ? media.professorLecture : media.microscope;
  const defaultTable = {
    caption: "Этапы подготовки демонстрационного материала",
    headers: ["Часть", "Редакционная задача", "Состояние макета"],
    rows: [["Тема", "Назвать предмет и границы", "Пример"], ["Источники", "Подготовить ссылки для проверки", "Не приложены"], ["Текст", "Собрать разделы и подписи", "Демо-контент"], ["Выпуск", "Провести редакционную проверку", "Не выполнено"]],
  };
  const modules: EditorialModule[] = item.slug === "continuing-education" ? [
    { type: "audio", heading: "Короткая аудиоверсия", caption: "Демо-озвучивание вводного фрагмента.", transcript: `Это демонстрационный аудиофрагмент к материалу «${item.title}». Озвучивание показывает альтернативный способ познакомиться со структурой публикации.` },
    { type: "quote", text: "Удобный материал начинается с ясного вопроса и аккуратно обозначенных границ.", attribution: "Демонстрационная цитата; не принадлежит реальному человеку" },
    { type: "stats", heading: "Состав страницы", values: [{ value: "5", label: "разделов" }, { value: "1", label: "аудиофрагмент" }, { value: "0", label: "проверенных медицинских данных" }], note: "Подсчитаны элементы этого демонстрационного макета." },
  ] : item.slug === "professional-reading-room" || item.slug === "professional-literature" ? [
    { type: "gallery", heading: "Читательская среда", images: [image, secondaryImage, media.libraryRoom] },
    { type: "quote", text: "Иллюстрация и цитата дополняют текст, когда их происхождение и роль понятны читателю.", attribution: "Демонстрационная цитата; не принадлежит реальному человеку" },
    { type: "table", ...defaultTable },
  ] : item.slug === "laboratory-communication" || item.slug === "cleanroom-workflow" || item.slug === "laboratory-instruments" ? [
    { type: "video", heading: "Видеозаставка к материалу", src: "/assets/media/editorial-demo.mp4", poster: image, caption: "Локальный демо-ролик для проверки видеоплеера и субтитров." },
    { type: "table", ...defaultTable },
    { type: "callout", heading: "Редакционное ограничение", paragraphs: ["В макете нет описания конкретного оборудования, методики или результата. Такие сведения требуют первичных источников и проверки специалистом."] },
  ] : item.slug === "conference-notes" ? [
    { type: "audio", heading: "Аудиоверсия фрагмента", caption: "Демо-озвучивание синтезируется на устройстве читателя.", transcript: `Этот аудиофрагмент относится к демонстрационному материалу «${item.title}». Он показывает расположение управления и текста для чтения.` },
    { type: "quote", text: "Хорошая заметка отделяет тему обсуждения от подтверждённого вывода.", attribution: "Демонстрационная цитата; не принадлежит реальному человеку" },
    { type: "table", ...defaultTable },
  ] : [
    { type: "gallery", heading: "Иллюстрации материала", images: [image, secondaryImage, thirdImage] },
    { type: "quote", text: "Подпись к изображению должна сообщать только то, что редакция может подтвердить.", attribution: "Демонстрационная цитата; не принадлежит реальному человеку" },
    { type: "table", ...defaultTable },
  ];

  const title = `«${item.title}»`;
  return {
    publicationSlug: item.slug,
    dek: `Развёрнутый демонстрационный материал о том, как редакция может раскрыть тему «${item.title}», обозначить источники и собрать понятную композицию для профессионального чтения.`,
    intro: [
      `Этот макет показывает длинный формат для темы «${item.title}». Он не описывает конкретное событие, исследование или клиническую практику и не содержит медицинских рекомендаций.`,
      "Все примеры и формулировки подготовлены для проверки интерфейса. Перед публикацией материал необходимо заменить текстом, прошедшим предметную и редакционную проверку.",
    ],
    sections: [
      { heading: "Предмет и границы материала", paragraphs: [
        `Заголовок ${title} обозначает тему демонстрационной публикации, а не утверждает, что за ним стоит конкретный случай или подтверждённый результат. Читателю важно сразу видеть, какой вопрос рассматривает текст и какие сведения в нём отсутствуют.`,
        `Лид кратко объясняет замысел материала и помогает решить, стоит ли читать его целиком. В рабочей редакционной версии именно здесь называют контекст и границы обзора, а не добавляют выводы, которых нет в первичных источниках.`,
        "При подготовке реального текста автор и редактор уточняют аудиторию, формат и объём. Для новости, интервью, объяснительного материала и аналитического обзора нужны разные композиции, поэтому этот макет не задаёт универсальный шаблон для всех публикаций.",
      ] },
      { heading: "Источники и проверяемые сведения", paragraphs: [
        "Фактические положения должны сопровождаться источниками, которые читатель может найти и открыть. Для каждого важного утверждения проверяются авторство, название, дата публикации и соответствие цитируемого фрагмента оригиналу.",
        "Ссылки на пересказы не заменяют первичные документы, когда текст зависит от точных формулировок или версии материала. Если источник недоступен, это ограничение нужно сообщить, а непроверенную деталь убрать или оставить за пределами публикации.",
        "В демонстрационной версии не указаны научные работы, нормативные акты, статистические данные или медицинские факты. Такие сведения не создаются для заполнения макета: их можно добавить только после проверки первоисточника и согласования редакцией.",
      ] },
      { heading: "Композиция длинного чтения", paragraphs: [
        "Основной текст строится последовательными смысловыми частями. Заголовок раздела отвечает за ориентацию, первый абзац вводит тему, следующие абзацы развивают её и подводят к следующему шагу чтения.",
        "Подзаголовки следует писать по содержанию, а не по формальному уровню важности. Короткий лид, подписи к фотографиям и выделенные цитаты не заменяют связного объяснения: между ними остаются полноценные абзацы с контекстом.",
        "На странице сохранены единые параметры текста: основной наборный текст использует шрифт с засечками, межстрочный интервал и ширину колонки для долгого чтения. Заголовки и служебные подписи остаются частью общей типографической шкалы проекта.",
      ], subsections: [{ heading: "Что помогает читателю", paragraphs: [
        "Понятная последовательность, короткие абзацы и подписи с источниками упрощают навигацию по сложной теме. Повторяющиеся элементы оформляются одинаково, чтобы человек мог быстро отличить основной текст от редакционной пометки.",
        "В реальном материале также полезны ссылки на первоисточники и связанные публикации. Здесь связанные разделы ведут по рабочим маршрутам макета, но не заменяют редакционного библиографического списка.",
      ] }] },
      { heading: "Фотографии, звук и движение", paragraphs: [
        "Изображения в этой записи взяты из фотоматериалов с указанными авторами и лицензией. Каждой фотографии нужны альтернативное описание, подпись, проверенный источник и ясная связь с темой текста.",
        "Аудио и видео могут дать дополнительный формат восприятия, но должны иметь понятное управление, текстовое сопровождение и доступную альтернативу. Видеовставка в макете — локальная редакционная заставка, а аудиоверсия синтезируется браузером.",
        "Эти демонстрационные медиа не содержат записи реального мероприятия и не подтверждают фактические утверждения. Перед публикацией нужно заменить их на материалы, для которых получены права и редакционные подписи.",
      ] },
      { heading: "Проверка перед выпуском", paragraphs: [
        "Финальная проверка охватывает весь путь от заголовка до последней подписи. Редактор сверяет текст с источниками, просматривает ссылки и метаданные, проверяет читаемость на мобильном экране и подтверждает право на каждое медиа.",
        "Затем оцениваются точность формулировок, единый стиль терминов, доступность ссылок и корректность даты. Если важный элемент ещё не подтверждён, его статус отмечается прямо, а не маскируется уверенной формулировкой.",
        "На этом этапе макет заканчивается. Он демонстрирует композицию публикации, но не является готовым журналистским материалом; сведения о событиях, авторах и медицинской практике должны поступить от редакции и пройти отдельную проверку.",
      ] },
    ],
    gallery: [image, secondaryImage, thirdImage],
    videoPoster: image,
    quote: { text: "Подпись к изображению должна сообщать только то, что редакция может подтвердить.", attribution: "Демонстрационная цитата; не принадлежит реальному человеку" },
    table: defaultTable,
    modules,
    isDemo: true,
  };
}

const toSearchResult = (item: Publication): SearchResult => ({
  id: item.id,
  title: item.title,
  href:
    item.kind === "technology"
      ? `/technologies/${item.slug}`
      : item.kind === "article"
        ? `/articles/${item.slug}`
        : `/news/${item.slug}`,
  group:
    item.kind === "technology"
      ? "Новые технологии"
      : item.kind === "article"
        ? "Статьи"
        : "Новости",
  description: item.lead ?? "Демонстрационный материал.",
  publishedAt: item.publishedAt,
  author: item.authors.map((author) => author.name).join(", "),
});

const normalize = (value: string) => value.toLocaleLowerCase("ru-RU").replaceAll("ё", "е").trim();

export function getHomeData(): HomeData {
  return homeData;
}

export function getAllPublications(): Publication[] {
  return allPublications;
}

export function getEditorialTopics(): EditorialTopic[] {
  return [...primaryTopicSlugs].map((slug) => ({
    slug,
    name: topicNames[slug],
    description: topicDescriptions[slug],
    count: allPublications.filter((item) => item.category?.slug === slug).length,
  }));
}

export function getCategoryHref(slug: string): string {
  return allPublications.some((item) => item.category?.slug === slug)
    ? `/topics/${encodeURIComponent(slug)}`
    : `/news?category=${encodeURIComponent(slug)}`;
}

export function getEditorialTags(): EditorialTag[] {
  const tags = new Map<string, EditorialTag>();
  for (const item of allPublications) {
    for (const name of item.tags) {
      const key = normalizedTopicText(name);
      if (!key || primaryTopicSlugs.has(key.replaceAll(" ", "-"))) continue;
      const existing = tags.get(key);
      tags.set(key, { name: existing?.name ?? name, count: (existing?.count ?? 0) + 1 });
    }
  }
  return [...tags.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ru-RU")).slice(0, 18);
}

export function getPublicationsByTopic(slug: string): Publication[] {
  return allPublications.filter((item) => item.category?.slug === slug);
}

export function getPublicationsByTag(tag: string): Publication[] {
  return allPublications.filter((item) => item.tags.some((name) => normalizedTopicText(name) === normalizedTopicText(tag)));
}

export function getIssues(): Issue[] {
  return newspaperIssues;
}

export function getIssueBySlug(slug: string): Issue | undefined {
  return newspaperIssues.find((issue) => issue.slug === slug);
}

export function getPublicationsByKind(kind: Publication["kind"]): Publication[] {
  return allPublications.filter((item) => item.kind === kind);
}

export function getPublicationBySlug(slug: string): Publication | undefined {
  return allPublications.find((item) => item.slug === slug);
}

export function getInformationPage(slug: string): InformationPage | undefined {
  return informationPages[slug];
}

export function getLongReadBySlug(slug: string): LongReadPage | undefined {
  const curated = longReadPages[slug] ?? articleLongReads[slug];
  if (curated) return curated;
  const publication = getPublicationBySlug(slug);
  return publication ? createGeneratedLongRead(publication) : undefined;
}

export function getNewsCollection(collection?: string, category?: string, tag?: string): Publication[] {
  const collectionItems =
    collection === "editors-picks"
      ? editorPicks
      : collection === "trending"
        ? trends
        : getPublicationsByKind("news");
  return collectionItems.filter((item) => {
    if (category && item.category?.slug !== category) return false;
    if (tag && !item.tags.some((itemTag) => normalizedTopicText(itemTag) === normalizedTopicText(tag))) return false;
    return true;
  });
}

export function getDocumentBySlug(slug: string): LibraryDocument | undefined {
  return legalDocs.find((document) => document.slug === slug);
}

export function getDocuments(): LibraryDocument[] {
  return legalDocs;
}

export function findSearchGroups(query: string): SearchGroup[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  const publicationResults = allPublications
    .filter((item) => {
      const searchable = normalize(
        [item.title, item.lead, item.category?.name, ...item.tags, ...item.authors.map((author) => author.name)]
          .filter(Boolean)
          .join(" "),
      );
      return searchable.includes(normalizedQuery);
    })
    .map(toSearchResult);

  const documentResults = legalDocs
    .filter((document) =>
      normalize([document.title, document.description, document.source].join(" ")).includes(normalizedQuery),
    )
    .map<SearchResult>((document) => ({
      id: document.id,
      title: document.title,
      href: `/pravoteka/${document.slug}`,
      group: "Правотека",
      description: document.description,
    }));

  const groupNames: SearchResult["group"][] = ["Новости", "Статьи", "Правотека", "Новые технологии"];
  return groupNames.map((name) => ({
    name,
    results: [...publicationResults, ...documentResults].filter((result) => result.group === name),
  }));
}

export const SITE_NAVIGATION = [
  { label: "Газета", href: "/newspaper" },
  { label: "Подписка", href: "/subscription" },
  { label: "Архив новостей", href: "/news" },
  { label: "Направления", href: "/topics" },
  { label: "Статьи", href: "/articles" },
  { label: "Правотека", href: "/pravoteka" },
  { label: "Конкурсы", href: "/contests" },
  { label: "Наши авторы", href: "/authors" },
  { label: "Контакты", href: "/contacts" },
] as const;

export const FOOTER_LINK_GROUPS = [
  {
    title: "Разделы",
    links: [
      { label: "Новости", href: "/news" },
      { label: "Направления", href: "/topics" },
      { label: "Статьи", href: "/articles" },
      { label: "Правотека", href: "/pravoteka" },
      { label: "Новые технологии", href: "/technologies" },
    ],
  },
  {
    title: "Издание",
    links: [
      { label: "О газете", href: "/newspaper#about" },
      { label: "Архив номеров", href: "/newspaper/archive" },
      { label: "Подписка", href: "/subscription" },
      { label: "Клинические рекомендации", href: "/clinical-guidelines" },
      { label: "Мультимедиа", href: "/multimedia" },
    ],
  },
  {
    title: "Информация",
    links: [
      { label: "Конкурсы", href: "/contests" },
      { label: "Авторы", href: "/authors" },
      { label: "Пример информационной страницы", href: "/information-page-example" },
      { label: "Карта сайта", href: "/sitemap" },
      { label: "Обратная связь", href: "/contacts#feedback" },
    ],
  },
  {
    title: "Правовые документы",
    links: [
      { label: "Политика конфиденциальности", href: "/legal/privacy" },
      { label: "Пользовательское соглашение", href: "/legal/terms" },
    ],
  },
] as const;
