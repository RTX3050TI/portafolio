(function () {
    const canvas = document.getElementById("isoCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const GRID_SIZE = 10;
    const TILE_W = 84;
    const TILE_H = 42;

    const stations = [
        {
            gx: 2,
            gy: 2,
            color: "#38bdf8",
            tag: "01 · Perfil & UNASAM",
            title: "Sobre Leyto Andrés",
            desc: "Estudiante de VII ciclo de Ingeniería de Sistemas e Informática en UNASAM - Huaraz.",
            actionType: "section",
            target: "#sobre-mi",
        },
        {
            gx: 7,
            gy: 2,
            color: "#3b82f6",
            tag: "02 · Proyecto Estrella",
            title: "KhipuGraph (NexoGuard IA)",
            desc: "Detección de redes de riesgo ocultas con Python, NetworkX, FastAPI y Cytoscape.js.",
            actionType: "project",
            target: "khipugraph",
        },
        {
            gx: 2,
            gy: 7,
            color: "#0ea5e9",
            tag: "03 · Sistema Escolar",
            title: "SIA-Net",
            desc: "Gestión integral de matrícula, calificaciones, asistencia y reportes académicos.",
            actionType: "project",
            target: "sianet",
        },
        {
            gx: 7,
            gy: 7,
            color: "#06b6d4",
            tag: "04 · Web & UML",
            title: "Kapulí Café",
            desc: "Plataforma de pedidos, inventario y fidelización respaldada por arquitectura UML.",
            actionType: "project",
            target: "kapuli",
        },
        {
            gx: 5,
            gy: 4,
            color: "#22d3ee",
            tag: "05 · Business Intelligence",
            title: "BD COVID-19 & Power BI",
            desc: "Data Warehouse dimensional, flujos ETL con SSIS y tableros ejecutivos DAX.",
            actionType: "project",
            target: "bdcovid",
        },
        {
            gx: 8,
            gy: 5,
            color: "#10b981",
            tag: "06 · Conexión",
            title: "Contacto & GitHub",
            desc: "Conecta con Leyto Andrés Páucar Rosas (@RTX3050TI) para proyectos o prácticas.",
            actionType: "section",
            target: "#contacto",
        },
    ];

    const player = {
        gx: 4.5,
        gy: 8.2,
        targetGx: 4.5,
        targetGy: 8.2,
        speed: 0.08,
    };

    const keys = {};
    let activeStation = null;
    let animId = null;

    function resizeCanvas() {
        const parent = canvas.parentElement;
        canvas.width = parent.clientWidth || window.innerWidth;
        canvas.height = parent.clientHeight || window.innerHeight - 52;
    }

    function isoToScreen(gx, gy) {
        const originX = canvas.width / 2;
        const originY = canvas.height / 2 - (GRID_SIZE * TILE_H) / 2.3;
        return {
            x: originX + (gx - gy) * (TILE_W / 2),
            y: originY + (gx + gy) * (TILE_H / 2),
        };
    }

    function screenToIso(sx, sy) {
        const originX = canvas.width / 2;
        const originY = canvas.height / 2 - (GRID_SIZE * TILE_H) / 2.3;
        const dx = sx - originX;
        const dy = sy - originY;
        const gx = (dx / (TILE_W / 2) + dy / (TILE_H / 2)) / 2;
        const gy = (dy / (TILE_H / 2) - dx / (TILE_W / 2)) / 2;
        return { gx, gy };
    }

    function drawTile(gx, gy, fill, stroke) {
        const p = isoToScreen(gx, gy);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + TILE_W / 2, p.y + TILE_H / 2);
        ctx.lineTo(p.x, p.y + TILE_H);
        ctx.lineTo(p.x - TILE_W / 2, p.y + TILE_H / 2);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    function drawIsoBox(gx, gy, height, topColor, leftColor, rightColor, label) {
        const p = isoToScreen(gx, gy);
        const hw = TILE_W / 2.3;
        const hh = TILE_H / 2.3;

        // Cara izquierda
        ctx.beginPath();
        ctx.moveTo(p.x - hw, p.y + hh - height);
        ctx.lineTo(p.x, p.y + hh * 2 - height);
        ctx.lineTo(p.x, p.y + hh * 2);
        ctx.lineTo(p.x - hw, p.y + hh);
        ctx.closePath();
        ctx.fillStyle = leftColor;
        ctx.fill();

        // Cara derecha
        ctx.beginPath();
        ctx.moveTo(p.x + hw, p.y + hh - height);
        ctx.lineTo(p.x, p.y + hh * 2 - height);
        ctx.lineTo(p.x, p.y + hh * 2);
        ctx.lineTo(p.x + hw, p.y + hh);
        ctx.closePath();
        ctx.fillStyle = rightColor;
        ctx.fill();

        // Tapa superior
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - height);
        ctx.lineTo(p.x + hw, p.y + hh - height);
        ctx.lineTo(p.x, p.y + hh * 2 - height);
        ctx.lineTo(p.x - hw, p.y + hh - height);
        ctx.closePath();
        ctx.fillStyle = topColor;
        ctx.fill();

        if (label) {
            ctx.font = "600 12px 'JetBrains Mono', monospace";
            ctx.fillStyle = "#f8fafc";
            ctx.textAlign = "center";
            ctx.fillText(label, p.x, p.y - height - 10);
        }
    }

    function drawPlayer() {
        const p = isoToScreen(player.gx, player.gy);
        const bob = Math.sin(Date.now() / 180) * 3;

        // Sombra
        ctx.beginPath();
        ctx.ellipse(p.x, p.y + TILE_H / 2, 14, 7, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 212, 255, 0.25)";
        ctx.fill();

        // Cuerpo avatar
        ctx.fillStyle = "#2563eb";
        ctx.beginPath();
        ctx.roundRect(p.x - 9, p.y - 16 + bob, 18, 22, 5);
        ctx.fill();

        // Cabeza
        ctx.fillStyle = "#f1f5f9";
        ctx.beginPath();
        ctx.arc(p.x, p.y - 24 + bob, 9, 0, Math.PI * 2);
        ctx.fill();

        // Visor cian
        ctx.fillStyle = "#00d4ff";
        ctx.fillRect(p.x - 6, p.y - 26 + bob, 12, 4);
    }

    function update() {
        let movedByKey = false;
        if (keys["ArrowUp"] || keys["w"] || keys["W"]) {
            player.gy -= player.speed;
            movedByKey = true;
        }
        if (keys["ArrowDown"] || keys["s"] || keys["S"]) {
            player.gy += player.speed;
            movedByKey = true;
        }
        if (keys["ArrowLeft"] || keys["a"] || keys["A"]) {
            player.gx -= player.speed;
            movedByKey = true;
        }
        if (keys["ArrowRight"] || keys["d"] || keys["D"]) {
            player.gx += player.speed;
            movedByKey = true;
        }

        if (movedByKey) {
            player.targetGx = player.gx;
            player.targetGy = player.gy;
        } else {
            const dx = player.targetGx - player.gx;
            const dy = player.targetGy - player.gy;
            if (Math.hypot(dx, dy) > 0.05) {
                player.gx += dx * 0.08;
                player.gy += dy * 0.08;
            }
        }

        // Límites del mapa
        player.gx = Math.max(0.4, Math.min(GRID_SIZE - 0.6, player.gx));
        player.gy = Math.max(0.4, Math.min(GRID_SIZE - 0.6, player.gy));

        // Detección de proximidad a estaciones
        let nearest = null;
        for (const st of stations) {
            const dist = Math.hypot(player.gx - st.gx, player.gy - st.gy);
            if (dist < 1.35) {
                nearest = st;
                break;
            }
        }

        const hud = document.getElementById("stationHud");
        if (nearest && nearest !== activeStation) {
            activeStation = nearest;
            document.getElementById("hudTag").textContent = nearest.tag;
            document.getElementById("hudTitle").textContent = nearest.title;
            document.getElementById("hudDesc").textContent = nearest.desc;
            hud.classList.remove("d-none");
        } else if (!nearest && activeStation) {
            activeStation = null;
            hud.classList.add("d-none");
        }
    }

    function render() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Dibujar grilla isométrica
        for (let gx = 0; gx < GRID_SIZE; gx++) {
            for (let gy = 0; gy < GRID_SIZE; gy++) {
                const isAlt = (gx + gy) % 2 === 0;
                drawTile(
                    gx,
                    gy,
                    isAlt ? "rgba(15, 23, 42, 0.85)" : "rgba(30, 41, 59, 0.65)",
                    "rgba(56, 189, 248, 0.22)"
                );
            }
        }

        // Ordenar estaciones y jugador por profundidad (gx + gy)
        const renderables = [
            ...stations.map((s) => ({ type: "station", depth: s.gx + s.gy, data: s })),
            { type: "player", depth: player.gx + player.gy },
        ].sort((a, b) => a.depth - b.depth);

        for (const item of renderables) {
            if (item.type === "station") {
                const s = item.data;
                const isNear = activeStation === s;
                drawIsoBox(
                    s.gx,
                    s.gy,
                    isNear ? 34 : 26,
                    isNear ? "#00d4ff" : s.color,
                    "#1e3a8a",
                    "#0f172a",
                    s.title
                );
            } else {
                drawPlayer();
            }
        }

        update();
        animId = requestAnimationFrame(render);
    }

    // Eventos de teclado, clic y controles táctiles
    window.addEventListener("keydown", (e) => (keys[e.key] = true));
    window.addEventListener("keyup", (e) => (keys[e.key] = false));

    canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        const iso = screenToIso(e.clientX - rect.left, e.clientY - rect.top);
        player.targetGx = Math.max(0.5, Math.min(GRID_SIZE - 0.8, iso.gx));
        player.targetGy = Math.max(0.5, Math.min(GRID_SIZE - 0.8, iso.gy));
    });

    document.querySelectorAll("[data-dir]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const dir = btn.getAttribute("data-dir");
            if (dir === "up") player.targetGy -= 1;
            if (dir === "down") player.targetGy += 1;
            if (dir === "left") player.targetGx -= 1;
            if (dir === "right") player.targetGx += 1;
        });
    });

    document.getElementById("resetPlayerBtn")?.addEventListener("click", () => {
        player.gx = 4.5;
        player.gy = 8.2;
        player.targetGx = 4.5;
        player.targetGy = 8.2;
    });

    document.getElementById("hudActionBtn")?.addEventListener("click", () => {
        if (!activeStation) return;
        const worldModalEl = document.getElementById("worldModal");
        const modalInstance = bootstrap.Modal.getInstance(worldModalEl);
        modalInstance?.hide();

        if (activeStation.actionType === "project" && window.openProjectModal) {
            setTimeout(() => window.openProjectModal(activeStation.target), 250);
        } else {
            setTimeout(() => {
                document.querySelector(activeStation.target)?.scrollIntoView({ behavior: "smooth" });
            }, 250);
        }
    });

    const worldModal = document.getElementById("worldModal");
    worldModal?.addEventListener("shown.bs.modal", () => {
        resizeCanvas();
        if (!animId) render();
    });

    worldModal?.addEventListener("hidden.bs.modal", () => {
        if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
        }
    });

    window.addEventListener("resize", () => {
        if (animId) resizeCanvas();
    });
})();