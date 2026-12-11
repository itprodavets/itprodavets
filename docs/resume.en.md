# Denis Kharchenko — Senior Forward Deployed AI Engineer

I'm a hands-on engineer with 15+ years in enterprise software and 6+ years embedded in client teams. I've worked on a cross-border marketplace at GZ DKH since 2019. I started in the catalog, then led integrations with Facebook, Instagram and Shopify and set up scheduled inventory reconciliation. Today I develop the platform the marketing team uses to build audiences and run campaigns. I moved segmentation into a dedicated service with incremental updates, added email validation at lead capture and built ClickHouse reports that link shopper inquiries to AI assistant activity.

On a separate project for Empire of Bloom, I built and piloted two AI agents on experimental grow containers. One proposes device settings and applies them within predefined limits after operator approval. The other uses documentation and telemetry to explain failures and draft incident reports.

I founded Xnata and built its multi-tenant commerce and content platform as the sole engineer. The Tea Community encyclopedia and Tea Express store run on its storefront engine, and two B2B clients use the platform in paid pilots. I built an MCP gateway scoped to the caller's permissions and tenant data, evaluated catalog search and assistant responses with OpenEvals and used Langfuse to inspect traces.

[itprodavets@gmail.com](mailto:itprodavets@gmail.com) · [WhatsApp](https://wa.me/85291534925) · [LinkedIn](https://www.linkedin.com/in/denis-kharchenko-dotnet-golang-ai/) · [GitHub](https://github.com/itprodavets) · [Telegram](https://t.me/itprodavets) · [Reddit](https://www.reddit.com/user/itprodavets/)

- **LLM & agents:** Azure OpenAI and Semantic Kernel (client pilot), OpenAI, Claude API, Qwen, DeepSeek, Llama, Ollama, MCP
- **RAG & data:** Qdrant, PostgreSQL, TimescaleDB, ClickHouse, Redis
- **Observability & AI evaluation:** OpenTelemetry, Prometheus/Grafana, OpenEvals, Langfuse
- **Languages:** C#, Python, TypeScript, Go
- **Integrations:** REST, gRPC, RabbitMQ, Facebook/Instagram and Shopify APIs, Telnyx, SendGrid, MQTT, Modbus RS-485
- **Delivery:** Docker, Kubernetes, Terraform, GitLab CI, Vault, AWS, Next.js, React

## Commercial Experience

### GZ DKH Innovation Technology

*Production systems for enterprise clients in e-commerce, marketing, IoT and industrial automation. [Client projects](./projects.en.md#gz-dkh)*

#### Lead Forward Deployed AI Engineer | Sep 2024 – Present

- **eCommerce · AI assistant:** Linked incoming shopper inquiries to their processing records in ClickHouse. Web reports let marketing and management see what shoppers asked and which inquiries the local model handled. [Assistant case](./projects.en.md#gz-dkh-ecommerce-assistant)
- **eCommerce · Marketing platform:** Added chat and voice input for building audiences, moved segments to a dedicated service with incremental updates, and added email verification for lead capture. [Marketing platform case](./projects.en.md#gz-dkh-marketing-platform)
- **eCommerce · Email delivery reliability:** Set up automatic failover from SendGrid to Resend and sender-domain health checks.
- **Empire of Bloom (2025):** Built and piloted two agents on experimental grow containers. One proposes device settings and applies them only after operator approval and within hard limits. The other explains failures and drafts incident reports. [AI agents case](./projects.en.md#empire-of-bloom-ai-agents)

**Stack:** C#, .NET 10, Python, Semantic Kernel, Azure OpenAI, open-weight LLMs, Qdrant, ClickHouse, MQTT, Kubernetes

#### Technical Lead | Sep 2023 – Sep 2024

- **eCommerce · Channel integrations:** Led the team connecting catalog, ads, orders and stock with Facebook, Instagram and Shopify. Designed a shared catalog model, per-channel adapters, a RabbitMQ queue for API limits and scheduled stock reconciliation. [Integrations case](./projects.en.md#gz-dkh-ecommerce-integrations)

**Stack:** C#, .NET, PostgreSQL, RabbitMQ, Redis, Facebook/Instagram and Shopify APIs, Kubernetes

#### Senior Full-Stack Engineer | Sep 2019 – Sep 2023

- **Empire of Bloom** (2022–2023): Built the Go fleet tracking backend for real-time container telemetry and led the team on a separate .NET service for remote diagnostics, failure alerts and over-the-air firmware updates. [Architecture case](./projects.en.md#empire-of-bloom-technical-lead)
- **eCommerce catalog** (from 2019): Added SKU variants and bundles. Split packaging into its own service so another team could build a packaging generator on top of it. [Catalog case](./projects.en.md#gz-dkh-ecommerce-catalog)
- **Telecom / electronics client** (2019–2022): Production-line monitoring, an ERP-connected dealer portal and a campaign planning platform with conversion tracking. [Client projects](./projects.en.md#gz-dkh-telecom-2019-2022)

**Stack:** C#, .NET, Go, FreeRTOS (C/C++), PostgreSQL, TimescaleDB, RabbitMQ, MQTT, Vue, Kubernetes

---

### Xnata — Multi-tenant Commerce and Content Platform

*My SaaS platform for commerce and content sites. [Projects](./projects.en.md#personal-projects)*

#### Founder | Feb 2025 – Present

- **Product and paid pilots:** Built the platform as its sole engineer. Two paid B2B pilots cover tea and textiles/tailoring. The [tea.community](https://tea.community) wiki and [tea.express](https://tea.express) store run on the same Liquid engine.
- **AI access:** Built an MCP gateway for catalog, storefront, order and search tools, scoped to the caller's permissions and tenant data. I use it to fill catalogs and set up storefronts. Buyer chat is in testing.
- **AI evaluation:** Used OpenEvals to evaluate catalog search relevance and `AssistantService` responses. Inspected traces in Langfuse to investigate responses. [Evaluation case](./projects.en.md#xnata-ai-evaluation)
- **Storefront engine:** Optimized the C# Liquid engine's data queries, including removing redundant product calls, and made theme saves conflict-safe with revision checks in .NET/PostgreSQL and a conflict dialog in React. [Performance case](./projects.en.md#xnata-storefront-performance) · [Editor case](./projects.en.md#xnata-storefront-editor)
- **AI-assisted delivery:** Codex across repositories with versioned rules and hooks, agent orchestration in Python and the Claude API, and GitLab CI checks before merge. [Codex workflow](./projects.en.md#xnata-codex-workflow)
- **AI search discovery:** Fixed crawler access on the tea sites. Their pages are indexed, and I track citations in AI answers separately. [Case study](./projects.en.md#xnata-tea-ai-search)

**Stack:** C#, .NET 10, Python, PostgreSQL, RabbitMQ, MCP, Qdrant, Claude API, Next.js, Docker

---

### PPC Entourage · Contract

*SaaS for Amazon sellers; short contract alongside primary employment. [Projects](./projects.en.md#ppc-entourage)*

#### Software Engineer | Sep 2021 – Dec 2021

Investigated slow dashboards and delays in Amazon Ads API sync with Node.js profiling, PostgreSQL slow-query logs and CloudWatch metrics. Our two-person team added caching and batched Amazon API calls, cut unnecessary React re-renders and downsized AWS instances.

**Stack:** React, Node.js, PostgreSQL, AWS (EC2, RDS, Lambda, S3, CloudWatch)

---

### Blueberry Consultants Ltd · Contract

*UK software consultancy; short remote contract in a team of 2–4 engineers. [Projects](./projects.en.md#blueberry)*

#### Senior Full-Stack Engineer | Dec 2019 – Feb 2020

- **Remedi:** Monthly repeat medicine ordering for care homes, with orders sent to the partner pharmacy over a REST API, plus medication records and inspection reports.
- **GEMS:** Résumé parsing into candidate records with our own and an external parser, PDF conversion, and GDPR retention and erasure.

**Stack:** C#, ASP.NET Core, Angular, TypeScript, MS SQL Server, MySQL

---

### KPMG

*Tax reporting and BEPS compliance software. [Projects](./projects.en.md#kpmg)*

#### Technical Lead | May 2018 – Sep 2019

Led development of Smart Tax Solution, a tax reporting and compliance platform. I owned the architecture, reviewed code and migrated the codebase from .NET Framework to .NET Core.

#### Senior Full-Stack Engineer | May 2017 – May 2018

Designed workflows and REST/OData APIs for the BEPS Automation Tool. The service automated tax notifications and reporting for BEPS compliance.

**Stack:** C#, .NET, ASP.NET Web API, OData, MS SQL, Angular, TypeScript

---

### Dom PK LLC

*Government information systems for Russian ministries: health, education and energy. [Projects](./projects.en.md#dom-pk)*

#### Technical Lead | Apr 2016 – Apr 2017

Led data architecture, API design and analytics for the Ministry of Health's blood donation system. On a separate project, I built interactive D3.js dashboards for national indicators.

#### Senior Full-Stack Engineer | Apr 2015 – Apr 2016

Built APIs and web interfaces for national exam results, the TESLA industry events portal and two systems for the energy balancing market. I integrated CryptoPro digital signatures into the energy market portal.

**Stack:** C#, .NET Framework, ASP.NET Web API, MSSQL, AngularJS, D3.js

---

### Earlier Experience

- **European Media Group (EMG)** · Full-Stack Engineer · Jul 2013 – Apr 2015 — built Web Expenses in ASP.NET Web Forms for allocating budgets to projects, tasks and requests. Maintained broadcast statistics systems and developed HelpDesk and ITpedia tools. [Projects](./projects.en.md#emg)
- **DEPO Computers** · Engineer · Mar 2013 – Jun 2013 — optimized T-SQL queries and stored procedures for OLAP cube statistics and internal reporting. [Project](./projects.en.md#earlier-roles)
- **Himoil LLC** · Software Engineer · Nov 2008 – Feb 2013 — moved from systems administration into development and built HiM, an internal operations app in C#, WinForms and SQL Server. [Project](./projects.en.md#himoil)
- **Profit-K LLC** · PC Operator · May 2008 – Nov 2008 — supported the company website and SMS gateway.

## Education

**[Academy of Marketing and Social Information Technologies (IMSIT)](https://imsit.ru/)**, Krasnodar — Specialist Degree (Engineer), 2013 · Higher Education

**[Krasnodar College of Management, Informatization and Service](https://ktyis.ru/)**, Krasnodar — Technician, 2009 · Secondary Vocational Education

## Languages

Russian (Native) · English (B2) · Chinese (HSK4)
