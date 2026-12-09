# Денис Харченко — Senior Forward Deployed AI Engineer

Hands-on инженер с 15+ годами в корпоративной разработке, из них 6+ лет в командах клиентов. В GZ DKH разработал аналитику AI-ассистента для маркетплейса и провёл пилот двух агентов для операторов контейнерных ферм. Как основатель и единственный инженер Xnata построил мультитенантную торговую платформу и её MCP-шлюз.

[itprodavets@gmail.com](mailto:itprodavets@gmail.com) · [WhatsApp](https://wa.me/85291534925) · [LinkedIn](https://www.linkedin.com/in/denis-kharchenko-dotnet-golang-ai/) · [GitHub](https://github.com/itprodavets) · [Telegram](https://t.me/itprodavets) · [Reddit](https://www.reddit.com/user/itprodavets/)

- **LLM и агенты:** Azure OpenAI, OpenAI, Claude API, Qwen, DeepSeek, Llama, Ollama, Semantic Kernel, MCP
- **RAG и данные:** Qdrant, PostgreSQL, TimescaleDB, ClickHouse, Redis
- **Наблюдаемость:** OpenTelemetry, Prometheus/Grafana
- **Языки:** C#, Python, TypeScript, Go
- **Интеграции:** REST, gRPC, RabbitMQ, API Facebook/Instagram и Shopify, Telnyx, SendGrid, MQTT, Modbus RS-485
- **Поставка и инфраструктура:** Docker, Kubernetes, Terraform, GitLab CI, Vault, AWS, Next.js, React

## Коммерческий опыт

### GZ DKH Innovation Technology

*Разработка и внедрение систем для корпоративных клиентов в e-commerce, маркетинге, IoT и промышленной автоматизации. [Клиентские проекты](./projects.ru.md#gz-dkh)*

#### Lead Forward Deployed AI Engineer | Сен 2024 – наст. время

- **eCommerce · AI-ассистент:** Связал обращения покупателей с данными об их обработке в ClickHouse. В веб-отчётах маркетинг и руководство видят, о чём спрашивали покупатели и какие запросы обработала локальная модель. [Кейс ассистента](./projects.ru.md#gz-dkh-ecommerce-assistant)
- **eCommerce · Маркетинговая платформа:** Добавил чат и голосовой ввод для построения аудиторий, вынес сегменты в отдельный сервис с инкрементальным пересчётом и добавил проверку email при сборе лидов. [Кейс маркетинговой платформы](./projects.ru.md#gz-dkh-marketing-platform)
- **Empire of Bloom (2025):** Разработал двух агентов и провёл пилот на экспериментальных контейнерах. Первый предлагает настройки устройств и применяет их после подтверждения оператора в заданных пределах. Второй объясняет сбои и готовит черновик отчёта. [Кейс AI-агентов](./projects.ru.md#empire-of-bloom-ai-agents)

**Стек:** C#, .NET 10, Python, Semantic Kernel, Azure OpenAI, open-weight LLM, Qdrant, ClickHouse, MQTT, Kubernetes

#### Technical Lead | Сен 2023 – Сен 2024

- **eCommerce · Интеграции с каналами:** Руководил командой интеграций каталога, рекламы, заказов и остатков с Facebook, Instagram и Shopify. Спроектировал единую модель каталога, адаптеры по каналам, очередь RabbitMQ под лимиты API и сверку остатков по расписанию. [Кейс интеграций](./projects.ru.md#gz-dkh-ecommerce-integrations)

**Стек:** C#, .NET, PostgreSQL, RabbitMQ, Redis, API Facebook/Instagram и Shopify, Kubernetes

#### Senior Full-Stack Engineer | Сен 2019 – Сен 2023

- **Empire of Bloom** (2022–2023): Разработал на Go бэкенд отслеживания парка с телеметрией контейнеров в реальном времени и руководил командой при создании отдельного .NET-сервиса удалённой диагностики, оповещений о сбоях и обновления прошивок по воздуху. [Кейс архитектуры](./projects.ru.md#empire-of-bloom-technical-lead)
- **Каталог eCommerce** (с 2019): Добавил SKU-варианты и комплекты, вынес упаковки в отдельный сервис. [Кейс каталога](./projects.ru.md#gz-dkh-ecommerce-catalog)
- **Клиент в телекоме и электронике** (2019–2022): Мониторинг производственных линий, дилерский портал с ERP и платформа планирования кампаний с отслеживанием конверсий. [Проекты клиента](./projects.ru.md#gz-dkh-telecom-2019-2022)

**Стек:** C#, .NET, Go, FreeRTOS (C/C++), PostgreSQL, TimescaleDB, RabbitMQ, MQTT, Vue, Kubernetes

---

### Xnata — мультитенантная платформа для торговли и контента

*Моя SaaS-платформа для магазинов и контентных сайтов. [Проекты](./projects.ru.md#personal-projects)*

#### Founder | Фев 2025 – наст. время

- **Продукт и платные пилоты:** Построил платформу как единственный инженер. Два платных B2B-пилота в чайном и текстильном бизнесе. Энциклопедия [tea.community](https://tea.community) и магазин [tea.express](https://tea.express) работают на одном Liquid-движке.
- **AI-доступ:** Создал MCP-шлюз для каталогов, витрин, заказов и поиска с учётом прав доступа и изоляции данных клиентов. Использую его для наполнения каталогов и настройки витрин. Чат для покупателей в тестировании.
- **Движок витрин:** Оптимизировал запросы C#-движка Liquid, включая устранение лишних запросов товаров, и защитил сохранение тем от конфликтов проверкой версии в .NET/PostgreSQL и диалогом конфликта в React. [Кейс производительности](./projects.ru.md#xnata-storefront-performance) · [Кейс редактора](./projects.ru.md#xnata-storefront-editor)
- **Разработка с AI:** Codex в нескольких репозиториях с версионируемыми правилами и хуками, оркестрация агентов на Python и Claude API, проверки GitLab CI перед слиянием. [Как использовал Codex](./projects.ru.md#xnata-codex-workflow)
- **Видимость в AI-поиске:** Исправил доступ поисковых роботов к чайным сайтам. Страницы проиндексированы, цитирование в ответах AI отслеживаю отдельно. [Кейс](./projects.ru.md#xnata-tea-ai-search)

**Стек:** C#, .NET 10, Python, PostgreSQL, RabbitMQ, MCP, Qdrant, Claude API, Next.js, Docker

---

### PPC Entourage · Contract

*SaaS для продавцов Amazon; краткосрочный контракт параллельно основной занятости. [Проекты](./projects.ru.md#ppc-entourage)*

#### Software Engineer | Сен 2021 – Дек 2021

Через профилирование Node.js, логи медленных запросов PostgreSQL и CloudWatch разобрался с медленными дашбордами и задержками синхронизации с Amazon API. В команде из двух инженеров добавили кэширование, пакетные вызовы API, сократили перерисовки React и уменьшили AWS-инстансы.

**Стек:** React, Node.js, PostgreSQL, AWS (EC2, RDS, Lambda, S3)

---

### Blueberry Consultants Ltd · Contract

*Британская софтверная консалтинговая компания; краткосрочный удалённый контракт в команде из 2–4 инженеров. [Проекты](./projects.ru.md#blueberry)*

#### Senior Full-Stack Engineer | Дек 2019 – Фев 2020

- **Remedi:** Ежемесячный цикл повторных заказов лекарств для домов престарелых с отправкой заказов в аптеку-партнёр через REST API, учёт приёма лекарств и отчёты для инспекций.
- **GEMS:** Разбор резюме в карточки кандидатов собственным и внешним парсером, конвертация PDF, правила хранения и удаления данных по GDPR.

**Стек:** C#, ASP.NET Core, Angular, TypeScript, MS SQL Server, MySQL

---

### KPMG

*ПО для налоговой отчётности и соответствия требованиям BEPS. [Проекты](./projects.ru.md#kpmg)*

#### Technical Lead | Май 2018 – Сен 2019

Руководил разработкой Smart Tax Solution и код-ревью, перевёл кодовую базу с .NET Framework на .NET Core.

#### Senior Full-Stack Engineer | Май 2017 – Май 2018

Спроектировал процессы и REST/OData API для BEPS Automation Tool, который автоматизировал налоговые уведомления и отчётность.

**Стек:** C#, .NET, ASP.NET Web API, OData, MS SQL, Angular, TypeScript

---

### ООО «Дом ПК»

*Государственные информационные системы для министерств: здравоохранение, образование, энергетика. [Проекты](./projects.ru.md#dom-pk)*

#### Technical Lead | Апр 2016 – Апр 2017

Вёл архитектуру данных, API и дашборды на D3.js для системы донорства крови Минздрава и дашборда государственных показателей.

#### Senior Full-Stack Engineer | Апр 2015 – Апр 2016

Разрабатывал API и порталы для обработки результатов экзаменов, отраслевых событий и балансирующего энергорынка, включая электронную подпись CryptoPro.

**Стек:** C#, .NET Framework, ASP.NET Web API, MSSQL, AngularJS, D3.js

---

### Ранний опыт

- **Европейская медиагруппа (ЕМГ)** · Full-Stack Engineer · Июл 2013 – Апр 2015 — веб-система бюджетного планирования, статистика радиовещания и инструменты техподдержки. [Проекты](./projects.ru.md#emg)
- **DEPO Computers** · Инженер · Мар 2013 – Июн 2013 — T-SQL и отчётность на OLAP.
- **ООО «Химоил»** · Инженер-программист · Ноя 2008 – Фев 2013 — перешёл из системного администрирования в разработку и построил внутреннюю систему автоматизации. [Проекты](./projects.ru.md#himoil)
- **ООО «Профит-К»** · Оператор-ПК · Май 2008 – Ноя 2008 — поддержка сайта и SMS-шлюза.

## Образование

**[Академия маркетинга и социально-информационных технологий (ИМСИТ)](https://imsit.ru/)**, Краснодар — Инженер (Специалитет), 2013 · Высшее образование

**[ЧОУ СПО Краснодарский техникум управления, информатизации и сервиса](https://ktyis.ru/)**, Краснодар — Техник, 2009 · Среднее специальное образование

## Языки

Русский (родной) · Английский (B2) · Китайский (HSK4)
