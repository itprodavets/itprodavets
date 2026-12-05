# Denis Kharchenko — Senior Forward Deployed AI Engineer

I build commerce platforms and AI tools for business operations. I have 15+ years in enterprise software, including 6+ years working within client teams. As Xnata's founder and sole engineer, I built a multi-tenant platform for storefronts, catalogs, orders and content, with an MCP gateway that keeps agent operations within assigned permissions. At GZ DKH, I worked on a platform for campaign planning and conversion tracking. On a separate e-commerce project, I built analytics that showed what shoppers asked and which inquiries the AI assistant handled.

[itprodavets@gmail.com](mailto:itprodavets@gmail.com) · [WhatsApp](https://wa.me/85291534925) · [LinkedIn](https://www.linkedin.com/in/denis-kharchenko-dotnet-golang-ai/) · [GitHub](https://github.com/itprodavets) · [Telegram](https://t.me/itprodavets) · [Reddit](https://www.reddit.com/user/itprodavets/)

- **AI / LLM:** Azure OpenAI, OpenAI, Ollama, Semantic Kernel, RAG, MCP, Qdrant
- **Languages & backend:** C#, Go, TypeScript, Python, .NET, gRPC, REST, PostgreSQL, TimescaleDB, RabbitMQ
- **Delivery:** Next.js, React, Docker, Kubernetes, GitLab CI, OpenTelemetry, Prometheus/Grafana

## Commercial Experience

### GZ DKH Innovation Technology

*Production systems for enterprise clients in e-commerce, marketing, IoT and industrial automation. [Client projects](./projects.en.md#gz-dkh)*

#### Lead Forward Deployed AI Engineer | Sep 2024 – Present

- **Empire of Bloom (2025):** Built two AI agents for grow-container operators in six months. One turns a growing hypothesis such as "extend the light day by 20%" into device settings that run only after operator confirmation and within hard limits. The other explains failures from documentation, maintenance logs and telemetry and drafts an incident report. Device commands reach containers over unstable mobile links through MQTT and on-board Modbus RS-485 clients. I tested the agents against a dataset of field failures and piloted them on experimental containers. [AI agents case](./projects.en.md#empire-of-bloom-ai-agents)
- **eCommerce:** In an established marketing team, I linked incoming customer inquiries to the AI assistant's records. The business could see what shoppers asked and compare all incoming inquiries with those handled by the assistant. [Inquiry analytics case](./projects.en.md#gz-dkh-ecommerce)

**Stack:** C#, .NET, Semantic Kernel, Azure OpenAI, open-weight models, Qdrant, PostgreSQL, MQTT, Modbus, Kubernetes

#### Technical Lead | Sep 2023 – Sep 2024

- **eCommerce:** Extended the platform's integrations with other marketplaces and social networks for product advertising.

#### Senior Full-Stack Engineer | Sep 2019 – Sep 2023

- **Production Line Monitor** (2019–2020): Developed monitoring features that showed equipment effectiveness, downtime and production yield in real time.
- **Dealer Portal** (2020–2021): Developed an ERP-connected portal where dealers could place orders, track shipments and access marketing materials.
- **Marketing Campaign Manager** (2021–2022): Worked on a platform that let marketers plan campaigns, segment audiences and track conversions in real time.
- **Empire of Bloom** (2022–2023): Built the Go fleet tracking backend for real-time container telemetry, which operators used for route views and fleet reports. Led the team on a dedicated .NET service for remote diagnostics, critical failure alerts and over-the-air firmware updates for containers running FreeRTOS. [Architecture case](./projects.en.md#empire-of-bloom-technical-lead)

**Stack:** C#, .NET, Go, FreeRTOS (C/C++), PostgreSQL, TimescaleDB, RabbitMQ, MQTT, Vue, Prometheus/Grafana

---

### Xnata — Multi-tenant Commerce and Content Platform

*My SaaS platform for commerce and content sites, built with .NET services, gateways, user interfaces, workers and plugins. [Projects](./projects.en.md#personal-projects)*

#### Founder | Feb 2025 – Present

- **Production performance:** Traced redundant product-detail calls to missing gallery data in catalog responses. Changed the catalog API and storefront renderer, rolled out the services in sequence and verified the result on live storefronts. [Storefront performance case](./projects.en.md#xnata-storefront-performance)
- **Product launch:** Designed and built Xnata as its sole engineer. Co-launched the [tea.community](https://tea.community) encyclopedia and the [tea.express](https://tea.express) store with a tea-industry partner. Both sites use the same storefront runtime and Liquid theme, with separate catalogs, branding and customer workflows.
- **Storefront editor:** Protected theme files from stale saves with revision checks in .NET/PostgreSQL and conflict handling in React. Editors can load the latest version or keep their changes in a separate draft. [Editor case](./projects.en.md#xnata-storefront-editor)
- **AI access:** Built an MCP gateway with typed tools for catalogs, storefronts, orders and search. Integrated the tools with platform authorization so agent actions are scoped to the caller's permissions and tenant data.
- **AI-assisted delivery:** Set up Codex for multi-repository work with version-controlled rules and hooks. Reviewed changes and verified builds and tests in GitLab CI before merging. [Codex workflow](./projects.en.md#xnata-codex-workflow)
- **AI search discovery:** Running a pilot for Tea Community articles and Tea Express product pages. Audited how crawlers discover these pages and which URLs are exposed in sitemaps, links and structured data. [Case study and measurement plan](./projects.en.md#xnata-tea-ai-search)

**Stack:** C#, .NET 10, PostgreSQL, RabbitMQ, MCP, Qdrant, Next.js, React

---

### PPC Entourage · Contract

*SaaS for Amazon sellers: automated ad campaign and bid management on the Amazon Advertising and Seller APIs. [Projects](./projects.en.md#ppc-entourage)*

#### Software Engineer | Sep 2021 – Dec 2021

Short contract alongside primary employment, focused on performance.

Profiled the application on AWS and improved the responsiveness of its React interface for Amazon sellers.

**Stack:** React, Node.js, PostgreSQL, AWS

---

### Blueberry Consultants Ltd · Contract

*UK software consultancy; short contract alongside primary employment. [Projects](./projects.en.md#blueberry)*

#### Senior Full-Stack Engineer | Dec 2019 – Feb 2020

- **Remedi:** Developed backend features and API integrations for a CRM used for medicine ordering and care home operations.
- **GEMS:** Implemented DOC/DOCX résumé processing and PDF viewing and conversion within the recruitment CRM. Added GDPR-related features and third-party integrations.

**Stack:** C#, .NET Core, ASP.NET Core, Angular, AngularJS, TypeScript, Kendo UI, MS SQL Server, MySQL

---

### KPMG

*Tax reporting and BEPS compliance software. [Projects](./projects.en.md#kpmg)*

#### Technical Lead | May 2018 – Sep 2019

Led development on Smart Tax Solution, owned architectural decisions and ran code reviews. Migrated the service codebase from .NET Framework to .NET Core.

#### Senior Full-Stack Engineer | May 2017 – May 2018

Designed the workflows and built REST/OData APIs for the BEPS Automation Tool, which automated tax notifications and reporting under Base Erosion and Profit Shifting requirements.

**Stack:** C#, .NET Core / .NET Framework, ASP.NET Web API, EF Core, OData, CQRS, DDD, MS SQL, Angular / AngularJS, TypeScript, D3.js, DevExpress

---

### Dom PK LLC

*Government information systems for Russian ministries: health, education and energy. [Projects](./projects.en.md#dom-pk)*

#### Technical Lead | Apr 2016 – Apr 2017

- **Blood donation data system (Ministry of Health):** designed the data architecture and built REST APIs and dashboards for maintaining reference data and analyzing blood service records.
- **Social and political indicators:** built D3.js dashboards that let government staff track target indicators.

#### Senior Full-Stack Engineer | Apr 2015 – Apr 2016

- **Federal Exam Processing System:** developed APIs for ingesting exam data and processing national exam results for reporting.
- **TESLA events portal:** built the event catalog, attendee registration and organizer admin panel.
- **Energy Balancing Market:** integrated CryptoPro digital signatures into the portal's document workflow and worked on automating the preparation of calculation models from market data.

**Stack:** C#, .NET Framework, ASP.NET Web API / Web Forms, EF, Dapper, ADO.NET, MSSQL, AngularJS, Knockout JS, jQuery, D3.js, Telerik, DevExpress, TeamCity, CryptoPro

---

### Earlier Experience

- **European Media Group** · Full-Stack Engineer · Jul 2013 – Apr 2015 — built Web Expenses, which staff used to plan budgets by project and employee request. Maintained broadcast statistics software and built helpdesk and knowledge-base apps. [Projects](./projects.en.md#emg)
- **DEPO Computers** · Engineer · Mar 2013 – Jun 2013 — optimized T-SQL stored procedures for OLAP cube processing and developed management reports.
- **Himoil LLC** · Software Engineer · Nov 2008 – Feb 2013 — moved from systems administration into development and built HiM to automate internal operations. [Projects](./projects.en.md#himoil)
- **Profit-K LLC** · PC Operator · May 2008 – Nov 2008 — moderated the company website and monitored its SMS gateway and internet connection.

## Education

**[Academy of Marketing and Social Information Technologies (IMSIT)](https://imsit.ru/)**, Krasnodar — Specialist Degree (Engineer), 2013 · Higher Education

**[Krasnodar College of Management, Informatization and Service](https://ktyis.ru/)**, Krasnodar — Technician, 2009 · Secondary Vocational Education

## Languages

Russian (Native) · English (B2) · Chinese (HSK4)
