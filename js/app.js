/* =========================================================
   APP: filtros, mapa y listado
   Lógica: dentro de un grupo = "cualquiera" (OR),
           entre grupos = "todos" (AND).
   ========================================================= */

const estado = {
  musculos: new Set(),
  equipo: new Set(),
  objetivo: new Set(),
  texto: "",
  vista: "frente"
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const normalizar = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- Mapa ---------- */
function pintarMapa() {
  $("#mapa").innerHTML = cuerpoSVG(estado.vista, { activos: estado.musculos, interactivo: true });
  $$(".vista-btn").forEach(b => b.setAttribute("aria-pressed", b.dataset.vista === estado.vista));

  // conteo de músculos seleccionados que están en la otra vista
  const otra = estado.vista === "frente" ? "espalda" : "frente";
  const ocultos = [...estado.musculos].filter(m => MUSCULOS[m].vista === otra).length;
  const aviso = $("#mapa-aviso");
  aviso.textContent = ocultos ? `+${ocultos} seleccionado${ocultos > 1 ? "s" : ""} en la vista de ${otra}` : "";
}

function toggleSet(set, valor) {
  set.has(valor) ? set.delete(valor) : set.add(valor);
}

/* ---------- Chips ---------- */
function crearChips(contenedor, dicc, set, conteos) {
  contenedor.innerHTML = Object.entries(dicc).map(([id, nombre]) => {
    const label = typeof nombre === "string" ? nombre : nombre.nombre;
    const n = conteos[id] || 0;
    return `<button class="chip" type="button" id="chip-${contenedor.id}-${id}" data-id="${id}"
              aria-pressed="${set.has(id)}" ${n === 0 && !set.has(id) ? "disabled" : ""}>
              ${label}<span class="chip-n">${n}</span>
            </button>`;
  }).join("");
}

function pintarChips() {
  // los conteos reflejan cuántos resultados habría al añadir esa opción
  const conteo = (grupo) => {
    const out = {};
    for (const ej of filtrar(grupo)) for (const v of ej[grupo]) out[v] = (out[v] || 0) + 1;
    return out;
  };
  crearChips($("#f-musculos"), MUSCULOS, estado.musculos, conteo("musculos"));
  crearChips($("#f-equipo"), EQUIPO, estado.equipo, conteo("equipo"));
  crearChips($("#f-objetivo"), OBJETIVOS, estado.objetivo, conteo("objetivo"));
}

/* ---------- Filtrado ---------- */
function filtrar(ignorar = null) {
  const t = normalizar(estado.texto.trim());
  return EJERCICIOS.filter(ej => {
    for (const g of ["musculos", "equipo", "objetivo"]) {
      if (g === ignorar || estado[g].size === 0) continue;
      if (!ej[g].some(v => estado[g].has(v))) return false;
    }
    if (t) {
      const blob = normalizar([ej.nombre, ej.resumen, ...ej.musculos.map(m => MUSCULOS[m].nombre)].join(" "));
      if (!blob.includes(t)) return false;
    }
    return true;
  });
}

/* ---------- Tarjetas ---------- */
function media(ej) {
  if (ej.gif) {
    return `<img src="${ej.gif}" alt="Demostración: ${ej.nombre}" loading="lazy" decoding="async">`;
  }
  const principal = ej.musculos[0];
  const vista = MUSCULOS[principal].vista;
  return `
    <div class="media-pendiente">
      ${cuerpoSVG(vista, { activos: new Set([principal]) })}
      <span class="media-etiqueta">${MUSCULOS[principal].nombre}</span>
    </div>`;
}

const etiqueta = (txt, tipo) => `<span class="tag tag-${tipo}">${txt}</span>`;

function tarjeta(ej, i) {
  return `
    <li>
      <button class="card" type="button" id="card-${ej.id}" data-id="${ej.id}" style="--i:${i}">
        <div class="card-media">${media(ej)}</div>
        <div class="card-body">
          <h3>${ej.nombre}</h3>
          <p>${ej.resumen}</p>
          <div class="tags">
            ${ej.objetivo.map(o => etiqueta(OBJETIVOS[o], "obj")).join("")}
            ${ej.equipo.map(e => etiqueta(EQUIPO[e], "eq")).join("")}
          </div>
        </div>
      </button>
    </li>`;
}

function pintarLista() {
  const lista = filtrar();
  $("#conteo").textContent = `${lista.length} de ${EJERCICIOS.length} ejercicios`;
  $("#lista").innerHTML = lista.map(tarjeta).join("");
  $("#vacio").hidden = lista.length > 0;

  const activos = estado.musculos.size + estado.equipo.size + estado.objetivo.size + (estado.texto ? 1 : 0);
  $("#limpiar").hidden = activos === 0;
}

function render() {
  pintarMapa();
  pintarChips();
  pintarLista();
}

/* ---------- Detalle ---------- */
function abrirDetalle(id) {
  const ej = EJERCICIOS.find(e => e.id === id);
  if (!ej) return;
  const [principal, ...apoyo] = ej.musculos;
  const d = $("#detalle");
  $("#detalle-contenido").innerHTML = `
    <div class="det-media">${media(ej)}</div>
    <div class="det-info">
      <p class="det-nivel">${NIVELES[ej.nivel]}</p>
      <h2 id="detalle-titulo">${ej.nombre}</h2>
      <p class="det-resumen">${ej.resumen}</p>
      <h4>Cómo hacerlo</h4>
      <ol class="det-pasos">${ej.pasos.map(p => `<li>${p}</li>`).join("")}</ol>
      <p class="det-tip"><strong>Tip.</strong> ${ej.tip}</p>
      <dl class="det-meta">
        <div><dt>Principal</dt><dd><strong title="${MUSCULOS[principal].detalle}">${MUSCULOS[principal].nombre}</strong> — ${MUSCULOS[principal].detalle}</dd></div>
        ${apoyo.length ? `<div><dt>Apoyo</dt><dd>${apoyo.map(m => `<span title="${MUSCULOS[m].detalle}">${MUSCULOS[m].nombre}</span>`).join(", ")}</dd></div>` : ""}
        <div><dt>Equipo</dt><dd>${ej.equipo.map(e => EQUIPO[e]).join(" o ")}</dd></div>
        <div><dt>Objetivo</dt><dd>${ej.objetivo.map(o => OBJETIVOS[o]).join(", ")}</dd></div>
      </dl>
    </div>`;
  d.showModal();
}

/* ---------- Eventos ---------- */
function init() {
  $("#mapa").addEventListener("click", e => {
    const z = e.target.closest("[data-musculo]");
    if (!z) return;
    toggleSet(estado.musculos, z.dataset.musculo);
    render();
  });
  $("#mapa").addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.dataset.musculo) {
      e.preventDefault();
      toggleSet(estado.musculos, e.target.dataset.musculo);
      const id = e.target.dataset.musculo;
      render();
      $(`[data-musculo="${id}"]`)?.focus();
    }
  });

  $$(".vista-btn").forEach(b => b.addEventListener("click", () => {
    estado.vista = b.dataset.vista;
    pintarMapa();
  }));

  const grupos = { "f-musculos": "musculos", "f-equipo": "equipo", "f-objetivo": "objetivo" };
  for (const [elId, grupo] of Object.entries(grupos)) {
    $("#" + elId).addEventListener("click", e => {
      const c = e.target.closest(".chip");
      if (!c) return;
      const id = c.dataset.id;
      toggleSet(estado[grupo], id);
      // al elegir un músculo en chips, gira el mapa a su vista
      if (grupo === "musculos" && estado.musculos.has(id)) estado.vista = MUSCULOS[id].vista;
      render();
    });
  }

  $("#buscar").addEventListener("input", e => {
    estado.texto = e.target.value;
    pintarChips();
    pintarLista();
  });

  $("#limpiar").addEventListener("click", () => {
    estado.musculos.clear(); estado.equipo.clear(); estado.objetivo.clear();
    estado.texto = ""; $("#buscar").value = "";
    render();
  });

  $("#lista").addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (c) abrirDetalle(c.dataset.id);
  });

  const d = $("#detalle");
  $("#cerrar").addEventListener("click", () => d.close());
  d.addEventListener("click", e => { if (e.target === d) d.close(); });

  render();
}

document.addEventListener("DOMContentLoaded", init);
