# Денис Харченко

Hands-on Senior Forward Deployed AI Engineer: довожу LLM-системы от discovery с заказчиком до продакшена внутри инфраструктуры клиента. Построил MCP-шлюз, через который AI-агенты выполняют действия в мульти-тенантной commerce-платформе с той же авторизацией и изоляцией тенантов, что и операторы-люди; RAG-ассистента, который диагностирует сбои IoT-флота по документации, журналам обслуживания и телеметрии; agentic-процесс разработки, позволяющий одному инженеру вести платформу из 40+ сервисов. За этим 15+ лет enterprise-систем в IoT, e-commerce, здравоохранении, госсекторе и налоговом комплаенсе, из них последние 6+ лет внутри клиентских команд.

[itprodavets@gmail.com](mailto:itprodavets@gmail.com) · [WhatsApp](https://wa.me/85291534925) · [LinkedIn](https://www.linkedin.com/in/itprodavets/) · [Telegram](https://t.me/itprodavets) · [Reddit](https://www.reddit.com/user/itprodavets/)

- **Языки:** Go, C#, Python, JavaScript, TypeScript, C++, C, SQL, Bash
- **Бэкенд:** .NET Framework/.NET Core/.NET 10, ASP.NET Core, gRPC, REST/GraphQL, RabbitMQ, SignalR, MQTT, MediatR, FluentValidation
- **Фронтенд и приложения:** Next.js 16, React 19, TypeScript, Vue.js, Angular, Tailwind CSS 4, DaisyUI, Avalonia (десктоп/мобайл), Telegram Mini App, WebSocket
- **Базы данных:** PostgreSQL/MySQL/MSSQL, TimescaleDB, ClickHouse, MongoDB, Redis
- **AI/ML:** OpenAI API, Azure OpenAI, Ollama, Semantic Kernel, RAG, MCP, Qdrant, Embeddings, semantic search
- **Облачные платформы:** Production — AWS (PPC Entourage), Azure OpenAI; карта сервисов на уровне архитектуры — AWS EC2/EKS/Lambda/S3/RDS, Azure AKS/Functions/App Service/Blob Storage/Service Bus, GCP GKE/Cloud Run/Cloud SQL/Pub/Sub/BigQuery/Vertex AI
- **Архитектура и DevOps:** Микросервисы, CQRS, DDD, Event-Driven, Cloud-native, Terraform, Docker, Kubernetes, IAM/VPC networking, Prometheus/Grafana, OpenTelemetry, CI/CD

## Коммерческий опыт

### Xnata — мульти-тенантная commerce/content-платформа (свой продукт)

*[Xnata, tea.community и tea.express](./projects.ru.md#personal-projects)*

#### Founder | 2025 – наст. время

Строю Xnata — мульти-тенантную SaaS-платформу для commerce и content-витрин, которая позволяет доменным основателям запускать e-commerce, wiki и marketplace-подобные проекты без переписывания инженерии. В текущем workspace подтверждён runtime-портфель из 41 проекта: 29 backend-сервисов, 3 gateway, 3 UI-поверхности и 6 workers/tools. Проектирую и делаю систему end-to-end: platform libraries, service boundaries, gRPC-контракты, gateway/BFF слой, Shopify-style theme/editor runtime, Liquid SSR, AI/MCP/search слой, operations apps, deployment и observability. Публичный сайт платформы — **xnata.com**. Уже работают витрины **tea.community** (чайная wiki) и **tea.express** (локальный магазин в Китае с отправкой по всему миру). Построил с нуля своими руками и продолжаю развивать — теперь во многом через AI-ассистированную разработку.

- **Оркестрация агентов и рабочие процессы:** оркеструю AI-агентов и sub-агентов разработки по всем репозиториям платформы: выполнение инструментов, сборка контекста (компактный постоянный набор, остальное по запросу), версионируемые правила и подгружаемые skills, трекер задач с отслеживаемыми планами, переживающий сжатие контекста, проверки сборки и тестов, без доказательств которых работа не считается готовой.
- **Интеграции с инженерными системами:** подключаю агентов к GitLab, CI/CD и observability (Seq, Prometheus/Grafana) через MCP и API.
- **Языки:** C#, TypeScript
- **Бэкенд и API:** .NET 10, C# 14, ASP.NET Core, gRPC/Protocol Buffers, REST/BFF, GraphQL, MediatR, FluentValidation, EF Core, Dapper, RabbitMQ, SignalR, Outbox/Inbox, MCP
- **Storefront/theme runtime:** Liquid, Shopify-style themes-as-code, StorefrontService, StorefrontGateway, `dkh-theme` CLI, Live/Draft/Backup themes, custom domains/SSL, metaobjects, app-blocks, SEO/structured data
- **AI/search/analytics:** OpenAI, Ollama, Qdrant, RAG/embeddings, semantic retrieval, SearchService, AssistantService, EmbeddingWorker, ClickHouse
- **Фронтенд и приложения:** Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, Lexical, Monaco, Telegram Mini App/PWA, Avalonia desktop/Android
- **Данные и инфраструктура:** PostgreSQL, MongoDB, Redis, RabbitMQ, S3/MinIO, Keycloak/OIDC/PKCE, Docker, Cloudflare Tunnel/Workers, Serilog, OpenTelemetry, Prometheus/Grafana/Seq, GitLab CI
- **Operations/devices:** Cart/Order/Inventory/Logistics/Delivery/Warehouse/Customs, Media/Notification/Broadcast/Telegram services, ESC/POS, ZPL, PrintAgent, Telegram.Bot/MTProto

---

### GZ DKH Innovation Technology

*[Клиентские проекты GZ DKH](./projects.ru.md#gz-dkh)*

#### Lead Forward Deployed AI Engineer | Сен 2024 – наст. время

Разрабатываю и вывожу в прод AI, который приносит бизнес-результат — встроенный внутрь бизнеса, не vendor demo. Сейчас: AI-ассистенты и LLM-агенты, заземлённые на данных бизнеса через RAG (копайлоты для операций, поддержки и продаж), плюс маркетинговый слой и лидогенерация в составе e-commerce платформы — превращаю веб- и маркетинговый трафик в захваченных, оценённых и распределённых лидов.

- **AI/ML:** Semantic Kernel, Azure OpenAI, RAG, Qdrant, MCP
- **Бэкенд:** Go, C#, .NET 9, gRPC, REST API, Redis, RabbitMQ
- **Базы данных:** PostgreSQL, TimescaleDB

#### Technical Lead | Сен 2023 – Сен 2024

Вёл архитектуру и команду на платформе умных контейнеров Empire of Bloom — от прошивки FreeRTOS до серверных сервисов и пайплайнов телеметрии. Выпустил Container Diagnostics Service (OTA-обновления + алертинг при критических сбоях), выстроил OTA-инфраструктуру для continuous firmware delivery, менторил команду.

- **Бэкенд и embedded:** C#, .NET 9, Go, FreeRTOS (C/C++), gRPC, SignalR
- **Протоколы и DevOps:** MQTT, Modbus, RabbitMQ, Docker, Kubernetes, Prometheus, Grafana
- **Базы данных:** PostgreSQL, TimescaleDB, Redis

#### Senior Full-Stack Engineer | Сен 2019 – Сен 2023

Embedded в клиентских командах, shipping production code. Engagement #1 (телеком / электроника): Production Line Monitor (real-time IoT-мониторинг линий), Dealer Portal (заказы, отгрузки, интеграция с ERP), Marketing Campaign Manager. С 2022 — начал платформу Empire of Bloom: мультиплатформенный eCommerce и real-time Fleet Tracking (Go).

- **Языки:** C#, Go, JavaScript, TypeScript
- **Бэкенд:** .NET Core, EF Core, CQRS, DDD, gRPC, RabbitMQ, SignalR, MQTT
- **Фронтенд:** Vue 3, Next.js, React, Chart.js, D3.js, Leaflet.js
- **Базы данных:** PostgreSQL, TimescaleDB

---

### Blueberry Consultants Ltd · Contract

*[Remedi, GEMS](./projects.ru.md#blueberry)*

#### Senior Full-Stack Engineer | Дек 2019 – Фев 2020

Краткосрочный UK-контракт параллельно основной занятости — full-stack разработка двух enterprise SaaS-платформ. **Remedi** (CRM для заказа медикаментов и управления домами престарелого ухода) — бэкенд-функциональность и API-интеграции. **GEMS** (высоконагруженная HR/recruitment CRM; сотни компаний-клиентов, тысячи пользователей в день) — фичи фронта и бэка, внутренняя библиотека для гибкого взаимодействия Kendo UI с БД, парсинг CV/резюме (DOC/DOCX, PDF), GDPR-функциональность и интеграции со сторонними БД / Web API / поиском адресов.

- **Языки:** C#, JavaScript, TypeScript
- **Бэкенд:** .NET / .NET Core, ASP.NET Core, Web API, REST API
- **Фронтенд:** AngularJS, Angular, TypeScript, Kendo UI
- **Базы данных:** MS SQL Server, MySQL
- **Прочее:** Обработка документов (DOC/DOCX, PDF), GDPR, поиск адресов/индексов

---

### KPMG

*[Smart Tax Solution, BEPS Automation Tool](./projects.ru.md#kpmg)*

#### Technical Lead | Май 2018 – Сен 2019

Вёл команду и архитектуру на Smart Tax Solution — оптимизация налоговых процессов и compliance для налоговых органов по всему миру. Принимал ключевые технические решения, выполнил миграцию кодовой базы с .NET Framework на .NET Core, проводил код-ревью.

- **Бэкенд:** C#, .NET Core, ASP.NET, Web API, EF Core, LINQ, OData
- **Фронтенд:** Angular 8, TypeScript, D3.js, Material Design, DevExpress
- **Архитектура и данные:** CQRS, DDD, MS SQL

#### Senior Full-Stack Engineer | Май 2017 – Май 2018

Спроектировал и построил BEPS Automation Tool — налоговые уведомления и отчётность для compliance по BEPS (Base Erosion and Profit Shifting). Бэкенд на ASP.NET с REST API и OData-эндпоинтами; фронтенд на Angular с визуализацией на D3.js.

- **Бэкенд:** C#, .NET Framework, ASP.NET, Web API, EF, LINQ, OData
- **Фронтенд:** AngularJS, Angular, TypeScript, D3.js
- **Базы данных:** MS SQL

---

### ООО «Дом ПК»

*[Донорство крови, Соц.-полит. дашборд, Энергорынок, ФИС ГИА, TESLA](./projects.ru.md#dom-pk)*

#### Technical Lead | Апр 2016 – Апр 2017

Вёл систему регуляторных данных донорства крови (Минздрав) и дашборд социально-политических метрик — архитектуру данных, REST API, аналитические дашборды на D3.js, интеграцию регуляторного compliance.

- **Бэкенд:** C#, .NET Framework, ASP.NET Web API, EF, Dapper, LINQ
- **Фронтенд:** jQuery, D3.js, Telerik, DevExpress
- **Данные и DevOps:** MSSQL, TeamCity, SVN, IIS

#### Senior Full-Stack Engineer | Апр 2015 – Апр 2016

Строил информационно-аналитические системы для госучреждений (образование, энергетика) — обработка результатов ЕГЭ (ФИС ГИА), портал отраслевых событий (TESLA), портал балансирующего энергорынка и автоматизация планирования. REST API, интерактивные дашборды, оптимизация MSSQL, электронная подпись CryptoPro.

- **Бэкенд:** C#, .NET Framework, ASP.NET Web API/Web Forms, EF, Dapper, ADO.NET, LINQ
- **Фронтенд:** AngularJS, Angular 2, Knockout JS, jQuery, Bootstrap
- **Данные и безопасность:** MSSQL, CryptoPro

---

### Европейская медиагруппа (ЕМГ)

*[Web Expenses, ITpedia, HelpDesk + AddInn](./projects.ru.md#emg)*

#### Full-Stack Engineer | Июл 2013 – Апр 2015

Разработал первую в компании веб-систему бюджетного планирования на ASP.NET WebForms. Поддерживал внутренние системы статистики радиовещания, создавал десктопные приложения на WinForms для службы техподдержки и базы знаний.

- **Бэкенд:** C#, .NET Framework, ASP.NET Web Forms, WinForms, ADO.NET
- **Фронтенд:** jQuery, Bootstrap, Telerik
- **Базы данных:** MS SQL Server

---

### DEPO Computers

*[Ранние роли](./projects.ru.md#earlier-roles)*

#### Инженер | Мар 2013 – Июн 2013

Оптимизировал хранимые процедуры и T-SQL-запросы для обработки статистики в OLAP-кубах, разрабатывал системы отчётности для сбора и анализа данных о деятельности компании в поддержку принятия решений. Устранял проблемы производительности приложений и администрировал базы данных MS SQL (надёжность и доступность).

- **Базы данных:** MSSQL, Transact-SQL

---

### ООО «Химоил»

*[Автоматизация бизнес-процессов (ХиМ)](./projects.ru.md#himoil)*

#### Инженер-программист | Ноя 2008 – Фев 2013

Спроектировал и построил систему автоматизации бизнес-процессов (проект «ХиМ») на C# / .NET Framework / WinForms с MSSQL — существенно сократив время выполнения задач и улучшив качество обслуживания клиентов. Начинал системным администратором (инфраструктура, бэкапы, отчётность, поддержка пользователей) и за год вырос до инженера-программиста.

- **Бэкенд:** C#, .NET Framework, WinForms, ADO.NET
- **Базы данных:** MSSQL, Transact-SQL

---

### ООО «Профит-К»

#### Оператор-ПК | Май 2008 – Ноя 2008

Первая работа после колледжа — в основном IT-поддержка и эксплуатация сайта: модерация и мониторинг сайта компании, SMS-шлюза и интернет-соединения. Здесь впервые на практике соприкоснулся со скриптами и базами данных — отсюда и началась дорога в разработку.

## Образование

**[Академия маркетинга и социально-информационных технологий (ИМСИТ)](https://imsit.ru/)**, Краснодар — Инженер (Специалитет), 2013 · Высшее образование

**[ЧОУ СПО Краснодарский техникум управления, информатизации и сервиса](https://ktyis.ru/)**, Краснодар — Техник, 2009 · Среднее специальное образование

## Языки

Русский (родной) · Английский (B2) · Китайский (HSK4)
