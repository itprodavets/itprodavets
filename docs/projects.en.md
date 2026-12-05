# Projects

<a id="personal-projects"></a>

## Personal Projects

### Xnata — Multi-tenant Commerce/Content Platform
- Role: Founder and sole engineer
- Site: [xnata.com](https://xnata.com)
- Description: Xnata is a multi-tenant SaaS platform for commerce and content storefronts where storefronts, back-office, AI access, and operations apps evolve as one product platform. The platform covers storefront lifecycle, themes and content, catalog and merchandising, checkout/orders, customers, reviews, notifications, Telegram commerce, semantic search/RAG/MCP, logistics/delivery/warehouse/customs, printing, and staff operations. Live public storefronts today: [tea.community](https://tea.community) — a tea wiki; [tea.express](https://tea.express) — a China-local store shipping worldwide. Built by hand from the ground up and still growing — now developed largely through AI-assisted engineering.

<a id="xnata-storefront-performance"></a>

#### Xnata storefront performance

Production traces showed that the server-side renderer requested product details separately for items already returned in a catalog listing. The listing response omitted gallery data, so the renderer made extra calls to build the cards.

I updated the .NET catalog service to include gallery data in its existing list responses, then changed the storefront renderer to use those responses directly. It still requests details when a card needs missing data. I deployed the catalog change first so the renderer could switch once the data was available. After rollout, I checked production traces and verified that the cards still rendered with the correct galleries.

<a id="xnata-storefront-editor"></a>

#### Xnata storefront editor — concurrent saves

Two editor sessions could load the same theme file revision. I changed the .NET save path to check the expected revision and use PostgreSQL's row concurrency token (`xmin`) so a stale save could not overwrite a newer edit, even when the writes overlapped.

In the React editor, I handled `409 Conflict` by fetching the latest file. If the content had changed, I showed a dialog that let the editor load the server version or keep local edits in a separate draft. I added PostgreSQL integration tests for overlapping writes and React tests for the conflict dialog.

<a id="xnata-codex-workflow"></a>

#### Developing Xnata with Codex

I used Codex to trace code paths across repositories and prepare code changes and regression tests. I kept shared agent instructions and repository-specific context in Git and configured hooks to check delivery rules during the session.

For the catalog and renderer rollout, I scoped the work in a specification, split it into separate GitLab merge requests and reviewed the diffs and test results. I checked the main-branch pipelines after merge and verified the change on the live storefronts.

### Xnata platform components

- **Repository layout** — 29 backend service repositories, 3 gateways, 3 UI projects, 6 worker and tooling projects, 4 plugins for payments and AI, and a separate CLI for themes. Shared .NET libraries, identity configuration and deployment infrastructure live in separate repositories.
- **Platform core** — bounded-context services on .NET 10/C# 14 with shared platform libraries, gRPC contracts, PostgreSQL/Redis/RabbitMQ, outbox/inbox, Keycloak/OIDC, and observability through Serilog/OpenTelemetry/Prometheus/Grafana/Seq.
- **Gateways & AI access** — AdminGateway, StorefrontGateway, and McpGateway. The MCP gateway translates AI-client requests into platform gRPC calls, uses API keys/scopes, and gives agents controlled access to catalogs, storefronts, orders, search, and semantic retrieval.
- **Storefront runtime** — StorefrontService owns the Shopify-format theme aggregate, Live/Draft/Backup themes, Liquid rendering, domains/SSL, menus, homepage sections, blog posts, metaobjects, section/block definitions, app-block registration, card templates, ratings, and workspace access control.
- **Themes-as-code and storefront editor** — a visual storefront editor in the admin panel plus a `dkh-theme` CLI for init/package/login/pull/push/dev/lint and guarded publish, so themes live in source control and deploy with a Shopify CLI-like workflow.
- **Web/UI** — Admin Web UI on Next.js 16/React 19/TypeScript 5.9/Tailwind CSS 4/DaisyUI 5/FSD, typed API clients through Orval/Zod, TanStack Query, React Hook Form, Lexical rich text, Monaco editor, and SignalR; Storefront Web UI/PWA/Telegram Mini App on top of the shared storefront runtime.
- **Data, search & AI** — ClickHouse analytics, Qdrant/vector search, EmbeddingWorker (Ollama primary, OpenAI fallback), SearchService/AssistantService, RAG/semantic retrieval, and recommendations context.
- **Operations & fulfillment** — Cart/Order/Inventory/Logistics/Delivery/Warehouse/Customs, MediaService with S3/MinIO, Notification/Broadcast/Telegram services, API management, and a provider-agnostic PaymentService/plugin host.
- **Staff apps & devices** — Avalonia desktop/Android Apps Suite for Warehouse/Inspector/POS, Keycloak OIDC PKCE, barcode workflows, ESC/POS receipts, ZPL labels, and a print-agent path for TCP/USB/BLE printers.
- Technologies: C# 14, .NET 10, ASP.NET Core, gRPC/Protocol Buffers, REST/BFF, GraphQL, MediatR, FluentValidation, EF Core, Dapper, PostgreSQL, MongoDB, Redis, RabbitMQ, ClickHouse, Qdrant, Ollama, OpenAI, Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, Lexical, Monaco Editor, Liquid, Shopify-style themes, `dkh-theme` CLI, Telegram Mini App SDK, Telegram.Bot, MTProto, Avalonia, ESC/POS, ZPL, Keycloak/OIDC/PKCE, S3/MinIO, Cloudflare Tunnel/Workers, Serilog, OpenTelemetry, Prometheus/Grafana/Seq, Docker, GitLab CI/CD, GitHub Actions, Playwright, Vitest, Jest, Testcontainers, DDD, CQRS, Outbox/Inbox, MCP (Model Context Protocol), Telegram

### XNATA Tea — tea.community and tea.express
- Role: Technical co-founder of the tea venture. My partner brings 20+ years of tea industry experience across plantations, supply chains, tea travel and direct sourcing in China.
- Description: Tea-focused product line launched on Xnata. My co-founder brings the tea-industry domain depth; I build and run the product on the Xnata platform. Live public storefronts: [tea.community](https://tea.community) as a tea wiki / knowledge base and [tea.express](https://tea.express) as a China-local store shipping worldwide. Both storefronts run on one source-controlled Liquid bundle, `xnata-tea`: separate storefront profiles, catalogs, navigation, branding/settings, and journeys without theme forks. Inside: localized product and article catalog, tea research/archive, reviews, request-price-and-availability basket, customer account/wishlist, mobile/Telegram shell, SEO/structured data, custom domains, and storefront-specific visual systems.
- Technologies: C# 14, .NET 10, StorefrontService, StorefrontGateway, Liquid, `dkh-theme` CLI, EF Core, Dapper, MediatR, FluentValidation, PostgreSQL, Redis, RabbitMQ, gRPC, REST API, Keycloak/OIDC, Serilog, OpenTelemetry, Docker, Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, next-intl, Telegram Mini App SDK, PWA, SEO/structured data, DDD, xUnit, Playwright, GitLab CI/CD, GitHub Actions

<a id="xnata-tea-ai-search"></a>

#### XNATA Tea discovery in AI search

I am running a pilot to get web-grounded AI answers to link to specific Tea Community articles and Tea Express product pages. Using Tie Guanyin as a test case, I checked HTTP responses, robots.txt, XML sitemaps, raw HTML, canonical URLs, links and JSON-LD on both sites.

- **Tea Community.** For “how to brew Tie Guanyin,” the target is the [encyclopedia entry](https://tea.community/en-US/encyclopedia/tie-guanyin), which covers the tea's origin and brewing parameters. The entry is available at its canonical URL and listed in the XML sitemap. The next step is to put a short answer and sources closer to the top of the entry.
- **Tea Express.** For “where to order Tie Guanyin,” the target is the [product page](https://tea.express/en-US/products/tie-guanyin), which uses `Product` structured data and lets shoppers request pricing and availability. The sitemap's product source returned an empty list in the audit, and the catalog linked to a duplicate `/encyclopedia/` URL. The plan is to list product pages in the sitemap, align catalog links and structured data with canonical URLs, and add direct links between products and related articles. I am considering product feeds for items with confirmed prices, currencies and availability.
- **Measurement plan.** Repeat the same set of unbranded queries before and after updates. For Tea Community, track article citations and visits. For Tea Express, track product links, visits, price inquiries and orders when the referral source can be identified. Changes in citation and inquiry volume are yet to be measured.

---

<a id="kpmg"></a>

## KPMG — Tax compliance platforms (May 2017 – September 2019)

### Smart Tax Solution
- Role: Technical Lead
- Duration: May 2018 – September 2019
- Description: Led development of a web service for tax workflows and compliance, owned its architecture and ran code reviews. Migrated the codebase from .NET Framework to .NET Core.
- Technologies: C#, .NET Core, ASP.NET, Web API, EF Core, LINQ, OData, CQRS, DDD, MS SQL, TypeScript, AngularJS, Angular 8, D3.js, Material Design, DevExpress


### BEPS Automation Tool
- Role: Senior Full-Stack Engineer
- Duration: May 2017 – May 2018
- Description: Designed workflows and API contracts for a service that automated tax notifications and reporting under BEPS (Base Erosion and Profit Shifting) requirements.
- Technologies: C#, .NET Framework, ASP.NET, Web API, EF, LINQ, OData, CQRS, DDD, MS SQL, TypeScript, AngularJS, Angular, D3.js, Material Design, DevExpress


---

<a id="dom-pk"></a>

## Dom PK LLC — Government information systems (April 2015 – April 2017)

### Blood Donation Regulatory Data System
- Role: Team Lead
- Duration: May 2016 – April 2017
- Description: Information analysis and regulatory reference data management system for Russian blood donation services (Ministry of Health). Team Lead — designed data architecture, built REST API and analytical dashboards, managed regulatory compliance integration.
- Technologies: C#, .NET Framework, ASP.NET Web API, EF, LINQ, MS SQL, jQuery, Bootstrap, Telerik, DevExpress, TeamCity, SVN, IIS


### National Social & Political Metrics Dashboard
- Role: Full-Stack Developer
- Duration: September 2016 – March 2017
- Description: Analytical system for monitoring social, economic, and political metrics across Russia. Built interactive dashboards with D3.js visualization, systematized metric passports, tracked target indicators for decision support of government officials.
- Technologies: C#, .NET Framework, ASP.NET Web API, Dapper, MS SQL, jQuery, D3.js, SVN, IIS


### Energy Balancing Market Portal
- Role: Full-Stack Developer
- Duration: September 2015 – September 2016
- Description: Portal for energy market participants — operational data display, news feed, request submission interfaces, and market statistics. Integrated CryptoPro digital signatures for regulated document workflows in Russian energy sector (Ministry of Energy).
- Technologies: C#, .NET Framework, ASP.NET Web Forms, EF, MS SQL, jQuery, Telerik, Bootstrap, CryptoPro, SVN, IIS


### Energy Market Planning Automation
- Role: Full-Stack Developer
- Duration: September 2015 – September 2016
- Description: Automation of calculated model preparation for auctions on the balancing market of Russian Energy System (first sync zone). Speeds up operational planning workflow by automating model generation from raw market data.
- Technologies: C#, .NET Framework, ASP.NET Web API, Dapper, MS SQL, AngularJS, jQuery, Bootstrap, CryptoPro, SVN, IIS


### Federal Exam Processing System
- Role: Full-Stack Developer
- Duration: April 2015 – April 2016
- Description: Federal Information System for processing Unified State Exam results and university/college attestation. Integration with Ministry of Education infrastructure, web API for exam data ingestion, results processing pipeline, and reporting interfaces.
- Technologies: C#, .NET Framework, ASP.NET Web API, ADO.NET, MS SQL, Transact-SQL, LINQ, JavaScript, jQuery, Knockout JS, Bootstrap, SVN, IIS


### Industry Events Portal (TESLA)
- Role: Full-Stack Developer
- Period of contribution: 2015–2016
- Description: Web portal for industry events — review, registration, and participation management. Built event catalog, user-facing portal, and admin panel for organizers.
- Technologies: C#, .NET Framework, ASP.NET Web API, EF, LINQ, MS SQL, AutoMapper, Autofac, JavaScript, AngularJS, Material Design, IIS


---

<a id="gz-dkh"></a>

## GZ DKH Innovation Technology — enterprise client engagements (September 2019 – present)

Forward Deployed engineering for enterprise clients across IoT, e-commerce, marketing, and industrial automation — embedded in client teams, shipping production systems end-to-end. Selected work below.

<a id="empire-of-bloom"></a>

### Empire of Bloom — Smart Grow Containers (2022 – 2025)

[Empire of Bloom](https://www.empireofbloom.com/) builds smart containers for growing plants, delivered for a cloud and IoT platform partner. I built the fleet tracking backend and the diagnostics service in 2022–2023. The project was then paused, and in 2025 I returned to build AI agents for the operators.

- **Fleet Tracking Platform · Senior Full-Stack Engineer (2022–2023).** I built the Go backend that collected and stored real-time container telemetry, including GPS, temperature, humidity and door status. Operators used the platform to view routes and generate fleet reports. Stack — Go, PostgreSQL, TimescaleDB, MQTT, RabbitMQ, gRPC, Docker, Kubernetes, TypeScript, Vue 3, Leaflet.js.
- **Container Diagnostics Service · Senior Full-Stack Engineer (2022–2023).** I led the engineering team and owned the architecture connecting FreeRTOS firmware, backend services and fleet telemetry. We shipped remote diagnostics, critical failure alerts and over-the-air firmware updates so operators could manage containers in the field. Stack — C#, .NET, FreeRTOS (C/C++), gRPC, SignalR, PostgreSQL, Redis, RabbitMQ, Docker, Prometheus, Grafana.
- **AI agents · Lead Forward Deployed AI Engineer (2025).** Two agents for operators: one turns growing hypotheses into device settings, the other diagnoses failures and drafts incident reports. Stack — C#, .NET, Semantic Kernel, Azure OpenAI, locally hosted open-weight models, Qdrant, PostgreSQL, MQTT, Modbus RS-485, Kubernetes, gRPC, Redis, RabbitMQ, TypeScript, React, Next.js.

<a id="empire-of-bloom-technical-lead"></a>

#### Architecture decision — a dedicated service for remote diagnostics and OTA

The Go fleet tracking backend already collected telemetry from the FreeRTOS devices and used it to show routes and produce fleet reports. We also needed to let operators respond to container failures remotely.

I kept telemetry collection and reporting in the Go backend and put remote diagnostics, critical failure alerts and over-the-air firmware updates in a dedicated .NET service. I led the team through the release. Operators could continue tracking the fleet and use the diagnostics service to investigate failures and update firmware in the field.

<a id="empire-of-bloom-ai-agents"></a>

#### AI agents for grow-container operators (2025)

**Problem.** Operators configured each device in a container by hand: lighting, watering and climate. Applying a new growing regime took a long time, and testing an idea such as extending the light day by 20% meant reconfiguring every device. The client wanted to try regimes faster through an agent. We proposed the solution in late 2024, and I built it over six months in 2025.

**Growing-regime agent.** An operator describes a hypothesis. The agent draws on a plant growth dataset collected by the client's specialists, operations documentation (PDF, wiki and tickets) and the container's current state, and proposes device settings. Changes run only after the operator confirms them, and hard limits block critical values, such as filling more water than a tank holds.

<a id="empire-of-bloom-ai-design"></a>

**Diagnostics agent.** The agent uses RAG to find relevant passages in operations documentation and maintenance logs. It queries the affected container's readings directly and passes them to the model as structured data. Operators get an explanation with source links and a draft incident report to review.

**Architecture.** Semantic Kernel orchestrates Azure OpenAI and locally hosted open-weight models. A scheduled job extracts text from the documents, splits it into passages, embeds them and updates Qdrant. Container state comes from PostgreSQL. The services run on Kubernetes on the company's own infrastructure. I built them myself and consulted the internal team that had launched assistants on other projects.

**Device control over mobile networks.** Containers connect over mobile networks with unstable coverage. After trying several device options, I settled on an on-board MQTT client that converts commands to Modbus over RS-485 to drive the devices. The MQTT broker receives device data and syncs it to the database.

**Testing.** I built a dataset of device and connectivity failures from issues we hit while refining the containers and from incident reports provided by the client, and tested the agents against it. Specialists with agronomy training tested the agents' answers.

**Status.** The agents were piloted on experimental containers at the client's test site, where operators could control devices through the assistant. The client did not share crop results. After the pilot I returned to the e-commerce project.

<a id="gz-dkh-ecommerce"></a>

### eCommerce

I joined an established marketing team as an engineer. The business needed to see what shoppers were asking and how much of the incoming volume the AI assistant handled.

- **Inquiry analytics.** I linked incoming customer inquiries to their processing records. The business could see what shoppers asked and compare the full volume of inquiries with those handled by the assistant.
- **Inquiry processing.** For free-text inquiries, the assistant retrieved relevant catalog and reference material through RAG and used it as context for analysis.
- **Operational metrics.** The analytics also tracked the volume processed by the local model and actual token usage.

**Stack:** C#, .NET 8, EF Core, CQRS, DDD, PostgreSQL, RabbitMQ, TypeScript, Next.js 14, React.

### Client engagement 2019 – 2022 (global telecom / electronics multinational)
Three rotating deliveries over 2.5 years:
- **Marketing Campaign Manager** (2021-2022) — Campaign planning, audience segmentation, real-time conversion tracking. Stack: C#, .NET Core, EF Core, CQRS, DDD, PostgreSQL, RabbitMQ, SignalR, TypeScript, Vue 3, Chart.js.
- **Dealer Portal** (2020-2021) — Order management, shipment tracking, marketing materials, ERP integration. Stack: C#, .NET Core, EF Core, PostgreSQL, RabbitMQ, MQTT, TypeScript, Vue 3, Vite.
- **Production Line Monitor** (2019-2020) — Real-time IoT line monitoring, OEE / downtime / yield. Stack: C#, .NET Core, SignalR, PostgreSQL, TypeScript, Vue, D3.js, Docker.


---

<a id="blueberry"></a>

## Blueberry Consultants Ltd — enterprise SaaS contract (December 2019 – February 2020)

Short-term contract (UK software consultancy) alongside primary employment — full-stack contribution to two enterprise platforms.

### Remedi — Healthcare / Care Homes Management Platform
- Role: Full-Stack Engineer (Contract)
- Description: CRM platform for medicine ordering and Care Homes management. Developed backend functionality and API integrations, contributed to architecture and system improvements.
- Technologies: AngularJS, Angular, .NET Core, ASP.NET Core, MySQL, REST API, Web API

### GEMS — HR / Recruitment CRM Platform
- Role: Full-Stack Engineer (Contract)
- Description: Implemented DOC/DOCX résumé processing, PDF viewing and conversion, and GDPR-related features in the recruitment CRM. Built an internal library for connecting Kendo UI components to data and integrated external APIs, including address and postcode lookup services.
- Technologies: AngularJS, TypeScript, .NET, ASP.NET, MS SQL Server, Kendo UI, REST API, Web API, DOC/DOCX processing, PDF processing, GDPR

---

<a id="ppc-entourage"></a>

## PPC Entourage — Amazon advertising optimization (September 2021 – December 2021)

Short-term contract alongside primary employment — performance-focused engineering on a SaaS platform for Amazon PPC optimization.

### PPC Entourage — Amazon Ads & Seller API Platform
- Role: Software Engineer (Contract)
- Duration: September 2021 – December 2021
- Description: Profiled the application on AWS and improved the React ad management interface so it responded faster to Amazon sellers' actions.
- Technologies: React, Node.js, PostgreSQL, AWS

---

<a id="emg"></a>

## European Media Group (EMG) — internal automation for media holding (July 2013 – April 2015)

### Corporate Budget Planning System (Web Expenses)
- Role: Full-Stack Developer
- Duration: August 2013 – April 2015
- Description: Built Web Expenses on ASP.NET Web Forms. Staff could use it to allocate budgets across projects, tasks and employee requests.
- Technologies: C#, .NET Framework, ASP.NET Web Forms, ADO.NET, MS SQL, Transact-SQL, LINQ, JavaScript, jQuery, Bootstrap, TFS, IIS


### Knowledge Base Search Platform (ITpedia)
- Role: Developer
- Duration: May 2014 – September 2014
- Description: Knowledge base search system — smart solution lookup based on a curated knowledge base and user's situation definition. Helped internal users find solutions faster.
- Technologies: C#, .NET Framework, WinForms, Telerik, ADO.NET, MS SQL, Transact-SQL, TFS


### Internal Support & Request Platform (HelpDesk + AddInn)
- Role: Developer
- Duration: July 2013 – July 2014
- Description: Internal helpdesk and request-serving system. Ticket management, request workflows, integration with internal directories.
- Technologies: C#, .NET Framework, WinForms, Telerik, ADO.NET, MS SQL, Transact-SQL, TFS


---

<a id="himoil"></a>

## Himoil LLC — business process automation (November 2008 – February 2013)

### Business Process Automation System
- Role: Developer
- Duration: January 2010 – February 2013
- Description: Moved from systems administration into development and built HiM, an internal application that automated business operations using C#, WinForms and SQL Server.
- Technologies: C#, .NET Framework, WinForms, ADO.NET, MS SQL, Transact-SQL


---

<a id="earlier-roles"></a>

## Earlier roles

- **DEPO Computers** (March 2013 – June 2013) — Engineer. Optimized stored procedures and T-SQL queries for OLAP cube statistics processing. Stack: Transact-SQL, MS SQL.
