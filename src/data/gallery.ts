import type { LocalizedText } from './cv'

export type GalleryItem = {
  id: string
  src: string
  width?: number
  height?: number
  title: LocalizedText
  summary: LocalizedText
  description: LocalizedText
}

export const amitableGallery: GalleryItem[] = [
  {
    id: 'data',
    src: '/cv/amitable/data.webp',
    title: { ru: 'Связанные бизнес-данные', en: 'Connected business data' },
    summary: {
      ru: 'Клиенты, товары и заказы в одной модели данных.',
      en: 'Customers, products, and orders in one data model.',
    },
    description: {
      ru: 'Демонстрационный магазин построен на связанных коллекциях клиентов, товаров, заказов и их позиций. Поля и связи настраиваются под процесс команды: у заказа есть клиент, состав, сумма и стадия обработки. На скриншоте — реальный интерфейс с вымышленными данными.',
      en: 'The demo store uses linked collections of customers, products, orders, and order items. Fields and relationships adapt to team workflows: each order has a customer, items, a total, and a processing stage. This is the real interface with fictional data.',
    },
  },
  {
    id: 'dashboard',
    src: '/cv/amitable/dashboard.webp',
    title: { ru: 'Рабочая панель команды', en: 'A team dashboard' },
    summary: {
      ru: 'Нужные команде представления данных всегда под рукой.',
      en: 'Useful data views, always at hand.',
    },
    description: {
      ru: 'Сохранённые представления коллекций собираются на рабочей панели пространства. Здесь команда видит заказы с высоким приоритетом и новые заказы, не переключаясь между коллекциями. Каждый виджет показывает записи, отобранные собственным фильтром.',
      en: 'Saved collection views come together on the workspace dashboard. Here the team can see high-priority orders and new orders without switching collections. Each widget displays records selected by its own filter.',
    },
  },
  {
    id: 'automation',
    src: '/cv/amitable/automation.webp',
    title: { ru: 'Стадии и автоматизации', en: 'Stages and automations' },
    summary: {
      ru: 'Изменение записи запускает правило обработки.',
      en: 'A record change triggers a workflow rule.',
    },
    description: {
      ru: 'Пример настройки правила: изменение статуса заказа на «Подтверждён» и пустая дата подтверждения должны запускать заполнение даты. На экране — действие обновления поля. Конструктор объединяет триггер, условия и действия; этот кадр показывает настройку, а не результат выполнения правила.',
      en: 'A configuration example: changing an order to Confirmed with an empty confirmation date is intended to trigger a date update. The screen shows the field-update action. The builder combines a trigger, conditions, and actions; this screenshot shows configuration rather than a completed execution.',
    },
  },
  {
    id: 'assistant',
    src: '/cv/amitable/assistant.webp',
    title: {
      ru: 'Настройка с ИИ-ассистентом',
      en: 'Configuration with an AI assistant',
    },
    summary: {
      ru: 'От запроса на естественном языке к изменениям в системе.',
      en: 'From a natural-language request to changes in the system.',
    },
    description: {
      ru: 'По запросу на естественном языке ассистент добавил в коллекцию товаров числовое поле «Остаток» и заполнил восемь записей тестовыми значениями. Рядом с таблицей показаны исходный запрос и ответ с результатом. Поле и значения проверены в самой коллекции.',
      en: 'Following a natural-language request, the assistant added a numeric Stock field to the product collection and populated eight records with test values. The original request and the result appear beside the table. The field and values were verified in the collection itself.',
    },
  },
  {
    id: 'catalog',
    src: '/cv/amitable/catalog.webp',
    title: { ru: 'Каталог и корзина', en: 'A public catalog' },
    summary: {
      ru: 'Коллекция товаров становится витриной с корзиной.',
      en: 'A product collection becomes a storefront with a cart.',
    },
    description: {
      ru: 'Товары из коллекции публикуются в каталоге. Посетитель выбирает позиции, добавляет их в корзину и оформляет заказ; данные остаются связаны с внутренними коллекциями магазина. Демонстрация использует тестовые товары и не предполагает оплату или реальную доставку.',
      en: 'Products from a collection are published as a catalog. Visitors choose items, add them to a cart, and place an order while data stays connected to the internal store collections. The demo uses test products and involves no payment or actual delivery.',
    },
  },
  {
    id: 'communications',
    src: '/cv/amitable/communications.webp',
    width: 1280,
    height: 880,
    title: { ru: 'Из сообщения в заказ', en: 'From a message to an order' },
    summary: {
      ru: 'Входящий диалог связан с рабочими данными.',
      en: 'An incoming conversation connects to business data.',
    },
    description: {
      ru: 'Пользователь отправил тестовый запрос через подключённого бота MAX. Из переписки создан и привязан заказ «Алексей Демо» на лампу и подставку для ноутбука общей стоимостью 6 400 ₽. На экране видны входящий запрос и связанная запись; это демонстрационный диалог владельца системы, без реальных клиентских обращений.',
      en: 'The user sent a test request through the connected MAX bot. An Alexey Demo order for a desk lamp and a laptop stand, totaling RUB 6,400, was created and linked from the conversation. The screen shows the incoming request and linked record: a demo conversation with the system owner, without real customer inquiries.',
    },
  },
]
