# Projects

## Selected projects

<a id="gz-dkh"></a>

<a id="gz-dkh-ecommerce"></a>

### eCommerce — cross-border marketplace (2019 – present)

Client project at GZ DKH Innovation Technology. I worked on the catalog, led sales channel integrations and developed the platform within the existing marketing department.

<a id="gz-dkh-ecommerce-catalog"></a>

#### Catalog

- Role: Senior Full-Stack Engineer
- Period: 2019–2023

Extended the product catalog with SKU variants and bundles across materials and other attributes. Split packaging into a separate service so another team could build a packaging generator on it.

<a id="gz-dkh-ecommerce-integrations"></a>

#### Channel integrations

- Role: Technical Lead
- Period: 2023–2024

I led the team connecting the marketplace to global marketplaces and social networks, including Facebook, Instagram and Shopify, so new products could be advertised and sold there. We synced catalog feeds, ads, orders and stock through each platform's SDK.

Each channel had its own catalog format, API limits and authorization, and stock drifted between systems. I designed a unified catalog model with an adapter per channel and API version, put outgoing requests in a RabbitMQ queue that respected each API's limits and added scheduled stock reconciliation.

* Technologies: C#, .NET, PostgreSQL, RabbitMQ, Redis, Facebook/Instagram Graph and Marketing APIs, Shopify Admin API, Docker, Kubernetes, GitLab CI

<a id="gz-dkh-ecommerce-assistant"></a>

#### AI customer assistant

- Role: Lead Forward Deployed AI Engineer
- Period: 2024 – present

Chat and messenger bots answer customer questions about products, orders, delivery and promotions. For free-text questions, the assistant retrieves relevant catalog and reference material through RAG and uses it as context. The bot hands off to an operator when it cannot help. A dedicated team tested the quality of its answers.

To keep inference costs down, the assistant runs on locally hosted open-weight models. We used Qwen, DeepSeek and Llama and replaced them as stronger models came out. The AI work used Python and its LLM libraries.

I linked incoming inquiries to their processing records in ClickHouse. The analytics show what shoppers asked, which inquiries the assistant handled, how many the local model processed and the actual token usage. Marketers, management and the company's clients receive the results as web reports, with an email notification linking to each report.

<a id="gz-dkh-marketing-platform"></a>

#### Marketing platform

- Role: Lead Forward Deployed AI Engineer
- Period: 2024 – present

I joined an existing marketing department and work on the platform brands use to reach customers through automated workflows, SMS, email and push. I added email verification at the lead-capture step and built tools to define audiences for campaigns.

- **AI in segments.** Added an AI chat and voice input for building segments, shadow-tested the recommender and added a separate ML batch endpoint.
- **Segments service.** Moved segments from the retail database into a dedicated store and Segments service and decoupled financial calculations, promotions, carousels and banners from it. Introduced shadow dynamic segments and replaced full recalculations with incremental jobs. Added new segment keys, rule validation, preset templates and read-only segments for standard workflows.
- **Onboarding.** Set up SMS site records, some covering several brands, and push notification configurations for iOS and Android apps.
- **Peak readiness.** Sped up workflow triggering and statistics, fixed deadlocks and out-of-memory failures, added batching and buffers for ClickHouse and tuned autoscaling (HPA). Load-tested message delivery for peak traffic.
- **Monitoring.** Built Grafana dashboards for marketing performance and alerts for low send volume per channel, push retries and a watchdog, and cut false alerts.
- **Messaging delivery.** Moved SMS configurations to 10DLC campaigns, added double opt-in and an extended stop-word list. Added Resend as a backup email provider with automatic failover from SendGrid, plus sender-domain health checks.
- **Platform upkeep.** Moved services to .NET 10, secrets to Vault and Redis to Sentinel, put notifications on a separate RabbitMQ cluster, consolidated RDS databases, started moving to CloudNativePG and partitioned the outgoing-message tables.
- **Also:** workflow presets and A/B tests, an upselling engine, surveys across channels, UTM settings, frontend moves to shared table and template-editor components, manual feature testing and E2E segment tests moved to the server API.

* Technologies: C#, .NET 10, Python, PostgreSQL, ClickHouse, Redis, RabbitMQ, Vault, AWS RDS, CloudNativePG, Kubernetes (HPA), Grafana, Telnyx, SendGrid, Resend

<a id="personal-projects"></a>

### Xnata — Multi-tenant Commerce/Content Platform
- Role: Founder and sole engineer
- Site: [xnata.com](https://xnata.com)
- Description: Xnata is a multi-tenant SaaS platform for commerce and content storefronts where storefronts, back-office, AI access, and operations apps evolve as one product platform. The platform covers storefront lifecycle, themes and content, catalog and merchandising, checkout/orders, customers, reviews, notifications, Telegram commerce, semantic search/RAG/MCP, logistics/delivery/warehouse/customs, printing, and staff operations. Live public storefronts today: [tea.community](https://tea.community) — a tea wiki; [tea.express](https://tea.express) — a China-local store shipping worldwide. Built by hand from the ground up and still growing — now developed largely through AI-assisted engineering. Two B2B clients run paid pilots: a tea business (tea.community and tea.express) and a fabrics and tailoring business (in testing). I use the MCP gateway with agents to fill catalogs and set up storefronts; the buyer-facing chat is still in testing, with no live model connected. The platform runs in Docker; Kubernetes infrastructure is prepared for when client load justifies it.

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

<a id="xnata-ai-evaluation"></a>

#### Evaluating catalog search and assistant responses

During Xnata development, I used OpenEvals to evaluate the relevance of semantic catalog search results and the quality of `AssistantService` responses. When investigating assistant responses, I inspected `AssistantService` traces in Langfuse.

#### Xnata platform components

- **Repository layout** — backend services, gateways, UIs, workers, payment and AI plugins, and a separate CLI for themes. Shared .NET libraries, identity configuration and deployment infrastructure live in separate repositories.
- **Platform core** — bounded-context services on .NET 10/C# 14 with shared platform libraries, gRPC contracts, PostgreSQL/Redis/RabbitMQ, outbox/inbox, Keycloak/OIDC, and observability through Serilog/OpenTelemetry/Prometheus/Grafana/Seq.
- **Gateways & AI access** — AdminGateway, StorefrontGateway, and McpGateway. The MCP gateway translates AI-client requests into platform gRPC calls, uses API keys/scopes, and gives agents controlled access to catalogs, storefronts, orders, search, and semantic retrieval.
- **Storefront runtime** — StorefrontService owns the Shopify-format theme aggregate, Live/Draft/Backup themes, Liquid rendering, domains/SSL, menus, homepage sections, blog posts, metaobjects, section/block definitions, app-block registration, card templates, ratings, and workspace access control.
- **Themes-as-code and storefront editor** — a visual storefront editor in the admin panel plus a `dkh-theme` CLI for init/package/login/pull/push/dev/lint and guarded publish, so themes live in source control and deploy with a Shopify CLI-like workflow.
- **Web/UI** — Admin Web UI on Next.js 16/React 19/TypeScript 5.9/Tailwind CSS 4/DaisyUI 5/FSD, typed API clients through Orval/Zod, TanStack Query, React Hook Form, Lexical rich text, Monaco editor, and SignalR; Storefront Web UI/PWA/Telegram Mini App on top of the shared storefront runtime.
- **Data, search & AI** — ClickHouse analytics, Qdrant/vector search, EmbeddingWorker (Ollama primary, OpenAI fallback), SearchService/AssistantService, RAG/semantic retrieval, and recommendations context.
- **Operations & fulfillment** — Cart/Order/Inventory/Logistics/Delivery/Warehouse/Customs, MediaService with S3/MinIO, Notification/Broadcast/Telegram services, API management, and a provider-agnostic PaymentService/plugin host.
- **Staff apps & devices** — Avalonia desktop/Android Apps Suite for Warehouse/Inspector/POS, Keycloak OIDC PKCE, barcode workflows, ESC/POS receipts, ZPL labels, and a print-agent path for TCP/USB/BLE printers. The apps and printing integration are still in development.

* Technologies: C# 14, .NET 10, Python, Claude API, OpenEvals, Langfuse, ASP.NET Core, gRPC/Protocol Buffers, REST/BFF, GraphQL, MediatR, FluentValidation, EF Core, Dapper, PostgreSQL, MongoDB, Redis, RabbitMQ, ClickHouse, Qdrant, Ollama, OpenAI, Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, Lexical, Monaco Editor, Liquid, Shopify-style themes, `dkh-theme` CLI, Telegram Mini App SDK, Telegram.Bot, MTProto, Avalonia, ESC/POS, ZPL, Keycloak/OIDC/PKCE, S3/MinIO, Cloudflare Tunnel/Workers, Serilog, OpenTelemetry, Prometheus/Grafana/Seq, Docker, GitLab CI/CD, GitHub Actions, Playwright, Vitest, Jest, Testcontainers, DDD, CQRS, Outbox/Inbox, MCP (Model Context Protocol), Telegram

#### XNATA Tea — tea.community and tea.express
- Role: Technical co-founder of the tea venture. My partner brings 20+ years of tea industry experience across plantations, supply chains, tea travel and direct sourcing in China.
- Description: Tea-focused product line launched on Xnata. My co-founder brings the tea-industry domain depth; I build and run the product on the Xnata platform. Live public storefronts: [tea.community](https://tea.community) as a tea wiki / knowledge base and [tea.express](https://tea.express) as a China-local store shipping worldwide. Both storefronts run on one source-controlled Liquid bundle, `xnata-tea`: separate storefront profiles, catalogs, navigation, branding/settings, and journeys without theme forks. Inside: localized product and article catalog, tea research/archive, reviews, request-price-and-availability basket, customer account/wishlist, mobile/Telegram shell, SEO/structured data, custom domains, and storefront-specific visual systems.
- Technologies: C# 14, .NET 10, StorefrontService, StorefrontGateway, Liquid, `dkh-theme` CLI, EF Core, Dapper, MediatR, FluentValidation, PostgreSQL, Redis, RabbitMQ, gRPC, REST API, Keycloak/OIDC, Serilog, OpenTelemetry, Docker, Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, DaisyUI 5, TanStack Query, React Hook Form, Zod, Orval, next-intl, Telegram Mini App SDK, PWA, SEO/structured data, DDD, xUnit, Playwright, GitLab CI/CD, GitHub Actions

<a id="xnata-tea-ai-search"></a>

#### XNATA Tea discovery in AI search

I am running a pilot to get web-grounded AI answers to link to specific Tea Community articles and Tea Express product pages. Using Tie Guanyin as a test case, I checked HTTP responses, robots.txt, XML sitemaps, raw HTML, canonical URLs, links and JSON-LD on both sites.

- **Tea Community.** For “how to brew Tie Guanyin,” the target is the [encyclopedia entry](https://tea.community/en-US/encyclopedia/tie-guanyin), which covers the tea's origin and brewing parameters. The entry is available at its canonical URL and listed in the XML sitemap. The next step is to put a short answer and sources closer to the top of the entry.
- **Tea Express.** For “where to order Tie Guanyin,” the target is the [product page](https://tea.express/en-US/products/tie-guanyin), which uses `Product` structured data and lets shoppers request pricing and availability. The sitemap's product source returned an empty list in the audit, and the catalog linked to a duplicate `/encyclopedia/` URL. The plan is to list product pages in the sitemap, align catalog links and structured data with canonical URLs, and add direct links between products and related articles. I am considering product feeds for items with confirmed prices, currencies and availability.
- **Status.** After the fixes, indexing succeeded and the pages now appear in search.
- **Measurement plan.** Repeat the same set of unbranded queries before and after updates. For Tea Community, track article citations and visits. For Tea Express, track product links, visits, price inquiries and orders when the referral source can be identified. Changes in citation and inquiry volume are yet to be measured.

<a id="empire-of-bloom"></a>

### Empire of Bloom — Smart Grow Containers (2022 – 2025)

Client project at GZ DKH Innovation Technology. [Empire of Bloom](https://www.empireofbloom.com/) builds smart containers for growing plants. I built the fleet tracking backend and led the team building the diagnostics service in 2022–2023. In 2025 I returned to build AI agents for the operators.

#### Fleet Tracking Platform

- Role: Senior Full-Stack Engineer
- Period: 2022–2023

I built the Go backend that collected and stored real-time container telemetry, including GPS, temperature, humidity and door status. Operators used the platform to view routes and generate fleet reports.

* Technologies: Go, PostgreSQL, TimescaleDB, MQTT, RabbitMQ, gRPC, Docker, Kubernetes, TypeScript, Vue 3, Leaflet.js

#### Container Diagnostics Service

- Role: Senior Full-Stack Engineer
- Period: 2022–2023

I led the engineering team and owned the architecture connecting FreeRTOS firmware, backend services and fleet telemetry. We shipped remote diagnostics, critical failure alerts and over-the-air firmware updates so operators could manage containers in the field.

* Technologies: C#, .NET, FreeRTOS (C/C++), gRPC, SignalR, PostgreSQL, Redis, RabbitMQ, Docker, Prometheus, Grafana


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

**Testing.** I built a dataset of device and connectivity failures from issues we hit while refining the containers and from incident reports provided by the client, and used it for a one-off evaluation of the agents. Specialists with agronomy training reviewed the answers.

**Status.** The agents were piloted on experimental containers at the client's test site, where operators could control devices through the assistant. The client did not share crop results. After the pilot I returned to the e-commerce project.

* Technologies: C#, .NET, Semantic Kernel, Azure OpenAI, locally hosted open-weight models, Qdrant, Terraform, PostgreSQL, MQTT, Modbus RS-485, Kubernetes, gRPC, Redis, RabbitMQ, TypeScript, React, Next.js

<a id="ppc-entourage"></a>

### PPC Entourage — Amazon advertising optimization
- Role: Software Engineer (Contract)
- Period: September 2021 – December 2021
- Description: I investigated slow dashboards and delays in Amazon Ads API sync with Node.js profiling, PostgreSQL slow-query logs, CloudWatch metrics and customer feedback. Our two-person team added caching and batched Amazon API calls, reworked duplicated modules, cut unnecessary React re-renders and bundle size and downsized AWS instances.
- Technologies: React, Node.js, PostgreSQL, AWS (EC2, RDS, Lambda, S3, CloudWatch), Amazon Advertising API

---

<a id="kpmg"></a>

## KPMG — Tax compliance platforms (May 2017 – September 2019)

### Smart Tax Solution
- Role: Technical Lead
- Period: May 2018 – September 2019
- Description: Led development of a tax reporting and compliance platform. I owned the architecture, reviewed code and migrated the codebase from .NET Framework to .NET Core.
- Technologies: C#, .NET Core, ASP.NET, Web API, EF Core, LINQ, OData, CQRS, DDD, MS SQL, TypeScript, AngularJS, Angular 8, D3.js, Material Design, DevExpress


### BEPS Automation Tool
- Role: Senior Full-Stack Engineer
- Period: May 2017 – May 2018
- Description: Designed workflows and REST/OData APIs. The service automated tax notifications and reporting for BEPS (Base Erosion and Profit Shifting) compliance.
- Technologies: C#, .NET Framework, ASP.NET, Web API, EF, LINQ, OData, CQRS, DDD, MS SQL, TypeScript, AngularJS, Angular, D3.js, Material Design, DevExpress

---

<a id="dom-pk"></a>

## Dom PK LLC — Government information systems (April 2015 – April 2017)

### Blood Donation Regulatory Data System
- Role: Team Lead
- Period: May 2016 – April 2017
- Description: Led work on a regulatory reference data and analytics system for the Ministry of Health's blood donation services. I designed the data architecture, built REST APIs and analytics dashboards and coordinated integration with regulatory reporting workflows.
- Technologies: C#, .NET Framework, ASP.NET Web API, EF, LINQ, MS SQL, jQuery, Bootstrap, Telerik, DevExpress, TeamCity, SVN, IIS


### Energy Balancing Market — Participant Portal and Planning Automation
- Role: Full-Stack Developer
- Period: September 2015 – September 2016
- Description: Worked on two systems for the energy balancing market. Market participants used the portal to view operational data and statistics and submit requests. I integrated CryptoPro digital signatures for regulated document workflows. A separate system generated planning models for auctions from raw market data.
- Technologies: C#, .NET Framework, ASP.NET Web Forms, ASP.NET Web API, MS SQL, Dapper, AngularJS, CryptoPro
