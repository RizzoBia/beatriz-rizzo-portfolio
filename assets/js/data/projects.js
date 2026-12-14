export const PROJECTS_DATA = {
    p1: {
        id: "p1",
        title: "Dedo Duro – Plataforma Full Stack de Marketplaces & Estoque",
        category: "Full Stack / SaaS & Integrações",
        filterCategories: ["fullstack", "backend", "frontend", "data"],
        image: "assets/img/project1.png",
        fallbackImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
        resume: "Plataforma web Full Stack para gestão multicanal de marketplaces, conciliação automática de estoque, pedidos e sell-out com React, TypeScript, Go, FastAPI, PostgreSQL e Supabase.",
        overview: "Aplicação Full Stack completa voltada à gestão de operações em marketplaces (Mercado Livre, Amazon, TikTok, Shopee e Magalu), unindo painel executivo em React/TypeScript, APIs de sincronização, pipelines de dados (ETL), PostgreSQL/Supabase e conciliação automatizada de estoque, pedidos e faturamento.",
        context: "Operações de e-commerce multicanal com alto volume de pedidos, exigindo visibilidade em tempo real de estoque, cobertura, reposição e conciliação financeira.",
        problem: "Dados fragmentados entre múltiplos marketplaces, planilhas e ERP dificultavam o acompanhamento de rupturas, sell-out e auditoria de pedidos de fornecedores.",
        solution: "Construção de uma plataforma Full Stack com dashboard executivo em React + TypeScript, APIs REST em Go e Python (FastAPI), pipelines ETL em camadas (Staging, Silver e Gold) e persistência em PostgreSQL/Supabase.",
        role: "Desenvolvimento Full Stack ponta a ponta: interfaces reativas em React/TypeScript, serviços back-end em Go/FastAPI, integrações com marketplaces, pipelines ETL e modelagem no PostgreSQL/Supabase.",
        architecture: [
            "APIs de Marketplaces & ERP",
            "Serviços Back-end (Go / FastAPI) & Ingestão ETL",
            "Tratamento, Regras de Negócio & Conciliação (Staging / Silver / Gold)",
            "PostgreSQL & Supabase",
            "Dashboard Web Interativo (React + TypeScript)"
        ],
        dataFlow: [],
        tech: ["React", "TypeScript", "Go", "Python", "FastAPI", "PostgreSQL", "Supabase", "ETL"],
        challenges: "Garantir alta performance e confiabilidade na consolidação de mais de 15.000 SKUs e 100.000 registros históricos respeitando limites de requisição das APIs externas.",
        decisions: [
            "Arquitetura desacoplada entre o Front-end em React e os serviços de processamento e sincronização.",
            "Uso de PostgreSQL e Supabase para garantir integridade transacional, segurança e consultas rápidas em tempo real."
        ],
        results: [
            "Consolidação e conciliação automatizada de mais de 100.000 registros históricos de vendas, faturamento e estoques.",
            "Padronização e gestão integrada de mais de 15.000 SKUs com regras comerciais e fiscais.",
            "Automação do controle de cobertura, sell-out, alertas de ruptura e reposição multicanal."
        ],
        learnings: "Aprofundamento em arquiteturas orientadas a dados para e-commerce, integrações resilientes de APIs e UX focada em tomada de decisão rápida.",
        screenshots: [],
        demoUrl: "https://beatriz-rizzo.vercel.app/dedoduro",
        siteType: "demo",
        repoUrl: "",
        isPrivate: false,
        confidentialityNotice: "Demonstração interativa com catálogo, lojas e métricas 100% fictícios para preservação de confidencialidade."
    },
    p2: {
        id: "p2",
        title: "CivicTax BI – Plataforma Tributária (NFSe) & Inteligência Fiscal",
        category: "Full Stack (.NET / C#) & Governança BI",
        filterCategories: ["fullstack", "backend", "data"],
        image: "assets/img/project2.png",
        fallbackImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
        resume: "Plataforma de gestão tributária municipal (NFSe) e inteligência fiscal desenvolvida com C#, .NET Core, ASP.NET Core, SQL Server, PostgreSQL e camada analítica de BI.",
        overview: "Projeto demonstrativo white-label inspirado na atuação Full Stack em sistemas corporativos de gestão tributária municipal (NFSe) e na administração completa de infraestrutura analítica de BI para acompanhamento de arrecadação, setores econômicos e recuperação de dívida ativa.",
        context: "Sistemas fiscais municipais de missão crítica exigem alta disponibilidade, segurança, performance em consultas volumosas e visibilidade executiva sobre a receita.",
        problem: "Necessidade de modernizar módulos legados em .NET sem indisponibilidade e unificar indicadores de arrecadação, eficiência fiscal e inadimplência em múltiplos municípios.",
        solution: "Evolução e refatoração de sistemas web em C#, .NET Core, ASP.NET Core (MVC/Web Forms), SQL Server e PostgreSQL, combinados à estruturação de pipelines analíticos, modelagem DAX/Power Query e dashboards executivos interativos.",
        role: "Desenvolvimento Full Stack (C#/.NET, SQL Server, PostgreSQL, JavaScript), refatoração de sistemas legados, otimização de queries e administração integral do ambiente corporativo de Power BI.",
        architecture: [
            "Aplicações Web ASP.NET Core (MVC / Web Forms) & Painéis Interativos",
            "Regras Fiscais e Serviços em C# / .NET Core (NFSe)",
            "Bancos Relacionais (SQL Server & PostgreSQL)",
            "Camada Analítica & Governança BI (Power BI / DAX / Datasets Automatizados)"
        ],
        dataFlow: [],
        tech: ["C#", ".NET Core", "ASP.NET Core", "SQL Server", "PostgreSQL", "Power BI", "DAX", "React"],
        challenges: "Evoluir módulos tributários legados e otimizar consultas sobre milhões de notas fiscais mantendo 100% de compatibilidade e estabilidade em produção.",
        decisions: [
            "Refatoração progressiva de consultas críticas no SQL Server e PostgreSQL para reduzir tempos de resposta.",
            "Implementação de governança de workspaces, permissões e atualizações automatizadas de datasets analíticos."
        ],
        results: [
            "Governança centralizada do ambiente corporativo de BI com atualização automatizada de indicadores.",
            "Redução de gargalos de performance em rotinas fiscais e relatórios gerenciais.",
            "Demonstração interativa multi-município com filtros anuais, mapa regional e busca em tempo real."
        ],
        learnings: "Domínio de regras fiscais municipais (NFSe), modernização segura de sistemas legados em .NET e governança completa de dados corporativos.",
        screenshots: [],
        demoUrl: "https://beatriz-rizzo.vercel.app/civictax",
        siteType: "demo",
        repoUrl: "",
        isPrivate: true,
        confidentialityNotice: "Demonstração white-label com municípios, empresas, CNPJs e valores 100% fictícios para preservação de dados corporativos."
    },
    p3: {
        id: "p3",
        title: "MedAnalytics – Gestão Clínica, Triagem & Financeiro",
        category: "Full Stack Web (React & Node.js)",
        filterCategories: ["fullstack", "frontend", "backend", "data"],
        image: "assets/img/project3.png",
        fallbackImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop",
        resume: "Aplicação web Full Stack de gestão hospitalar com monitoramento em tempo real de pronto-socorro (Protocolo de Manchester), ocupação de leitos e faturamento por convênio.",
        overview: "Aplicação web interativa desenvolvida com React, Tailwind CSS e APIs REST para gestão hospitalar multiunidade, reunindo indicadores de giro de leitos, fila de triagem clicável por classificação de risco (Protocolo de Manchester) e controle financeiro de faturamento e glosas.",
        context: "Unidades de saúde precisam visualizar gargalos de atendimento no pronto-socorro, taxa de ocupação e impacto de glosas de convênios em um único painel responsivo.",
        problem: "Indicadores clínicos (triagem e leitos) e financeiros (faturamento e glosas) frequentemente ficam isolados em módulos distintos, atrasando decisões da diretoria médica.",
        solution: "Interface componentizada em React + Tailwind CSS com visualização interativa em Recharts, filtros dinâmicos por unidade e período, fila de triagem filtrável por risco e detalhamento financeiro.",
        role: "Arquitetura Front-end em React, design de interface responsiva com Tailwind CSS, modelagem de indicadores clínicos/financeiros e integração com APIs REST.",
        architecture: [
            "Interface Reativa Multiunidade (React + Tailwind CSS)",
            "Visualização Analítica & Filtros Dinâmicos (Recharts)",
            "API RESTful (Node.js)",
            "Camada de Dados Clínicos (LGPD) e Financeiros"
        ],
        dataFlow: [],
        tech: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Recharts", "REST API"],
        challenges: "Apresentar indicadores críticos de emergência (classificação de risco e tempo de espera) com alta legibilidade tanto em telas de monitoramento quanto em dispositivos móveis.",
        decisions: [
            "Interatividade direta nos cartões do Protocolo de Manchester para filtrar a fila anonimizada de pacientes.",
            "Separação clara entre visão operacional, triagem em tempo real e auditoria de faturamento/glosas."
        ],
        results: [
            "Painel multiunidade (Hospital Geral, Maternidade e Pronto Atendimento 24h) com troca instantânea de período.",
            "Fila de triagem filtrável por gravidade clínica com identificadores anonimizados (LGPD).",
            "Visibilidade consolidada de faturamento, glosas e participação por operadora."
        ],
        learnings: "Design de interfaces analíticas de alta densidade informacional com foco em clareza visual, responsividade e acessibilidade.",
        screenshots: [],
        demoUrl: "https://beatriz-rizzo.vercel.app/health",
        siteType: "demo",
        repoUrl: "",
        isPrivate: false,
        confidentialityNotice: "Aplicação demonstrativa com unidades hospitalares, pacientes anonimizados e convênios 100% fictícios."
    },
    p4: {
        id: "p4",
        title: "Latidos e Miados – Site Institucional, Clínica Veterinária & Pet Shop",
        category: "Website Institucional & Conversão Local",
        filterCategories: ["frontend"],
        image: "assets/img/project4.png",
        fallbackImage: "https://images.unsplash.com/photo-1583511655857-d19b40a7a544?q=80&w=600&auto=format&fit=crop",
        resume: "Site institucional responsivo em produção para clínica veterinária, banho & tosa e pet shop com duas unidades em São João da Boa Vista (SP), focado em performance, clareza e agendamento direto via WhatsApp.",
        overview: "Projeto real em produção desenvolvido para a Latidos e Miados — clínica veterinária, centro de estética pet (banho e tosa) e pet shop completo com duas unidades físicas em São João da Boa Vista - SP. O site foi projetado com foco em carregamento instantâneo, identidade acolhedora e conversão direta para agendamentos e dúvidas pelo WhatsApp.",
        context: "O negócio precisava de uma presença digital moderna e confiável que reunisse clínica veterinária, banho & tosa, vitrine de produtos e informações claras das duas unidades físicas sem fricção para clientes no celular.",
        problem: "Clientes locais tinham dificuldade para encontrar horários, endereços das duas unidades, serviços disponíveis e o canal direto de agendamento, dependendo apenas de redes sociais dispersas.",
        solution: "Desenvolvimento de um site leve e responsivo em HTML5 semântico, CSS3 moderno e JavaScript puro — com alternador automático das fachadas das duas unidades no hero, abas interativas por categoria do pet shop (Cães, Gatos e Farmácia), apresentação da veterinária responsável, detalhamento dos serviços de banho e tosa e CTAs estratégicos integrados ao WhatsApp e Google Maps.",
        role: "Design de interface (UI/UX), desenvolvimento Front-end completo (HTML5, CSS3, JavaScript), otimização de performance, responsividade mobile-first e publicação em domínio próprio.",
        architecture: [
            "Layout Responsivo Mobile-First (HTML5 Semântico & CSS3)",
            "Interatividade Leve em JavaScript Puro (Carrossel de Unidades & Abas do Pet Shop)",
            "Fluxo de Conversão Local (Links Pré-preenchidos para WhatsApp & Ligação Direta)",
            "Integração de Rotas para as 2 Unidades via Google Maps & SEO Local"
        ],
        dataFlow: [],
        tech: ["HTML5", "CSS3", "JavaScript", "UI/UX Design", "Responsive Design", "SEO Local", "WhatsApp CTA"],
        challenges: "Equilibrar uma grande variedade de informações (clínica, 8 tipos de serviços de banho e tosa, vitrine do pet shop e duas unidades físicas) mantendo leitura leve, visual amigável e excelente desempenho em conexões móveis.",
        decisions: [
            "Desenvolvimento sem frameworks pesados para garantir carregamento instantâneo e alta pontuação de performance.",
            "Uso de abas interativas no pet shop e alternador visual das duas unidades para organizar o conteúdo sem poluir a tela.",
            "Pontos de conversão diretos com mensagens pré-preenchidas no WhatsApp em cada seção-chave."
        ],
        results: [
            "Site institucional no ar em domínio próprio (latidosemiadossjbv.com.br) atendendo clientes das duas unidades.",
            "Navegação direta para agendamento de consultas, banho & tosa e dúvidas sobre produtos via WhatsApp.",
            "Experiência rápida e responsiva adaptada para acessos mobile e buscas locais no Google."
        ],
        learnings: "Criação de websites comerciais voltados à conversão real de negócios locais, unindo identidade visual afetiva, arquitetura de informação clara e foco em performance.",
        screenshots: [],
        demoUrl: "https://www.latidosemiadossjbv.com.br",
        siteType: "client",
        repoUrl: "",
        isPrivate: false,
        confidentialityNotice: ""
    }
};

export const PROJECTS_DATA_EN = {
    p1: {
        ...PROJECTS_DATA.p1,
        title: "Dedo Duro – Full Stack Marketplace & Inventory Platform",
        category: "Full Stack / SaaS & API Integrations",
        resume: "Full-stack web platform for multichannel marketplace operations, automated inventory & order reconciliation, and sell-out analytics built with React, TypeScript, Go, FastAPI, PostgreSQL, and Supabase.",
        overview: "End-to-end full-stack platform designed for multichannel e-commerce operations (Mercado Livre, Amazon, TikTok, Shopee, Magalu), combining an executive React/TypeScript dashboard, REST APIs, ETL data pipelines, PostgreSQL/Supabase, and automated sales, stock, and billing reconciliation.",
        context: "High-volume multichannel e-commerce operations requiring real-time inventory visibility, coverage forecasting, replenishment tracking, and financial reconciliation.",
        problem: "Fragmented data across multiple marketplaces, spreadsheets, and ERPs made stockout detection, sell-out tracking, and supplier order auditing slow and error-prone.",
        solution: "Built a full-stack platform featuring a React + TypeScript executive UI, Go and Python (FastAPI) REST APIs, layered ETL pipelines (Staging, Silver, Gold), and PostgreSQL/Supabase persistence.",
        role: "End-to-end Full Stack development: React/TypeScript interfaces, Go/FastAPI back-end services, marketplace API integrations, ETL pipelines, and PostgreSQL/Supabase data modeling.",
        architecture: [
            "Marketplace & ERP APIs",
            "Back-End Services (Go / FastAPI) & ETL Ingestion",
            "Business Rules & Reconciliation (Staging / Silver / Gold)",
            "PostgreSQL & Supabase",
            "Interactive Web Dashboard (React + TypeScript)"
        ],
        challenges: "Ensuring speed and reliability when syncing 15,000+ SKUs and 100,000+ historical records while respecting third-party API rate limits.",
        decisions: [
            "Decoupled architecture between the React front-end and data ingestion/reconciliation services.",
            "PostgreSQL and Supabase for transactional integrity, security, and fast real-time queries."
        ],
        results: [
            "Automated consolidation and reconciliation of 100,000+ historical sales, billing, and inventory records.",
            "Standardized management of 15,000+ SKUs with commercial and tax rules.",
            "Automated stock coverage alerts, sell-out analytics, and multichannel replenishment workflows."
        ],
        learnings: "Deep experience architecting data-heavy e-commerce systems, resilient third-party API integrations, and fast decision-making dashboards.",
        confidentialityNotice: "Interactive demo using 100% fictional catalog, stores, and metrics to protect client confidentiality."
    },
    p2: {
        ...PROJECTS_DATA.p2,
        title: "CivicTax BI – Municipal Tax (NFSe) & Fiscal Intelligence",
        category: "Full Stack (.NET / C#) & BI Governance",
        resume: "Municipal tax management (electronic invoicing / NFSe) and fiscal intelligence platform built with C#, .NET Core, ASP.NET Core, SQL Server, PostgreSQL, and corporate BI analytics.",
        overview: "White-label interactive showcase inspired by full-stack engineering on mission-critical municipal tax (NFSe) systems and end-to-end corporate Power BI governance for revenue monitoring, economic sector analytics, and tax debt recovery.",
        context: "Mission-critical public-sector tax systems requiring high availability, strict compliance, fast query performance, and executive revenue reporting.",
        problem: "Modernizing legacy .NET applications with zero downtime while unifying tax revenue, compliance rates, and debt recovery analytics across multiple municipalities.",
        solution: "Refactored and evolved web applications in C#, .NET Core, ASP.NET Core (MVC/Web Forms), SQL Server, and PostgreSQL alongside automated BI datasets, DAX modeling, and interactive dashboards.",
        role: "Full Stack development (C#/.NET, SQL Server, PostgreSQL, JavaScript), legacy code refactoring, SQL performance tuning, and full Power BI infrastructure ownership.",
        architecture: [
            "ASP.NET Core Web Apps (MVC / Web Forms) & Interactive Dashboards",
            "Tax Business Rules & Services in C# / .NET Core (NFSe)",
            "Relational Databases (SQL Server & PostgreSQL)",
            "Analytics & BI Governance (Power BI / DAX / Automated Datasets)"
        ],
        challenges: "Evolving legacy tax modules and optimizing queries over millions of invoices while preserving 100% backward compatibility and production stability.",
        decisions: [
            "Incremental refactoring of critical SQL Server and PostgreSQL queries to cut latency.",
            "Centralized Power BI workspace governance, permission policies, and scheduled dataset refreshes."
        ],
        results: [
            "Centralized corporate BI governance with automated executive reporting.",
            "Eliminated performance bottlenecks in high-volume fiscal queries and reports.",
            "Multi-city interactive demo with regional map, annual filters, and instant taxpayer/debtor search."
        ],
        learnings: "Expertise in tax/fiscal domain rules, safe modernization of legacy .NET systems, and enterprise BI governance.",
        confidentialityNotice: "White-label demo with 100% fictional cities, companies, tax IDs, and figures to protect corporate confidentiality."
    },
    p3: {
        ...PROJECTS_DATA.p3,
        title: "MedAnalytics – Clinical, Triage & Financial Management",
        category: "Full Stack Web (React & Node.js)",
        resume: "Full-stack healthcare web platform featuring real-time ER triage monitoring (Manchester Triage Protocol), bed occupancy analytics, and insurer billing/denial tracking.",
        overview: "Interactive multi-unit hospital management web app built with React, Tailwind CSS, and REST APIs—combining bed turnover analytics, a clickable Manchester risk-classification ER queue, and healthcare billing/denial (glosas) oversight.",
        context: "Healthcare networks need a unified, responsive view of ER bottlenecks, bed occupancy, and insurance billing performance.",
        problem: "Clinical operations (ER queues and beds) and financial metrics (insurer billing and claim denials) are often siloed, slowing leadership decisions.",
        solution: "Componentized React + Tailwind CSS dashboard powered by Recharts with live unit and date-range switching, interactive risk-level queue filtering, and financial breakdowns.",
        role: "React front-end architecture, responsive UI with Tailwind CSS, clinical/financial KPI modeling, and REST API integration.",
        architecture: [
            "Multi-Unit Reactive UI (React + Tailwind CSS)",
            "Interactive Analytics & Dynamic Filters (Recharts)",
            "RESTful API (Node.js)",
            "Anonymized Clinical & Financial Data Layer"
        ],
        challenges: "Presenting high-stakes ER triage and billing metrics with clarity across both wallboard monitors and mobile devices.",
        decisions: [
            "Interactive Manchester Triage cards that filter the live anonymized patient queue on click.",
            "Clear workflow separation between operational overview, ER triage, and billing/denials."
        ],
        results: [
            "Multi-unit hospital switching (General Hospital, Maternity, 24h Urgent Care) with period filtering.",
            "Interactive risk-level triage queue with anonymized patient IDs.",
            "Consolidated visibility into billing, claim denials, and insurer revenue share."
        ],
        learnings: "Designing information-dense operational dashboards with clean visual hierarchy and mobile responsiveness.",
        confidentialityNotice: "Demonstration app with 100% fictional hospital units, anonymized patients, and fictional insurers."
    },
    p4: {
        ...PROJECTS_DATA.p4,
        title: "Latidos e Miados – Veterinary Clinic & Pet Shop Website",
        category: "Client Website & Local Conversion",
        resume: "Live responsive business website built for a veterinary clinic, grooming studio, and two-location pet shop in São Paulo, focused on fast performance, clarity, and direct WhatsApp booking.",
        overview: "Production client website created for Latidos e Miados — a veterinary clinic, pet grooming studio, and full pet shop with two physical locations in São João da Boa Vista, SP. Designed for instant loading, approachable branding, and frictionless booking and product inquiries via WhatsApp.",
        context: "A growing local pet care brand needed a trustworthy, mobile-first digital presence bringing together clinical services, grooming, retail product categories, and details for two store locations.",
        problem: "Local pet owners struggled to quickly find opening hours, addresses for both branches, service lists, and direct booking links across fragmented social media pages.",
        solution: "Built a lightweight, responsive website using semantic HTML5, modern CSS3, and vanilla JavaScript — featuring a dual-location storefront switcher in the hero, interactive pet shop category tabs (Dogs, Cats, Pharmacy), veterinarian profile, grooming breakdown, and strategic WhatsApp & Google Maps CTAs.",
        role: "End-to-end UI/UX design, responsive Front-End development (HTML5, CSS3, JavaScript), mobile-first performance optimization, and custom domain deployment.",
        architecture: [
            "Mobile-First Responsive Layout (Semantic HTML5 & CSS3)",
            "Lightweight Vanilla JS Interactivity (Location Switcher & Product Tabs)",
            "Local Conversion Flows (Pre-filled WhatsApp Booking & One-Tap Call)",
            "Two-Branch Google Maps Routing & Local SEO"
        ],
        tech: ["HTML5", "CSS3", "JavaScript", "UI/UX Design", "Responsive Design", "Local SEO", "WhatsApp CTA"],
        challenges: "Presenting a wide range of offerings (vet clinic, 8 grooming services, pet shop categories, and two branches) while keeping the layout clean, warm, and fast on mobile connections.",
        decisions: [
            "Zero-bloat static architecture for near-instant load times and effortless maintenance.",
            "Interactive category tabs and a hero branch switcher to keep dense business info easy to scan.",
            "Context-aware WhatsApp booking CTAs placed at every key decision point."
        ],
        results: [
            "Live production website on a custom domain (latidosemiadossjbv.com.br) serving both store locations.",
            "Streamlined customer journey for vet appointments, grooming bookings, and product inquiries.",
            "Fast, mobile-friendly experience tailored for local Google search visitors."
        ],
        learnings: "Crafting conversion-focused websites for real local businesses by combining brand warmth, clear information hierarchy, and lightweight front-end engineering.",
        confidentialityNotice: ""
    }
};
