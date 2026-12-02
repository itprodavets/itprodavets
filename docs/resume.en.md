# Denis Kharchenko

Hands-on Senior Forward Deployed AI Engineer who takes LLM systems from customer discovery to production inside the client's infrastructure. Built an MCP gateway that lets AI agents act on a multi-tenant commerce platform through the same authorization and tenant isolation as human operators, a RAG operations assistant that diagnoses IoT fleet failures from documentation, maintenance logs and telemetry, and an agentic development workflow that lets one engineer run a 40+ service platform. Backed by 15+ years of enterprise systems in IoT, e-commerce, healthcare, government and tax compliance, the last 6+ embedded with client teams.

[itprodavets@gmail.com](mailto:itprodavets@gmail.com) · [WhatsApp](https://wa.me/85291534925) · [LinkedIn](https://www.linkedin.com/in/itprodavets/) · [Telegram](https://t.me/itprodavets) · [Reddit](https://www.reddit.com/user/itprodavets/)

- **Languages:** Go, C#, Python, JavaScript, TypeScript, C++, C, SQL, Bash
- **Backend:** .NET Framework/.NET Core/.NET 10, ASP.NET Core, gRPC, REST/GraphQL, RabbitMQ, SignalR, MQTT, MediatR, FluentValidation
- **Frontend & Apps:** Next.js 16, React 19, TypeScript, Vue.js, Angular, Tailwind CSS 4, DaisyUI, Avalonia (desktop/mobile), Telegram Mini App, WebSocket
- **Databases:** PostgreSQL/MySQL/MSSQL, TimescaleDB, ClickHouse, MongoDB, Redis
- **AI/ML:** OpenAI API, Azure OpenAI, Claude API, AWS Bedrock, Ollama, Semantic Kernel, RAG, MCP, Qdrant, Embeddings, semantic search; evals with OpenEvals (golden sets, LLM-as-judge), LLM observability with Langfuse, guardrails, structured outputs, tool use, prompt caching, cost and latency control
- **Cloud:** AWS (PPC Entourage), Azure OpenAI (Empire of Bloom)
- **Architecture & DevOps:** Microservices, CQRS, DDD, Event-Driven, Cloud-native, Terraform, Docker, Kubernetes, IAM/VPC networking, Prometheus/Grafana, OpenTelemetry, CI/CD

## Commercial Experience

### Xnata — Multi-tenant Commerce/Content Platform (own product)

*SaaS for commerce and content storefronts that lets domain-expert founders launch stores, wikis and marketplaces without redoing the engineering. Live with 2 paying B2B clients and on [tea.community](https://tea.community) (tea wiki) and [tea.express](https://tea.express) (China-local tea store shipping worldwide). [Projects](./projects.en.md#personal-projects)*

#### Founder | 2025 – Present

Design and build the platform end-to-end, solo: 41 runtime projects (29 backend services, 3 gateways, 3 UIs, 6 workers/tools), from service boundaries and gRPC contracts to the storefront runtime, AI access, operations apps, deployment and observability. Built by hand from the ground up; now developed largely through AI-assisted engineering. Public site: [xnata.com](https://xnata.com).

- **Agent orchestration & workflows:** orchestrate AI coding agents and sub-agents across the platform's repositories: tool execution, context assembly (a slim always-loaded set, the rest pulled in on demand), versioned rules and on-demand skills, hooks that enforce checks on agent actions, a task system with tracked plans that survives context compaction, build/test gates that require evidence before work counts as done, and human-in-the-loop approval points.
- **Engineering integrations:** connect agents to GitLab, CI/CD and observability (Seq, Prometheus/Grafana) through MCP and API integrations.
- **AI access layer (MCP):** built McpGateway so LLM agents act on the platform, not just chat about it: typed tools over catalogs, storefronts, orders, search and semantic retrieval become platform gRPC calls behind API keys and scopes; tools are split into three tiers: read-only, acting, and proposing an action a human approves before it runs; every call goes through the same authorization and tenant isolation (tenant_id + row-level security) as the human UIs, with no separate agent path to keep in sync.
- **Search & retrieval:** SearchService and AssistantService over Qdrant vector search; EmbeddingWorker with Ollama as the primary path and OpenAI as fallback; ClickHouse analytics.
- **Evaluation & LLM observability:** OpenEvals suites (golden sets, LLM-as-judge) for assistant and retrieval quality, Langfuse tracing with cost and latency tracking, structured outputs and guardrails on model responses, prompt caching.
- **Platform architecture:** bounded-context services on .NET 10 with shared platform libraries, gRPC contracts, outbox/inbox over RabbitMQ, Keycloak/OIDC, and observability through OpenTelemetry, Prometheus/Grafana and Seq.
- **Storefront runtime:** Shopify-style themes-as-code with Liquid SSR, Live/Draft/Backup themes, custom domains/SSL, a visual editor and the `dkh-theme` CLI; both tea storefronts run from one source-controlled theme bundle without forks.
- **Operations apps:** cart, order, inventory, logistics, warehouse and customs services; Avalonia desktop/Android apps for warehouse, inspection and POS with barcode workflows, ESC/POS receipts and ZPL labels.

**Stack:** C# 14, .NET 10, Python, gRPC, PostgreSQL, Redis, RabbitMQ, Qdrant, Ollama, OpenAI, MCP, OpenEvals, Langfuse, Next.js 16, React 19, TypeScript, Keycloak, Docker, Kubernetes, Terraform, GitLab CI

---

### GZ DKH Innovation Technology

*Engineering for enterprise clients in IoT, e-commerce and industrial automation: the Empire of Bloom smart-container platform and a global telecom / electronics multinational. [Projects](./projects.en.md#gz-dkh)*

#### Lead Forward Deployed AI Engineer | Sep 2024 – Present

Build production AI inside the client's business: assistants and LLM agents grounded on the business's own data via RAG, plus the marketing and lead-generation layer of the Empire of Bloom eCommerce platform.

- **LLM applications & RAG:** AI Operations Assistant for fleet diagnostics: documentation and maintenance logs are embedded and retrieved, while telemetry is queried and computed and passed in as structured context; answers cite their sources, and each diagnosis becomes a draft incident report the operator edits instead of writing from scratch.
- **Evaluation & guardrails:** OpenEvals regression suites (golden sets, LLM-as-judge) for the operations assistant, Langfuse tracing for cost and latency, structured outputs and guardrails on assistant responses.
- **Copilots:** operations, support and sales assistants grounded on the client's own data.
- **Lead generation:** marketing module that captures, scores and routes prospects from web and marketing traffic.
- **Production integration:** assistants run as services inside the client platform over gRPC/REST, Redis and RabbitMQ, on PostgreSQL and TimescaleDB.

**Stack:** Semantic Kernel, Azure OpenAI, Qdrant, MCP, OpenEvals, Langfuse, C#, .NET 9, Go, gRPC, PostgreSQL, TimescaleDB, Redis, RabbitMQ

#### Technical Lead | Sep 2023 – Sep 2024

Led architecture and the team on the Empire of Bloom smart-container IoT platform, from FreeRTOS firmware to backend services and telemetry pipelines.

- **Technical leadership:** owned architecture across firmware, backend and telemetry; mentored the team.
- **Remote diagnostics:** shipped the Container Diagnostics Service with OTA updates and critical-failure alerting.
- **Firmware delivery:** built OTA infrastructure for continuous firmware delivery.
- **Telemetry:** device data over MQTT and Modbus into PostgreSQL/TimescaleDB pipelines, monitored with Prometheus and Grafana.

**Stack:** C#, .NET 9, Go, FreeRTOS (C/C++), gRPC, SignalR, MQTT, Modbus, RabbitMQ, PostgreSQL, TimescaleDB, Redis, Docker, Kubernetes, Terraform

#### Senior Full-Stack Engineer | Sep 2019 – Sep 2023

Embedded in client teams, shipping production systems end-to-end.

- **Production Line Monitor** (telecom / electronics multinational, 2019–2020): real-time IoT line monitoring with OEE, downtime and yield.
- **Dealer Portal** (2020–2021): orders, shipment tracking, marketing materials and ERP integration.
- **Marketing Campaign Manager** (2021–2022): campaign planning, audience segmentation and real-time conversion tracking.
- **Empire of Bloom** (from 2022): started the platform: multi-platform eCommerce and the real-time Fleet Tracking Platform in Go.

**Stack:** C#, .NET Core, EF Core, Go, gRPC, RabbitMQ, SignalR, MQTT, PostgreSQL, TimescaleDB, TypeScript, Vue 3, Next.js, React

---

### PPC Entourage · Contract

*SaaS for Amazon sellers: automated ad campaign and bid management on the Amazon Advertising and Seller APIs. [Projects](./projects.en.md#ppc-entourage)*

#### Software Engineer | Sep 2021 – Dec 2021

Short contract alongside primary employment, focused on performance.

- **Infrastructure cost:** profiled and optimized the product to run leaner on AWS, reducing infrastructure cost.
- **Responsiveness:** improved interface responsiveness so the app felt noticeably faster for customers.

**Stack:** React, Node.js, PostgreSQL, AWS

---

### Blueberry Consultants Ltd · Contract

*UK software consultancy; short contract alongside primary employment. [Projects](./projects.en.md#blueberry)*

#### Senior Full-Stack Engineer | Dec 2019 – Feb 2020

Full-stack development on two enterprise SaaS platforms.

- **Remedi (healthcare CRM):** backend functionality and API integrations for medicine ordering and Care Homes management.
- **GEMS (HR / recruitment CRM):** frontend and backend features for a high-load CRM used by hundreds of client companies and thousands of daily users.
- **Document processing:** CV / résumé parsing from DOC/DOCX and PDF.
- **Compliance & integrations:** GDPR functionality; third-party databases, Web APIs and address / postcode search.
- **Reusable components:** internal library for flexible Kendo UI ↔ database interaction.

**Stack:** C#, .NET / .NET Core, ASP.NET Core, Web API, AngularJS, Angular, TypeScript, Kendo UI, MS SQL Server, MySQL

---

### KPMG

*Tax compliance platforms for tax authorities worldwide. [Projects](./projects.en.md#kpmg)*

#### Technical Lead | May 2018 – Sep 2019

Led the team and architecture on Smart Tax Solution, a tax-process optimization and compliance service.

- **Technical leadership:** drove key technical decisions and ran code reviews.
- **Migration:** moved the codebase from .NET Framework to .NET Core.
- **Architecture:** CQRS and DDD over ASP.NET Web API and OData; Angular 8 frontend with D3.js visualization.

**Stack:** C#, .NET Core, ASP.NET, Web API, EF Core, OData, CQRS, DDD, MS SQL, Angular 8, TypeScript, D3.js, DevExpress

#### Senior Full-Stack Engineer | May 2017 – May 2018

Designed and built the BEPS Automation Tool for tax notification and reporting under BEPS (Base Erosion and Profit Shifting) compliance: ASP.NET backend with REST API and OData endpoints, Angular frontend with D3.js data visualization.

**Stack:** C#, .NET Framework, ASP.NET, Web API, EF, OData, MS SQL, AngularJS, Angular, TypeScript, D3.js

---

### Dom PK LLC

*Government information systems for Russian ministries: health, education and energy. [Projects](./projects.en.md#dom-pk)*

#### Technical Lead | Apr 2016 – Apr 2017

- **Blood Donation regulatory data system (Ministry of Health):** led data architecture, REST APIs and regulatory-compliance integration.
- **National Social & Political Metrics dashboard:** analytical dashboards with D3.js for government decision support.

**Stack:** C#, .NET Framework, ASP.NET Web API, EF, Dapper, MSSQL, jQuery, D3.js, Telerik, DevExpress, TeamCity

#### Senior Full-Stack Engineer | Apr 2015 – Apr 2016

Information-analytical systems for government institutions, with REST APIs, interactive dashboards and MSSQL optimization.

- **Federal Exam Processing System (ФИС ГИА):** exam data ingestion and results processing for national exams.
- **Industry Events Portal (TESLA):** event catalog, registration and admin panel.
- **Energy Balancing Market:** participant portal and planning automation, with CryptoPro digital signatures.

**Stack:** C#, .NET Framework, ASP.NET Web API/Web Forms, EF, Dapper, ADO.NET, MSSQL, AngularJS, Angular 2, Knockout JS, jQuery, CryptoPro

---

### European Media Group (EMG)

*Media holding; internal automation. [Projects](./projects.en.md#emg)*

#### Full-Stack Engineer | Jul 2013 – Apr 2015

Built the company's first web-based budget planning system on ASP.NET WebForms. Maintained internal broadcasting-statistics systems and developed WinForms desktop applications for the helpdesk and knowledge base.

**Stack:** C#, .NET Framework, ASP.NET Web Forms, WinForms, ADO.NET, MS SQL Server, jQuery, Bootstrap, Telerik

---

### DEPO Computers

*Computer manufacturer. [Earlier roles](./projects.en.md#earlier-roles)*

#### Engineer | Mar 2013 – Jun 2013

Optimized T-SQL stored procedures and queries for OLAP-cube statistics processing, and built reporting systems for collecting and analyzing company activity to support decision-making. Resolved application performance issues and administered MS SQL databases for reliability and availability.

**Stack:** MSSQL, Transact-SQL

---

### Himoil LLC

*Internal business-process automation. [Projects](./projects.en.md#himoil)*

#### Software Engineer | Nov 2008 – Feb 2013

Designed and built a business-process automation system (project ХиМ) on C# / .NET Framework / WinForms with MSSQL, significantly cutting task-completion time and improving customer-service quality. Started as a system administrator (infrastructure, backups, reporting, user support) and grew into the software-engineer role within a year.

**Stack:** C#, .NET Framework, WinForms, ADO.NET, MSSQL, Transact-SQL

---

### Profit-K LLC

#### PC Operator | May 2008 – Nov 2008

Entry-level role right after college — primarily IT support and website operations: moderating and monitoring the company website, SMS gateway, and internet connectivity. First hands-on contact with scripting and databases — the starting point that set me on the path to software development.

## Education

**[Academy of Marketing and Social Information Technologies (IMSIT)](https://imsit.ru/)**, Krasnodar — Specialist Degree (Engineer), 2013 · Higher Education

**[Krasnodar College of Management, Informatization and Service](https://ktyis.ru/)**, Krasnodar — Technician, 2009 · Secondary Vocational Education

## Languages

Russian (Native) · English (B2) · Chinese (HSK4)
