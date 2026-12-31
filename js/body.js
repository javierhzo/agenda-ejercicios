/* =========================================================
   MAPA CORPORAL (SVG)
   Silueta + zonas musculares clicables. Las zonas bilaterales
   se dibujan del lado izquierdo y se reflejan.
   ========================================================= */

const SILUETA = `
  <ellipse cx="100" cy="38" rx="21" ry="26"/>
  <path d="M88 58 L112 58 L115 84 L85 84 Z"/>
  <path d="M85 80 C70 82 54 86 47 98 L44 150 C50 175 58 205 62 248 L138 248 C142 205 150 175 156 150 L153 98 C146 86 130 82 115 80 Z"/>
  <path d="M47 98 C36 102 32 120 31 140 L25 200 L21 252 C24 258 32 258 34 252 L42 202 L50 152 Z"/>
  <path d="M153 98 C164 102 168 120 169 140 L175 200 L179 252 C176 258 168 258 166 252 L158 202 L150 152 Z"/>
  <path d="M63 246 L99 246 L97 330 L93 424 L75 424 L70 330 Z"/>
  <path d="M101 246 L137 246 L130 330 L125 424 L107 424 L103 330 Z"/>
`;

// zona: { vista, centro: [paths sin reflejo], lado: [paths a reflejar] }
const ZONAS = {
  "papada": {
    vista: "frente",
    centro: ["M83 52 Q100 70 117 52 L115 62 Q100 80 85 62 Z"]
  },
  "cuello-anterior": {
    vista: "frente",
    lado: ["M86 64 L93 66 L99 84 L90 84 Z"]
  },
  "pectoral": {
    vista: "frente",
    lado: ["M98 96 L98 128 C86 135 66 131 57 118 L59 101 C71 93 86 93 98 96 Z"]
  },
  "core": {
    vista: "frente",
    centro: ["M83 138 L117 138 L119 202 Q100 214 81 202 Z"]
  },
  "cuello-posterior": {
    vista: "espalda",
    centro: ["M89 56 L111 56 L113 80 L87 80 Z"]
  },
  "trapecio-superior": {
    vista: "espalda",
    lado: ["M87 80 L98 82 L98 96 L60 99 C68 89 78 84 87 80 Z"]
  },
  "romboides": {
    vista: "espalda",
    lado: ["M98 98 L98 128 L81 124 L75 104 Z"]
  },
  "trapecio-inferior": {
    vista: "espalda",
    lado: ["M98 130 L98 166 L87 142 L81 127 Z"]
  },
  "deltoides-posterior": {
    vista: "espalda",
    lado: ["M59 100 C50 100 44 107 44 120 L56 124 L63 104 Z"]
  },
  "dorsal": {
    vista: "espalda",
    lado: ["M73 106 L79 128 L86 146 L92 178 L74 192 L60 162 L57 126 Z"]
  },
  "erectores": {
    vista: "espalda",
    lado: ["M92 150 L98 150 L98 234 L85 234 L88 192 Z"]
  }
};

/**
 * Genera el SVG de una vista.
 * @param {"frente"|"espalda"} vista
 * @param {object} opts { activos: Set, interactivo: bool, compacto: bool }
 */
function cuerpoSVG(vista, opts = {}) {
  const activos = opts.activos || new Set();
  const interactivo = !!opts.interactivo;
  let zonas = "";

  for (const [id, z] of Object.entries(ZONAS)) {
    if (z.vista !== vista) continue;
    const on = activos.has(id) ? " is-on" : "";
    const attrs = interactivo
      ? `data-musculo="${id}" tabindex="0" role="button" aria-pressed="${activos.has(id)}" aria-label="${MUSCULOS[id].nombre}"`
      : "";
    const paths = [
      ...(z.centro || []).map(d => `<path d="${d}"/>`),
      ...(z.lado || []).map(d => `<path d="${d}"/><path d="${d}" transform="translate(200 0) scale(-1 1)"/>`)
    ].join("");
    zonas += `<g class="zona${on}" ${attrs}><title>${MUSCULOS[id].nombre}</title>${paths}</g>`;
  }

  // Columna (referencia visual en la espalda)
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
