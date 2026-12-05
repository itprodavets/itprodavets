# Проекты

<a id="personal-projects"></a>

## Личные проекты

### Xnata — Multi-tenant Commerce/Content Platform
- Роль: Основатель и единственный разработчик платформы
- Сайт: [xnata.com](https://xnata.com)
- Описание: Xnata — мультитенантная SaaS-платформа для commerce и content-витрин, где storefront, back-office, AI-доступ и операционные приложения развиваются как единая product platform. Платформа покрывает жизненный цикл витрин, темы и контент, каталоги и мерчандайзинг, checkout/orders, клиентов, отзывы, уведомления, Telegram commerce, semantic search/RAG/MCP, logistics/delivery/warehouse/customs, печать и staff operations. Рабочие публичные витрины сейчас: [tea.community](https://tea.community) — чайная wiki; [tea.express](https://tea.express) — локальный магазин в Китае с отправкой по всему миру. Построил с нуля своими руками и продолжаю развивать — теперь во многом через AI-ассистированную разработку.

<a id="xnata-storefront-performance"></a>

#### Производительность витрин Xnata

По трассировкам в production я увидел, что серверный рендеринг отдельно запрашивал детали товаров, которые уже были в выдаче каталога. В выдаче не хватало данных галереи, и для сборки карточек требовались дополнительные вызовы.

Я доработал .NET-сервис каталога, чтобы он возвращал данные галереи в существующих ответах со списками товаров, и переключил рендеринг витрин на эти данные. Для неполных карточек сохранил запрос за деталями. Сначала выпустил изменение каталога, чтобы данные были доступны к моменту переключения витрин. После деплоя проверил трассировки и убедился, что карточки по-прежнему отображают нужные галереи.

<a id="xnata-storefront-editor"></a>

#### Редактор витрин Xnata — параллельное сохранение

Две сессии редактора могли открыть одну и ту же версию файла темы. В .NET я перенёс проверку ожидаемой версии в операцию записи и использовал токен конкурентного доступа PostgreSQL (`xmin`). Так сохранение устаревшей версии не перезаписывает более свежие правки, даже если запросы на запись выполняются одновременно.

При ответе `409 Conflict` React-редактор загружает актуальный файл. Если содержимое изменилось, интерфейс предлагает открыть версию с сервера или сохранить свои правки в отдельном черновике. Добавил интеграционные тесты PostgreSQL для параллельных записей и тесты React для диалога конфликта.

<a id="xnata-codex-workflow"></a>

#### Разработка Xnata с Codex

Я использовал Codex, чтобы прослеживать вызовы между репозиториями и готовить изменения кода и регрессионные тесты. Хранил общие инструкции для агента и контекст отдельных репозиториев в Git. Настроил хуки, которые проверяют соблюдение правил поставки во время работы.

Для изменений каталога и рендеринга зафиксировал объём работы в спецификации, разделил изменения по merge request в GitLab и проверил диффы и результаты тестов. После слияния проверил пайплайны основной ветки и работу изменений на опубликованных витринах.

### Компоненты платформы Xnata

- **Состав кодовой базы** — 29 репозиториев бэкенд-сервисов, 3 шлюза, 3 проекта интерфейсов, 6 проектов воркеров и инструментов, 4 плагина для платежей и AI и отдельный CLI для тем. Общие библиотеки .NET, конфигурация авторизации и инфраструктура развёртывания хранятся в отдельных репозиториях.
- **Платформенное ядро** — bounded-context сервисы на .NET 10/C# 14 с общей platform library, gRPC-контрактами, PostgreSQL/Redis/RabbitMQ, outbox/inbox, Keycloak/OIDC и observability через Serilog/OpenTelemetry/Prometheus/Grafana/Seq.
- **Gateways и AI-доступ** — AdminGateway, StorefrontGateway и McpGateway. MCP-гейтвей переводит запросы AI-клиентов в gRPC-вызовы платформы, использует API-key/scopes и даёт агентам контролируемый доступ к каталогам, витринам, заказам, поиску и semantic retrieval.
- **Storefront runtime** — StorefrontService владеет Shopify-format theme aggregate, Live/Draft/Backup темами, Liquid-рендерингом, доменами/SSL, меню, homepage sections, blog posts, metaobjects, section/block definitions, app-block registration, card templates, рейтингами и workspace access control.
- **Themes-as-code и редактор витрин** — визуальный storefront editor в админке плюс CLI `dkh-theme` для init/package/login/pull/push/dev/lint и guarded publish, чтобы темы жили в source control и деплоились по модели Shopify CLI.
- **Web/UI** — Admin Web UI на Next.js 16/React 19/TypeScript 5.9/Tailwind CSS 4/DaisyUI 5/FSD, typed API clients через Orval/Zod, TanStack Query, React Hook Form, Lexical rich text, Monaco editor и SignalR; Storefront Web UI/PWA/Telegram Mini App поверх общего storefront runtime.
- **Data, search и AI** — ClickHouse analytics, Qdrant/vector search, EmbeddingWorker (Ollama primary, OpenAI fallback), SearchService/AssistantService, RAG/semantic retrieval и recommendations context.
- **Operations и fulfillment** — Cart/Order/Inventory/Logistics/Delivery/Warehouse/Customs, MediaService с S3/MinIO, Notification/Broadcast/Telegram services, API management и provider-agnostic PaymentService/plugin host.
- **Staff apps и устройства** — Avalonia desktop/Android Apps Suite для Warehouse/Inspector/POS, Keycloak OIDC PKCE, barcode workflows, ESC/POS receipts, ZPL labels и print-agent path для TCP/USB/BLE принтеров.
- Технологии: C# 14, .NET 10, ASP.NET Core, gRPC/Protocol Buffers, REST/BFF, GraphQL, MediatR, FluentValidation, EF Core, Dapper, PostgreSQL, MongoDB, Redis, RabbitMQ, ClickHouse, Qdrant, Ollama, OpenAI, Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, Lexical, Monaco Editor, Liquid, Shopify-style themes, `dkh-theme` CLI, Telegram Mini App SDK, Telegram.Bot, MTProto, Avalonia, ESC/POS, ZPL, Keycloak/OIDC/PKCE, S3/MinIO, Cloudflare Tunnel/Workers, Serilog, OpenTelemetry, Prometheus/Grafana/Seq, Docker, GitLab CI/CD, GitHub Actions, Playwright, Vitest, Jest, Testcontainers, DDD, CQRS, Outbox/Inbox, MCP (Model Context Protocol), Telegram

### XNATA Tea — tea.community и tea.express
- Роль: Технический сооснователь чайного направления. У партнёра более 20 лет опыта в чайной индустрии, включая работу с плантациями, цепочками поставок, чайными поездками и прямыми закупками в Китае.
- Описание: Чайное направление, запущенное на Xnata. Со-фаундер приносит доменную экспертизу по чаю; я строю и веду продукт на платформе Xnata. Рабочие публичные витрины: [tea.community](https://tea.community) как tea wiki / knowledge base и [tea.express](https://tea.express) как локальный магазин в Китае с отправкой по всему миру. Обе витрины работают поверх единого source-controlled Liquid bundle `xnata-tea`: разные storefront profiles, каталоги, навигация, branding/settings и сценарии без форков темы. Внутри: локализованный каталог товаров и статей, tea research/archive, reviews, request-price-and-availability basket, customer account/wishlist, mobile/Telegram shell, SEO/structured data, custom domains и storefront-specific визуальная система.
- Технологии: C# 14, .NET 10, StorefrontService, StorefrontGateway, Liquid, `dkh-theme` CLI, EF Core, Dapper, MediatR, FluentValidation, PostgreSQL, Redis, RabbitMQ, gRPC, REST API, Keycloak/OIDC, Serilog, OpenTelemetry, Docker, Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, next-intl, Telegram Mini App SDK, PWA, SEO/structured data, DDD, xUnit, Playwright, GitLab CI/CD, GitHub Actions

<a id="xnata-tea-ai-search"></a>

#### Продвижение XNATA Tea в AI-поиске

Веду пилот, чтобы в ответах с веб-поиском появлялись ссылки на конкретные статьи Tea Community и товары Tea Express. На примере Те Гуаньинь проверил HTTP-ответы, `robots.txt`, XML-карты, исходный HTML, канонические URL, ссылки и JSON-LD обеих витрин.

- **Tea Community.** Для запроса «как заваривать Те Гуаньинь» целевая страница — [статья энциклопедии](https://tea.community/en-US/encyclopedia/tie-guanyin) с происхождением чая и параметрами заваривания. Статья доступна по своему каноническому URL и есть в XML-карте. Следующий шаг — вынести краткий ответ и источники ближе к началу статьи.
- **Tea Express.** Для запроса «где заказать Те Гуаньинь» целевая страница — [карточка товара](https://tea.express/en-US/products/tie-guanyin) с разметкой `Product` и возможностью запросить цену и наличие. При проверке товарный источник XML-карты вернул пустой список, а каталог ссылался на дублирующий адрес `/encyclopedia/`. В плане — включить карточки в карту, согласовать ссылки каталога и разметку с каноническими URL и связать товары со статьями прямыми ссылками. Товарный фид рассматриваю для позиций с подтверждённой ценой, валютой и наличием.
- **План измерения.** Сравнить один и тот же набор запросов без названий брендов до и после обновлений. Для Tea Community учитывать ссылки на статьи и переходы. Для Tea Express — ссылки на карточки, переходы, запросы цены и заказы, когда можно определить источник. Рост цитирований и заявок предстоит измерить.

---

<a id="kpmg"></a>

## KPMG — налоговые compliance-платформы (Май 2017 – Сентябрь 2019)

### Smart Tax Solution
- Роль: Technical Lead
- Продолжительность: Май 2018 – Сентябрь 2019
- Описание: Руководил разработкой веб-сервиса для налоговых процессов и комплаенса, отвечал за архитектуру и проводил код-ревью. Перевёл кодовую базу с .NET Framework на .NET Core.
- Технологии: C#, .NET Core, ASP.NET, Web API, EF Core, LINQ, OData, CQRS, DDD, MS SQL, TypeScript, AngularJS, Angular 8, D3.js, Material Design, DevExpress


### BEPS Automation Tool
- Роль: Senior Full-Stack Engineer
- Продолжительность: Май 2017 – Май 2018
- Описание: Спроектировал процессы и API-контракты сервиса, который автоматизировал налоговые уведомления и отчётность по требованиям BEPS (Base Erosion and Profit Shifting).
- Технологии: C#, .NET Framework, ASP.NET, Web API, EF, LINQ, OData, CQRS, DDD, MS SQL, TypeScript, AngularJS, Angular, D3.js, Material Design, DevExpress


---

<a id="dom-pk"></a>

## ООО «Дом ПК» — государственные информационные системы (Апрель 2015 – Апрель 2017)

### Система нормативно-справочных данных для службы донорства крови
- Роль: Team Lead
- Продолжительность: Май 2016 – Апрель 2017
- Описание: Система анализа информации и ведения нормативно-справочной информации для российских служб донорства крови (Минздрав). Team Lead — спроектировал data-архитектуру, построил REST API и аналитические дашборды, управлял интеграцией compliance с регулятором.
- Технологии: C#, .NET Framework, ASP.NET Web API, EF, LINQ, MS SQL, jQuery, Bootstrap, Telerik, DevExpress, TeamCity, SVN, IIS


### Дашборд национальных социально-политических показателей
- Роль: Full-Stack Developer
- Продолжительность: Сентябрь 2016 – Март 2017
- Описание: Аналитическая система мониторинга социальных, экономических и политических показателей по России. Построил интерактивные дашборды с D3.js-визуализацией, систематизировал метрики, отслеживал целевые индикаторы для decision support государственных чиновников.
- Технологии: C#, .NET Framework, ASP.NET Web API, Dapper, MS SQL, jQuery, D3.js, SVN, IIS


### Портал балансирующего рынка энергетики
- Роль: Full-Stack Developer
- Продолжительность: Сентябрь 2015 – Сентябрь 2016
- Описание: Портал для участников энергетического рынка — отображение операционных данных, новостей, интерфейсы submission заявок, статистика рынка. Интегрировал электронную подпись CryptoPro для регулируемых document workflows в Российском энергетическом секторе (Минэнерго).
- Технологии: C#, .NET Framework, ASP.NET Web Forms, EF, MS SQL, jQuery, Telerik, Bootstrap, CryptoPro, SVN, IIS


### Автоматизация планирования энергетического рынка
- Роль: Full-Stack Developer
- Продолжительность: Сентябрь 2015 – Сентябрь 2016
- Описание: Автоматизация подготовки расчётных моделей для торгов на балансирующем рынке Единой Энергосистемы России (первая синхронная зона). Ускоряет workflow оперативного планирования через автоматизацию генерации моделей из сырых рыночных данных.
- Технологии: C#, .NET Framework, ASP.NET Web API, Dapper, MS SQL, AngularJS, jQuery, Bootstrap, CryptoPro, SVN, IIS


### Федеральная информационная система ГИА (ФИС ГИА)
- Роль: Full-Stack Developer
- Продолжительность: Апрель 2015 – Апрель 2016
- Описание: Федеральная информационная система обработки результатов ЕГЭ и аттестации для вузов и колледжей. Интеграция с инфраструктурой Минобрнауки, web API для приёма экзаменационных данных, пайплайн обработки результатов и интерфейсы отчётности.
- Технологии: C#, .NET Framework, ASP.NET Web API, ADO.NET, MS SQL, Transact-SQL, LINQ, JavaScript, jQuery, Knockout JS, Bootstrap, SVN, IIS


### Портал отраслевых мероприятий (TESLA)
- Роль: Full-Stack Developer
- Период участия: 2015–2016
- Описание: Веб-портал для отраслевых мероприятий — обзор, регистрация и управление участием. Построил каталог событий, пользовательский портал и админ-панель для организаторов.
- Технологии: C#, .NET Framework, ASP.NET Web API, EF, LINQ, MS SQL, AutoMapper, Autofac, JavaScript, AngularJS, Material Design, IIS


---

<a id="gz-dkh"></a>

## GZ DKH Innovation Technology — клиентские enterprise-проекты (Сентябрь 2019 – настоящее время)

Forward Deployed-инженерия для enterprise-клиентов в области IoT, e-commerce, маркетинга и промышленной автоматизации — embedded в клиентских командах, поставка production-систем end-to-end. Избранные работы ниже.

<a id="empire-of-bloom"></a>

### Empire of Bloom — умные контейнерные фермы (2022 – 2025)

[Empire of Bloom](https://www.empireofbloom.com/) делает умные контейнеры для выращивания растений; проект выполнялся для партнёра в сфере облачных технологий и IoT. В 2022–2023 я разработал бэкенд отслеживания парка и сервис диагностики. Затем проект заморозили, а в 2025 году я вернулся, чтобы сделать AI-агентов для операторов.

- **Fleet Tracking Platform · Senior Full-Stack Engineer (2022–2023).** Разработал бэкенд на Go, который собирал и хранил телеметрию контейнеров в реальном времени, включая координаты GPS, температуру, влажность и состояние дверей. Операторы могли просматривать маршруты и формировать отчёты по парку. Стек — Go, PostgreSQL, TimescaleDB, MQTT, RabbitMQ, gRPC, Docker, Kubernetes, TypeScript, Vue 3, Leaflet.js.
- **Container Diagnostics Service · Senior Full-Stack Engineer (2022–2023).** Руководил инженерной командой и отвечал за архитектуру, связывающую прошивки FreeRTOS, бэкенд и телеметрию парка. Выпустили удалённую диагностику, оповещения о критических сбоях и обновление прошивок по воздуху, чтобы операторы могли обслуживать контейнеры на расстоянии. Стек — C#, .NET, FreeRTOS (C/C++), gRPC, SignalR, PostgreSQL, Redis, RabbitMQ, Docker, Prometheus, Grafana.
- **AI-агенты · Lead Forward Deployed AI Engineer (2025).** Два агента для операторов: первый превращает гипотезы выращивания в настройки устройств, второй разбирает сбои и готовит черновики отчётов. Стек — C#, .NET, Semantic Kernel, Azure OpenAI, локально развёрнутые open-weight модели, Qdrant, PostgreSQL, MQTT, Modbus RS-485, Kubernetes, gRPC, Redis, RabbitMQ, TypeScript, React, Next.js.

<a id="empire-of-bloom-technical-lead"></a>

#### Архитектурное решение — отдельный сервис удалённой диагностики и OTA

Бэкенд на Go уже собирал телеметрию контейнеров с FreeRTOS. По этим данным операторы просматривали маршруты и формировали отчёты по парку. Следующей задачей было дать операторам возможность удалённо реагировать на сбои контейнеров.

Я сохранил сбор телеметрии и отчётность за Go-бэкендом. Для удалённой диагностики, оповещений о критических сбоях и обновления прошивок по воздуху (OTA) выделил отдельный .NET-сервис и руководил командой при его выпуске. Операторы могли продолжать отслеживать парк, а через сервис диагностики разбирать сбои и обновлять прошивки удалённо.

<a id="empire-of-bloom-ai-agents"></a>

#### AI-агенты для операторов контейнерных ферм (2025)

**Проблема.** Операторы вручную настраивали каждое устройство в контейнере: свет, полив, климат. Новый режим выращивания применялся долго, а проверка идеи вроде «продлить световой день на 20 %» означала перенастройку всех устройств. Заказчик хотел пробовать режимы быстрее с помощью агента. Мы предложили решение в конце 2024 года, и я разработал его за полгода в 2025-м.

**Агент режимов выращивания.** Оператор описывает гипотезу. Агент опирается на датасет роста растений, собранный специалистами заказчика, на эксплуатационную документацию (PDF, wiki, тикеты) и на текущее состояние контейнера и предлагает настройки устройств. Изменения применяются только после подтверждения оператором, а жёсткие пределы блокируют критические значения, например подачу воды сверх объёма ёмкости.

<a id="empire-of-bloom-ai-design"></a>

**Агент диагностики.** Через RAG агент находит релевантные фрагменты эксплуатационной документации и журналов обслуживания. Показания нужного контейнера он запрашивает напрямую и передаёт модели в структурированном виде. Оператор получает объяснение со ссылками на источники и черновик отчёта об инциденте для проверки.

**Архитектура.** Semantic Kernel управляет Azure OpenAI и локально развёрнутыми open-weight моделями. Задача по расписанию извлекает текст из документов, разбивает его на фрагменты, строит эмбеддинги и обновляет Qdrant. Состояние контейнеров берётся из PostgreSQL. Сервисы работают в Kubernetes на собственной инфраструктуре компании. Я построил их сам и консультировался с внутренней командой, которая запускала ассистентов в других проектах.

**Управление устройствами по мобильной связи.** Контейнеры подключены через мобильную сеть с нестабильным покрытием. Перепробовав несколько вариантов, я остановился на бортовом MQTT-клиенте, который переводит команды в Modbus по RS-485 для управления устройствами. MQTT-брокер принимает данные устройств и синхронизирует их с базой.

**Проверка.** Я собрал датасет сбоев устройств и связи из ситуаций, с которыми мы сталкивались при доработке контейнеров, и из отчётов об инцидентах, предоставленных заказчиком, и проверил на нём агентов. Ответы агентов проверяли специалисты с агрономическим образованием.

**Статус.** Агенты прошли пилот на экспериментальных контейнерах на полигоне заказчика: операторы могли управлять устройствами через ассистента. Данные об урожае заказчик не раскрывал. После пилота я вернулся в проект eCommerce.

<a id="gz-dkh-ecommerce"></a>

### eCommerce

Присоединился к действующему отделу маркетинга как инженер. Бизнесу нужно было понимать, с чем обращаются покупатели и какую часть входящего потока обрабатывает AI-ассистент.

- **Аналитика обращений.** Связал входящие обращения с данными об их обработке. Бизнес мог видеть, с чем обращались покупатели, и сопоставить весь поток с обращениями, которые обработал ассистент.
- **Обработка обращений.** Для свободного текста ассистент получал сведения из каталога и справочных документов через RAG. Этот контекст использовался для анализа обращения.
- **Эксплуатационные показатели.** В аналитике также были видны объём обработки локальной моделью и фактический расход токенов.

**Стек:** C#, .NET 8, EF Core, CQRS, DDD, PostgreSQL, RabbitMQ, TypeScript, Next.js 14, React.

### Client engagement 2019 – 2022 (global telecom / electronics multinational)
Три ротационные delivery за 2.5 года:
- **Marketing Campaign Manager** (2021-2022) — Платформа планирования кампаний, сегментация аудитории, real-time отслеживание конверсии. Стек: C#, .NET Core, EF Core, CQRS, DDD, PostgreSQL, RabbitMQ, SignalR, TypeScript, Vue 3, Chart.js.
- **Dealer Portal** (2020-2021) — Управление заказами, отслеживание поставок, маркетинговые материалы, интеграция с ERP. Стек: C#, .NET Core, EF Core, PostgreSQL, RabbitMQ, MQTT, TypeScript, Vue 3, Vite.
- **Production Line Monitor** (2019-2020) — Real-time мониторинг производственных линий, OEE / простои / выход продукции. Стек: C#, .NET Core, SignalR, PostgreSQL, TypeScript, Vue, D3.js, Docker.


---

<a id="blueberry"></a>

## Blueberry Consultants Ltd — enterprise SaaS-контракт (Декабрь 2019 – Февраль 2020)

Краткосрочный контракт-подработка (британская софтверная консалтинговая компания) параллельно основной занятости — full-stack вклад в две enterprise-платформы.

### Remedi — Healthcare / Care Homes Management Platform
- Роль: Full-Stack Engineer (Contract)
- Описание: CRM-платформа для заказа медикаментов и управления домами престарелого ухода. Разрабатывал бэкенд-функциональность и API-интеграции, участвовал в улучшении архитектуры системы.
- Технологии: AngularJS, Angular, .NET Core, ASP.NET Core, MySQL, REST API, Web API

### GEMS — HR / Recruitment CRM Platform
- Роль: Full-Stack Engineer (Contract)
- Описание: Для CRM подбора персонала реализовал обработку резюме DOC/DOCX, просмотр и конвертацию PDF, а также функции для соблюдения GDPR. Создал внутреннюю библиотеку для работы компонентов Kendo UI с данными и подключил внешние API, в том числе сервисы поиска адресов и почтовых индексов.
- Технологии: AngularJS, TypeScript, .NET, ASP.NET, MS SQL Server, Kendo UI, REST API, Web API, обработка DOC/DOCX, PDF, GDPR

---

<a id="ppc-entourage"></a>

## PPC Entourage — оптимизация рекламы Amazon (Сентябрь 2021 – Декабрь 2021)

Краткосрочный контракт-подработка параллельно основной занятости — инженерия с фокусом на производительность для SaaS-платформы оптимизации Amazon PPC.

### PPC Entourage — платформа на Amazon Ads & Seller API
- Роль: Software Engineer (Contract)
- Продолжительность: Сентябрь 2021 – Декабрь 2021
- Описание: Профилировал приложение на AWS и доработал React-интерфейс управления рекламой, чтобы он быстрее реагировал на действия продавцов Amazon.
- Технологии: React, Node.js, PostgreSQL, AWS

---

<a id="emg"></a>

## Европейская медиагруппа (ЕМГ) — внутренняя автоматизация медиа-холдинга (Июль 2013 – Апрель 2015)

### Корпоративная система бюджетного планирования (Web Expenses)
- Роль: Full-Stack Developer
- Продолжительность: Август 2013 – Апрель 2015
- Описание: Разработал Web Expenses на ASP.NET Web Forms. В системе сотрудники могли распределять бюджет по проектам, задачам и заявкам.
- Технологии: C#, .NET Framework, ASP.NET Web Forms, ADO.NET, MS SQL, Transact-SQL, LINQ, JavaScript, jQuery, Bootstrap, TFS, IIS


### Платформа поиска по базе знаний (ITpedia)
- Роль: Developer
- Продолжительность: Май 2014 – Сентябрь 2014
- Описание: Система поиска по базе знаний — умный поиск решений на основе курированной базы знаний и описания пользовательской ситуации. Помогает внутренним пользователям быстрее находить решения.
- Технологии: C#, .NET Framework, WinForms, Telerik, ADO.NET, MS SQL, Transact-SQL, TFS


### Внутренняя система техподдержки и запросов (HelpDesk + AddInn)
- Роль: Developer
- Продолжительность: Июль 2013 – Июль 2014
- Описание: Внутренняя система техподдержки и обслуживания запросов. Управление заявками, workflow обработки, интеграция с внутренними директориями.
- Технологии: C#, .NET Framework, WinForms, Telerik, ADO.NET, MS SQL, Transact-SQL, TFS


---

<a id="himoil"></a>

## ООО «Химоил» — автоматизация бизнес-процессов (Ноябрь 2008 – Февраль 2013)

### Система автоматизации бизнес-процессов (ХиМ)
- Роль: Developer
- Продолжительность: Январь 2010 – Февраль 2013
- Описание: Перешёл из системного администрирования в разработку. Создал «ХиМ», внутреннее приложение для автоматизации рабочих операций на C#, WinForms и MS SQL.
- Технологии: C#, .NET Framework, WinForms, ADO.NET, MS SQL, Transact-SQL


---

<a id="earlier-roles"></a>

## Ранние роли

- **DEPO Computers** (Март 2013 – Июнь 2013) — Инженер. Оптимизация хранимых процедур и T-SQL-запросов для обработки статистики в OLAP-кубах. Стек: Transact-SQL, MS SQL.
