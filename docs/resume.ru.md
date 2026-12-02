# Денис Харченко

Hands-on Senior Forward Deployed AI Engineer: довожу LLM-системы от discovery с заказчиком до продакшена внутри инфраструктуры клиента. Построил MCP-шлюз, через который AI-агенты выполняют действия в мульти-тенантной commerce-платформе с той же авторизацией и изоляцией тенантов, что и операторы-люди; RAG-ассистента, который диагностирует сбои IoT-флота по документации, журналам обслуживания и телеметрии; agentic-процесс разработки, позволяющий одному инженеру вести платформу из 40+ сервисов. За этим 15+ лет enterprise-систем в IoT, e-commerce, здравоохранении, госсекторе и налоговом комплаенсе, из них последние 6+ лет внутри клиентских команд.

[itprodavets@gmail.com](mailto:itprodavets@gmail.com) · [WhatsApp](https://wa.me/85291534925) · [LinkedIn](https://www.linkedin.com/in/itprodavets/) · [Telegram](https://t.me/itprodavets) · [Reddit](https://www.reddit.com/user/itprodavets/)

- **AI / LLM:** Claude API, OpenAI, Azure OpenAI, AWS Bedrock, Ollama; Semantic Kernel, MCP, RAG, embeddings, semantic search, Qdrant; OpenEvals (golden sets, LLM-as-judge), Langfuse, guardrails, structured outputs, tool use, prompt caching, контроль стоимости и задержки
- **Языки:** C#, Go, Python, TypeScript, JavaScript, SQL, C/C++, Bash
- **Бэкенд и данные:** .NET 10 / ASP.NET Core, gRPC, REST, GraphQL, RabbitMQ, SignalR, MQTT, MediatR; PostgreSQL, TimescaleDB, ClickHouse, MongoDB, Redis, MS SQL, MySQL; микросервисы, DDD, CQRS, event-driven
- **Фронтенд и приложения:** Next.js 16, React 19, Vue 3, Angular, Tailwind CSS 4, Avalonia (десктоп / Android), Telegram Mini App
- **Инфраструктура и observability:** AWS, Azure, Docker, Kubernetes, Terraform, GitLab CI, GitHub Actions, Cloudflare, OpenTelemetry, Prometheus/Grafana, Seq

## Коммерческий опыт

### Xnata — мульти-тенантная commerce/content-платформа (свой продукт)

*SaaS для commerce- и content-витрин: доменные основатели запускают магазины, wiki и маркетплейсы без переписывания инженерии. Работает у 2 платящих B2B-клиентов и на [tea.community](https://tea.community) (чайная wiki) и [tea.express](https://tea.express) (локальный магазин в Китае с отправкой по всему миру). [Проекты](./projects.ru.md#personal-projects)*

#### Founder | 2025 – наст. время

Проектирую и строю платформу end-to-end в одиночку: 41 runtime-проект (29 backend-сервисов, 3 gateway, 3 UI, 6 workers/tools), от границ сервисов и gRPC-контрактов до storefront runtime, AI-доступа, operations-приложений, деплоя и observability. Построил с нуля своими руками; теперь развиваю во многом через AI-ассистированную разработку. Публичный сайт: [xnata.com](https://xnata.com).

- **Оркестрация агентов и рабочие процессы:** оркеструю AI-агентов и sub-агентов разработки по всем репозиториям платформы: выполнение инструментов, сборка контекста (компактный постоянный набор, остальное по запросу), версионируемые правила и подгружаемые skills, hooks с обязательными проверками действий агентов, трекер задач с отслеживаемыми планами, переживающий сжатие контекста, проверки сборки и тестов, без доказательств которых работа не считается готовой, и точки одобрения человеком (human-in-the-loop).
- **Интеграции с инженерными системами:** подключаю агентов к GitLab, CI/CD и observability (Seq, Prometheus/Grafana) через MCP и API.
- **AI-доступ (MCP):** построил McpGateway, через который LLM-агенты действуют в платформе, а не только отвечают в чате: типизированные инструменты над каталогами, витринами, заказами, поиском и семантическим извлечением превращаются в gRPC-вызовы платформы под API-ключами и scopes; инструменты разделены на три уровня: только чтение, действие и предложение действия, которое выполняется после одобрения человеком; каждый вызов проходит ту же авторизацию и изоляцию тенантов (tenant_id + row-level security), что и UI для людей, без отдельного пути для агентов, который пришлось бы синхронизировать.
- **Поиск и извлечение:** SearchService и AssistantService поверх векторного поиска Qdrant; EmbeddingWorker с Ollama как основным путём и OpenAI как резервным; аналитика в ClickHouse.
- **Оценка качества и LLM observability:** наборы OpenEvals (golden sets, LLM-as-judge) для качества ассистента и поиска, трассировка в Langfuse с учётом стоимости и задержки, structured outputs и guardrails на ответах модели, prompt caching.
- **Архитектура платформы:** сервисы по bounded context на .NET 10 с общими платформенными библиотеками, gRPC-контрактами, outbox/inbox поверх RabbitMQ, Keycloak/OIDC и observability через OpenTelemetry, Prometheus/Grafana и Seq.
- **Storefront runtime:** Shopify-style themes-as-code с Liquid SSR, темы Live/Draft/Backup, собственные домены/SSL, визуальный редактор и CLI `dkh-theme`; обе чайные витрины работают из одного бандла темы в git без форков.
- **Operations-приложения:** сервисы корзины, заказов, склада, логистики и таможни; приложения на Avalonia (десктоп/Android) для склада, инспекции и POS со сканированием штрихкодов, чеками ESC/POS и этикетками ZPL.

**Стек:** C# 14, .NET 10, Python, gRPC, PostgreSQL, Redis, RabbitMQ, Qdrant, Ollama, OpenAI, MCP, OpenEvals, Langfuse, Next.js 16, React 19, TypeScript, Keycloak, Docker, Kubernetes, Terraform, GitLab CI

---

### GZ DKH Innovation Technology

*Разработка для enterprise-клиентов в IoT, e-commerce и промышленной автоматизации: платформа умных контейнеров Empire of Bloom и глобальная телеком / электронная корпорация. [Проекты](./projects.ru.md#gz-dkh)*

#### Lead Forward Deployed AI Engineer | Сен 2024 – наст. время

Вывожу в прод AI внутри бизнеса клиента: ассистенты и LLM-агенты, заземлённые на данных бизнеса через RAG, плюс маркетинговый слой и лидогенерация в e-commerce платформе Empire of Bloom.

- **LLM-приложения и RAG:** AI Operations Assistant для диагностики флота: документация и журналы обслуживания индексируются и извлекаются через RAG, а телеметрия запрашивается и считается и передаётся модели как структурированный контекст; ответы ссылаются на источники, а каждая диагностика превращается в черновик отчёта об инциденте, который оператор правит, а не пишет с нуля.
- **Оценка качества и guardrails:** регрессионные наборы OpenEvals (golden sets, LLM-as-judge) для операционного ассистента, трассировка в Langfuse по стоимости и задержке, structured outputs и guardrails на ответах ассистента.
- **Копайлоты:** ассистенты для операций, поддержки и продаж, заземлённые на собственных данных клиента.
- **Лидогенерация:** маркетинговый модуль, который захватывает, оценивает и распределяет лидов из веб- и маркетингового трафика.
- **Интеграция в продакшен:** ассистенты работают как сервисы внутри платформы клиента поверх gRPC/REST, Redis и RabbitMQ, на PostgreSQL и TimescaleDB.

**Стек:** Semantic Kernel, Azure OpenAI, Qdrant, MCP, OpenEvals, Langfuse, C#, .NET 9, Go, gRPC, PostgreSQL, TimescaleDB, Redis, RabbitMQ

#### Technical Lead | Сен 2023 – Сен 2024

Вёл архитектуру и команду на IoT-платформе умных контейнеров Empire of Bloom — от прошивки FreeRTOS до серверных сервисов и пайплайнов телеметрии.

- **Техническое лидерство:** отвечал за архитектуру прошивки, бэкенда и телеметрии; менторил команду.
- **Удалённая диагностика:** выпустил Container Diagnostics Service с OTA-обновлениями и алертингом при критических сбоях.
- **Доставка прошивок:** выстроил OTA-инфраструктуру для continuous firmware delivery.
- **Телеметрия:** данные устройств по MQTT и Modbus в пайплайны PostgreSQL/TimescaleDB, мониторинг в Prometheus и Grafana.

**Стек:** C#, .NET 9, Go, FreeRTOS (C/C++), gRPC, SignalR, MQTT, Modbus, RabbitMQ, PostgreSQL, TimescaleDB, Redis, Docker, Kubernetes, Terraform

#### Senior Full-Stack Engineer | Сен 2019 – Сен 2023

Работал внутри клиентских команд, выводил продакшен-системы end-to-end.

- **Production Line Monitor** (телеком / электроника, 2019–2020): real-time IoT-мониторинг производственных линий с OEE, простоями и выходом годных.
- **Dealer Portal** (2020–2021): заказы, отслеживание отгрузок, маркетинговые материалы и интеграция с ERP.
- **Marketing Campaign Manager** (2021–2022): планирование кампаний, сегментация аудитории и real-time отслеживание конверсий.
- **Empire of Bloom** (с 2022): запустил платформу — мультиплатформенный eCommerce и real-time Fleet Tracking Platform на Go.

**Стек:** C#, .NET Core, EF Core, Go, gRPC, RabbitMQ, SignalR, MQTT, PostgreSQL, TimescaleDB, TypeScript, Vue 3, Next.js, React

---

### PPC Entourage · Contract

*SaaS для продавцов Amazon: автоматическое управление рекламными кампаниями и ставками через Amazon Advertising и Seller API. [Проекты](./projects.ru.md#ppc-entourage)*

#### Software Engineer | Сен 2021 – Дек 2021

Краткосрочный контракт параллельно основной занятости, фокус на производительности.

- **Стоимость инфраструктуры:** профилировал и оптимизировал продукт, чтобы он работал экономнее на AWS, снизив затраты на инфраструктуру.
- **Отзывчивость:** ускорил интерфейс, чтобы приложение ощутимо быстрее работало для клиентов.

**Стек:** React, Node.js, PostgreSQL, AWS

---

### Blueberry Consultants Ltd · Contract

*Британская софтверная консалтинговая компания; краткосрочный контракт параллельно основной занятости. [Проекты](./projects.ru.md#blueberry)*

#### Senior Full-Stack Engineer | Дек 2019 – Фев 2020

Full-stack фичи для двух enterprise SaaS-платформ: Remedi — CRM в здравоохранении для заказа медикаментов и домов престарелого ухода, и GEMS — высоконагруженная recruitment CRM (сотни компаний, тысячи пользователей в день), включая парсинг CV (DOC/DOCX, PDF), GDPR-функциональность и сторонние интеграции.

**Стек:** C#, .NET Core, ASP.NET Core, Angular, AngularJS, TypeScript, Kendo UI, MS SQL Server, MySQL

---

### KPMG

*Платформы налогового комплаенса для налоговых органов по всему миру. [Проекты](./projects.ru.md#kpmg)*

#### Technical Lead | Май 2018 – Сен 2019

Вёл команду и архитектуру Smart Tax Solution — сервиса оптимизации налоговых процессов и комплаенса.

- **Техническое лидерство:** принимал ключевые технические решения, проводил код-ревью.
- **Миграция:** перевёл кодовую базу с .NET Framework на .NET Core.
- **Архитектура:** CQRS и DDD поверх ASP.NET Web API и OData; фронтенд на Angular 8 с визуализацией на D3.js.

#### Senior Full-Stack Engineer | Май 2017 – Май 2018

Спроектировал и построил BEPS Automation Tool — налоговые уведомления и отчётность для комплаенса по BEPS (Base Erosion and Profit Shifting): бэкенд на ASP.NET с REST API и OData-эндпоинтами, фронтенд на Angular с визуализацией на D3.js.

**Стек:** C#, .NET Core / .NET Framework, ASP.NET Web API, EF Core, OData, CQRS, DDD, MS SQL, Angular 8 / AngularJS, TypeScript, D3.js, DevExpress

---

### ООО «Дом ПК»

*Государственные информационные системы для министерств: здравоохранение, образование, энергетика. [Проекты](./projects.ru.md#dom-pk)*

#### Technical Lead | Апр 2016 – Апр 2017

- **Система регуляторных данных донорства крови (Минздрав):** вёл архитектуру данных, REST API и интеграцию регуляторного комплаенса.
- **Дашборд социально-политических метрик:** аналитические дашборды на D3.js для поддержки решений госслужащих.

#### Senior Full-Stack Engineer | Апр 2015 – Апр 2016

Информационно-аналитические системы для госучреждений: REST API, интерактивные дашборды, оптимизация MSSQL.

- **ФИС ГИА:** приём данных и обработка результатов ЕГЭ.
- **Портал отраслевых событий (TESLA):** каталог событий, регистрация и админ-панель.
- **Балансирующий энергорынок:** портал участников и автоматизация планирования, электронная подпись CryptoPro.

**Стек:** C#, .NET Framework, ASP.NET Web API / Web Forms, EF, Dapper, ADO.NET, MSSQL, AngularJS, Angular 2, Knockout JS, jQuery, D3.js, Telerik, DevExpress, TeamCity, CryptoPro

---

### Ранний опыт

- **Европейская медиагруппа (ЕМГ)** · Full-Stack Engineer · Июл 2013 – Апр 2015 — первая в компании веб-система бюджетного планирования (ASP.NET Web Forms), системы статистики радиовещания, WinForms-приложения для техподдержки и базы знаний. [Проекты](./projects.ru.md#emg)
- **DEPO Computers** (производитель компьютеров) · Инженер · Мар 2013 – Июн 2013 — оптимизация T-SQL и обработки статистики в OLAP-кубах; системы отчётности для принятия решений.
- **ООО «Химоил»** · Инженер-программист · Ноя 2008 – Фев 2013 — за год вырос из системного администратора в инженера-программиста; построил систему автоматизации бизнес-процессов «ХиМ» (C#, WinForms, MSSQL), существенно сократившую время выполнения задач. [Проекты](./projects.ru.md#himoil)
- **ООО «Профит-К»** · Оператор-ПК · Май 2008 – Ноя 2008 — IT-поддержка и эксплуатация сайта; первое практическое знакомство со скриптами и базами данных.

## Образование

**[Академия маркетинга и социально-информационных технологий (ИМСИТ)](https://imsit.ru/)**, Краснодар — Инженер (Специалитет), 2013 · Высшее образование

**[ЧОУ СПО Краснодарский техникум управления, информатизации и сервиса](https://ktyis.ru/)**, Краснодар — Техник, 2009 · Среднее специальное образование

## Языки

Русский (родной) · Английский (B2) · Китайский (HSK4)
