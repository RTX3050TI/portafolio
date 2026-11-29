# 💻 Leyto.dev — Portafolio Interactivo & Campus 2.5D

[![GitHub Pages](https://img.shields.io/badge/Demo_en_Vivo-GitHub_Pages-00d4ff?style=for-the-badge&logo=github)](https://rtx3050ti.github.io)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![Bootstrap 5.3](https://img.shields.io/badge/Bootstrap_5.3.8-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()

Portafolio web personal de **Leyto Andrés Páucar Rosas**, estudiante de **Ingeniería de Sistemas e Informática** en la **Universidad Nacional Santiago Antúnez de Mayolo (UNASAM – Huaraz, Perú)**.

Diseñado bajo una arquitectura **100 % frontend (zero-backend)** lista para desplegar en **GitHub Pages**, combinando una vista ejecutiva escaneable para reclutadores con un **modo de exploración isométrico 2.5D** renderizado en tiempo real con **HTML5 Canvas**.

---

## ✨ Características Principales

- 🧊 **Campus Isométrico 2.5D (`HTML5 Canvas`):** Mini-mundo interactivo con proyección isométrica, ordenamiento de profundidad (*Painter's Algorithm*) y detección de proximidad. Navegable mediante teclado (`WASD` / flechas), clic sobre el mapa o controles táctiles en móviles.
- 🌓 **Tema Dual (`Dark Developer` / `Light`):** Cambio dinámico de paleta de colores con persistencia en `localStorage`.
- 🌐 **Soporte Bilingüe (`ES` / `EN`):** Traducción instantánea de toda la interfaz mediante diccionario JSON en memoria sin recargar la página.
- ⚡ **Renderizado Basado en Datos:** Proyectos desacoplados en `js/projects-data.js` con filtrado por categoría (*Sistemas Web*, *BI & Datos*, *Desktop & APIs*) y modales de arquitectura detallada.
- 📄 **Generador de CV Ejecutivo:** Vista limpia optimizada para impresión y exportación directa a PDF desde el navegador.

---

## 🗂️ Arquitectura del Proyecto

```text
rtx3050ti.github.io/
├── index.html                  # Estructura semántica, Hero con bloque leyto.ts y modales
├── css/
│   └── styles.css              # Variables CSS (Dark/Light), glassmorphism y estilos del HUD 2.5D
├── js/
│   ├── projects-data.js        # Base de datos local en JSON con proyectos, viñetas y stack
│   ├── i18n.js                 # Diccionario de internacionalización Español / Inglés
│   ├── world2d.js              # Motor isométrico 2.5D en Canvas (proyección, colisiones y HUD)
│   └── main.js                 # Controlador principal (filtros, tema, scroll reveal y CV)
└── assets/
    ├── docs/                   # Documentos descargables (CV en PDF)
    └── img/                    # Fotografía de perfil y recursos gráficos
```

---

## 🚀 Proyectos Destacados en el Portafolio

| Proyecto | Categoría | Stack Principal | Descripción |
| :--- | :--- | :--- | :--- |
| **KhipuGraph (NexoGuard IA)** | IA & Grafos | `Python` `FastAPI` `NetworkX` `React` `Cytoscape.js` | Detección de redes de riesgo ocultas en microfinanzas mediante teoría de grafos y explicabilidad (Cajathon 2026). |
| **SIA-Net** | Sistema Web | `HTML5` `CSS3` `JavaScript` `PHP` `MySQL` | Plataforma integral de gestión escolar para matrícula, notas, asistencia y reportes académicos. |
| **Kapulí Café** | Web & UML | `HTML5` `CSS3` `JavaScript` `PHP` `MySQL` `UML` | Sistema comercial de pedidos, inventario y programa de fidelización respaldado por arquitectura UML. |
| **BD COVID-19** | BI & Datos | `SQL Server` `SSIS` `Data Warehouse` `Power BI` `DAX` | Modelado dimensional (esquema estrella), procesos ETL y dashboards analíticos interactivos. |
| **EduTrack** | Full-Stack | `React` `TypeScript` `Node.js` `Prisma` `PostgreSQL` `Docker` | Sistema de gestión académica con arquitectura modular, API REST tipada y contenedores. |
| **Andes Art System** | Desktop App | `Java Swing` `FlatLaf` `MySQL` `iTextPDF` `Inno Setup` | Software de ventas e inventario para Windows con generación de comprobantes PDF y validación QR. |

---

## 🛠️ Ejecución Local y Despliegue

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/RTX3050TI/rtx3050ti.github.io.git](https://github.com/RTX3050TI/rtx3050ti.github.io.git)
   cd rtx3050ti.github.io
   ```
2. **Previsualizar en local:**
   Abre la carpeta en **Visual Studio Code** y ejecuta la extensión **Live Server** sobre `index.html` para habilitar la carga modular de los archivos JavaScript.
3. **Desplegar en GitHub Pages:**
   Sube los cambios a la rama `main` y activa **Settings → Pages → Branch: `main` / `(root)`**.

---

## 🗺️ Roadmap (Próximas Mejoras)

- [ ] **Motor 2.5D v2:** Incorporar partículas ambientales, animación de caminata por frames, edificios isométricos personalizados por proyecto y paneo suave de cámara.
- [ ] **Formulario Asíncrono:** Integrar envío directo de mensajes mediante API REST estática (`Web3Forms`).
- [ ] **Optimización Multimedia:** Añadir capturas reales en formato `.webp` dentro de cada modal de proyecto.

---

<p align="center">
  Desarrollado por <strong>Leyto Andrés Páucar Rosas</strong> · Huaraz, Áncash, Perú 🇵🇪
</p>
