# Denis Kharchenko

Hands-on Senior Forward Deployed AI Engineer who takes LLM systems from customer discovery to production inside the client's infrastructure. Built an MCP gateway that lets AI agents act on a multi-tenant commerce platform through the same authorization and tenant isolation as human operators, a RAG operations assistant that diagnoses IoT fleet failures from documentation, maintenance logs and telemetry, and an agentic development workflow that lets one engineer run a 40+ service platform. Backed by 15+ years of enterprise systems in IoT, e-commerce, healthcare, government and tax compliance, the last 6+ embedded with client teams.

[itprodavets@gmail.com](mailto:itprodavets@gmail.com) · [WhatsApp](https://wa.me/85291534925) · [LinkedIn](https://www.linkedin.com/in/itprodavets/) · [Telegram](https://t.me/itprodavets) · [Reddit](https://www.reddit.com/user/itprodavets/)

- **Languages:** Go, C#, Python, JavaScript, TypeScript, C++, C, SQL, Bash
- **Backend:** .NET Framework/.NET Core/.NET 10, ASP.NET Core, gRPC, REST/GraphQL, RabbitMQ, SignalR, MQTT, MediatR, FluentValidation
- **Frontend & Apps:** Next.js 16, React 19, TypeScript, Vue.js, Angular, Tailwind CSS 4, DaisyUI, Avalonia (desktop/mobile), Telegram Mini App, WebSocket
- **Databases:** PostgreSQL/MySQL/MSSQL, TimescaleDB, ClickHouse, MongoDB, Redis
- **AI/ML:** OpenAI API, Azure OpenAI, Ollama, Semantic Kernel, RAG, MCP, Qdrant, Embeddings, semantic search
- **Cloud:** Production — AWS (PPC Entourage), Azure OpenAI; architecture-level service mapping — AWS EC2/EKS/Lambda/S3/RDS, Azure AKS/Functions/App Service/Blob Storage/Service Bus, GCP GKE/Cloud Run/Cloud SQL/Pub/Sub/BigQuery/Vertex AI
- **Architecture & DevOps:** Microservices, CQRS, DDD, Event-Driven, Cloud-native, Terraform, Docker, Kubernetes, IAM/VPC networking, Prometheus/Grafana, OpenTelemetry, CI/CD

## Commercial Experience

### Xnata — Multi-tenant Commerce/Content Platform (own product)

*[Xnata, tea.community & tea.express](./projects.en.md#personal-projects)*

#### Founder | 2025 – Present

Building Xnata — a multi-tenant SaaS platform for commerce and content storefronts that lets domain-expert founders launch e-commerce, wiki, and marketplace-like products without redoing the engineering. The current workspace confirms a 41-project runtime portfolio: 29 backend services, 3 gateways, 3 UI surfaces, and 6 workers/tools. I design and build it end-to-end: platform libraries, service boundaries, gRPC contracts, gateway/BFF layer, Shopify-style theme/editor runtime, Liquid SSR, AI/MCP/search layer, operations apps, deployment, and observability. Public platform site: **xnata.com**. Live storefronts: **tea.community** (tea wiki) and **tea.express** (China-local tea store shipping worldwide). Built by hand from the ground up and still growing — now developed largely through AI-assisted engineering.

- **Agent orchestration & workflows:** orchestrate AI coding agents and sub-agents across the platform's repositories: tool execution, context assembly (a slim always-loaded set, the rest pulled in on demand), versioned rules and on-demand skills, a task system with tracked plans that survives context compaction, and build/test gates that require evidence before work counts as done.
- **Engineering integrations:** connect agents to GitLab, CI/CD and observability (Seq, Prometheus/Grafana) through MCP and API integrations.
- **Languages:** C#, TypeScript
- **Backend & API:** .NET 10, C# 14, ASP.NET Core, gRPC/Protocol Buffers, REST/BFF, GraphQL, MediatR, FluentValidation, EF Core, Dapper, RabbitMQ, SignalR, Outbox/Inbox, MCP
- **Storefront/theme runtime:** Liquid, Shopify-style themes-as-code, StorefrontService, StorefrontGateway, `dkh-theme` CLI, Live/Draft/Backup themes, custom domains/SSL, metaobjects, app-blocks, SEO/structured data
- **AI/search/analytics:** OpenAI, Ollama, Qdrant, RAG/embeddings, semantic retrieval, SearchService, AssistantService, EmbeddingWorker, ClickHouse
- **Frontend & Apps:** Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, Lexical, Monaco, Telegram Mini App/PWA, Avalonia desktop/Android
- **Data & infrastructure:** PostgreSQL, MongoDB, Redis, RabbitMQ, S3/MinIO, Keycloak/OIDC/PKCE, Docker, Cloudflare Tunnel/Workers, Serilog, OpenTelemetry, Prometheus/Grafana/Seq, GitLab CI
- **Operations/devices:** Cart/Order/Inventory/Logistics/Delivery/Warehouse/Customs, Media/Notification/Broadcast/Telegram services, ESC/POS, ZPL, PrintAgent, Telegram.Bot/MTProto

---

### GZ DKH Innovation Technology

*[GZ DKH client engagements](./projects.en.md#gz-dkh)*

#### Lead Forward Deployed AI Engineer | Sep 2024 – Present

Build and ship production AI that drives business outcomes — embedded inside the business, not as a vendor demo. Current work: AI assistants and LLM agents grounded on the business's own data via RAG (operations, support, and sales copilots), plus the marketing and lead-generation layer of the eCommerce platform — turning web and marketing traffic into captured, scored, and routed prospects.

- **AI/ML:** Semantic Kernel, Azure OpenAI, RAG, Qdrant, MCP
- **Backend:** Go, C#, .NET 9, gRPC, REST API, Redis, RabbitMQ
- **Databases:** PostgreSQL, TimescaleDB

#### Technical Lead | Sep 2023 – Sep 2024

Led architecture and the team on the Empire of Bloom smart-container IoT platform — from FreeRTOS firmware to backend services and telemetry pipelines. Shipped the Container Diagnostics Service (OTA updates + critical-failure alerting), built OTA infrastructure for continuous firmware delivery, and mentored the team.

- **Backend & Embedded:** C#, .NET 9, Go, FreeRTOS (C/C++), gRPC, SignalR
- **Protocols & DevOps:** MQTT, Modbus, RabbitMQ, Docker, Kubernetes, Prometheus, Grafana
- **Databases:** PostgreSQL, TimescaleDB, Redis

#### Senior Full-Stack Engineer | Sep 2019 – Sep 2023

Embedded in client teams shipping production code. Engagement #1 (telecom / electronics multinational): Production Line Monitor (real-time IoT line monitoring), Dealer Portal (orders, shipments, ERP integration), and Marketing Campaign Manager. From 2022 — started the Empire of Bloom platform: multi-platform eCommerce and the real-time Fleet Tracking Platform (Go).

- **Languages:** C#, Go, JavaScript, TypeScript
- **Backend:** .NET Core, EF Core, CQRS, DDD, gRPC, RabbitMQ, SignalR, MQTT
- **Frontend:** Vue 3, Next.js, React, Chart.js, D3.js, Leaflet.js
- **Databases:** PostgreSQL, TimescaleDB

---

### Blueberry Consultants Ltd · Contract

*[Remedi, GEMS](./projects.en.md#blueberry)*

#### Senior Full-Stack Engineer | Dec 2019 – Feb 2020

Short-term UK contract alongside primary employment — full-stack development of two enterprise SaaS platforms. **Remedi** (CRM for medicine ordering and Care Homes management) — backend functionality and API integrations. **GEMS** (high-load HR/recruitment CRM; hundreds of client companies and thousands of daily users) — frontend/backend features, an internal library for flexible Kendo UI ↔ database interaction, CV/résumé parsing (DOC/DOCX, PDF), GDPR functionality, and third-party DB / Web API / address-search integrations.

- **Languages:** C#, JavaScript, TypeScript
- **Backend:** .NET / .NET Core, ASP.NET Core, Web API, REST API
- **Frontend:** AngularJS, Angular, TypeScript, Kendo UI
- **Databases:** MS SQL Server, MySQL
- **Other:** Document processing (DOC/DOCX, PDF), GDPR, address/postcode search

---

### KPMG

*[Smart Tax Solution, BEPS Automation Tool](./projects.en.md#kpmg)*

#### Technical Lead | May 2018 – Sep 2019

Led the team and architecture on Smart Tax Solution — tax process optimization and compliance for tax authorities worldwide. Drove key technical decisions, migrated the codebase from .NET Framework to .NET Core, and conducted code reviews.

- **Backend:** C#, .NET Core, ASP.NET, Web API, EF Core, LINQ, OData
- **Frontend:** Angular 8, TypeScript, D3.js, Material Design, DevExpress
- **Architecture & Data:** CQRS, DDD, MS SQL

#### Senior Full-Stack Engineer | May 2017 – May 2018

Designed and built the BEPS Automation Tool — tax notification and reporting for BEPS (Base Erosion and Profit Shifting) compliance. Backend on ASP.NET with REST API and OData endpoints; Angular frontend with D3.js data visualization.

- **Backend:** C#, .NET Framework, ASP.NET, Web API, EF, LINQ, OData
- **Frontend:** AngularJS, Angular, TypeScript, D3.js
- **Databases:** MS SQL

---

### Dom PK LLC

*[Blood Donation, National Metrics Dashboard, Energy Market Portal, ФИС ГИА, TESLA](./projects.en.md#dom-pk)*

#### Technical Lead | Apr 2016 – Apr 2017

Led the Blood Donation regulatory data system (Ministry of Health) and the National Social & Political Metrics dashboard — data architecture, REST APIs, analytical dashboards with D3.js, and regulatory-compliance integration.

- **Backend:** C#, .NET Framework, ASP.NET Web API, EF, Dapper, LINQ
- **Frontend:** jQuery, D3.js, Telerik, DevExpress
- **Data & DevOps:** MSSQL, TeamCity, SVN, IIS

#### Senior Full-Stack Engineer | Apr 2015 – Apr 2016

Built information-analytical systems for government institutions (Education, Energy) — Federal Exam Processing (ФИС ГИА), the Industry Events Portal (TESLA), and the Energy Balancing Market portal and planning automation. REST APIs, interactive dashboards, MSSQL optimization, and CryptoPro digital signatures.

- **Backend:** C#, .NET Framework, ASP.NET Web API/Web Forms, EF, Dapper, ADO.NET, LINQ
- **Frontend:** AngularJS, Angular 2, Knockout JS, jQuery, Bootstrap
- **Data & Security:** MSSQL, CryptoPro

---

### European Media Group (EMG)

*[Web Expenses, ITpedia, HelpDesk + AddInn](./projects.en.md#emg)*

#### Full-Stack Engineer | Jul 2013 – Apr 2015

Built the company's first web-based budget planning system on ASP.NET WebForms. Maintained internal broadcasting-statistics systems and developed WinForms desktop applications for the helpdesk and knowledge base.

- **Backend:** C#, .NET Framework, ASP.NET Web Forms, WinForms, ADO.NET
- **Frontend:** jQuery, Bootstrap, Telerik
- **Databases:** MS SQL Server

---

### DEPO Computers

*[Earlier roles](./projects.en.md#earlier-roles)*

#### Engineer | Mar 2013 – Jun 2013

Optimized T-SQL stored procedures and queries for OLAP-cube statistics processing, and built reporting systems for collecting and analyzing company activity to support decision-making. Resolved application performance issues and administered MS SQL databases for reliability and availability.

- **Databases:** MSSQL, Transact-SQL

---

### Himoil LLC

*[Business Process Automation System (ХиМ)](./projects.en.md#himoil)*

#### Software Engineer | Nov 2008 – Feb 2013

Designed and built a business-process automation system (project ХиМ) on C# / .NET Framework / WinForms with MSSQL — significantly cutting task-completion time and improving customer-service quality. Started as a system administrator (infrastructure, backups, reporting, user support) and grew into the software-engineer role within a year.

- **Backend:** C#, .NET Framework, WinForms, ADO.NET
- **Databases:** MSSQL, Transact-SQL

---

### Profit-K LLC

#### PC Operator | May 2008 – Nov 2008

Entry-level role right after college — primarily IT support and website operations: moderating and monitoring the company website, SMS gateway, and internet connectivity. First hands-on contact with scripting and databases — the starting point that set me on the path to software development.

## Education

**[Academy of Marketing and Social Information Technologies (IMSIT)](https://imsit.ru/)**, Krasnodar — Specialist Degree (Engineer), 2013 · Higher Education

**[Krasnodar College of Management, Informatization and Service](https://ktyis.ru/)**, Krasnodar — Technician, 2009 · Secondary Vocational Education

## Languages

Russian (Native) · English (B2) · Chinese (HSK4)
