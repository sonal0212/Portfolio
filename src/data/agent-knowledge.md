# Sonal Singh — Agent Knowledge

<!--
  This is the document the AI agent answers from. Edit it like a normal doc.
  Each "## " heading below becomes ONE retrievable chunk for the RAG, and the
  heading text is its title.

  Keep it work-only. Do NOT put contact details (email, phone, DMs) here — the
  agent redirects those to the Contact section via isContactIntent().

  One heading is special and referenced by slug in code — keep it as-is:
    "## Contact policy" -> contact-policy
-->

## Who Sonal is

Sonal Singh is a software engineer at PetroIT Software Solutions in Gurugram, India, working there since February 2024. She builds production AI services on Java with Spring Boot and on Python: an MCP agent server, RAG and multi-model LLM routing, document-AI pipelines and event-driven ingestion services, together with the retries, access control, monitoring, evaluation gates and CI/CD that keep them reliable in production. Her approach: understand the domain, write clean and testable code, and ship things people actually rely on.

## Current focus

Sonal is focused on production AI systems and the backend engineering around them: LLM orchestration, RAG, AI agents and MCP, plus MLOps practices such as evaluation gates, drift monitoring and safe rollback. She is currently building a PyTorch LoRA fine-tuning pipeline for the Qwen3-VL vision-language model, with vLLM serving on an internal GPU server behind the AI gateway.

## What Sonal builds at PetroIT

<!-- The first 2-3 sentences here are what the extractive fallback returns
     verbatim when the LLM is unavailable. Keep them as the direct answer. -->

Sonal builds backend and AI systems for PetroIT's enterprise platforms. She works primarily with Java and Spring Boot to build microservices, REST APIs, database-backed services, and multitenant SaaS capabilities. Her work has increasingly moved into agentic AI, where she builds AI-powered workflows and integrates agents with enterprise software. Alongside that she contributes to system architecture, PostgreSQL performance optimisation, and cloud-based deployments on AWS with Docker, Jenkins, and GitHub Actions. She works in an Agile team, translating business requirements into technical specs and providing production support and root-cause analysis for mission-critical APIs.

## Engineering outcomes at PetroIT

Her main results at PetroIT: she built Kalp, a production MCP server with 15 tools across six agents; she is the main developer of Anuvaad, an LLM translation platform; she built the event-driven telemetry ingestion service for Flight61; and she built document-AI pipelines for Verifyd. She tuned more than 20 PostgreSQL queries to keep a SaaS platform under 100 milliseconds, set up Prometheus and Grafana monitoring, and runs CI/CD with GitHub Actions, Jenkins and AWS.

## Career progression at PetroIT

Sonal's current job title is Software Engineer at PetroIT Software Solutions in Gurugram, and she has been promoted twice. She joined as a Software Developer Intern in February 2024, became an Associate Developer in August 2024, and progressed into her current Software Engineer role. That's two promotions in roughly two years at the same company, and her scope grew with it — from building UI components as an intern to owning the architecture of a multitenant SaaS platform and its agentic AI layer. PetroIT is where she has spent her whole career so far.

## Software Developer Intern at PetroIT Software Solutions

Sonal started at PetroIT Software Solutions as a Software Developer Intern in Gurugram from February 2024 to July 2024. She integrated ApexCharts for interactive data visualisation — bar, line, pie, and area charts — replacing static CSV exports and improving stakeholder decision-making. She optimised over 20 SQL queries and backend data workflows using indexing strategies, cutting retrieval time by 40%. She built over 20 responsive, accessible UI components alongside UI/UX designers, ensuring pixel-perfect rendering across mobile, tablet, and web. She maintained a 95%-plus code quality score in SonarQube through daily stand-ups, sprint planning, and bi-weekly code reviews.

## Kalp — production MCP server

Kalp is a production MCP (Model Context Protocol) server Sonal designed and built, embedded inside Mozaic. It publishes 15 tools across six specialised agents — reporting, analysis, form-fill, document-linking, LOV management, and extraction — with tool-calling, persisted chat memory, and streaming responses. She implemented multi-provider LLM routing through a custom ModelRouter covering Claude, GPT, Ollama, DeepSeek, NVIDIA NIM, and OpenRouter, plus a pgvector-backed RAG and document-fingerprinting pipeline. It ships through Docker and Jenkins across dev, QA, and alpha environments, with JWT and OAuth2-secured endpoints serving external clients. Kalp is the clearest example of her production agentic AI work.

## Mozaic — multitenant SaaS platform

Mozaic is the multitenant SaaS platform Sonal owns the architecture and buildout of at PetroIT. It is built in Java with Spring Boot, microservices, and PostgreSQL, and handles over a million requests while keeping a modular architecture. She implemented Spring Security RBAC across multi-tenant services, handling permission edge cases and auth failures, and holds SonarQube quality at 95%. She indexed and tuned over 20 PostgreSQL queries to cut response times by 40%, and scripted build and deploy automation on GitHub Actions and AWS EC2 and S3. She tracks and triages issues through SIT, UAT, and performance testing in an Agile team, and reviews the Angular components that consume the REST APIs. Kalp, her MCP server, lives inside Mozaic.

## Flight61 — aviation safety and pilot-training analytics

Flight61 is an aviation safety and pilot-training analytics platform built by a PetroIT team for a flight-training academy. Sonal built the real-time telemetry ingestion service that feeds per-second flight data from avionics cloud sync into the platform: an event state machine with retries and backoff, a dead-letter queue, a circuit breaker, a rate limiter and a poller that catches missed logs, written in Java and Spring Boot. The data feeds the team's safety rules engine, which had about 19 rules and 319 tests in mid-2026 and has grown since. She also built WhatsApp and email alerting with role-based routing and delivery-status webhooks, the first version of "Ask Flight61" — a Claude-powered assistant answering natural-language questions against a read-only database view — and a fix for a debrief-timeline crash with a regression test that replays redacted real data. Architecture documentation is public on her GitHub as flight61-safety-analytics.


## Anuvaad — AI-powered translation-management platform

Anuvaad is a translation-management platform at PetroIT, and Sonal is its main developer, with the large majority of its commits. The production app is Node.js, Express and TypeScript with React and PostgreSQL; early Java and Spring Boot prototypes came first. Translation runs through a chain of self-hosted LLMs — Mistral, Llama, Gemma and GPT-OSS — with Google Translate as a last fallback, a shared work-stealing queue, per-provider rate limits, a circuit breaker, and a validator that catches prompt leakage, script errors and damaged entities. It has idempotent chunked imports, a database-backed retry queue, an async external API with webhooks, role-based access scoped by product and project, approval workflows, and real-time SSE progress. Architecture documentation is public on her GitHub as anuvaad-translation-platform.

## Verifyd — pipeline-integrity data platform

Verifyd is PetroIT's pipeline-integrity data platform for regulated pipeline records, where Sonal worked on the data and AI side. It ingests CSV, Excel, MS Access and Esri File Geodatabase data into a governed, project-specific data model, transforms it through a configurable chain of about 20 data transformers, and enforces data quality with validation processors, domain constraints, status workflows and audit trails that produce TVC — Traceable, Verifiable, Complete — gap reports. Its document AI splits, classifies, extracts and links documents to asset records, sends low-confidence results to human review, and stores confirmed corrections in pgvector so new document types are learned without retraining. Verifyd's data and workflows are exposed to AI agents as MCP tools. Architecture documentation is public on her GitHub.

## Proost — multi-tenant B2B distribution SaaS

Proost is a multi-tenant B2B SaaS for beverage distribution built by a PetroIT team in Java 21, Spring Boot, React and PostgreSQL. Sonal drove much of the rewrite foundation — JWT auth with permission claims, refresh tokens, the first order state machine — and built the prototype-to-PostgreSQL data migration service, whose replica build recorded about 99.95% of rows across 73 tables. She also built the first idempotent accounting-sync voucher queue, data-quality import pipelines with fuzzy matching and deduplication, and the first schema-driven LLM document extraction with human review, plus a read-only MCP-style data tool set for administrators. Architecture documentation is public on her GitHub as proost-platform.

## Qwen3-VL fine-tuning for document AI

Sonal is building the fine-tuning pipeline for a document-extraction model: Qwen3-VL 8B Instruct trained with LoRA using PyTorch and the ms-swift framework, to read about ten fields from pipeline inspection certificates. She wrote the data pipeline (downloading reports, converting each PDF page to an image with PyMuPDF, pre-labelling with the current model, human review, and JSONL datasets split by document so no report appears in two sets), the training code (LoRA, checkpoints, resume and merge), and the inference and evaluation code that scores the new model field by field against the current one; 278 unit tests pass without a GPU. She also designed the GPU server it runs on: separate Docker containers for training and vLLM serving on an internal NVIDIA GPU, reachable only through the AI gateway, with no document data sent to cloud models. The new model ships only if it gains at least five points of field accuracy with no rise in invented values, and the current model stays as fallback. The pilot is waiting on GPU hardware, so there are no training results yet.

## Open-source AI data projects

Sonal has two open-source Python projects focused on production AI engineering, each with tests and CI on GitHub Actions. Model Governance Gate is MLOps release control for model and prompt changes: evaluation gates, an A/B significance test against production, two-person approval, MLflow tracking and model registry sync, a streaming drift monitor that reads inference events from Kafka, and one-command rollback, with 104 tests. Governed MCP Data Server gives AI agents read-only data access with role-based access, PII masking, SQL guardrails and a tamper-evident audit log, and adds AI asset discovery and a knowledge graph for impact analysis with Neo4j as an optional backend, with 98 tests. She also has an earlier AI-ready data pipeline project with data-quality rules and a RAG API.

## Knowledge-based bots — multi-agent architecture

Since 2026 Sonal has been designing a multi-agent knowledge-bot architecture at PetroIT, where each agent is scoped to its own domain, tools, and data, unified through a shared orchestration layer. Least-privilege tool access is enforced at the middleware layer, and a shared vector memory system enables secure cross-agent knowledge sharing. These bots use LLMs and retrieval-augmented generation to surface answers from internal documentation, cutting manual support lookups and speeding up user self-service.

## Reliability and AI governance work

Sonal owns agent reliability end to end: prompt design, tool-calling, guardrails, retries, timeouts, idempotent processing, and rollback handling, plus validation logic that keeps AI-generated output stable in a live system. She authored and presented an AI adoption roadmap and governance plan to engineering leadership, translating technical capability into a business-readable strategy with a 30/60/90-day rollout plan — an example of her translating technical work into plans non-technical stakeholders can act on.

## Education

Sonal holds a Bachelor of Engineering in Computer Science from Chandigarh University in Mohali, India, studying from August 2020 to July 2024, graduating with an 8.15 CGPA. She has a strong computer science foundation covering data structures, operating systems, and databases.

## AI Trailblazer Hackathon win — Receipt Slayer

Sonal won the AI Trailblazer Hackathon in 2026 with a project called Receipt Slayer, taking a first-place prize of ₹2 lakh. The hackathon was organised by PetroIT Software Solutions, her employer, so this is a company achievement rather than a personal side project, and Receipt Slayer was built by a team rather than solo. The team built it using spec-driven software development with AI tools — writing a rigorous specification first and driving the implementation from it, which is what let them ship something complete inside a hackathon window. Competing pushed her to architect under extreme constraints, collaborate across a team, and present a production-ready demo with confidence.

## Receipt Slayer — AI expense management app

Receipt Slayer is an AI-powered expense management app and the project that won the PetroIT-organised AI Trailblazer Hackathon in 2026, with a ₹2 lakh prize. It was a team build, not a solo one. It runs on a multi-model pipeline: a receipt image goes through OCR text extraction, then LLM categorisation, then a database insert, with monthly reporting and anomaly flagging on top. The Claude API provides natural-language financial insights. The team also produced a full business requirements document, pitch deck, and architecture diagrams. Built with React Native, Node.js, PostgreSQL, the Claude API, OpenAI, and OCR, using spec-driven development with AI tools.

## TaskFlow AI — personal project

TaskFlow AI is Sonal's own personal project, built outside work. It is a full-stack AI task manager with real-time multi-user collaboration over WebSocket using STOMP. It uses JWT authentication with short-lived access tokens, refresh-token rotation, and Redis token blacklisting. Spring AI with GPT-4o-mini powers intelligent task suggestions and automatic prioritisation, and Redis read-through caching relieves PostgreSQL under concurrent load. Built with Spring Boot, Next.js, TypeScript, PostgreSQL, and Redis. In development since 2024 and live at taskflowwithai.netlify.app. She also wrote a full business requirements document for it.

## Omnifood and DentalCare — early front-end projects

Before moving into backend and AI engineering, Sonal built two front-end projects to sharpen her craft. Omnifood is a responsive food delivery landing page in HTML, CSS, and vanilla JavaScript. DentalCare is a dental clinic site in React with appointment scheduling. Both are from 2023 to 2024 and live on her GitHub, but they are early pieces and not where her focus is now. For front-end skills, the stronger examples are the React in TaskFlow AI and the voice agent on this site.

## GID Supervision — field supervision and workforce management

GID Supervision is an end-to-end supervision platform Sonal built for managing field agents, assignments, and real-time status tracking. It provides role-based dashboards for supervisors and agents, attendance logging, task dispatch, and live reporting, with a responsive UI supporting both desktop supervisors and mobile field workers. Built with Java, jQuery, Node.js, PostgreSQL, REST APIs, ApexCharts, and the Web Push API. In development since April 2024 and live at gidsupervision.netlify.app.

## Portfolio voice agent — this agent

The agent you're talking to right now is a project in its own right, and Sonal built it. It's a retrieval-augmented voice agent running on her own curated knowledge base: speech-to-text and streaming text-to-speech proxied through her own serverless functions so no API key ever reaches the browser, semantic retrieval with an embedding cache invalidated by a content signature, keyword retrieval as a fallback, browser-side voice activity detection that ends a turn on silence, and hard guardrails that short-circuit sensitive questions before they ever reach the model. Every layer degrades gracefully — if the language model is unavailable it returns an extractive answer instead of an error. Built with React, the Web Audio API, MediaRecorder, MediaSource streaming, and Netlify Functions. The source is on her GitHub, and you can try it in the Ask Me Anything section of this site.

## Technical stack and skills

Sonal's stack in short: Java with Spring Boot, Spring Security and Spring AI, Python with FastAPI, TypeScript with Node.js, SQL and PostgreSQL, REST APIs, microservices and event-driven processing with Kafka and webhooks. For AI: LLM orchestration and multi-model routing, RAG, AI agents and MCP, vector search with pgvector and Qdrant, PyTorch with LoRA fine-tuning of Qwen3-VL using ms-swift, vLLM serving, and LangChain. For MLOps and reliability: MLflow, evaluation gates, A/B tests, drift monitoring, rollback, retries, circuit breakers, dead-letter queues, Prometheus and Grafana. For cloud and security: AWS EC2 and S3, Docker, Kubernetes, GitHub Actions, Jenkins, JWT and OAuth2, role-based access control, PII masking and audit logging.

## Backend and architecture skills

On the backend Sonal builds REST APIs and microservices in Java with Spring Boot and in Python with FastAPI, event-driven services with state machines, retries with backoff, dead-letter queues and circuit breakers, async APIs with webhooks, and work-stealing batch queues. She secures services with JWT, OAuth2 and role-based access control, and ships them with Docker, Kubernetes, Jenkins, GitHub Actions and AWS.

## AI and agentic engineering skills

Sonal's AI work covers MCP servers, multi-agent tool calling, multi-provider LLM routing across Claude, GPT, Ollama and DeepSeek, RAG on PostgreSQL pgvector and Qdrant, document AI with human review, and LoRA fine-tuning of Qwen3-VL. On the MLOps side she builds evaluation gates, A/B significance tests, MLflow tracking and model registries, drift monitoring and rollback. Production examples are Kalp, Anuvaad, the Flight61 assistant and Verifyd document AI; the voice agent on this site is hers too.

## Integrations and automation skills

Sonal builds REST and webhook API integrations end to end — authentication, data mapping, and error handling — connecting to third-party CRMs and messaging platforms. She has integrated Zoho CRM and the WhatsApp Cloud API in production, and works with n8n and JSON-based integrations. On the reliability side she handles retries, timeouts, idempotent processing, rollback handling, and guardrails and validation for AI outputs, with JWT, OAuth2, and RBAC for security.

## Certifications

Sonal holds three certifications: SQL Using MySQL; AWS Cloud Solutions Architect from Coursera; and a Full Stack Web Development Bootcamp certificate. She pursues certifications for the structured deep-dives they demand rather than the credential alone — from cloud architecture fundamentals to advanced Java frameworks. All three certificates are linked in the Journey section of this site.

## Availability, hiring, and what she is looking for

Yes, Sonal is available and actively open to new job opportunities right now. Her notice period is 30 days. She is currently based in Gurugram, also called Gurgaon, in India, and she is open to relocation — she is willing to relocate for the right role. She works in IST at UTC+5:30 and her typical response time is same day. She is open to a full-time role, a freelance project, or just a good conversation about tech, and she is interested in hiring conversations. She is especially interested in roles involving AI and LLM engineering, Java and Spring Boot, and scalable backend systems. If you are recruiting or want to hire her, the Contact section of this site is the place to start.

## Remote, hybrid, or onsite work

Sonal has not stated a preference between remote, hybrid, or onsite arrangements, so I don't want to speak for her on that — it's worth asking her directly through the Contact section. What I can confirm is that she is based in Gurugram, India, is open to relocating, and has a 30-day notice period.

## Track record in numbers

Sonal has worked at PetroIT since February 2024 and has been promoted twice, from intern to Associate Developer to Software Engineer. She has shipped four production AI systems (Kalp, Anuvaad, the Flight61 assistant and Verifyd document AI), including 15 MCP tools in Kalp. She tuned more than 20 PostgreSQL queries to keep a platform under 100 milliseconds, and she won a ₹2 lakh company hackathon prize with her team.

## Resume

Sonal's resume is downloadable from the "resume" button in the top navigation of this site, and again from the Contact section. It covers her work as a software engineer at PetroIT — Kalp, LLM routing and RAG, Anuvaad, Flight61, Verifyd document AI and the Qwen3-VL fine-tuning — her open-source MLOps and MCP projects, her education at Chandigarh University and her skills, in more detail than this conversation can.

## Contact policy

The best way to reach Sonal is through the Contact section at the bottom of this site — it has her email, LinkedIn, GitHub, and phone number all in one place. I won't read out personal contact details in this chat, but everything you need is right there on the page. She is based in Gurugram, India, works in IST, has a 30-day notice period, and usually replies the same day.
