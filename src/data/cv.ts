export type Locale = 'ru' | 'en'

export type LocalizedText = Record<Locale, string>

type CvJob = {
  employer: LocalizedText
  role: LocalizedText
  location: LocalizedText
  start: string
  end: string | null
  details: Array<LocalizedText>
  links?: Array<{ label: string; href: string }>
}

export type CvSummary = {
  beforeLink: Record<Locale, string>
  afterLink: Record<Locale, string>
  linkText: Record<Locale, string>
  blogHref: Record<Locale, string>
}

// Product builder CV based on the original resume and current experience.
export const cv = {
  name: { ru: 'Павел Ермолаев', en: 'Pavel Ermolaev' },
  role: {
    ru: 'Product Builder · B2B SaaS и AI',
    en: 'Product Builder · B2B SaaS & AI',
  },
  summary: {
    beforeLink: {
      ru: 'Создаю и развиваю B2B-продукты: отвечаю за продукт от идеи и границ MVP до релиза и развития. Основатель Amitable, B2B SaaS для командной работы с бизнес-данными: определяю приоритеты, формулирую требования и критерии приёмки, принимаю решения о границах первой версии и реализую функции с помощью ИИ-агентов. Разрабатываю AI-Worker — процесс, в котором агент превращает issue в pull request: декомпозиция, согласование плана, реализация, независимое ревью и проверки при сохранении ключевых решений за человеком. Пишу в ',
      en: 'I build and grow B2B products, owning the product from idea and MVP scope through release and iteration. I founded Amitable, a B2B SaaS for teams working with business data: I set priorities, define requirements and acceptance criteria, decide what belongs in the first version, and ship features with AI agents. I am building AI-Worker, a workflow where an agent turns an issue into a pull request: decomposition, plan approval, implementation, independent review, and checks, with key decisions kept by a human. I write about the product and its development on the ',
    },
    linkText: {
      ru: 'блоге Amitable',
      en: 'Amitable blog',
    },
    blogHref: {
      ru: 'https://amitable.ru/blog/',
      en: 'https://amitable.ru/en/blog/',
    },
    afterLink: {
      ru: '. Ранее вместе с backend-разработчиком довёл SberCRM с нуля до первого релиза и клиентов в 2021 году, руководил фронтенд-командой из трёх человек и работал над модулем продаж для индийского рынка.',
      en: '. Previously, a backend developer and I brought SberCRM from scratch to its first release and customers in 2021. I led a frontend team of three and worked on a sales module for the Indian market.',
    },
  } satisfies CvSummary,
  contacts: [
    {
      label: 'Email · pavel@amitable.ru',
      href: 'mailto:pavel@amitable.ru',
    },
    { label: 'Telegram · @ermolaevp', href: 'https://t.me/ermolaevp' },
    { label: 'GitHub · ermolaevp', href: 'https://github.com/ermolaevp' },
  ],
  skills: [
    'B2B SaaS',
    'Product Ownership',
    'MVP Definition',
    'Feature Prioritization',
    'Requirements & Acceptance Criteria',
    'AI Agent Orchestration',
    'AI-assisted Development',
    'Issue-to-PR Automation',
    'CRM',
    'Team Leadership',
    'API Integrations',
    'REST',
    'GraphQL',
    'React',
    'TypeScript',
  ],
  capabilities: [
    {
      ru: 'Отвечаю за продукт целиком — от идеи и границ MVP до релиза и развития: определяю приоритеты, формулирую требования и критерии приёмки, планирую функции и проверяю результат.',
      en: 'Own the product end to end, from the idea and MVP scope through release and iteration: set priorities, define requirements and acceptance criteria, plan features, and verify the outcome.',
    },
    {
      ru: 'Для первой версии Amitable выбрал проверяемый функционал: слой аутентификации, гибкую модель данных и совместное редактирование документов. Управление организациями, пользовательскими правами (RBAC) и рабочими пространствами отложил на второй этап.',
      en: 'Chose a verifiable first version of Amitable: the authentication layer, a flexible data model, and collaborative document editing. Organization management, user permissions (RBAC), and workspaces were deferred to the second stage.',
    },
    {
      ru: 'Организую разработку с ИИ-агентами: декомпозиция issue, согласование плана, реализация, независимое ревью и проверка тестами и CI; ключевые решения остаются за человеком.',
      en: 'Organize development with AI agents: issue decomposition, plan approval, implementation, independent review, and verification through tests and CI, with key decisions retained by a human.',
    },
    {
      ru: 'Развиваю Amitable как B2B SaaS: воронка лидов и заявок по стадиям, встроенный ИИ-ассистент для создания таблиц, автоматизаций и уведомлений, веб-исследования и работы с документами, OAuth MCP-интеграция с Claude и Codex, монетизация токенов и хранилища.',
      en: 'Grow Amitable as a B2B SaaS: a staged lead and request pipeline, a built-in AI assistant that creates tables, automations, and notifications, performs web research, and works with documents, OAuth MCP integration with Claude and Codex, and token and storage monetization.',
    },
    {
      ru: 'Создал SberCRM с нуля вместе с backend-разработчиком и довёл продукт до первых клиентов; руководил фронтенд-командой из трёх человек и работал в международной команде над модулем продаж для индийского рынка.',
      en: 'Built SberCRM from scratch with a backend developer and brought it to its first customers; led a frontend team of three and worked in an international team on a sales module for the Indian market.',
    },
    {
      ru: 'Проектирую модели бизнес-данных, связей и прав доступа под процессы команд; технически понимаю API и интеграции: REST, GraphQL, PostgreSQL, Twilio и Stripe, совместная работа в реальном времени.',
      en: 'Design business data models, relationships, and permissions around team workflows; understand APIs and integrations: REST, GraphQL, PostgreSQL, Twilio, and Stripe, and real-time collaboration.',
    },
  ],
  education: {
    year: '2011',
    institution: {
      ru: 'Московский авиационный институт (национальный исследовательский университет), Москва',
      en: 'Moscow Aviation Institute (National Research University), Moscow',
    },
    qualification: { ru: 'Высшее образование', en: 'Higher education' },
    field: {
      ru: 'Робототехнические и интеллектуальные системы; приводы авиационной и космической техники',
      en: 'Robotic and intelligent systems; aviation and space technology drives',
    },
  },
  languages: [
    { ru: 'Русский — родной', en: 'Russian — native' },
    {
      ru: 'Английский — B2, выше среднего',
      en: 'English — B2, upper intermediate',
    },
  ],
  references: [
    {
      company: { ru: 'Сбер', en: 'Sber' },
      person: { ru: 'Алексей Р.', en: 'Alexey R.' },
      role: {
        ru: 'Разработчик / Руководитель направления',
        en: 'Developer / Head of function',
      },
    },
    {
      company: { ru: 'Epicalls', en: 'Epicalls' },
      person: { ru: 'Jordan', en: 'Jordan' },
      role: { ru: 'Владелец продукта', en: 'Product owner' },
    },
    {
      company: { ru: 'Wynd', en: 'Wynd' },
      person: { ru: 'Alex', en: 'Alex' },
      role: {
        ru: 'Руководитель отдела разработки',
        en: 'Head of development department',
      },
    },
    {
      company: { ru: 'Damonmotorcycles', en: 'Damonmotorcycles' },
      person: { ru: 'Amber', en: 'Amber' },
      role: {
        ru: 'Руководитель маркетинга и разработки продукта',
        en: 'Head of product marketing and development',
      },
    },
    {
      company: { ru: 'Reportix', en: 'Reportix' },
      person: { ru: 'Dennis', en: 'Dennis' },
      role: { ru: 'Владелец продукта', en: 'Product owner' },
    },
    {
      company: { ru: 'Advanced Monitoring', en: 'Advanced Monitoring' },
      person: { ru: 'Alexander', en: 'Alexander' },
      role: {
        ru: 'Руководитель отдела разработки',
        en: 'Head of development department',
      },
    },
  ],
}

export const cvJobs: Array<CvJob> = [
  {
    employer: { ru: 'Amitable', en: 'Amitable' },
    role: {
      ru: 'Основатель / Product Owner / Руководитель проекта',
      en: 'Founder / Product Owner / Project Lead',
    },
    location: { ru: 'Москва', en: 'Moscow' },
    start: '2026-03',
    end: null,
    details: [
      {
        ru: 'Основал и развиваю Amitable — B2B SaaS для командной работы с бизнес-данными. Отвечаю за продукт от идеи до релиза: определяю приоритеты, формулирую требования и критерии приёмки, декомпозирую задачи и довожу функциональность до работающего результата.',
        en: 'Founded and develop Amitable, a B2B SaaS for team collaboration on business data. Own the product from idea to release: set priorities, define requirements and acceptance criteria, break down tasks, and take functionality to a working result.',
      },
      {
        ru: 'Определил границы первой версии: слой аутентификации, гибкая модель данных и совместное редактирование документов. Управление организациями, пользовательскими правами (RBAC) и рабочими пространствами вынес на второй этап, чтобы сначала выпустить проверяемый и тестируемый продукт.',
        en: 'Defined the first-version scope: the authentication layer, a flexible data model, and collaborative document editing. Organization management, user permissions (RBAC), and workspaces moved to the second stage so that a verifiable, testable product could ship first.',
      },
      {
        ru: 'Развиваю продукт для работы с лидами и заявками по стадийной модели. Встроенный ИИ-ассистент создаёт таблицы, автоматизации и уведомления, выполняет веб-исследования и помогает работать с документами; добавил OAuth MCP-интеграцию с Claude и Codex и монетизацию токенов и хранилища данных.',
        en: 'Grow the product around leads and requests managed through a staged pipeline. A built-in AI assistant creates tables, automations, and notifications, performs web research, and helps with documents; added OAuth MCP integration with Claude and Codex and token and data-storage monetization.',
      },
      {
        ru: 'Создаю и применяю AI-Worker — процесс, который превращает issue в pull request. Разделил роли ИИ-агентов на планирование, реализацию и независимое ревью, добавил согласование плана, проверки тестами и CI и сохранил ключевые решения за человеком; использую собственную инфраструктуру Proxmox и Kubernetes для разработки и хостинга.',
        en: 'Build and use AI-Worker, a workflow that turns an issue into a pull request. Separated AI agent roles for planning, implementation, and independent review; added plan approval, test and CI checks, and kept key decisions with a human; use my own Proxmox and Kubernetes infrastructure for development and hosting.',
      },
      {
        ru: 'Разрабатываю фронтенд и серверную часть, включая GraphQL API и хранение данных в PostgreSQL. Развиваю веб-панель управления задачами и очередью, изоляцию окружений и восстановление работы после сбоев.',
        en: 'Build the frontend and backend, including the GraphQL API and PostgreSQL persistence. Develop a web control panel for tasks and scheduling, isolated execution environments, and recovery after failures.',
      },
    ],
    links: [{ label: 'amitable.ru', href: 'https://amitable.ru/' }],
  },
  {
    employer: { ru: 'Зеленый банк', en: 'Зеленый банк (Green Bank)' },
    role: {
      ru: 'Frontend-разработчик / Архитектор / Тимлид',
      en: 'Frontend Developer / Architect / Team Lead',
    },
    location: { ru: 'Москва', en: 'Moscow' },
    start: '2020-06',
    end: '2026-03',
    details: [
      {
        ru: 'Вместе с backend-разработчиком создал SberCRM с нуля и довёл до первого релиза и клиентов в 2021 году. CRM поддерживала пользовательские сущности и связи для настройки под процессы бизнеса.',
        en: 'Built SberCRM from scratch together with a backend developer and brought it to its first release and customers in 2021. The CRM supported user-defined entities and relationships to accommodate business workflows.',
      },
      {
        ru: 'Руководил фронтенд-командой из трёх человек. Внедрил микрофронтендную архитектуру на Webpack Module Federation, которая позволила нескольким командам независимо разрабатывать и выпускать функции.',
        en: 'Led a frontend team of three. Introduced a Webpack Module Federation microfrontend architecture that enabled multiple teams to develop and release features independently.',
      },
      {
        ru: 'Позже работал в международной команде над онлайн-банком и модулем продаж для индийского рынка.',
        en: 'Later worked with an international team on an online bank and a sales module for the Indian market.',
      },
    ],
    links: [{ label: 'sbercrm.com', href: 'https://sbercrm.com/' }],
  },
  {
    employer: { ru: 'Глобус-ИТ', en: 'Globus-IT' },
    role: {
      ru: 'Frontend-разработчик (React, TypeScript)',
      en: 'Frontend Web Developer (React, TypeScript)',
    },
    location: { ru: 'Москва', en: 'Moscow' },
    start: '2019-06',
    end: '2020-06',
    details: [
      {
        ru: 'Разработка фронтенда CRM для дочерних и зависимых организаций: ведение потенциальных клиентов и продаж услуг по стадиям от новой заявки до закрытой сделки.',
        en: 'Built the frontend of a CRM for subsidiaries and affiliated organizations, tracking prospective customers and service sales through stages from a new lead to a closed deal.',
      },
    ],
  },
  {
    employer: { ru: 'Reportix', en: 'Reportix' },
    role: {
      ru: 'Frontend-разработчик (React, TypeScript)',
      en: 'Frontend Web Developer (React, TypeScript)',
    },
    location: { ru: 'Удалённый контракт', en: 'Remote contract' },
    start: '2019-02',
    end: '2019-05',
    details: [
      {
        ru: 'Разработка интерфейса для существующего API: навигация по каталогам, списки папок с фильтрами, загрузка файлов с индикатором прогресса, просмотр изображений, текста, HTML и PDF, подсветка синтаксиса кода и JSON.',
        en: 'Built a frontend GUI for an existing API: directory navigation, filtered folder listings, file uploads with progress indicators, image/text/HTML/PDF viewers, and code and JSON syntax highlighting.',
      },
    ],
    links: [
      { label: 'reportix.com', href: 'https://www.reportix.com' },
      {
        label: 'YouTube · Reportix GUI',
        href: 'https://www.youtube.com/watch?v=m_Gebe2pyms',
      },
    ],
  },
  {
    employer: { ru: 'Epicalls', en: 'Epicalls' },
    role: {
      ru: 'Full-stack разработчик (React, Ruby on Rails)',
      en: 'Full-stack Web Developer (React, Ruby on Rails)',
    },
    location: { ru: 'Удалённый контракт', en: 'Remote contract' },
    start: '2017-11',
    end: '2018-12',
    details: [
      {
        ru: 'Разработка app.epicalls.com — контакт-центра и CRM с интеграцией облачной коммуникационной платформы Twilio и платёжного шлюза Stripe. Backend на Ruby on Rails, frontend на React.',
        en: 'Developed app.epicalls.com, a contact center and CRM integrating the Twilio cloud communications platform and Stripe payment gateway. Built the Ruby on Rails backend and React frontend.',
      },
    ],
    links: [
      { label: 'epicalls.com', href: 'https://epicalls.com' },
      { label: 'app.epicalls.com', href: 'https://app.epicalls.com' },
      {
        label: 'YouTube · Epicalls GUI',
        href: 'https://www.youtube.com/watch?v=x4fClvAfYfU',
      },
    ],
  },
  {
    employer: { ru: 'Advanced Monitoring', en: 'Advanced Monitoring' },
    role: {
      ru: 'Full-stack разработчик (React, Ruby on Rails)',
      en: 'Full-stack Web Developer (React, Ruby on Rails)',
    },
    location: { ru: 'Москва', en: 'Moscow' },
    start: '2013-11',
    end: '2017-08',
    details: [
      {
        ru: 'Разработка нескольких одностраничных панелей мониторинга событий безопасности на React, Node.js и Backbone. Создание системы мониторинга и предотвращения уязвимостей корпоративного ПО на Ruby on Rails.',
        en: 'Developed several single-page security event monitoring dashboards with React, Node.js, and Backbone, and an enterprise software vulnerability monitoring and prevention system with Ruby on Rails.',
      },
    ],
    links: [{ label: 'amonitoring.ru', href: 'https://amonitoring.ru' }],
  },
  {
    employer: { ru: 'Creara', en: 'Creara' },
    role: { ru: 'Full-stack разработчик', en: 'Full-stack Web Developer' },
    location: { ru: 'Москва', en: 'Moscow' },
    start: '2011-10',
    end: '2013-10',
    details: [
      {
        ru: 'Развлекательные веб-приложения с интеграцией биллинга, визуализация табличных данных, одностраничные приложения и лендинги. Стек: Symfony (PHP), JavaScript, Backbone.js, jQuery.',
        en: 'Built entertainment web applications with billing integration, tabular data visualizations, single-page applications, and landing pages. Stack: Symfony (PHP), JavaScript, Backbone.js, jQuery.',
      },
    ],
    links: [{ label: 'creara.ru', href: 'https://creara.ru' }],
  },
  {
    employer: { ru: 'Liber', en: 'Liber' },
    role: { ru: 'Full-stack разработчик', en: 'Full-stack Web Developer' },
    location: { ru: 'Москва', en: 'Moscow' },
    start: '2010-10',
    end: '2011-10',
    details: [
      {
        ru: 'Разработка и поддержка онлайн-каталога библиотеки, поддержка пользователей. Стек: CakePHP, jQuery.',
        en: 'Developed and maintained an online library catalog and provided customer support. Stack: CakePHP, jQuery.',
      },
    ],
    links: [{ label: 'libermedia.ru', href: 'https://www.libermedia.ru' }],
  },
  {
    employer: { ru: 'Yevart', en: 'Yevart' },
    role: { ru: 'Веб-разработчик', en: 'Web Developer' },
    location: { ru: 'Москва', en: 'Moscow' },
    start: '2009-10',
    end: '2010-05',
    details: [
      {
        ru: 'Вёрстка HTML и PHP-шаблонов по PSD-макетам: alumgrad.ru, semenovgallery.ru, portrets.net и более десяти других сайтов.',
        en: 'Converted PSD designs into HTML and PHP templates for alumgrad.ru, semenovgallery.ru, portrets.net, and more than ten other websites.',
      },
    ],
    links: [
      { label: 'yevart.ru', href: 'https://yevart.ru' },
      { label: 'alumgrad.ru', href: 'https://alumgrad.ru' },
      { label: 'semenovgallery.ru', href: 'https://semenovgallery.ru' },
      { label: 'portrets.net', href: 'https://portrets.net' },
    ],
  },
]
