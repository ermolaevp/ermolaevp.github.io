import { amitableGallery, type GalleryItem } from './gallery'

export type Locale = 'ru' | 'en'

export type LocalizedText = Record<Locale, string>

type CvJob = {
  gallery?: GalleryItem[]
  employer: LocalizedText
  role: LocalizedText
  location: LocalizedText
  start: string
  end: string | null
  details: Array<LocalizedText>
  sections?: Array<{ heading: LocalizedText; items: Array<LocalizedText> }>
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
    ru: 'Product Builder / Технический Product Owner',
    en: 'Product Builder / Technical Product Owner',
  },
  specialization: {
    ru: 'B2B SaaS и AI',
    en: 'B2B SaaS & AI',
  },
  summary: {
    beforeLink: {
      ru: 'Создаю и развиваю B2B SaaS и CRM — от идеи и определения MVP до релиза и первых клиентов. Соединяю продуктовую работу с разработкой: определяю приоритеты, формулирую требования и довожу функции до работающего результата. Выстраиваю разработку с ИИ-агентами. Есть опыт запуска CRM с нуля, руководства фронтенд-командой и работы в международных командах. О продукте и разработке пишу в ',
      en: 'I build and grow B2B SaaS and CRM products, from the idea and MVP definition to release and the first customers. I combine product ownership with development: set priorities, define requirements, and deliver working features. I organize development with AI agents. My experience includes launching a CRM from scratch, leading a frontend team, and working in international teams. I write about product and development on the ',
    },
    linkText: {
      ru: 'блоге',
      en: 'blog',
    },
    blogHref: {
      ru: 'https://amitable.ru/blog/',
      en: 'https://amitable.ru/en/blog/',
    },
    afterLink: {
      ru: '.',
      en: '.',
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
      ru: 'Проектирую модели бизнес-данных и связей, структуру организаций и рабочих пространств, роли и права доступа (RBAC). Настраиваю стадийные процессы, автоматизации и представления данных под задачи команд.',
      en: 'Design business data models and relationships, organization and workspace structures, roles, and permissions (RBAC). Configure stage-based workflows, automations, and data views around team needs.',
    },
    {
      ru: 'Организую разработку с ИИ-агентами: декомпозиция issue, согласование плана, реализация, независимое ревью и проверка тестами и CI; ключевые решения остаются за человеком.',
      en: 'Organize development with AI agents: issue decomposition, plan approval, implementation, independent review, and verification through tests and CI, with key decisions retained by a human.',
    },
    {
      ru: 'Разрабатываю публичные каталоги и формы, API для внешних систем и интеграции по MCP с OAuth. Подключаю мессенджеры и электронную почту к бизнес-процессам, встраиваю ИИ-помощников для работы с данными и обработки входящих сообщений.',
      en: 'Build public catalogs and forms, APIs for external systems, and MCP integrations with OAuth. Connect messaging and email to business workflows and embed AI assistants for working with data and processing incoming messages.',
    },
    {
      ru: 'Запускаю B2B-продукты с нуля и довожу до первых клиентов. Есть опыт руководства фронтенд-командой из трёх человек и работы в международной команде над CRM и инструментами продаж.',
      en: 'Launch B2B products from scratch and bring them to their first customers. Have experience leading a frontend team of three and working in an international team on CRM and sales tools.',
    },
    {
      ru: 'Разрабатываю фронтенд и серверную часть: React, TypeScript, REST, GraphQL и PostgreSQL. Реализую совместную работу в реальном времени, интеграции с коммуникационными платформами и платёжными сервисами.',
      en: 'Build frontend and backend functionality with React, TypeScript, REST, GraphQL, and PostgreSQL. Implement real-time collaboration and integrations with communication platforms and payment services.',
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
    gallery: amitableGallery,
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
        ru: 'Amitable — B2B SaaS для командной работы с бизнес-данными: бэкенд для хранения и обработки данных с гибкими возможностями их визуализации.',
        en: 'Amitable is a B2B SaaS for teams working with business data: a backend for storing and processing data with flexible visualization options.',
      },
      {
        ru: 'Отвечаю за продукт от идеи до релиза: определяю приоритеты, формулирую требования и критерии приёмки, декомпозирую задачи и довожу функциональность до работающего результата.',
        en: 'Own the product from idea to release: set priorities, define requirements and acceptance criteria, break down tasks, and deliver working functionality.',
      },
    ],
    sections: [
      {
        heading: { ru: 'Данные и рабочие процессы', en: 'Data and workflows' },
        items: [
          {
            ru: 'Каждый зарегистрированный пользователь становится владельцем организации: приглашает участников, назначает им роли и права доступа (RBAC). Пользователи создают рабочие пространства для работы с коллекциями документов.',
            en: 'Each registered user becomes an organization owner, invites members, and assigns roles and permissions (RBAC). Users create workspaces to manage document collections.',
          },
          {
            ru: 'Для каждой коллекции можно настроить стадийную модель и автоматизации вручную или с помощью ИИ-ассистента. Ассистент также может настроить и связать несколько коллекций внутри одного рабочего пространства.',
            en: 'Each collection supports a stage model and automations configured manually or with an AI assistant. The assistant can also configure and link multiple collections within one workspace.',
          },
          {
            ru: 'Коллекции с настроенными фильтрами можно добавлять на рабочий стол — например, чтобы видеть сделки, требующие внимания.',
            en: 'Filtered collections can be added to the dashboard, for example to highlight deals that need attention.',
          },
        ],
      },
      {
        heading: {
          ru: 'Публичные интерфейсы и интеграции',
          en: 'Public interfaces and integrations',
        },
        items: [
          {
            ru: 'Коллекцию можно опубликовать в виде каталога или формы. Посетитель каталога может добавить товары в корзину и оформить заказ.',
            en: 'A collection can be published as a catalog or form. Catalog visitors can add products to a cart and place an order.',
          },
          {
            ru: 'Для коллекции можно открыть публичный API, к которому сторонний бэкенд подключается по приватному ключу. Например, система бронирования kotikrot.ru использует коллекции Amitable для хранения и обработки заявок: владелец получает уведомление о новой записи и фиксирует статус брони в системе.',
            en: 'A collection can expose a public API that external backends access with a private key. For example, the kotikrot.ru booking system uses Amitable collections to store and process requests: the owner receives a notification for each new entry and updates the booking status in the system.',
          },
          {
            ru: 'Доступ по MCP с авторизацией через OAuth позволяет подключить ChatGPT или Claude Desktop для настройки всей системы.',
            en: 'MCP access with OAuth authorization lets users connect ChatGPT or Claude Desktop to configure the entire system.',
          },
          {
            ru: 'В планах (TBD) — создание пользовательского фронтенда для форм и каталогов с помощью ИИ: пользователь сможет описать нужный интерфейс и сгенерировать его код.',
            en: 'Planned (TBD): AI-assisted creation of custom frontends for forms and catalogs, letting users describe the interface they need and generate its code.',
          },
        ],
      },
      {
        heading: { ru: 'Коммуникации', en: 'Communications' },
        items: [
          {
            ru: 'Реализованы интеграции с ботами Telegram и MAX. Система подсказывает, как создать и подключить бота.',
            en: 'Integrations with Telegram and MAX bots are implemented, with in-product guidance on creating and connecting a bot.',
          },
          {
            ru: 'Можно подключить неограниченное количество почтовых ящиков. Письма и вложения расходуют платное дисковое пространство.',
            en: 'Users can connect an unlimited number of mailboxes. Emails and attachments count toward paid storage usage.',
          },
          {
            ru: 'К чатам можно подключать коллекции, чтобы создавать заказы из входящих сообщений вручную или делегировать рутинные операции ИИ-помощнику.',
            en: 'Collections can be connected to chats to create orders from incoming messages manually or delegate routine operations to an AI assistant.',
          },
        ],
      },
      {
        heading: { ru: 'Стек и инструментарий', en: 'Stack and tooling' },
        items: [
          {
            ru: 'Amitable: React и NestJS. AI-Worker: приложение на Go, спроектированное для работы в Kubernetes.',
            en: 'Amitable: React and NestJS. AI-Worker: a Kubernetes-native Go application.',
          },
          {
            ru: 'AI-Worker — автономный агент для планирования и реализации задач. Использует Git-репозиторий Forgejo для отслеживания задач, кластер Kubernetes для их выполнения и Forgejo Actions для деплоя.',
            en: 'AI-Worker is an autonomous agent for planning and implementing tasks. It uses a Forgejo Git repository to track tasks, a Kubernetes cluster to execute them, and Forgejo Actions for deployment.',
          },
          {
            ru: 'Hermes выступает супервизором AI-Worker: по командам оператора корректирует работу исполнителя и дорабатывает его.',
            en: 'Hermes acts as the AI-Worker supervisor, adjusting its behavior and improving the execution agent in response to operator instructions.',
          },
        ],
      },
    ],
    links: [
      { label: 'amitable.ru', href: 'https://amitable.ru/' },
      { label: 'kotikrot.ru', href: 'https://kotikrot.ru/' },
    ],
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
