import { PROJECTS_DATA, PROJECTS_DATA_EN } from './assets/js/data/projects.js';
import { SKILLS_DATA, SKILLS_DATA_EN } from './assets/js/data/skills.js';
import {
    EXPERIENCE_DATA,
    EXPERIENCE_DATA_EN,
    EDUCATION_DATA,
    EDUCATION_DATA_EN,
    CERTIFICATION_DATA,
    CERTIFICATION_DATA_EN
} from './assets/js/data/experience.js';

const I18N = {
    pt: {
        'nav.home': 'Home',
        'nav.about': 'Sobre',
        'nav.skills': 'Habilidades',
        'nav.projects': 'Projetos',
        'nav.experience': 'Experiência',
        'nav.education': 'Formação',
        'nav.contact': 'Contato',
        'hero.badge': 'Desenvolvedora Full Stack',
        'hero.greeting': 'Olá, me chamo',
        'hero.subtitle': 'Desenvolvedora Full Stack',
        'hero.desc': 'Desenvolvo e evoluo aplicações web completas, plataformas voltadas à gestão de marketplaces e sistemas corporativos de ponta a ponta. Atuo desde a construção de interfaces modernas e performáticas em React e TypeScript até o desenvolvimento de APIs, regras de negócio, processos fiscais e bancos de dados com Go, C#/.NET, Python, Deno, PostgreSQL e Supabase.',
        'hero.ctaProjects': 'Ver Projetos',
        'hero.ctaContact': 'Entrar em contato',
        'about.subtitle': 'Conheça-me',
        'about.title': 'Sobre Mim',
        'about.intro': 'Sou <span class="highlight-text">Desenvolvedora Full Stack</span> com foco na construção e evolução de sistemas web completos, integrações de APIs e regras de negócio.',
        'about.p1': 'Atuo no desenvolvimento de plataformas voltadas à gestão de marketplaces (Mercado Livre, TikTok, Amazon), soluções para gestão de pedidos, faturamento, precificação e processos fiscais (incluindo sistemas tributários municipais e NFSe), além de aplicações corporativas de alta criticidade.',
        'about.p2': 'Trabalho com <strong>React, TypeScript, Go, Vite, C# (.NET Core / ASP.NET Core), Python, Deno, PostgreSQL, Supabase e SQL Server</strong>, unindo arquitetura Front-end moderna, Back-end escalável e conciliação de dados financeiros e operacionais com foco em automação, performance, segurança e confiabilidade.',
        'about.stat1': 'Anos de Exp.',
        'about.stat2': 'Registros Conciliados',
        'about.stat3': 'SKUs Integrados',
        'about.card1Title': 'Front-end Moderno & Reativo',
        'about.card1Desc': 'Desenvolvimento de interfaces dinâmicas, componentizadas e responsivas com React, TypeScript, Vite, JavaScript, Tailwind CSS e Bootstrap.',
        'about.card2Title': 'Back-end, APIs & Marketplaces',
        'about.card2Desc': 'Construção de serviços em Go, C#/.NET Core, Python e Deno, integrando Mercado Livre, TikTok, Amazon, faturamento, precificação e regras fiscais (NFSe).',
        'about.card3Title': 'Banco de Dados, Automação & BI',
        'about.card3Desc': 'Modelagem em PostgreSQL, Supabase e SQL Server, conciliação financeira e operacional, automação de rotinas e governança de indicadores em Power BI.',
        'workflow.subtitle': 'Meu Processo',
        'workflow.title': 'Como construo soluções Full Stack',
        'workflow.s1Title': '1. Produto & Regras de Negócio',
        'workflow.s1Desc': 'Entendimento profundo dos fluxos operacionais, comerciais e fiscais para desenhar soluções alinhadas ao negócio.',
        'workflow.s2Title': '2. Back-end, APIs & Banco',
        'workflow.s2Desc': 'Desenvolvimento de serviços escaláveis (Go, .NET, Python, Deno) e modelagem segura em PostgreSQL, Supabase e SQL Server.',
        'workflow.s3Title': '3. Front-end & Integrações',
        'workflow.s3Desc': 'Criação de interfaces ágeis com React, TypeScript e Vite conectadas a APIs próprias e ecossistemas como Mercado Livre, TikTok e Amazon.',
        'workflow.s4Title': '4. Performance & Confiabilidade',
        'workflow.s4Desc': 'Automação de processos, conciliação financeira/operacional, refatoração contínua, segurança e entrega em produção.',
        'skills.subtitle': 'Stack Tecnológica',
        'skills.title': 'Minhas Especialidades Full Stack',
        'projects.subtitle': 'Vitrine',
        'projects.title': 'Projetos em Destaque',
        'projects.filterAll': 'Todos',
        'projects.filterFullstack': 'Full Stack & SaaS',
        'projects.filterBackend': 'Back-End & APIs',
        'projects.filterFrontend': 'Front-End & UI',
        'projects.filterData': 'Dados & BI',
        'experience.subtitle': 'Minha Jornada',
        'experience.title': 'Experiência Profissional',
        'education.subtitle': 'Minha Base',
        'education.title': 'Formação',
        'education.certsTitle': 'Cursos & Certificações',
        'contact.subtitle': 'Contato',
        'contact.title': 'Vamos construir algo juntos?',
        'contact.heading': 'Tem uma oportunidade ou projeto Full Stack?',
        'contact.desc': 'Estou disponível para oportunidades e projetos como Desenvolvedora Full Stack — atuando no desenvolvimento de aplicações web ponta a ponta (React, TypeScript, Go, C#/.NET, Python, Deno, PostgreSQL e Supabase), integrações com marketplaces, APIs e sistemas corporativos.',
        'contact.locationLabel': 'Localização',
        'contact.locationValue': 'São João da Boa Vista, SP (Remoto / Híbrido / Internacional)',
        'contact.formName': 'Nome Completo',
        'contact.formNamePh': 'Ex: Maria Silva',
        'contact.formEmail': 'Seu E-mail',
        'contact.formEmailPh': 'Ex: maria@email.com',
        'contact.formSubject': 'Tipo de Contato',
        'contact.optDefault': 'Selecione um assunto...',
        'contact.opt1': 'Oportunidade Full Stack',
        'contact.opt2': 'Desenvolvimento de Sistema Web / SaaS',
        'contact.opt3': 'Desenvolvimento Front-end (React / TypeScript)',
        'contact.opt4': 'Desenvolvimento Back-end (Go / .NET / Python)',
        'contact.opt5': 'Integração de APIs & Marketplaces',
        'contact.opt6': 'Automação & Conciliação de Dados',
        'contact.opt7': 'Outro',
        'contact.formMessage': 'Mensagem',
        'contact.formMessagePh': 'Escreva sua mensagem aqui...',
        'contact.formSubmit': 'Enviar Mensagem',
        'footer.role': 'Desenvolvedora Full Stack',
        'footer.rights': 'Todos os direitos reservados.',
        modal: {
            viewCase: 'Ver Estudo de Caso',
            overview: 'Visão Geral',
            context: 'Contexto',
            problem: 'O Problema',
            solution: 'A Solução',
            arch: 'Arquitetura Simplificada',
            challenges: 'Desafios Técnicos',
            decisions: 'Principais Decisões',
            results: 'Resultados e Métricas',
            learnings: 'Aprendizados',
            role: 'Minha Atuação',
            tech: 'Tecnologias Utilizadas',
            demo: 'Acessar Demonstração',
            repo: 'Ver Código',
            sending: 'Enviando...',
            sentOk: 'Sua mensagem foi enviada com sucesso! Entrarei em contato em breve.',
            sentErr: 'Erro ao enviar mensagem. Por favor, tente novamente ou envie um e-mail direto.'
        }
    },
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.projects': 'Projects',
        'nav.experience': 'Experience',
        'nav.education': 'Education',
        'nav.contact': 'Contact',
        'hero.badge': 'Full Stack Developer',
        'hero.greeting': "Hi, I'm",
        'hero.subtitle': 'Full Stack Developer',
        'hero.desc': 'I design and build end-to-end web applications, multichannel marketplace platforms, and mission-critical enterprise systems—from modern React & TypeScript interfaces to scalable APIs, business/tax workflows, and databases with Go, C#/.NET, Python, Deno, PostgreSQL, and Supabase.',
        'hero.ctaProjects': 'View Projects',
        'hero.ctaContact': 'Get in Touch',
        'about.subtitle': 'About Me',
        'about.title': 'Who I Am',
        'about.intro': 'I am a <span class="highlight-text">Full Stack Developer</span> focused on building end-to-end web platforms, complex API integrations, and automated data workflows.',
        'about.p1': 'I build platforms for multichannel marketplace management (Mercado Livre, TikTok, Amazon), covering orders, billing, pricing, and tax compliance (including municipal NFSe systems), as well as high-reliability corporate applications.',
        'about.p2': 'I work daily with <strong>React, TypeScript, Go, Vite, C# (.NET Core / ASP.NET Core), Python, Deno, PostgreSQL, Supabase, and SQL Server</strong>, uniting modern front-end UX, scalable back-end services, and financial/operational data reconciliation.',
        'about.stat1': 'Years of Exp.',
        'about.stat2': 'Records Reconciled',
        'about.stat3': 'SKUs Integrated',
        'about.card1Title': 'Modern Reactive Front-End',
        'about.card1Desc': 'Fast, responsive, component-driven web interfaces built with React, TypeScript, Vite, JavaScript, Tailwind CSS, and Bootstrap.',
        'about.card2Title': 'Back-End, APIs & Marketplaces',
        'about.card2Desc': 'Scalable services in Go, C#/.NET Core, Python (FastAPI), and Deno integrating Amazon, TikTok, Mercado Livre, billing, pricing, and tax rules.',
        'about.card3Title': 'Databases, Automation & BI',
        'about.card3Desc': 'Data modeling in PostgreSQL, Supabase, and SQL Server, automated ETL/reconciliation pipelines, and enterprise Power BI governance.',
        'workflow.subtitle': 'My Process',
        'workflow.title': 'How I Build Full Stack Solutions',
        'workflow.s1Title': '1. Product & Business Rules',
        'workflow.s1Desc': 'Deep understanding of operational, commercial, and fiscal workflows to architect solutions aligned with business outcomes.',
        'workflow.s2Title': '2. Back-End, APIs & Data',
        'workflow.s2Desc': 'Scalable services in Go, .NET, Python, and Deno backed by secure schemas in PostgreSQL, Supabase, and SQL Server.',
        'workflow.s3Title': '3. Front-End & Integrations',
        'workflow.s3Desc': 'Responsive UIs in React, TypeScript, and Vite integrated with custom REST APIs and major e-commerce ecosystems.',
        'workflow.s4Title': '4. Performance & Reliability',
        'workflow.s4Desc': 'Workflow automation, financial/operational reconciliation, continuous refactoring, security, and production delivery.',
        'skills.subtitle': 'Tech Stack',
        'skills.title': 'Full Stack Specialties',
        'projects.subtitle': 'Showcase',
        'projects.title': 'Featured Projects',
        'projects.filterAll': 'All',
        'projects.filterFullstack': 'Full Stack & SaaS',
        'projects.filterBackend': 'Back-End & APIs',
        'projects.filterFrontend': 'Front-End & UI',
        'projects.filterData': 'Data & BI',
        'experience.subtitle': 'Career Path',
        'experience.title': 'Work Experience',
        'education.subtitle': 'Background',
        'education.title': 'Education',
        'education.certsTitle': 'Courses & Certifications',
        'contact.subtitle': 'Contact',
        'contact.title': "Let's Build Something Together?",
        'contact.heading': 'Have a Full Stack project or role in mind?',
        'contact.desc': 'Available for freelance projects and remote Full Stack roles—building end-to-end web apps (React, TypeScript, Go, C#/.NET, Python, Deno, PostgreSQL, Supabase), marketplace/API integrations, and data/BI automation. Working in UTC-3 with strong overlap with US time zones.',
        'contact.locationLabel': 'Location',
        'contact.locationValue': 'São Paulo, Brazil (UTC-3 • Remote Worldwide)',
        'contact.formName': 'Full Name',
        'contact.formNamePh': 'e.g. Alex Johnson',
        'contact.formEmail': 'Your Email',
        'contact.formEmailPh': 'e.g. alex@company.com',
        'contact.formSubject': 'Inquiry Type',
        'contact.optDefault': 'Select a topic...',
        'contact.opt1': 'Full Stack Opportunity',
        'contact.opt2': 'Web Application / SaaS Development',
        'contact.opt3': 'Front-End Development (React / TypeScript)',
        'contact.opt4': 'Back-End Development (Go / .NET / Python)',
        'contact.opt5': 'API & Marketplace Integrations',
        'contact.opt6': 'Data Automation & BI Dashboards',
        'contact.opt7': 'Other',
        'contact.formMessage': 'Message',
        'contact.formMessagePh': 'Tell me a bit about your project...',
        'contact.formSubmit': 'Send Message',
        'footer.role': 'Full Stack Developer',
        'footer.rights': 'All rights reserved.',
        modal: {
            viewCase: 'View Case Study',
            overview: 'Overview',
            context: 'Context',
            problem: 'The Problem',
            solution: 'The Solution',
            arch: 'Architecture Overview',
            challenges: 'Technical Challenges',
            decisions: 'Key Decisions',
            results: 'Results & Metrics',
            learnings: 'Key Learnings',
            role: 'My Role',
            tech: 'Tech Stack',
            demo: 'Open Live Demo',
            repo: 'View Code',
            sending: 'Sending...',
            sentOk: 'Message sent successfully! I will get back to you shortly.',
            sentErr: 'Could not send the message. Please try again or reach out by email.'
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    let currentLang = localStorage.getItem('portfolio_lang') || 'pt';
    let currentFilter = 'all';

    // Set Footer Year
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    const getDatasets = () => ({
        projects: currentLang === 'en' ? PROJECTS_DATA_EN : PROJECTS_DATA,
        skills: currentLang === 'en' ? SKILLS_DATA_EN : SKILLS_DATA,
        experience: currentLang === 'en' ? EXPERIENCE_DATA_EN : EXPERIENCE_DATA,
        education: currentLang === 'en' ? EDUCATION_DATA_EN : EDUCATION_DATA,
        certifications: currentLang === 'en' ? CERTIFICATION_DATA_EN : CERTIFICATION_DATA,
        dict: I18N[currentLang] || I18N.pt
    });

    // ==========================================================================
    // REVEAL OBSERVER
    // ==========================================================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealObserver = null;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.05,
            rootMargin: "0px 0px -20px 0px"
        });
    }

    const observeReveals = (root = document) => {
        const els = root.querySelectorAll('.reveal-on-scroll');
        els.forEach(el => {
            if (prefersReducedMotion || !revealObserver) {
                el.classList.add('is-revealed');
            } else {
                revealObserver.observe(el);
            }
        });
    };

    // ==========================================================================
    // RENDER DYNAMIC SECTIONS
    // ==========================================================================
    const renderSkills = () => {
        const skillsContainer = document.getElementById("skills-container");
        if (!skillsContainer) return;
        const { skills } = getDatasets();
        skillsContainer.innerHTML = skills.map(category => `
            <div class="skills-category-card">
                <div class="skills-category-header">
                    <i class="${category.icon}"></i>
                    <h3>${category.category}</h3>
                </div>
                <div class="skills-chip-container">
                    ${category.skills.map(skill => `
                        <span class="skill-chip ${skill.isPrimary ? 'skill-primary' : 'skill-secondary'}">
                            ${skill.name}
                        </span>
                    `).join('')}
                </div>
            </div>
        `).join('');
    };

    const renderProjects = () => {
        const grid = document.getElementById("projects-grid");
        if (!grid) return;
        const { projects, dict } = getDatasets();
        const list = Object.values(projects);

        grid.innerHTML = list.map(project => {
            const visible = currentFilter === 'all' || project.filterCategories.includes(currentFilter);
            return `
                <div class="project-card" data-category="${project.filterCategories.join(' ')}" data-project-id="${project.id}" style="display:${visible ? 'block' : 'none'}; opacity:${visible ? '1' : '0'};">
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.title}" onerror="this.src='${project.fallbackImage}'">
                        <div class="project-overlay">
                            <span class="btn-view-details">${dict.modal.viewCase} <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                    </div>
                    <div class="project-info">
                        <span class="project-tag">${project.category}</span>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-desc">${project.resume}</p>
                        <div class="project-tech">
                            ${project.tech.slice(0, 5).map(t => `<span>${t}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        grid.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-project-id');
                openModal(projectId);
            });
        });
    };

    const renderTimelines = () => {
        const { experience, education, certifications } = getDatasets();
        const experienceTimeline = document.getElementById("experience-timeline");
        const educationTimeline = document.getElementById("education-timeline");
        const certsGrid = document.getElementById("certifications-grid");

        if (experienceTimeline) {
            experienceTimeline.innerHTML = experience.map(exp => `
                <div class="timeline-item reveal-on-scroll is-revealed">
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">${exp.period}</div>
                    <div class="timeline-content">
                        <h3>${exp.role}</h3>
                        <p class="timeline-institution">${exp.company}</p>
                        <p class="timeline-details">${exp.description}</p>
                        ${exp.tech && exp.tech.length > 0 ? `<div class="timeline-tech-chips">${exp.tech.map(t => `<span class="timeline-tech-chip">${t}</span>`).join('')}</div>` : ''}
                    </div>
                </div>
            `).join('');
        }

        if (educationTimeline) {
            educationTimeline.innerHTML = education.map(edu => `
                <div class="timeline-item reveal-on-scroll is-revealed">
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">${edu.period}</div>
                    <div class="timeline-content">
                        <h3>${edu.course}</h3>
                        <p class="timeline-institution">${edu.institution}</p>
                        <p class="timeline-details">${edu.description}</p>
                    </div>
                </div>
            `).join('');
        }

        if (certsGrid) {
            certsGrid.innerHTML = certifications.map(cert => `
                <div class="info-card" style="padding: 24px;">
                    <span style="color: var(--color-secondary); font-weight: 700; font-size: 12px; text-transform: uppercase;">${cert.institution} &bull; ${cert.year}</span>
                    <h4 style="font-family: var(--font-heading); margin: 8px 0; font-size: 16px;">${cert.title}</h4>
                    <p style="color: var(--text-secondary); font-size: 13px; line-height: 1.5;">${cert.description || ''}</p>
                </div>
            `).join('');
        }
    };

    const applyLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('portfolio_lang', lang);
        document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
        document.title = lang === 'en'
            ? 'Beatriz Tomei Rizzo | Full Stack Developer'
            : 'Beatriz Tomei Rizzo | Desenvolvedora Full Stack';

        const { dict } = getDatasets();

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
        });

        const toggleLabel = document.getElementById('lang-toggle-label');
        if (toggleLabel) {
            toggleLabel.textContent = lang === 'en' ? 'PT' : 'EN';
        }

        renderSkills();
        renderProjects();
        renderTimelines();
    };

    // Language toggle click
    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
        });
    }

    // ==========================================================================
    // FIXED HEADER ON SCROLL
    // ==========================================================================
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // ==========================================================================
    // MOBILE NAVIGATION MENU
    // ==========================================================================
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    const toggleMenu = () => {
        navMenu.classList.toggle("active");
        const icon = mobileToggle.querySelector("i");
        if (navMenu.classList.contains("active")) {
            icon.className = "fa-solid fa-xmark";
            document.body.style.overflow = "hidden";
        } else {
            icon.className = "fa-solid fa-bars";
            document.body.style.overflow = "auto";
        }
    };

    if (mobileToggle) mobileToggle.addEventListener("click", toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("active")) {
                toggleMenu();
            }
        });
    });

    // ==========================================================================
    // ACTIVE SECTION TRACKING ON SCROLL (FIXED: ONLY ONE ACTIVE LINK)
    // ==========================================================================
    const trackedSectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
    const trackedSections = trackedSectionIds
        .map(id => document.getElementById(id))
        .filter(Boolean);

    const activeSectionTracker = () => {
        const scrollPos = window.scrollY + 140;
        let activeId = 'home';

        for (const sec of trackedSections) {
            if (scrollPos >= sec.offsetTop) {
                activeId = sec.id;
            }
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            activeId = 'contact';
        }

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${activeId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    };

    window.addEventListener("scroll", activeSectionTracker, { passive: true });
    activeSectionTracker();

    // ==========================================================================
    // PROJECT FILTERING
    // ==========================================================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            currentFilter = button.getAttribute("data-filter") || "all";
            renderProjects();
        });
    });

    // ==========================================================================
    // DETAIL MODAL LOGIC (CASE STUDY)
    // ==========================================================================
    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const modalBody = document.getElementById("modal-body");

    const openModal = (projectId) => {
        const { projects, dict } = getDatasets();
        const project = projects[projectId];
        if (!project) return;
        const m = dict.modal;

        const techHTML = project.tech.map(t => `<span class="tech-badge">${t}</span>`).join("");

        const resultsHTML = project.results && project.results.length > 0
            ? `<div class="case-study-section">
                    <h4><i class="fa-solid fa-chart-line"></i> ${m.results}</h4>
                    <ul class="case-study-list">${project.results.map(r => `<li>${r}</li>`).join('')}</ul>
               </div>` : "";

        const decisionsHTML = project.decisions && project.decisions.length > 0
            ? `<div class="case-study-section">
                    <h4><i class="fa-solid fa-code-branch"></i> ${m.decisions}</h4>
                    <ul class="case-study-list">${project.decisions.map(d => `<li>${d}</li>`).join('')}</ul>
               </div>` : "";

        const architectureHTML = project.architecture && project.architecture.length > 0
            ? `<div class="case-study-section">
                    <h4><i class="fa-solid fa-sitemap"></i> ${m.arch}</h4>
                    <div class="architecture-diagram">
                        ${project.architecture.map((step, index) => `
                            <div class="arch-step">
                                <span>${step}</span>
                                ${index < project.architecture.length - 1 ? '<i class="fa-solid fa-arrow-down arch-arrow"></i>' : ''}
                            </div>
                        `).join('')}
                    </div>
               </div>` : "";

        const challengesHTML = project.challenges
            ? `<div class="case-study-section">
                    <h4><i class="fa-solid fa-screwdriver-wrench"></i> ${m.challenges}</h4>
                    <p>${project.challenges}</p>
               </div>` : "";

        const learningsHTML = project.learnings
            ? `<div class="case-study-section">
                    <h4><i class="fa-solid fa-book"></i> ${m.learnings}</h4>
                    <p>${project.learnings}</p>
               </div>` : "";

        const confidentialityHTML = project.confidentialityNotice
            ? `<div class="case-study-section confidentiality-notice">
                    <i class="fa-solid fa-shield-halved"></i>
                    <p>${project.confidentialityNotice}</p>
               </div>` : "";

        modalBody.innerHTML = `
            <div class="modal-case-study">
                <img class="modal-header-image" src="${project.image}" alt="${project.title}" onerror="this.src='${project.fallbackImage}'">
                <div class="modal-content-inner">
                    <span class="project-tag">${project.category}</span>
                    <h3 class="modal-project-title">${project.title}</h3>
                    ${confidentialityHTML}
                    <div class="case-study-grid">
                        <div class="case-study-main">
                            ${project.overview ? `<div class="case-study-section"><h4><i class="fa-solid fa-eye"></i> ${m.overview}</h4><p>${project.overview}</p></div>` : ''}
                            ${project.context ? `<div class="case-study-section"><h4><i class="fa-regular fa-compass"></i> ${m.context}</h4><p>${project.context}</p></div>` : ''}
                            ${project.problem ? `<div class="case-study-section"><h4><i class="fa-solid fa-triangle-exclamation"></i> ${m.problem}</h4><p>${project.problem}</p></div>` : ''}
                            ${project.solution ? `<div class="case-study-section"><h4><i class="fa-regular fa-lightbulb"></i> ${m.solution}</h4><p>${project.solution}</p></div>` : ''}
                            ${architectureHTML}
                            ${challengesHTML}
                            ${decisionsHTML}
                            ${resultsHTML}
                            ${learningsHTML}
                        </div>
                        <div class="case-study-sidebar">
                            ${project.role ? `<div class="sidebar-box"><h4>${m.role}</h4><p>${project.role}</p></div>` : ''}
                            <div class="sidebar-box">
                                <h4>${m.tech}</h4>
                                <div class="sidebar-tech-list">${techHTML}</div>
                            </div>
                            <div class="sidebar-links">
                                ${project.demoUrl ? `<a href="${project.demoUrl}" class="btn btn-primary btn-block" target="_blank" rel="noopener noreferrer">${m.demo} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
                                ${project.repoUrl ? `<a href="${project.repoUrl}" class="btn btn-secondary btn-block" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> ${m.repo}</a>` : ''}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        modalBody.scrollTop = 0;
    };

    const closeModal = () => {
        if (modal) {
            modal.classList.remove("active");
            modal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "auto";
        }
    };

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.classList.contains("active")) {
            closeModal();
        }
    });

    // ==========================================================================
    // CONTACT FORM
    // ==========================================================================
    const contactForm = document.getElementById("contact-form");
    const submitBtn = document.getElementById("form-submit-btn");
    const formStatus = document.getElementById("form-status");

    if (contactForm && submitBtn && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const { dict } = getDatasets();

            submitBtn.disabled = true;
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = `${dict.modal.sending} <i class="fa-solid fa-spinner fa-spin"></i>`;

            formStatus.className = "form-status";
            formStatus.innerHTML = "";

            const formData = new FormData(contactForm);
            fetch("https://formsubmit.co/ajax/beatriztrizzo@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(Object.fromEntries(formData))
            })
            .then(response => {
                if (!response.ok) throw new Error("Network error");
                return response.json();
            })
            .then(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                formStatus.classList.add("success");
                formStatus.innerHTML = dict.modal.sentOk;
                contactForm.reset();
                setTimeout(() => {
                    formStatus.classList.remove("success");
                    formStatus.innerHTML = "";
                }, 5000);
            })
            .catch(err => {
                console.error(err);
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                formStatus.classList.add("error");
                formStatus.innerHTML = dict.modal.sentErr;
            });
        });
    }

    // Initialize language + sections + reveals
    applyLanguage(currentLang);
    observeReveals(document);
});
