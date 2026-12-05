import * as THREE from 'three';

const done = () => document.documentElement.classList.remove('anim');
document.querySelector('.logos svg:last-child').addEventListener('animationend', done, { once: true });
setTimeout(done, 2600);

const container = document.querySelector('.stage-shader');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const vertexShader = `
  void main() {
    gl_Position = vec4( position, 1.0 );
  }
`;

/* HOME — mosaico original con tinte azul hielo */
const homeShader = `
  #define TWO_PI 6.2831853072
  #define PI 3.14159265359
  precision highp float;
  uniform vec2 resolution;
  uniform float time;

  float random (in float x) { return fract(sin(x)*1e4); }
  float random (vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233)))*43758.5453123);
  }

  void main(void) {
    vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
    vec2 fMosaicScal = vec2(4.0, 2.0);
    vec2 vScreenSize = vec2(256,256);
    uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);
    uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);

    float t = time*0.03+random(uv.x)*0.4;
    float lineWidth = 0.0008;

    vec3 color = vec3(0.0);
    for(int j = 0; j < 3; j++){
      for(int i=0; i < 5; i++){
        color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*1.0 - length(uv));
      }
    }

    float glow = (color[0] + color[1] + color[2]) / 3.0;
    glow = 1.0 - exp(-glow * 0.45);
    vec3 base = vec3(0.02, 0.03, 0.055);
    gl_FragColor = vec4(base + vec3(0.30, 0.44, 0.68) * glow * 0.5, 1.0);
  }
`;

/* FEATURES — prisma diagonal original con base azul marino */
const featuresShader = `
  #define TWO_PI 6.2831853072
  #define PI 3.14159265359
  precision highp float;
  uniform vec2 resolution;
  uniform float time;

  void main(void) {
    vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
    float t = time*0.022;
    float lineWidth = 0.002;

    vec3 color = vec3(0.0);
    for(int j = 0; j < 3; j++){
      for(int i=0; i < 5; i++){
        color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));
      }
    }

    vec3 base = vec3(0.04, 0.055, 0.09);
    float glow = (color[0] + color[1] + color[2]) / 3.0;
    glow = 1.0 - exp(-glow * 0.5);
    vec3 rays = vec3(0.36, 0.5, 0.76) * glow * 0.42;
    gl_FragColor = vec4(base + rays * (1.0 - base), 1.0);
  }
`;

/* PRICING — onda espectral original con espectro azul */
const pricingShader = `
  precision highp float;
  uniform vec2 resolution;
  uniform float time;

  void main() {
    vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
    float t = time * 0.04;
    vec3 light = vec3(0.0);
    for (int i = 0; i < 7; i++) {
      float f = float(i);
      float wave = -0.92 + f * 0.145
        + 0.26 * sin(uv.x * 1.1 + t + f * 0.18)
        + 0.16 * uv.x * uv.x
        + 0.045 * sin(uv.x * 3.1 - t * 0.7 + f * 0.3);
      float d = uv.y - wave;
      float envelope = 0.62 + 0.38 * sin(uv.x * 0.75 + f * 0.7 + t * 0.4);
      vec3 spectral = vec3(
        exp(-abs(d - 0.018) * 55.0) * 0.35,
        exp(-abs(d) * 63.0) * 0.75,
        exp(-abs(d + 0.026) * 48.0)
      );
      vec3 glowColor = mix(vec3(0.35, 0.55, 0.85), vec3(0.65, 0.85, 1.0),
        0.5 + 0.5 * sin(uv.x * 1.5 + f * 0.7 + t * 0.35));
      float glow = exp(-abs(d) * 8.0);
      float core = exp(-d * d * 7200.0);
      light += (spectral * 0.68 + glowColor * glow * 0.25 + core * 0.19) * envelope;
    }
    float calmCenter = 1.0 - 0.52 * exp(-dot(uv * vec2(0.75, 1.05), uv * vec2(0.75, 1.05)) * 1.7);
    light *= calmCenter;
    float lum = (light.r + light.g + light.b) / 3.0;
    light = vec3(0.34, 0.48, 0.76) * (1.0 - exp(-lum * 1.1)) * 0.42;
    float vignette = 1.0 - 0.25 * smoothstep(0.7, 2.5, length(uv));
    vec3 base = vec3(0.035, 0.055, 0.09);
    gl_FragColor = vec4(base + light * vignette * (1.0 - base), 1.0);
  }
`;

const shaderFor = view => {
  if (view === 'formacion') return pricingShader;
  if (['habilidades', 'proyectos', 'sobre-mi', 'contacto'].includes(view)) return featuresShader;
  return homeShader;
};

const camera = new THREE.Camera();
camera.position.z = 1;
const scene = new THREE.Scene();
const geometry = new THREE.PlaneGeometry(2, 2);
const uniforms = {
  time: { type: 'f', value: 1.0 },
  resolution: { type: 'v2', value: new THREE.Vector2() }
};
const material = new THREE.ShaderMaterial({
  uniforms,
  vertexShader,
  fragmentShader: shaderFor(location.hash.slice(1))
});
scene.add(new THREE.Mesh(geometry, material));

let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
catch (error) { console.warn('WebGL unavailable', error.message); }

function selectBackground(view) {
  material.fragmentShader = shaderFor(view);
  material.needsUpdate = true;
  uniforms.time.value = 1;
  if (renderer) renderer.render(scene, camera);
}

if (renderer) {
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);
  let animationId = 0, disposed = false, lost = false;

  function onWindowResize() {
    if (disposed || lost) return;
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    uniforms.resolution.value.set(renderer.domElement.width, renderer.domElement.height);
    renderer.render(scene, camera);
  }
  function animate() {
    if (disposed || lost || document.hidden || reduced.matches) { animationId = 0; return; }
    animationId = requestAnimationFrame(animate);
    uniforms.time.value += 0.05;
    renderer.render(scene, camera);
  }
  function sync() {
    cancelAnimationFrame(animationId); animationId = 0;
    if (disposed || lost) return;
    if (reduced.matches) { uniforms.time.value = 1; renderer.render(scene, camera); }
    else if (!document.hidden) animate();
  }

  onWindowResize();
  sync();
  window.addEventListener('resize', onWindowResize);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  renderer.domElement.addEventListener('webglcontextlost', () => { lost = true; cancelAnimationFrame(animationId); });
  renderer.domElement.addEventListener('webglcontextrestored', () => { lost = false; onWindowResize(); sync(); });
  window.addEventListener('pagehide', event => {
    cancelAnimationFrame(animationId);
    if (event.persisted) return;
    disposed = true;
    window.removeEventListener('resize', onWindowResize);
    document.removeEventListener('visibilitychange', sync);
    reduced.removeEventListener('change', sync);
    renderer.dispose(); geometry.dispose(); material.dispose();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
}

const frameElement = document.querySelector('#frame');
const homeView = document.querySelector('#home-view');
const habilidadesView = document.querySelector('#habilidades-view');
const formacionView = document.querySelector('#formacion-view');
const proyectosView = document.querySelector('#proyectos-view');
const sobreView = document.querySelector('#sobre-mi-view');
const contactoView = document.querySelector('#contacto-view');
const viewEls = {
  'sobre-mi': sobreView,
  habilidades: habilidadesView,
  formacion: formacionView,
  proyectos: proyectosView,
  contacto: contactoView
};
const proof = document.querySelector('#proof');

function routeView() {
  const hash = location.hash.slice(1);
  const view = Object.keys(viewEls).includes(hash) ? hash : 'home';

  homeView.hidden = view !== 'home';
  Object.entries(viewEls).forEach(([name, el]) => { el.hidden = view !== name; });
  proof.hidden = false;

  frameElement.classList.toggle('is-features', view !== 'home');
  document.querySelector('#menu').checked = false;

  document.querySelectorAll('.links a, .sheet a').forEach(link => {
    if (link.getAttribute('href') === '#' + view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  selectBackground(view);

  const current = viewEls[view] || null;
  if (current) {
    current.scrollTop = 0;
    current.classList.remove('arrive');
    void current.offsetWidth;
    current.classList.add('arrive');
  }
}

window.addEventListener('hashchange', routeView);
document.addEventListener('keydown', event => {
  // Escape vuelve al inicio, salvo si estás escribiendo en el formulario
  if (event.key === 'Escape' && location.hash !== '#home' && !event.target.closest('input, textarea')) location.hash = 'home';
});

/* CONTACTO — el mensaje te llega por correo a través de Web3Forms (gratis).
   1) Entra en https://web3forms.com, escribe tu correo y recibirás una "Access Key".
   2) Pégala aquí entre las comillas. La clave es pública por diseño: solo sirve para enviarte mensajes.
   Mientras esté vacía, el formulario abre el programa de correo del visitante. */
const WEB3FORMS_KEY = '4ad3cc6f-78c9-4ad4-97c9-82ed862d9e5e';
const CONTACT_EMAIL = 'luism.esteve@gmail.com';

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const contactSubmit = document.querySelector('#contact-submit');
const setStatus = (text, state = '') => {
  contactStatus.textContent = text;
  contactStatus.dataset.state = state;
};

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const data = new FormData(contactForm);
  if (data.get('_gotcha')) return; // antispam: un robot rellenó el campo oculto

  const name = String(data.get('name') || '').trim();
  const message = String(data.get('message') || '').trim();
  if (!name || message.length < 10) {
    setStatus('Escribe tu nombre y un mensaje de al menos 10 caracteres.', 'error');
    return;
  }

  if (!WEB3FORMS_KEY) {
    const subject = encodeURIComponent('Mensaje de ' + name + ' desde tu portfolio');
    const body = encodeURIComponent(message + '\n\n— ' + name);
    location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
    setStatus('Se abrirá tu programa de correo para enviar el mensaje.', 'ok');
    return;
  }

  contactSubmit.disabled = true;
  setStatus('Enviando…');
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'Mensaje de ' + name + ' desde tu portfolio',
        name,
        message
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) throw new Error('HTTP ' + response.status);
    contactForm.reset();
    setStatus('¡Mensaje enviado! Gracias por escribirme.', 'ok');
  } catch {
    setStatus('No se pudo enviar. Escríbeme directamente a ' + CONTACT_EMAIL + '.', 'error');
  } finally {
    contactSubmit.disabled = false;
  }
});

routeView();
