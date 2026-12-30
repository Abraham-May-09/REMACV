<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/assets/correo/logo-blanco.png">
  <img src=".github/readme/remacv-logo.png" alt="Logo de la Red Mexicana de Análisis de Ciclo de Vida" width="420">
</picture>

# REMACV

**Sitio web oficial de la Red Mexicana de Análisis de Ciclo de Vida: eventos, publicaciones, miembros y redes aliadas, con formularios de boletín y membresía.**

[![Sitio web](https://img.shields.io/badge/sitio-remacv.mx-1B5E20?style=for-the-badge&logo=googlechrome&logoColor=white)](https://remacv.mx)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![React Router](https://img.shields.io/badge/React_Router-6.30-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![PHP](https://img.shields.io/badge/PHP-8%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org)

[![Último commit](https://img.shields.io/github/last-commit/Abraham-May-09/REMACV?style=flat-square&label=%C3%BAltimo%20commit)](https://github.com/Abraham-May-09/REMACV/commits/main)
[![Lenguaje principal](https://img.shields.io/github/languages/top/Abraham-May-09/REMACV?style=flat-square)](https://github.com/Abraham-May-09/REMACV)
[![Tamaño](https://img.shields.io/github/repo-size/Abraham-May-09/REMACV?style=flat-square&label=tama%C3%B1o)](https://github.com/Abraham-May-09/REMACV)
[![Instagram](https://img.shields.io/badge/Instagram-remacv__-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/remacv_/)
[![Facebook](https://img.shields.io/badge/Facebook-REMACV-1877F2?style=flat-square&logo=facebook&logoColor=white)](https://www.facebook.com/RedMexicanaDeAnalisisDeCiclodeVida/)

[Qué incluye](#-qué-incluye) ·
[Páginas](#-páginas) ·
[Formularios](#-formularios) ·
[Estructura](#-estructura) ·
[Desarrollo local](#-desarrollo-local) ·
[Contenido](#-cómo-actualizar-el-contenido) ·
[Despliegue](#-despliegue)

</div>

---

## 🌿 Sobre el proyecto

Código fuente del sitio web oficial de la **Red Mexicana de Análisis de Ciclo de Vida (REMACV)**. La plataforma fortalece la presencia digital de la red, facilita el acceso a su información institucional y difunde los eventos, publicaciones y actividades relacionadas con el Análisis de Ciclo de Vida (ACV) en México.

El proyecto se actualiza de forma continua para mejorar su rendimiento, accesibilidad y experiencia de usuario.

## ✨ Qué incluye

- ⚛️ **Sitio de una sola página (SPA)** con React y React Router: cada sección tiene su propia ruta.
- 📅 **Eventos** con la trayectoria de la red desde 2011 y **publicaciones** con página de detalle propia.
- 👥 **Miembros de la red**, Comité de honor, Comité ejecutivo y carrusel de instituciones participantes.
- 🌎 **Redes aliadas** de ACV agrupadas por región.
- ✉️ **Formularios de boletín y membresía** atendidos por PHP en el propio hosting, con correo de confirmación y baja con un clic.
- 🔎 **SEO**: título, descripción, `canonical` y Open Graph por ruta, `robots.txt`, `sitemap.xml` y datos estructurados de la organización.
- 🛠️ **Página de mantenimiento** lista para activarse (`public/mantenimiento.html`).

## 🧭 Páginas

| Ruta | Página |
|---|---|
| `/` | Inicio: acerca de la red, objetivos, temas, actividades, comités, aliados, boletín y «Únete» |
| `/eventos` | Eventos: próximos y trayectoria |
| `/publicaciones` | Publicaciones: investigación, artículos, convocatorias y recursos |
| `/publicaciones/:slug` | Detalle de una publicación |
| `/redes` | Redes aliadas |
| `/miembros` | Miembros de la red |

## 📨 Formularios

```mermaid
flowchart LR
    A["📝 Boletín / Membresía"] -->|POST| B{"api/formulario.php<br/>validación y antispam"}
    B -- Descartado --> X["⛔ Rechazo"]
    B -- Válido --> C[("🗄️ SQLite<br/>suscriptores · membresías")]
    C --> D["📨 Aviso al equipo"]
    C --> E["📬 Confirmación a la persona"]
    E -->|enlace firmado| F["api/baja.php"]
    C --> G["🔐 api/registros.php<br/>panel con contraseña"]
```

| Archivo | Qué hace |
|---|---|
| `public/api/formulario.php` | Valida los datos, descarta bots con un campo trampa, limita a 5 envíos por IP cada 10 minutos, guarda el registro y envía los correos. |
| `public/api/baja.php` | Baja inmediata desde el enlace firmado del correo y desde el botón nativo de Gmail/Outlook (*List-Unsubscribe* de un clic). |
| `public/api/registros.php` | Panel privado: suscriptores del boletín y solicitudes de membresía, con búsqueda, filtro por estado y descarga en CSV. |
| `public/api/_remacv.php` | Código compartido: configuración, base de datos, envío por SMTP o `mail()`, plantilla de correo y firmas de baja. |

> Los datos se guardan en la carpeta `remacv-datos/`, **fuera de `public_html`**. Además de SQLite, cada registro se copia en un archivo `.jsonl` de respaldo, que sigue funcionando si el servidor no tiene SQLite.

## 📁 Estructura

```text
.
├── public/
│   ├── api/                # PHP: formularios, bajas y panel de registros
│   ├── assets/             # logotipos, fotos, carteles de eventos e imágenes de correo
│   ├── .htaccess           # envía todas las rutas a index.html (Apache)
│   ├── mantenimiento.html  # página de mantenimiento
│   └── robots.txt · sitemap.xml
├── src/
│   ├── pages/              # Inicio, Eventos, Publicaciones, Redes aliadas y Miembros
│   ├── components/         # Nav, Footer, PageHeader y carrusel de instituciones
│   ├── data/               # contenido editable del sitio
│   ├── hooks/              # metadatos por ruta y animaciones al hacer scroll
│   └── styles/             # CSS por página
├── index.html              # metadatos SEO y datos estructurados
├── vite.config.js
└── vercel.json             # reescritura de rutas para Vercel
```

## 🚀 Desarrollo local

Requiere **Node.js 18 o superior** (lo pide Vite 5).

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # versión de producción en dist/
npm run preview   # sirve dist/ para revisarla antes de publicar
```

> En `npm run dev` no se ejecuta PHP, así que los formularios solo funcionan en el hosting. Además, `formulario.php` rechaza peticiones que llegan desde un origen distinto de `remacv.mx` o `www.remacv.mx`.

## 📝 Cómo actualizar el contenido

La mayor parte del contenido vive en archivos de datos; cada uno explica sus campos en el encabezado.

| Archivo | Contenido |
|---|---|
| `src/data/eventos.js` | Eventos: fechas, tipo, si la REMACV lo organizó, cartel y publicación ligada |
| `src/data/publicaciones.js` | Publicaciones: tipo, destacado, autores, revista, DOI y cuerpo en HTML simple |
| `src/data/miembros.js` | Miembros, División estudiantil, Comité de honor y Comité ejecutivo |
| `src/data/instituciones.js` | Instituciones de la red: logotipo y sitio oficial |
| `src/data/destinos.js` | Destinos de los botones «Explorar» y «Leer» de Inicio |
| `src/pages/home-body.html` | Textos de la página de Inicio |
| `public/api/_remacv.php` | Destinatarios de los avisos de los formularios (al inicio del archivo) |

## 🌐 Despliegue

1. `npm run build` genera `dist/`; Vite copia ahí todo `public/`, incluidos `api/` y `.htaccess`.
2. El contenido de `dist/` se sube a `public_html` de un hosting **Apache con PHP 8**; el `.htaccess` manda cualquier ruta a `index.html` para que React Router la resuelva.
3. Para enviar por SMTP autenticado, se llena `remacv-datos/smtp.json` (se crea la primera vez con la clave vacía); si no, se usa `mail()` del servidor.

`vercel.json` trae la misma reescritura de rutas para servir el sitio en Vercel; los formularios necesitan PHP.

**Sitio oficial:** https://remacv.mx

## 🤝 Uso y referencia

Este proyecto puede servir como referencia con fines educativos o de aprendizaje. Si tomas como inspiración parte de su estructura, componentes o diseño, reconoce el trabajo original con una mención a este repositorio.

No está permitido usar la identidad visual, los logotipos, el nombre ni el contenido institucional de la **REMACV** en proyectos ajenos a la organización.

## 👨‍💻 Desarrollo

**Abraham May** · Desarrollo y mantenimiento de la plataforma web.

---

<div align="center">
<sub>© Red Mexicana de Análisis de Ciclo de Vida (REMACV). Todos los derechos reservados.</sub>
</div>
