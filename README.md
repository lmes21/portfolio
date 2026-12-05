# Portfolio · Luis Miguel Esteve

Portfolio personal de desarrollador frontend. Sitio estático (HTML, CSS y JavaScript sin paso de compilación) con fondo WebGL (three.js) y formulario de contacto que llega por correo.

**Web:** https://luismesteve.vercel.app · **LinkedIn:** https://www.linkedin.com/in/luism-esteve/ · **GitHub:** https://github.com/lmes21

## Proyectos destacados

- **Esbós** — red social para estudiantes de Bellas Artes (Next.js, TypeScript, Supabase). [Demo](https://esbos-three.vercel.app/) · [Código](https://github.com/lmes21/esbos)
- **Koto** — panel de bolsa (React, TypeScript, Vitest). [Demo](https://koto-ebon.vercel.app/) · [Código](https://github.com/lmes21/koto)

## Estructura

```
portfolio/
├── index.html                  Estructura y contenido de todas las vistas
├── css/
│   └── styles.css              Estilos, animaciones y diseño responsive
├── js/
│   └── main.js                 Navegación por vistas, fondo WebGL y formulario de contacto
├── assets/
│   ├── favicon.svg
│   └── vendor/                 three.js (v0.180) alojado en local, con su licencia
├── cv-luis-miguel-esteve.pdf   CV descargable desde "Sobre mí"
└── README.md
```

## Ejecutarlo en local

Los módulos de JavaScript no funcionan abriendo `index.html` con doble clic (`file://`); sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
# o
npx serve .
```

y abre http://localhost:8000.

## Formulario de contacto

Usa [Web3Forms](https://web3forms.com) (gratis): el mensaje llega al correo del propietario.

1. Genera una *Access Key* en web3forms.com con tu correo.
2. Pégala en `WEB3FORMS_KEY` al principio del bloque "CONTACTO" de `js/main.js`.

La clave es pública por diseño: solo permite enviar mensajes a ese correo. Mientras esté vacía, el formulario abre el programa de correo del visitante (`mailto:`). Incluye validación, campo trampa anti-spam (*honeypot*) y mensajes de estado accesibles.

## Despliegue

Alojado en Vercel como sitio estático (framework: *Other*, sin comando de build, carpeta raíz del repositorio). Cada `git push` a `main` publica una nueva versión.

## Notas técnicas

- La animación del fondo se detiene con `prefers-reduced-motion` y cuando la pestaña no está visible.
- Las tipografías (Inter y Pixelify Sans) se cargan desde un CDN externo; si falla, el sitio usa fuentes del sistema.
- Para actualizar el CV basta con sustituir `cv-luis-miguel-esteve.pdf` manteniendo el nombre.
