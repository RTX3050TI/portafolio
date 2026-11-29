document.addEventListener("DOMContentLoaded", () => {
    const htmlEl = document.documentElement;

    // 1. RENDERIZAR PROYECTOS DESDE projects-data.js
    const projectsContainer = document.getElementById("projectsContainer");
    const projects = window.PROJECTS_DATA || [];

    function renderProjects(filter = "all") {
        if (!projectsContainer) return;
        projectsContainer.innerHTML = "";

        const filtered =
            filter === "all" ? projects : projects.filter((p) => p.category === filter);

        filtered.forEach((proj) => {
            const col = document.createElement("div");
            col.className = "col-md-6 col-lg-4";
            col.innerHTML = `
                <article class="dev-card h-100 d-flex flex-column">
                    <div class="project-banner" style="background: ${proj.gradient}">
                        <i class="${proj.icon} fa-2x mb-2 text-cyan"></i>
                        <span class="font-mono small fw-semibold">${proj.badge}</span>
                    </div>
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <h5 class="fw-bold mb-0">${proj.title}</h5>
                            <span class="font-mono small text-body-muted">${proj.year}</span>
                        </div>
                        <p class="small text-body-muted mb-3">${proj.shortDesc}</p>
                        <ul class="small text-body-muted ps-3 mb-3 flex-grow-1">
                            ${proj.bullets.slice(0, 3).map((b) => `<li class="mb-1">${b}</li>`).join("")}
                        </ul>
                        <div class="d-flex flex-wrap gap-1 mb-3">
                            ${proj.tech.map((t) => `<span class="tech-chip">${t}</span>`).join("")}
                        </div>
                        <div class="d-flex gap-2">
                            <button type="button" class="btn btn-sm btn-electric flex-grow-1" onclick="openProjectModal('${proj.id}')">
                                Detalles
                            </button>
                            <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-cyan" title="Código en GitHub">
                                <i class="fa-brands fa-github"></i>
                            </a>
                        </div>
                    </div>
                </article>
            `;
            projectsContainer.appendChild(col);
        });
    }

    renderProjects("all");

    // Filtros de proyectos
    document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach((b) => {
                b.classList.remove("btn-electric", "active");
                b.classList.add("btn-outline-cyan");
            });
            btn.classList.remove("btn-outline-cyan");
            btn.classList.add("btn-electric", "active");
            renderProjects(btn.getAttribute("data-filter"));
        });
    });

    // 2. MODAL DE DETALLE DE PROYECTO
    window.openProjectModal = function (projectId) {
        const proj = projects.find((p) => p.id === projectId);
        if (!proj) return;

        document.getElementById("modalProjBadge").textContent = proj.badge;
        document.getElementById("modalProjYear").textContent = proj.year;
        document.getElementById("modalProjTitle").textContent = proj.title;
        document.getElementById("modalProjDesc").textContent = proj.shortDesc;
        document.getElementById("modalProjRepo").href = proj.repo;

        document.getElementById("modalProjBullets").innerHTML = proj.bullets
            .map((b) => `<li class="mb-1">${b}</li>`)
            .join("");

        document.getElementById("modalProjTech").innerHTML = proj.tech
            .map((t) => `<span class="tech-chip">${t}</span>`)
            .join("");

        const modal = new bootstrap.Modal(document.getElementById("projectDetailModal"));
        modal.show();
    };

    // 3. MODO OSCURO Y CLARO
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const savedTheme = localStorage.getItem("leyto_theme") || "dark";

    function applyTheme(theme) {
        htmlEl.setAttribute("data-bs-theme", theme);
        localStorage.setItem("leyto_theme", theme);
        themeIcon.className =
            theme === "dark" ? "fa-solid fa-sun text-warning" : "fa-solid fa-moon text-primary";
    }

    applyTheme(savedTheme);
    themeToggle?.addEventListener("click", () => {
        const current = htmlEl.getAttribute("data-bs-theme");
        applyTheme(current === "dark" ? "light" : "dark");
    });

    // 4. IDIOMA ESPAÑOL / INGLÉS
    let currentLang = "es";
    const langToggle = document.getElementById("langToggle");
    const langLabel = document.getElementById("langLabel");

    langToggle?.addEventListener("click", () => {
        currentLang = currentLang === "es" ? "en" : "es";
        langLabel.textContent = currentLang === "es" ? "EN" : "ES";
        htmlEl.setAttribute("lang", currentLang);

        const dict = window.I18N_DATA?.[currentLang] || {};
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) el.textContent = dict[key];
        });
    });

    // 5. ANIMACIÓN AL DESPLAZARSE (SCROLL REVEAL)
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) entry.target.classList.add("visible");
            });
        },
        { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // 6. DESCARGAR CV EN PDF
    document.getElementById("downloadCvBtn")?.addEventListener("click", () => {
        const cvWin = window.open("", "_blank", "width=850,height=920");
        cvWin.document.write(`
            <!doctype html>
            <html lang="es">
            <head>
                <title>CV - Leyto Andrés Páucar Rosas</title>
                <style>
                    body { font-family: Arial, sans-serif; color: #0f172a; max-width: 800px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
                    h1 { margin-bottom: 4px; font-size: 24px; }
                    .role { color: #1d4ed8; font-weight: bold; margin-bottom: 6px; }
                    .meta { font-size: 13px; color: #475569; margin-bottom: 18px; }
                    h2 { font-size: 14px; text-transform: uppercase; color: #1d4ed8; border-bottom: 2px solid #e2e8f0; padding-bottom: 4px; margin-top: 20px; }
                    ul { padding-left: 18px; font-size: 13.5px; }
                    li { margin-bottom: 5px; }
                </style>
            </head>
            <body>
                <h1>Leyto Andrés Páucar Rosas</h1>
                <div class="role">Full-Stack Developer & Analista de Datos | Ingeniería de Sistemas e Informática</div>
                <div class="meta">Huaraz, Áncash, Perú · GitHub: github.com/RTX3050TI · UNASAM (VII Ciclo)</div>
                <h2>Perfil Profesional</h2>
                <p style="font-size:13.5px;">Estudiante de Ingeniería de Sistemas e Informática en la UNASAM con enfoque en desarrollo web full-stack, sistemas empresariales, modelado de bases de datos relacionales y soluciones de Business Intelligence con SQL Server y Power BI.</p>
                <h2>Habilidades Técnicas</h2>
                <ul>
                    <li><strong>Lenguajes:</strong> Java, Python, JavaScript (ES6+), TypeScript, PHP, SQL.</li>
                    <li><strong>Web & Frameworks:</strong> HTML5, CSS3, Bootstrap 5, React, FastAPI, Node.js.</li>
                    <li><strong>Datos & BI:</strong> SQL Server (T-SQL, SSIS), MySQL, PostgreSQL, Data Warehouse, Power BI.</li>
                    <li><strong>Herramientas:</strong> Git, GitHub, Docker, Linux/WSL2, UML, Apache NetBeans.</li>
                </ul>
                <h2>Proyectos Destacados</h2>
                <ul>
                    <li><strong>KhipuGraph (NexoGuard IA):</strong> Detección de redes de riesgo ocultas en microfinanzas (Cajathon 2026) con Python, NetworkX y FastAPI.</li>
                    <li><strong>SIA-Net:</strong> Sistema web integral de gestión escolar (matrícula, notas, asistencia y reportes).</li>
                    <li><strong>Kapulí Café:</strong> Plataforma web de gestión comercial y fidelización respaldada por modelado UML.</li>
                    <li><strong>BD COVID-19:</strong> Data Warehouse dimensional, flujos ETL y dashboards interactivos en Power BI.</li>
                </ul>
                <h2>Formación y Certificaciones</h2>
                <ul>
                    <li><strong>UNASAM – Huaraz:</strong> Ingeniería de Sistemas e Informática (2023 – Actualidad, VII Ciclo).</li>
                    <li><strong>Google Career Certificates:</strong> Google Data Analytics.</li>
                    <li><strong>CID UNASAM:</strong> Inglés Básico Regular (2025).</li>
                </ul>
                <script>window.onload = function() { window.print(); }<\/script>
            </body>
            </html>
        `);
        cvWin.document.close();
    });

    // 7. FORMULARIO DE CONTACTO (MAILTO SIN BACKEND)
    document.getElementById("contactForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const msg = document.getElementById("senderMessage").value.trim();

        const subject = encodeURIComponent(`Contacto Portafolio - ${name}`);
        const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${msg}`);
        window.location.href = `mailto:leyto.paucar.dev@gmail.com?subject=${subject}&body=${body}`;
    });
});