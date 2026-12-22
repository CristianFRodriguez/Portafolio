// Mueve la página al bajar. Cada elemento con data-escena recibe --p (de 0 a 1) y el CSS decide qué hacer con él.
//   fija:  avanza mientras la sección está quieta en pantalla
//   entra: avanza desde que asoma por abajo hasta que llega a la zona de lectura
//   pila:  sus hijos se apilan; cada uno recibe --k según cuánto lo cubre el siguiente
//   lado:  bajar mueve su riel hacia los lados
if (document.documentElement.classList.contains("anima")) {
  type Escena = { el: HTMLElement; ini: number; fin: number; p: number };
  const uno = (v: number) => Math.max(0, Math.min(1, v));
  const arriba = (el: HTMLElement) => {
    let y = 0;
    for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
    return y;
  };
  const $ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
  const barra = document.querySelector<HTMLElement>("[data-nav]")!;
  let escenas: Escena[] = [];
  let rieles: { caja: HTMLElement; riel: HTMLElement; ini: number; largo: number; piezas: HTMLElement[]; x: number[] }[] = [];
  let total = 1;

  const medir = () => {
    const vh = innerHeight;
    const alto = barra.offsetHeight;
    rieles = $('[data-escena="lado"]').map((caja) => {
      const riel = caja.querySelector<HTMLElement>("[data-riel]")!;
      const lateral = getComputedStyle(caja).getPropertyValue("--lateral").trim() === "1";
      const ultima = riel.lastElementChild as HTMLElement;
      const largo = lateral ? Math.max(0, ultima.offsetLeft + ultima.offsetWidth + parseFloat(getComputedStyle(riel).paddingRight) - riel.clientWidth) : 0;
      caja.style.height = lateral ? `${largo * 1.1 + vh - alto}px` : "";
      const piezas = [...riel.children] as HTMLElement[];
      return { caja, riel, ini: 0, largo, piezas, x: piezas.map((p) => p.offsetLeft + p.offsetWidth / 2) };
    });
    rieles.forEach((r) => { r.ini = arriba(r.caja) - alto; });
    escenas = [];
    for (const el of $('[data-escena="fija"]')) {
      const y = arriba(el) - alto;
      escenas.push({ el, ini: y, fin: y + Math.max(1, el.offsetHeight - vh + alto), p: -1 });
    }
    for (const el of $('[data-escena="entra"]')) {
      const y = arriba(el);
      const recorrido = Math.min(vh * 0.55, Math.max(220, el.offsetHeight * 0.8));
      // Lo que ya se ve al cargar, o queda al final de la página, no espera a que alguien baje
      const fin = Math.min(y - vh + recorrido, document.documentElement.scrollHeight - vh);
      escenas.push({ el, ini: Math.min(y - vh, fin - 1), fin, p: -1 });
    }
    for (const ul of $('[data-escena="pila"]')) {
      let y = arriba(ul);
      ([...ul.children] as HTMLElement[]).forEach((li, i, todos) => {
        y += li.offsetHeight + parseFloat(getComputedStyle(li).marginBottom);
        if (i < todos.length - 1) escenas.push({ el: li, ini: y - vh, fin: y - alto - 24, p: -1 });
      });
    }
    total = Math.max(1, document.documentElement.scrollHeight - vh);
    pintar(true);
  };

  let s = scrollY;
  const pintar = (todo = false) => {
    barra.style.setProperty("--avance", String(uno(scrollY / total)));
    for (const e of escenas) {
      const p = uno((s - e.ini) / (e.fin - e.ini));
      if (!todo && Math.abs(p - e.p) < 0.0005) continue;
      e.p = p;
      e.el.style.setProperty("--p", p.toFixed(4));
    }
    for (const r of rieles) {
      if (!r.largo) { r.riel.style.transform = ""; r.piezas.forEach((p) => p.style.setProperty("--c", "1")); continue; }
      const x = uno((s - r.ini) / (r.largo * 1.1)) * r.largo;
      r.riel.style.transform = `translate3d(${-x}px,0,0)`;
      r.piezas.forEach((p, i) => p.style.setProperty("--c", uno((innerWidth * 1.15 - (r.x[i] - x)) / (innerWidth * 0.7)).toFixed(4)));
    }
  };

  let corriendo = false;
  let antes = 0;
  const cuadro = (t: number) => {
    const d = scrollY - s;
    const dt = Math.min(t - antes, 50);
    antes = t;
    // Un salto largo (menú o enlace interno) no recorre la página entera
    s = Math.abs(d) < 0.4 || Math.abs(d) > innerHeight * 2.5 ? scrollY : s + d * (1 - Math.exp(-dt / 85));
    pintar();
    if (s !== scrollY) requestAnimationFrame(cuadro);
    else corriendo = false;
  };
  addEventListener("scroll", () => {
    if (corriendo) return;
    corriendo = true;
    antes = performance.now();
    requestAnimationFrame(cuadro);
  }, { passive: true });

  // Con el teclado, la página baja hasta la pieza enfocada del riel
  addEventListener("focusin", (e) => {
    for (const r of rieles) {
      const i = r.piezas.findIndex((p) => p.contains(e.target as Node));
      if (i < 0 || !r.largo || !(e.target as Element).matches(":focus-visible")) continue;
      const x = Math.max(0, Math.min(r.largo, r.x[i] - innerWidth / 2));
      scrollTo({ top: r.ini + x * 1.1, behavior: "instant" });
    }
  });

  let espera = 0;
  const luego = () => { clearTimeout(espera); espera = window.setTimeout(medir, 80); };
  let ancho = innerWidth;
  // En el celular, la barra del navegador cambia el alto al bajar: solo se mide de nuevo si cambia el ancho
  addEventListener("resize", () => { if (innerWidth !== ancho || matchMedia("(hover: hover)").matches) { ancho = innerWidth; luego(); } });
  document.addEventListener("click", (e) => { if ((e.target as Element).closest(".filtros")) luego(); });
  document.fonts.ready.then(medir);
  addEventListener("load", medir);
  medir();
}
export {};
