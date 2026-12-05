<div align="center">

# Luis Miguel Esteve · Portfolio

**Desarrollador frontend junior** · React · TypeScript · Next.js · Valencia

[![Web](https://img.shields.io/badge/Web-luismesteve.vercel.app-3a5a8a?style=for-the-badge&logo=vercel&logoColor=white)](https://luismesteve.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-luism--esteve-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/luism-esteve/)
[![GitHub](https://img.shields.io/badge/GitHub-lmes21-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/lmes21)

![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?logo=javascript&logoColor=black)
![three.js](https://img.shields.io/badge/three.js-000000?logo=threedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

<img src="assets/screenshots/inicio.webp" alt="Portada del portfolio: Luis Miguel, Frontend dev" width="860">

</div>

## Sobre este proyecto

Mi portfolio personal: un sitio estático sin frameworks ni paso de compilación, hecho con HTML, CSS y JavaScript. Quería una carta de presentación rápida, cuidada y con identidad propia, que refleje mi paso de las Bellas Artes y la animación al desarrollo frontend.

**Web en producción:** https://luismesteve.vercel.app

## Capturas

| Proyectos | Habilidades |
| :---: | :---: |
| <img src="assets/screenshots/proyectos.webp" alt="Vista de proyectos" width="420"> | <img src="assets/screenshots/habilidades.webp" alt="Vista de habilidades" width="420"> |

<div align="center">
  <img src="assets/screenshots/movil.webp" alt="Vista móvil" width="220">
</div>

## Características

- **Navegación por vistas** con hash en la URL (`#proyectos`, `#contacto`…): se puede enlazar cada sección y funcionan los botones de atrás y adelante.
- **Fondo animado con WebGL** (shaders con three.js), distinto en cada vista. Se pausa cuando la pestaña no está visible y respeta `prefers-reduced-motion`.
- **Formulario de contacto real:** el mensaje llega a mi correo mediante Web3Forms, con validación, campo trampa anti-spam (*honeypot*), estados de envío y errores accesibles (`aria-live`).
- **Diseño responsive** probado en escritorio, tablet y móvil, sin desbordes horizontales.
- **Sin dependencias en tiempo de ejecución externas** salvo las tipografías: three.js va incluido en `assets/vendor/`.
- **CV descargable** desde "Sobre mí".

## Proyectos que presento

| Proyecto | Descripción | Stack | Enlaces |
| --- | --- | --- | --- |
| **Esbós** | Red social para estudiantes de Bellas Artes: perfiles, publicación de proyectos, feed con filtros, comentarios y colaboradores. En castellano y valenciano. | Next.js, TypeScript, Tailwind, Supabase, Zod, next-intl | [Demo](https://esbos-three.vercel.app/) · [Código](https://github.com/lmes21/esbos) |
| **Koto** | Panel de bolsa con modo demo o datos reales, búsqueda con debounce, caché y tests. Lighthouse 100/100/100/100. | React, TypeScript, Vite, Tailwind, Vitest | [Demo](https://koto-ebon.vercel.app/) · [Código](https://github.com/lmes21/koto) |

## Estructura

```
portfolio/
├── index.html                  Estructura y contenido de todas las vistas
├── css/
│   └── styles.css              Estilos, animaciones y diseño responsive
├── js/
│   └── main.js                 Navegación, fondo WebGL y formulario de contacto
├── assets/
│   ├── favicon.svg
│   ├── screenshots/            Capturas usadas en este README
│   └── vendor/                 three.js (v0.180) alojado en local, con su licencia
├── cv-luis-miguel-esteve.pdf   CV descargable
└── README.md
```

## Ejecutarlo en local

Los módulos de JavaScript no cargan abriendo `index.html` con doble clic (`file://`). Sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
# o
npx serve .
```

Después abre http://localhost:8000.

## Formulario de contacto

Usa [Web3Forms](https://web3forms.com) (gratuito). Para activarlo:

1. Genera una *Access Key* en web3forms.com con tu correo.
2. Pégala en `WEB3FORMS_KEY`, en el bloque "CONTACTO" de `js/main.js`.

La clave es pública por diseño: solo permite enviar mensajes a ese correo. Mientras esté vacía, el formulario abre el programa de correo del visitante (`mailto:`).

## Despliegue

Alojado en [Vercel](https://vercel.com) como sitio estático (preset *Other*, sin comando de build). Cada `git push` a `main` publica una versión nueva.

## Notas técnicas

- Sin frameworks ni herramientas de compilación: es deliberado, para que cargue rápido y sea fácil de mantener.
- Las tipografías (Inter y Pixelify Sans) se cargan desde un CDN externo.
- three.js se distribuye bajo licencia MIT (ver `assets/vendor/three.LICENSE`).

## Contacto

- Web: [luismesteve.vercel.app](https://luismesteve.vercel.app)
- LinkedIn: [linkedin.com/in/luism-esteve](https://www.linkedin.com/in/luism-esteve/)
- Correo: luism.esteve@gmail.com

Busco unas prácticas o un primer puesto como desarrollador frontend en Valencia.
