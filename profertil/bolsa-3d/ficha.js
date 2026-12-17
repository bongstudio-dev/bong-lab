// Bolsa 3D en la ficha de producto.
// El render de reposo y el visor comparten cámara, iluminación y encuadre.
// Mientras tanto se ve la imagen. Se gira entera arrastrando de costado (al soltar sigue girando con el envión y se
// frena sola); un ícono abajo a la izquierda avisa que se puede girar. Después de REPOSO segundos sin tocarla vuelve
// sola de frente, por el camino más corto. Quieta de frente, se mece despacio unos grados (solo mientras se ve en
// pantalla y sin movimiento reducido). Al bajar por la página gira hacia el frente, siguiendo el scroll con un poco de
// inercia (en el iPhone el scroll llega a saltos mientras cambia la barra del navegador y así no se notan).
// Fuera de eso, solo se dibuja cuando algo cambia.
// Terminación: sombra horneada en pliegues, fuelle y base, relieve del film y reflejos de un estudio de fotografía.
// Son iguales para todos los productos (se bajan una vez por visita). Si llegan después que la malla y la piel, la bolsa
// aparece igual con un entorno genérico y se suman cuando están.
//
// Uso: import { montar } from ".../bolsa-3d/ficha.js"; montar(figura, { glb, piel, dorso, sombra, relieve, estudio });
//   figura: el <figure> que contiene la <img> de la bolsa.
//   glb: bolsa-horneada.glb (con el UV de la sombra); piel: etiqueta liviana (web/<id>.webp, 1408 x 1600, proporción 2816:3200).
//   dorso: arte de la cara de atrás (web/dorso-<id>.webp, 768 x 1600, proporción 1536:3200: solo la cara, los fuelles
//   salen de la piel). Se baja después del primer cuadro, porque la bolsa entra de frente; hasta que llega, el dorso
//   repite el frente.
//   sombra: sombra.webp; relieve: relieve.webp; estudio: estudio.hdr (ver fuente/sombra.py, relieve.py y estudio.py).

import { sombrearFuelles, ANCHO, FRENTE } from "./molde.js";
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/+esm";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js/+esm";
import { DRACOLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/DRACOLoader.js/+esm";
import { RoomEnvironment } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/environments/RoomEnvironment.js/+esm";
import { RGBELoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/RGBELoader.js/+esm";

export const DRACO = "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/";

// Mismo encuadre para los renders del catálogo y la escena interactiva.
// El centro se toma sobre el eje de giro, a mitad de altura del envase.
const FOTO = { w: 600, h: 457, giro: 34, alto: 0.339, dist: 0.955, focal: 575, baja: 2.3, ox: 1, oy: -6 };
// Giro a mano: grados por cada ancho de figura arrastrado; envión al soltar (se frena con esa constante de tiempo, en
// segundos) y tope de velocidad (grados por segundo).
const ARRASTRE = 180, ENVION = { frena: 0.45, tope: 720 };
// Vuelta al reposo: a los REPOSO segundos sin tocarla vuelve de frente; VUELTA es la constante de tiempo del regreso.
const REPOSO = 4, VUELTA = 0.42;
// Vaivén en reposo: amplitud (grados), un ida y vuelta cada PERIODO segundos, arranca ESPERA segundos después de volver.
const VAIVEN = 7, PERIODO = 7, ESPERA = 2.5;
// Proporción del arte del dorso: el lienzo de la etiqueta mide 2816 de ancho y la cara 1536 (ver molde.js).
const DORSO_U = ANCHO / FRENTE;
// Entrada: la bolsa llega más grande y girada, y se asienta en su lugar (escala y giro con la misma curva).
const ENTRADA = { segundos: 1.6, escala: 1.04, giro: 29 };
const CENTRO_Y = 0.3005; // mitad del alto de la bolsa: la escala de la entrada se hace alrededor de ese punto
// Scroll: la bolsa gira GIRO grados (negativo = hacia el frente, de cara a la cámara) en los primeros RECORRIDO px,
// o antes si la figura sale de pantalla antes (termina cuando bajó el 60 % de la figura). Lo sigue con un retardo de
// INERCIA segundos.
const SCROLL = { recorrido: 400, giro: -30, inercia: 0.14 };
// Terminación: cuánto marca el relieve, cuántas veces se repite sobre la etiqueta (tejas de unos 15 cm), cuánto oscurece la
// sombra y cuánta luz da el estudio. ESPERA_TERMINACION: cuánto se espera a la terminación antes de mostrar la bolsa sin ella.
const TERMINACION = { relieve: 0.15, repetir: [3.78, 4.30], sombra: 1.2, estudio: 1.1 };
const ESPERA_TERMINACION = 150;

export async function montar(figura, { glb, piel, dorso, sombra, relieve, estudio, captura = false }) {
  const foto = figura.querySelector("img");
  if (!foto) return;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  const lienzo = renderer.domElement;
  lienzo.className = "pr-bolsa3d";
  lienzo.setAttribute("aria-hidden", "true");

  const escena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  escena.environmentIntensity = 0.55;
  pmrem.dispose();
  // Luz principal arriba a la izquierda, un poco de frente, y un recorte frío desde atrás a la derecha.
  const clave = new THREE.DirectionalLight(0xffffff, 2.1);
  clave.position.set(-1.1, 3.2, 1.5);
  escena.add(clave);
  const recorte = new THREE.DirectionalLight(0xe8f0ff, 0.9);
  recorte.position.set(2.2, 1.4, -1.8);
  escena.add(recorte);

  // Cámara de la imagen, en coordenadas de three (y arriba, la bolsa mira a +z).
  const g = THREE.MathUtils.degToRad(FOTO.giro), b = THREE.MathUtils.degToRad(FOTO.baja);
  const camara = new THREE.PerspectiveCamera(2 * Math.atan(FOTO.h / 2 / FOTO.focal) * 180 / Math.PI, FOTO.w / FOTO.h, 0.05, 20);
  camara.position.set(-FOTO.dist * Math.sin(g), FOTO.alto, FOTO.dist * Math.cos(g));
  camara.lookAt(camara.position.clone().add(new THREE.Vector3(Math.sin(g) * Math.cos(b), -Math.sin(b), -Math.cos(g) * Math.cos(b))));

  // Malla, piel y decodificador en paralelo; la terminación también, pero no se la espera (ver más abajo).
  const imagen = (url) => fetch(url).then(r => r.blob()).then(bl => createImageBitmap(bl, { colorSpaceConversion: "none" }));
  const terminacion = sombra && relieve && estudio
    ? Promise.all([imagen(sombra), imagen(relieve), new RGBELoader().loadAsync(estudio)]).catch(() => null)
    : Promise.resolve(null);
  const draco = new DRACOLoader().setDecoderPath(DRACO);
  const cargador = new GLTFLoader().setDRACOLoader(draco);
  const [gltf, mapa] = await Promise.all([cargador.loadAsync(glb), imagen(piel)]);
  draco.dispose();

  const textura = new THREE.Texture(mapa);
  textura.colorSpace = THREE.SRGBColorSpace;
  textura.flipY = false;
  textura.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  textura.needsUpdate = true;
  // Material sin barniz: con la terminación se ve como el film de la imagen y le cuesta menos al teléfono.
  const etiqueta = new THREE.MeshStandardMaterial({ map: textura, roughness: 0.36 });
  // El dorso arranca con el arte del frente y lo cambia cuando llega el suyo (ver ponerDorso).
  const atras = new THREE.MeshStandardMaterial({ map: textura, roughness: 0.36 });
  const tapa = new THREE.MeshStandardMaterial({ color: 0xeceeef, roughness: 0.5 });
  const bolsa = gltf.scene;
  const MATERIALES = { etiqueta, dorso: atras };
  bolsa.traverse(o => {
    if (!o.isMesh) return;
    const nombre = o.material.name;
    o.material = MATERIALES[nombre] || tapa;
    if (nombre === "etiqueta") {
      sombrearFuelles(o.geometry, THREE);
      etiqueta.vertexColors = true;
    }
  });
  let texDorso = null, mapaDorso = null;
  function ponerDorso(bm) {
    mapaDorso = bm;
    texDorso = new THREE.Texture(bm);
    texDorso.colorSpace = THREE.SRGBColorSpace;
    texDorso.flipY = false;
    texDorso.anisotropy = textura.anisotropy;
    // El UV del dorso va de 0 a 1536/2816: se estira para que la imagen de la cara lo llene.
    texDorso.repeat.set(DORSO_U, 1);
    texDorso.needsUpdate = true;
    atras.map = texDorso;
    atras.needsUpdate = true;
    pedir();
  }
  escena.add(bolsa);

  // Terminación: sombra en el segundo UV, relieve repetido sobre el de la etiqueta y el estudio como entorno.
  let terminada = false;
  function terminar(t) {
    if (!t || terminada) return;
    terminada = true;
    const [somb, rel, hdr] = t;
    const ao = new THREE.Texture(somb);
    ao.flipY = false; ao.channel = 1; ao.needsUpdate = true;
    const normal = new THREE.Texture(rel);
    normal.flipY = false; normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
    normal.repeat.set(...TERMINACION.repetir); normal.needsUpdate = true;
    for (const m of [etiqueta, atras, tapa]) {
      m.aoMap = ao; m.aoMapIntensity = TERMINACION.sombra;
      m.normalMap = normal; m.normalScale.setScalar(TERMINACION.relieve);
      m.needsUpdate = true;
    }
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    const pm = new THREE.PMREMGenerator(renderer);
    escena.environment?.dispose();
    escena.environment = pm.fromEquirectangular(hdr).texture;
    escena.environmentIntensity = TERMINACION.estudio;
    pm.dispose(); hdr.dispose();
  }

  // El lienzo tapa la figura entera; la imagen se ajusta según el recorte definido en productos.css.
  // La cámara se corre para que ese rectángulo coincida con el encuadre de la imagen.
  let escalaEntrada = ENTRADA.escala;
  function medir() {
    const W = figura.clientWidth, H = figura.clientHeight;
    if (!W || !H) return;
    const cs = getComputedStyle(foto);
    const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight), pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
    const cw = foto.clientWidth - pl - pr, ch = foto.clientHeight - pt - pb;
    const s = (cs.objectFit === "cover" ? Math.max : Math.min)(cw / FOTO.w, ch / FOTO.h);
    const rw = FOTO.w * s, rh = FOTO.h * s;
    const rx = foto.offsetLeft + pl + (cw - rw) / 2, ry = foto.offsetTop + pt + (ch - rh) / 2;
    // Al girar, la esquina del sello se acerca a la cámara. Limitamos el aumento
    // inicial según el alto que ya ocupa la imagen para que no se corte.
    escalaEntrada = Math.min(ENTRADA.escala, 1.06 * H / rh);
    const caja = figura.getBoundingClientRect();
    recorrido = THREE.MathUtils.clamp(caja.top + scrollY + 0.6 * H, 120, SCROLL.recorrido);
    renderer.setSize(W, H, false);
    camara.setViewOffset(rw, rh, -rx - FOTO.ox * s, -ry - FOTO.oy * s, W, H);
    pedir();
  }

  // ---------- giro ----------
  // giro: lo que giró a mano (radianes, sin límite); vel: envión al soltar (rad/s).
  let giro = 0, vel = 0, arrastre = null, cuadro = 0;
  // Vaivén: amplitud actual (sube de a poco), fase y desde cuándo está quieta (de frente o no).
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  let amp = 0, fase = 0, antes = 0, quietaDesde = Infinity, enPantalla = true;
  // Entrada: 0 al empezar, 1 al terminar (sin movimiento reducido arranca terminada).
  let entradaDesde = 0, entrada = quieto.matches ? 1 : 0;
  // Giro por scroll: lo que pide la posición de la página y lo que lleva la bolsa (lo sigue con inercia).
  let desp = 0, recorrido = SCROLL.recorrido;
  const metaScroll = () => quieto.matches ? 0
    : THREE.MathUtils.degToRad(SCROLL.giro) * THREE.MathUtils.clamp(scrollY / recorrido, 0, 1);
  function entrar(p) {
    const e = 1 - Math.pow(1 - p, 3);
    const k = 1 + (escalaEntrada - 1) * (1 - e);
    bolsa.scale.setScalar(k);
    bolsa.position.y = CENTRO_Y * (1 - k);
    return THREE.MathUtils.degToRad(ENTRADA.giro) * (1 - e);
  }
  const meciendo = () => !quieto.matches && enPantalla && !document.hidden && !arrastre;
  // Lleva un ángulo a (-π, π]: así la vuelta al reposo toma el camino más corto.
  const vuelta = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
  const tope = THREE.MathUtils.degToRad(ENVION.tope);
  function dibujar(ahora) {
    cuadro = 0;
    const dt = Math.min(0.05, antes ? (ahora - antes) / 1000 : 0);
    antes = ahora;
    let vaiven = 0, llegada = 0;
    // Primer cuadro (dt 0): toma la posición de la página sin animar, por si se entra con la página ya bajada.
    const ms = metaScroll();
    desp = dt ? desp + (ms - desp) * (1 - Math.exp(-dt / SCROLL.inercia)) : ms;
    const girando = Math.abs(ms - desp) > 1e-4;
    if (girando) pedir(); else desp = ms;
    if (entrada < 1) {
      entrada = THREE.MathUtils.clamp((ahora - entradaDesde) / (ENTRADA.segundos * 1000), 0, 1);
      llegada = entrar(entrada);
      if (entrada < 1) pedir(); else quietaDesde = ahora;
    }
    if (!arrastre) {
      if (vel) {
        // Envión: sigue girando y se frena solo; cuando se para empieza a contar el reposo.
        giro += vel * dt;
        vel *= Math.exp(-dt / ENVION.frena);
        if (Math.abs(vel) < 0.05) { vel = 0; quietaDesde = ahora; }
        pedir();
      } else if (giro) {
        // Pasado REPOSO sin tocarla, vuelve de frente.
        if (ahora - quietaDesde > REPOSO * 1000) {
          giro = vuelta(giro);
          giro *= Math.exp(-dt / VUELTA);
          if (Math.abs(giro) < 1e-3) { giro = 0; quietaDesde = ahora; }
        }
        pedir();
      }
      // El vaivén es el reposo: solo de frente, quieta y sin girar por el scroll (si gira, se apaga y vuelve a esperar).
      if (girando) quietaDesde = ahora;
      const mecer = meciendo() && !giro && !vel && ahora - quietaDesde > ESPERA * 1000;
      amp = THREE.MathUtils.clamp(amp + (mecer ? dt / 1.5 : -dt / 0.4), 0, 1);
      if (amp > 0) {
        fase += dt * 2 * Math.PI / PERIODO;
        vaiven = amp * THREE.MathUtils.degToRad(VAIVEN) * Math.sin(fase);
        pedir();
      } else if (meciendo()) pedir();
    }
    bolsa.rotation.y = giro + vaiven + llegada + desp;
    renderer.render(escena, camara);
  }
  function pedir() { if (!cuadro) cuadro = requestAnimationFrame(dibujar); }

  // Señal de que se puede girar: un ícono chico abajo a la izquierda (el pie de foto va a la derecha).
  // Se apaga la primera vez que se gira.
  const senal = document.createElement("span");
  senal.className = "pr-bolsa3d-giro";
  senal.setAttribute("aria-hidden", "true");
  // Ícono RotateThreeD de la librería Profertil (Hugeicons).
  senal.innerHTML = '<svg viewBox="0 0 24 24">' +
    '<path d="M11.9922 17C6.46934 17 1.99219 14.7614 1.99219 12C1.99219 10.5996 3.14362 9.33368 4.99893 8.42598M19.3536 15.3842C20.9918 14.4937 21.9922 13.3053 21.9922 12C21.9922 9.23858 17.515 7 11.9922 7C11.4022 7 10.8241 7.02555 10.2622 7.07455"/>' +
    '<path d="M7.05084 13C7.01221 12.532 6.99219 12.0529 6.99219 11.5652C6.99219 6.28249 9.34198 2 12.2406 2C13.7106 2 15.0394 3.10137 15.9922 4.87602"/>' +
    '<path d="M16.876 10C16.9521 10.6849 16.9922 11.3964 16.9922 12.1264C16.9922 17.5794 14.7536 22 11.9922 22"/>' +
    '<path d="M9.99219 14L10.8575 14.6574C12.2806 15.7385 12.9922 16.2791 12.9922 17C12.9922 17.7209 12.2806 18.2615 10.8575 19.3426L9.99219 20"/>' +
    '</svg>';

  lienzo.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || entrada < 1) return;
    // Lo que se había mecido o girado pasa a ser el giro, así no salta al agarrarla.
    giro = bolsa.rotation.y - desp; vel = 0; amp = 0; fase = 0;
    arrastre = { x: e.clientX, desde: giro, id: e.pointerId, t: e.timeStamp, ultimo: giro };
    lienzo.classList.add("pr-bolsa3d--mano");
    figura.classList.add("pr-ficha-cab__arte--girada");
    try { lienzo.setPointerCapture(e.pointerId); } catch {}
  });
  lienzo.addEventListener("pointermove", (e) => {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    giro = arrastre.desde + (e.clientX - arrastre.x) / figura.clientWidth * THREE.MathUtils.degToRad(ARRASTRE);
    // Velocidad de los últimos movimientos, para el envión al soltar.
    const dt = (e.timeStamp - arrastre.t) / 1000;
    if (dt > 0.008) {
      const v = (giro - arrastre.ultimo) / dt;
      arrastre.vel = arrastre.vel === undefined ? v : arrastre.vel * 0.4 + v * 0.6;
      arrastre.t = e.timeStamp; arrastre.ultimo = giro;
    }
    pedir();
  });
  const soltar = (e) => {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    // Si se quedó quieto antes de soltar, no hay envión.
    const v = e.timeStamp - arrastre.t > 90 ? 0 : arrastre.vel || 0;
    vel = quieto.matches ? 0 : THREE.MathUtils.clamp(v, -tope, tope);
    arrastre = null;
    quietaDesde = performance.now();
    lienzo.classList.remove("pr-bolsa3d--mano");
    pedir();
  };
  lienzo.addEventListener("pointerup", soltar);
  lienzo.addEventListener("pointercancel", soltar);

  // Si la terminación está por llegar se la espera un instante; si no, la bolsa sale sin ella y se suma después.
  // En las capturas del catálogo siempre usar la misma terminación.
  if (captura) {
    terminar(await terminacion);
    if (!terminada) throw new Error("Falta la iluminación del render");
  } else {
    terminar(await Promise.race([terminacion, new Promise(r => setTimeout(r, ESPERA_TERMINACION, null))]));
  }
  if (!terminada) terminacion.then(t => { terminar(t); if (terminada) pedir(); });

  // Primer cuadro: se sube todo a la GPU y se dibuja con el lienzo todavía oculto; recién entonces se cambia la imagen.
  figura.appendChild(lienzo);
  figura.appendChild(senal);
  medir();
  renderer.compile(escena, camara);
  cancelAnimationFrame(cuadro); cuadro = 0;
  // El dibujo y el cambio de clase van en el mismo paso: el navegador los muestra juntos en el próximo cuadro.
  // El primer cuadro ya es el comienzo de la entrada.
  // Si el render ya apareció por demora de red, respetar su pose al tomar el relevo.
  if (!figura.classList.contains("pr-ficha-cab__arte--espera")) {
    entrada = 1;
    lienzo.style.animation = "none";
  }
  entradaDesde = performance.now();
  desp = metaScroll();
  bolsa.rotation.y = (entrada < 1 ? entrar(0) : 0) + desp;
  if (entrada >= 1) quietaDesde = entradaDesde;
  renderer.render(escena, camara);
  figura.classList.add("pr-ficha-cab__arte--3d");
  performance.mark("bolsa3d-lista");
  pedir();
  // El dorso se baja ahora: no demora la aparición, y la bolsa entra de frente.
  if (dorso) imagen(dorso).then(ponerDorso).catch(() => {});

  new ResizeObserver(medir).observe(figura);
  addEventListener("scroll", pedir, { passive: true });
  // El vaivén solo corre mientras la bolsa se ve.
  new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; antes = 0; pedir(); }).observe(figura);
  document.addEventListener("visibilitychange", () => { antes = 0; pedir(); });
  quieto.addEventListener?.("change", pedir);
  // Al irse de la página se libera la GPU (si la página queda guardada para volver atrás, se conserva).
  addEventListener("pagehide", (e) => {
    if (e.persisted) return;
    renderer.dispose(); textura.dispose(); mapa.close?.();
    texDorso?.dispose(); mapaDorso?.close?.();
    renderer.forceContextLoss();
  });
}
