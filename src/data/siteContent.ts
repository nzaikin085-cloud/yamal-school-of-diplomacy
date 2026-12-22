export const DEADLINE_ISO = '2027-01-31T19:00:00Z';
export const DEADLINE_MS = Date.parse(DEADLINE_ISO);

export const OFFICIAL_URLS = {
  telegram: 'https://t.me/diplomacy_gbk',
  vk: 'https://vk.com/dipclub_gbk',
  ifcYamal: 'https://vk.com/ifcyanao',
} as const;

export const STATIC_ICS_PATH = './assets/yamal-diplomacy-2027-start.ics';

export const HEADER_NAV = [
  { href: '#about', label: 'О школе' },
  { href: '#route', label: 'Маршрут' },
  { href: '#who', label: 'Для кого' },
  { href: '#faq', label: 'Вопросы' },
] as const;

export const HEADER_COPY = {
  logoAlt: 'Ямальская школа дипломатии',
  logoAria: 'Ямальская школа дипломатии — наверх',
  ctaFull: 'Старт 01.02.2027',
  ctaShort: '01.02.2027',
  ctaExpired: 'Каналы набора',
  ctaExpiredShort: 'Каналы',
  menuOpenLabel: 'Открыть меню',
  menuCloseLabel: 'Закрыть меню',
  drawerTitle: 'Навигация',
} as const;

export const HERO_COPY = {
  verticalMotto: 'Общайся · Спорь · Придумывай',
  strips: [
    { text: 'Ямальская', tone: 'yellow' as const },
    { text: 'школа', tone: 'pink' as const },
    { text: 'дипломатии', tone: 'green' as const },
  ],
  lead: 'Разбирайся в мировой повестке, встречайся с людьми из разных стран и превращай свои идеи в реальные проекты.',
  tags: ['14–18 лет · ЯНАО', '4 дня в Губкинском', '80 участников'],
  primaryCta: 'Сохранить дату старта',
  primaryCtaExpired: 'Перейти к каналам',
  secondaryCta: 'Как попасть',
  stampEyebrow: 'Старт набора',
  stampDate: '01.02.2027',
  stampCaption: '00:00 · ЯНАО (UTC+5)',
  stampNote: 'Твоя идея имеет значение',
  stampEyebrowExpired: 'Набор открыт',
  stampCaptionExpired: 'Условия в сообществах',
} as const;

export const COUNTDOWN_COPY = {
  eyebrow: 'Запомни дату',
  day: '01',
  month: 'февраля',
  year: '2027',
  timezone: '00:00 по времени ЯНАО (UTC+5)',
  rightEyebrow: 'Скоро начинаем',
  heading: 'Твой следующий шаг — уже близко.',
  timerPrompt: 'До старта подачи заявок осталось:',
  timerAria: 'Обратный отсчёт до старта подачи заявок 1 февраля 2027 года',
  footNote:
    'Пока можно присмотреться. 1 февраля 2027 года откроется приём заявок и появятся условия отбора.',
  reducedMotionNote: 'Режим уменьшенного движения: показаны дни, часы и минуты.',
  expiredEyebrow: 'Набор стартовал',
  expiredHeading: 'Приём заявок открыт',
  expiredText:
    'Условия отбора и форма уже опубликованы в нашем Telegram-канале и группе ВКонтакте.',
  addToCalendar: 'Добавить в календарь',
  googleCalendar: 'Google Календарь',
  telegram: 'Telegram',
  vk: 'ВКонтакте',
  marqueeText: 'Скоро откроется приём заявок',
  marqueeTextExpired: 'Приём заявок открыт — проверь каналы',
} as const;

export const ABOUT_COPY = {
  index: '01',
  eyebrow: 'Зачем это всё',
  titleStart: 'Мир становится ближе, когда',
  titleHighlight: 'ты в диалоге',
  paragraphs: [
    'Ямальская школа дипломатии — образовательная и практико-ориентированная программа для молодёжи Ямало-Ненецкого автономного округа. Она помогает развивать навыки публичной дипломатии, межкультурного общения, переговоров и социального проектирования.',
    'Участники поработают в командах, познакомятся с иностранными студентами и экспертами в сфере международных отношений, а затем представят собственные инициативы. После очной школы проекты получат консультационную поддержку.',
  ],
  stats: [
    { value: '80', label: 'участников из ЯНАО', tone: 'yellow' as const },
    { value: '4', label: 'дня очного интенсива', tone: 'pink' as const },
    { value: '10+', label: 'проектных инициатив', tone: 'green' as const },
    { value: '14–18', label: 'лет — возраст участников', tone: 'purple' as const },
  ],
  problemPill: 'Почему это важно',
  problemTitleStart: 'Международный диалог можно развивать',
  problemTitleHighlight: 'и на Ямале',
  problemText:
    'Молодёжи малых и удалённых городов не всегда доступны профильные программы и живое общение с иностранцами. Школа создаёт такую площадку в Губкинском — без необходимости покидать регион.',
  surveyTitle: 'Опрос 94 активистов ЯНАО',
  surveyRows: [
    { percent: 53, label: 'не общались с иностранцами лично', tone: 'pink' as const },
    { percent: 67, label: 'не участвовали в международных проектах', tone: 'orange' as const },
    { percent: 77, label: 'хотели бы создавать собственные инициативы', tone: 'green' as const },
  ],
} as const;

export const ROUTE_COPY = {
  index: '02',
  eyebrow: 'Твой маршрут',
  titleStart: 'Четыре дня —',
  titleHighlight: 'новый опыт',
  intro:
    'От первого шага до собственной идеи. Не просто послушать — а попробовать, обсудить и создать.',
  steps: [
    {
      num: '01',
      tag: 'Старт',
      title: 'Отбор',
      text: 'Открытый конкурс для молодёжи из муниципалитетов ЯНАО. Планируется собрать более 100 заявок.',
      tone: 'orange' as const,
      icon: 'flag' as const,
    },
    {
      num: '02',
      tag: 'Встреча',
      title: 'Очная школа',
      text: 'Четырёхдневный интенсив в Губкинском: командные задания, переговоры и живой диалог с иностранными студентами.',
      tone: 'pink' as const,
      icon: 'users' as const,
    },
    {
      num: '03',
      tag: 'Идея',
      title: 'Своя идея',
      text: 'Разработаешь или доработаешь проект, представишь его и получишь обратную связь от экспертов.',
      tone: 'green' as const,
      icon: 'lightbulb' as const,
    },
    {
      num: '04',
      tag: 'Дальше',
      title: 'Продолжение',
      text: 'После школы участники получат консультационную поддержку для дальнейшей работы над инициативами.',
      tone: 'yellow' as const,
      icon: 'rocket' as const,
    },
  ],
} as const;

export const WHO_COPY = {
  index: '03',
  eyebrow: 'Твой вход в диалог',
  titleStart: 'Готов выйти за привычные',
  titleHighlight: 'рамки?',
  lead: 'Ждём 80 участников 14–18 лет из ЯНАО, которым интересно международное взаимодействие.',
  tags: ['Переговоры', 'Команда', 'Мировая повестка', 'Свои проекты'],
  cardTop: 'Это может быть твоим стартом',
  cardRange: '14–18',
  cardSub: 'лет · ЯНАО',
  cardText:
    'Не нужно знать всё заранее. Важны интерес, готовность работать в команде и желание пробовать.',
  quoteLeft: 'Не нужно быть экспертом',
  quoteCenter: 'Важно быть готовым включиться',
  quoteRight: 'и дать себе шанс',
} as const;

export type MiniAge = '14-15' | '16-18' | 'other';
export type MiniInterest = 'dialogue' | 'team' | 'project';
export type MiniExp = 'none' | 'school' | 'projects';

export const QUIZ_COPY = {
  index: '04',
  eyebrow: 'Мини-проверка',
  title: 'Подойдёт ли тебе школа?',
  subtitle:
    'Ответь на три коротких вопроса — сразу увидишь, как лучше подготовиться к старту.',
  stepLabels: [
    { num: '1', label: 'Сколько тебе лет?' },
    { num: '2', label: 'Что тебе ближе всего?' },
    { num: '3', label: 'Был ли уже опыт в проектах или дипломатии?' },
  ],
  ageOptions: [
    { value: '14-15' as MiniAge, label: '14–15 лет' },
    { value: '16-18' as MiniAge, label: '16–18 лет' },
    { value: 'other' as MiniAge, label: 'Другой возраст' },
  ],
  interestOptions: [
    { value: 'dialogue' as MiniInterest, label: 'Живое общение и переговоры' },
    { value: 'team' as MiniInterest, label: 'Командная работа и новые знакомства' },
    { value: 'project' as MiniInterest, label: 'Хочу запустить свой проект' },
  ],
  expOptions: [
    { value: 'none' as MiniExp, label: 'Пока нет, хочу попробовать' },
    { value: 'school' as MiniExp, label: 'Немного участвовал в школьных активностях' },
    { value: 'projects' as MiniExp, label: 'Уже делал свои проекты' },
  ],
  verdicts: {
    starter:
      'Отличный старт. Опыт не обязателен — на школе всё разбирают с нуля в команде, а эксперты помогут довести идею до проекта.',
    experienced:
      'Тебе точно будет интересно. Сможешь прокачать переговоры, пообщаться с иностранными студентами и усилить свой проект.',
    otherAge:
      'Основной набор — для ребят 14–18 лет из ЯНАО. Но ты всё равно можешь следить за проектами и новостями в наших сообществах.',
  },
  verdictBadge: {
    starter: 'Тебе подойдёт',
    experienced: 'Точное попадание',
    otherAge: 'Будем на связи',
  },
  hintIncomplete: 'Выбери вариант в каждом из трёх вопросов — и сразу получишь персональный ответ.',
  ctaTelegram: 'Подписаться в Telegram',
  ctaCalendar: 'Добавить 1 февраля в календарь',
  resetLabel: 'Сбросить ответы',
} as const;

export const FAQ_COPY = {
  eyebrow: 'Вопросы и ответы',
  title: 'Частые вопросы',
  subtitle: 'Собрали главное о старте, участии и формате школы.',
  items: [
    {
      question: 'Нужен ли опыт в дипломатии?',
      answer:
        'Нет. Школа как раз для того, чтобы попробовать себя в переговорах, работе в команде и создании проектов, даже если раньше ты этим не занимался.',
    },
    {
      question: 'Обязателен ли свободный английский?',
      answer:
        'Нет, свободный английский не требуется. Главное — интерес к общению, готовность слушать других и включаться в командные задания.',
    },
    {
      question: 'Где проходит и сколько длится?',
      answer:
        'Очная школа проходит в Губкинском и длится 4 дня. Программа рассчитана на участников из разных муниципалитетов ЯНАО.',
    },
    {
      question: 'Сколько стоит участие?',
      answer:
        'Проект создан при поддержке «Росмолодёжь.Гранты». Подробные условия участия и отбора организаторы опубликуют 1 февраля 2027 года.',
    },
    {
      question: 'Как и когда подать заявку?',
      answer:
        'Приём заявок откроется 1 февраля 2027 года в 00:00 по времени ЯНАО (UTC+5). Ссылка на форму и правила отбора появятся в наших сообществах.',
    },
    {
      question: 'Кто организует школу?',
      answer:
        'Проект развивает «Дипломатическое движение Ямала» при поддержке «Росмолодёжь.Гранты» и Международного клуба дружбы ЯНАО.',
    },
  ],
} as const;

export const FINALE_COPY = {
  eyebrow: 'Твой ход',
  titleStart: 'Встретимся',
  titleEnd: 'на школе',
  text: 'Сохрани дату и следи за новостями. 1 февраля 2027 года появятся условия отбора.',
  textExpired: 'Приём заявок уже открыт. Переходи в официальные сообщества за условиями отбора.',
  cta: 'Добавить в календарь',
  ctaExpired: 'Перейти к каналам',
  badgeTop: 'Твой',
  badgeBottom: 'ход',
  socialEyebrow: 'Оставайся на связи',
  socialTitleStart: 'Следи за',
  socialTitleHighlight: 'новостями',
  socialText: 'Анонсы, важные даты и новости проекта — в наших сообществах.',
  socials: [
    {
      name: 'Telegram',
      sub: 't.me/diplomacy_gbk',
      href: OFFICIAL_URLS.telegram,
      tone: 'tg' as const,
    },
    {
      name: 'ВКонтакте',
      sub: 'vk.com/dipclub_gbk',
      href: OFFICIAL_URLS.vk,
      tone: 'vk' as const,
    },
    {
      name: 'Международный клуб дружбы',
      sub: 'vk.com/ifcyanao',
      href: OFFICIAL_URLS.ifcYamal,
      tone: 'friendship' as const,
    },
  ],
} as const;

export const FOOTER_COPY = {
  partnersAria: 'Организаторы и партнёр проекта',
  partners: [
    {
      src: './assets/logo-yamdiplomacy.png',
      alt: 'Ямальская школа дипломатии',
      caption: 'Образовательная программа',
      href: '#top',
      width: 1164,
      height: 614,
      maxClass: 'max-w-[260px] max-h-[92px]',
    },
    {
      src: './assets/logo-youth-diplomats.png',
      alt: 'Дипломатическое движение Ямала',
      caption: 'Дипломатическое движение Ямала',
      href: OFFICIAL_URLS.vk,
      width: 1200,
      height: 1200,
      maxClass: 'max-w-[104px] max-h-[104px]',
    },
    {
      src: './assets/logo-rosmolodezh-grants.png',
      alt: 'Создано с Росмолодёжь.Гранты',
      caption: 'Создано с Росмолодёжь.Гранты',
      width: 1399,
      height: 395,
      maxClass: 'max-w-[250px] max-h-[82px]',
    },
  ],
  copyright: 'Ямальская школа дипломатии · Губкинский · ЯНАО · 2027',
  backToTop: 'Наверх',
} as const;

export type ReminderLeadKey = '3d' | '1d' | '0d';

export interface ReminderLeadOption {
  key: ReminderLeadKey;
  label: string;
  triggerOffsetMs: number;
  icsTrigger: string;
  whenText: string;
}

export const REMINDER_LEADS: ReminderLeadOption[] = [
  {
    key: '3d',
    label: 'За 3 дня (29 января 2027, 18:00 UTC+5)',
    triggerOffsetMs: 3 * 24 * 60 * 60 * 1000 - 18 * 60 * 60 * 1000,
    icsTrigger: '-P2DT6H',
    whenText: '29 января 2027 года, 18:00 (UTC+5)',
  },
  {
    key: '1d',
    label: 'За 1 день (31 января 2027, 18:00 UTC+5)',
    triggerOffsetMs: 6 * 60 * 60 * 1000,
    icsTrigger: '-PT6H',
    whenText: '31 января 2027 года, 18:00 (UTC+5)',
  },
  {
    key: '0d',
    label: 'В момент старта (1 февраля 2027, 00:00 UTC+5)',
    triggerOffsetMs: 0,
    icsTrigger: 'PT0S',
    whenText: '1 февраля 2027 года, 00:00 (UTC+5)',
  },
];
