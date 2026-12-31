/* =========================================================
   MAPA CORPORAL (SVG)
   Silueta + zonas musculares clicables. Las zonas bilaterales
   se dibujan del lado izquierdo y se reflejan.
   ========================================================= */

const SILUETA = `
  <ellipse cx="100" cy="38" rx="21" ry="26"/>
  <path d="M88 58 L112 58 L115 84 L85 84 Z"/>
  <path d="M85 80 C70 82 52 86 45 99 L49 150 C53 178 60 208 63 248 L137 248 C140 208 147 178 151 150 L155 99 C148 86 130 82 115 80 Z"/>
  <path d="M45 99 C35 103 32 120 31 140 L25 200 L21 252 C24 258 32 258 34 252 L42 202 L49 152 Z"/>
  <path d="M155 99 C165 103 168 120 169 140 L175 200 L179 252 C176 258 168 258 166 252 L158 202 L151 152 Z"/>
  <path d="M63 246 L99 246 L97 330 L93 424 L75 424 L70 330 Z"/>
  <path d="M101 246 L137 246 L130 330 L125 424 L107 424 L103 330 Z"/>
`;

// zona: { vista, centro: [paths sin reflejo], lado: [paths a reflejar] }
const ZONAS = {
  /* ---------------- FRENTE ---------------- */
  "lengua": {
    vista: "frente",
    centro: ["M92 45 Q100 39 108 45 Q100 51 92 45 Z"]
  },
  "papada": {
    vista: "frente",
    centro: ["M84 53 Q100 66 116 53 L113 62 Q100 73 87 62 Z"]
  },
  "platisma": {
    vista: "frente",
    lado: ["M85 63 L92 66 L91 84 L82 86 Z"]
  },
  "flexores-profundos": {
    vista: "frente",
    centro: ["M94 66 L106 66 L107 84 L93 84 Z"]
  },
  "pectoral": {
    vista: "frente",
    lado: ["M98 96 L98 127 C86 134 66 130 57 118 L59 100 C71 93 86 93 98 96 Z"]
  },
  "serrato": {
    vista: "frente",
    lado: ["M57 122 C64 131 73 135 78 136 L74 162 C64 158 56 148 53 135 Z"]
  },

  /* ---------------- ESPALDA ---------------- */
  "suboccipitales": {
    vista: "espalda",
    centro: ["M89 53 Q100 57 111 53 L112 65 L88 65 Z"]
  },
  "trapecio-superior": {
    vista: "espalda",
    lado: ["M88 67 L98 67 L98 96 L60 99 C69 87 80 78 88 67 Z"]
  },
  "deltoides-posterior": {
    vista: "espalda",
    lado: ["M59 100 C50 100 44 107 44 121 L57 125 L65 105 Z"]
  },
  "romboides": {
    vista: "espalda",
    lado: ["M98 98 L98 128 L81 124 L75 104 Z"]
  },
  "trapecio-inferior": {
    vista: "espalda",
    lado: ["M98 130 L98 166 L87 142 L81 127 Z"]
  },
  "dorsal": {
    vista: "espalda",
    lado: ["M73 106 L79 128 L86 146 L90 176 L73 190 L60 160 L58 127 Z"]
  },
  "erectores": {
    vista: "espalda",
    lado: ["M91 170 L98 170 L98 234 L85 234 L88 196 Z"]
  }
};

/**
 * Genera el SVG de una vista.
 * @param {"frente"|"espalda"} vista
 * @param {object} opts { activos: Set, secundario: Set, interactivo: bool }
 */
function cuerpoSVG(vista, opts = {}) {
  const activos = opts.activos || new Set();
  const secundario = opts.secundario || new Set();
  const interactivo = !!opts.interactivo;
  let zonas = "";

  for (const [id, z] of Object.entries(ZONAS)) {
    if (z.vista !== vista) continue;
    const cls = activos.has(id) ? " is-on" : (secundario.has(id) ? " is-sec" : "");
    const attrs = interactivo
      ? `data-musculo="${id}" tabindex="0" role="button" aria-pressed="${activos.has(id)}" aria-label="${MUSCULOS[id].nombre}"`
      : "";
    const paths = [
      ...(z.centro || []).map(d => `<path d="${d}"/>`),
      ...(z.lado || []).map(d => `<path d="${d}"/><path d="${d}" transform="translate(200 0) scale(-1 1)"/>`)
    ].join("");
    zonas += `<g class="zona${cls}" ${attrs}><title>${MUSCULOS[id].nombre}</title>${paths}</g>`;
  }

  const columna = vista === "espalda"
    ? `<path class="linea" d="M100 84 L100 236"/>`
    : `<path class="linea" d="M100 98 L100 132"/>`;

  return `
    <svg class="cuerpo" viewBox="0 0 200 430" xmlns="http://www.w3.org/2000/svg" aria-hidden="${!interactivo}">
      <g class="silueta">${SILUETA}</g>
      ${columna}
      ${zonas}
    </svg>`;
}
