// Cada cena e um diagrama: traço fino, um acento, no máximo uma animação contínua.

const CLOUD = "M-40 18C-53 18 -56 0 -44 -7C-44 -25 -26 -34 -11 -27C-3 -42 20 -42 28 -26C45 -26 52 -12 46 1C57 6 55 18 44 18Z";

const LABEL = (x, y, text) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Archivo, Arial, sans-serif" font-size="10.5" letter-spacing="0.06em" fill="var(--ink-2)">${text}</text>`;

const OPEN = (title, body) =>
  `<svg class="art" viewBox="0 0 400 300" role="img" aria-label="${title}">${body}</svg>`;

export function art(name) {
  return ART[name]?.() ?? ART.orbit();
}

const ART = {
  orbit: () =>
    OPEN(
      "Nuvem central ligada a três serviços",
      `
      <path class="art-faint" d="M148 110 110 96M252 110l38-14M200 148v70"/>
      <g transform="translate(200 124)">
        <path class="art-line" d="${CLOUD}"/>
        <circle class="art-dot art-pulse" cx="0" cy="-6" r="3.6"/>
      </g>
      <rect class="art-line art-paper" x="74" y="78" width="36" height="36" rx="4"/>
      <path class="art-faint" d="M82 88h20M82 96h20M82 104h12"/>
      <rect class="art-line art-paper" x="290" y="78" width="36" height="36" rx="4"/>
      <circle class="art-faint" cx="308" cy="96" r="10"/>
      <path class="art-faint" d="M298 96h20"/>
      <rect class="art-line art-paper" x="182" y="218" width="36" height="36" rx="4"/>
      <path class="art-faint" d="M190 228h20v12h-12l-6 5v-5h-2Z"/>
      `
    ),

  layers: () =>
    OPEN(
      "Pilha de camadas: IaaS, PaaS e SaaS",
      `
      <rect class="art-line art-paper" x="66" y="52" width="268" height="62" rx="6"/>
      <rect class="art-faint" x="86" y="68" width="42" height="30" rx="3"/>
      <path class="art-faint" d="M86 76h42M92 83h22M92 90h14"/>
      <circle class="art-dot-soft" cx="91" cy="72" r="1.6"/>
      <circle class="art-dot-soft" cx="97" cy="72" r="1.6"/>
      ${LABEL(298, 89, "SaaS")}
      <rect class="art-line art-paper" x="66" y="120" width="268" height="62" rx="6"/>
      <rect class="art-faint" x="86" y="134" width="18" height="14" rx="2"/>
      <rect class="art-faint" x="110" y="134" width="18" height="14" rx="2"/>
      <path class="art-faint" d="M86 154h42"/>
      ${LABEL(298, 157, "PaaS")}
      <rect class="art-line art-paper" x="66" y="188" width="268" height="62" rx="6"/>
      <rect class="art-faint" x="86" y="202" width="42" height="34" rx="3"/>
      <path class="art-faint" d="M86 213h42M86 225h42"/>
      <circle class="art-dot-soft" cx="92" cy="207.5" r="2"/>
      <circle class="art-dot-soft" cx="92" cy="219.5" r="2"/>
      ${LABEL(298, 225, "IaaS")}
      <path class="art-accent" d="M352 238V76"/>
      <path class="art-accent" d="M346 84l6-8 6 8"/>
      `
    ),

  index: () =>
    OPEN(
      "Livro aberto com lupa sobre um termo",
      `
      <path class="art-line art-paper" d="M92 84c34-10 72-6 108 10v124c-36-16-74-20-108-10Z"/>
      <path class="art-line art-paper" d="M308 84c-34-10-72-6-108 10v124c36-16 74-20 108-10Z"/>
      <path class="art-faint" d="M116 112h62M116 132h68M116 152h52M222 112h58M222 132h64M222 152h50"/>
      <path class="art-accent" d="M234 132h52"/>
      <circle class="art-line" cx="260" cy="132" r="21"/>
      <circle class="art-faint" cx="260" cy="132" r="11"/>
      <path class="art-line" d="M275 147l18 18"/>
      <circle class="art-dot art-pulse" cx="260" cy="132" r="3.4"/>
      `
    ),

  clouds: () =>
    OPEN(
      "Nuvem pública, privada e híbrida com fronteiras visíveis",
      `
      <path class="art-faint" d="M38 206V70a8 8 0 0 1 8-8h96a8 8 0 0 1 8 8v128a8 8 0 0 1-8 8H38v-16"/>
      <g transform="translate(88 112) scale(.62)"><path class="art-line" d="${CLOUD}"/></g>
      <path class="art-faint" d="M68 130 62 150M88 130v20M108 130l6 20"/>
      <circle class="art-dot-soft" cx="62" cy="154" r="2.6"/>
      <circle class="art-dot-soft" cx="88" cy="154" r="2.6"/>
      <circle class="art-dot-soft" cx="108" cy="154" r="2.6"/>
      ${LABEL(88, 190, "pública")}
      <rect class="art-faint" x="144" y="62" width="112" height="144" rx="8"/>
      <g transform="translate(200 112) scale(.62)"><path class="art-line" d="${CLOUD}"/></g>
      <path class="art-faint" d="M192 144v-7a8 8 0 0 1 16 0v7"/>
      <rect class="art-faint" x="189" y="144" width="22" height="16" rx="3"/>
      ${LABEL(200, 190, "privada")}
      <rect class="art-faint" x="256" y="62" width="112" height="144" rx="8"/>
      <rect class="art-faint" x="264" y="94" width="48" height="48" rx="4"/>
      <g transform="translate(288 118) scale(.4)"><path class="art-line" d="${CLOUD}"/></g>
      <g transform="translate(338 118) scale(.4)"><path class="art-line" d="${CLOUD}"/></g>
      <path class="art-faint" d="M304 134h16"/>
      <circle class="art-dot art-pulse" cx="312" cy="134" r="3"/>
      ${LABEL(312, 190, "híbrida")}
      `
    ),

  tiles: () => {
    const cards = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        if (row === 1 && col === 1) continue;
        const x = 76 + col * 88;
        const y = 62 + row * 66;
        cards.push(`<rect class="art-faint" x="${x}" y="${y}" width="72" height="52" rx="5"/>`);
        cards.push(`<circle class="art-dot-soft" cx="${x + 12}" cy="${y + 13}" r="2.4"/>`);
        cards.push(`<path class="art-faint" d="M${x + 12} ${y + 30}h40M${x + 12} ${y + 39}h26"/>`);
      }
    }
    return OPEN(
      "Grade do catálogo com um serviço selecionado",
      `
      ${cards.join("")}
      <rect class="art-line art-soft" x="164" y="128" width="72" height="52" rx="5"/>
      <circle class="art-dot-soft" cx="176" cy="141" r="2.4"/>
      <path class="art-faint" d="M176 158h40M176 167h26"/>
      <path class="art-accent art-draw" d="M204 148l8 8 14-16"/>
      `
    );
  },

  path: () =>
    OPEN(
      "Quatro perguntas até um destino no mapa",
      `
      <path class="art-faint art-dash" d="M68 238C112 234 126 204 152 190C182 174 204 156 236 142C268 128 292 110 318 94C334 84 344 76 350 80"/>
      <circle class="art-dot-soft" cx="68" cy="238" r="3"/>
      ${[[68, 238], [152, 190], [236, 142], [318, 94]].map(([x, y]) => `<circle class="art-line art-paper" cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="var(--ink-2)">?</text>`).join("")}
      <path class="art-accent art-paper" d="M350 34c-11 0-19 8-19 18 0 13 19 28 19 28s19-15 19-28c0-10-8-18-19-18Z"/>
      <circle class="art-dot-soft" cx="350" cy="52" r="3.4"/>
      `
    ),

  steps: () =>
    OPEN(
      "Escada de aprendizado com uma meta no topo",
      `
      <path class="art-faint" d="M56 250h288"/>
      <path class="art-line" d="M60 242h56v-40h56v-40h56v-40h56v-40h56"/>
      <circle class="art-dot-soft" cx="88" cy="234" r="3"/>
      <circle class="art-dot-soft" cx="144" cy="194" r="3"/>
      <circle class="art-dot-soft" cx="200" cy="154" r="3"/>
      <circle class="art-dot-soft" cx="256" cy="114" r="3"/>
      <path class="art-line" d="M328 82V34"/>
      <g class="art-float art-float--slow">
        <path class="art-soft art-accent" d="M328 34h36l-9 11 9 11h-36Z"/>
      </g>
      `
    ),

  prompt: () =>
    OPEN(
      "Pergunta no chat e resposta com checklist",
      `
      <rect class="art-line art-paper" x="48" y="58" width="152" height="66" rx="12"/>
      <path class="art-line art-paper" d="M78 124l-6 16 24-16Z"/>
      <circle class="art-dot-soft" cx="86" cy="91" r="3"/>
      <circle class="art-dot-soft" cx="102" cy="91" r="3"/>
      <circle class="art-dot-soft" cx="118" cy="91" r="3"/>
      <path class="art-faint" d="M138 91h44"/>
      <g class="art-float art-float--slow">
        <rect class="art-line art-paper" x="180" y="146" width="172" height="98" rx="12"/>
        <path class="art-line art-paper" d="M324 244l6 16-24-16Z"/>
        <rect class="art-faint" x="196" y="166" width="13" height="13" rx="2"/>
        <path class="art-accent" d="M198 172.5l3.5 3.5 7-8"/>
        <path class="art-faint" d="M218 173h114"/>
        <rect class="art-faint" x="196" y="194" width="13" height="13" rx="2"/>
        <path class="art-accent" d="M198 200.5l3.5 3.5 7-8"/>
        <path class="art-faint" d="M218 201h96"/>
        <rect class="art-faint" x="196" y="222" width="13" height="13" rx="2"/>
        <path class="art-accent" d="M198 228.5l3.5 3.5 7-8"/>
        <path class="art-faint" d="M218 229h104"/>
      </g>
      `
    ),

  contours: () =>
    OPEN(
      "Mapa com curvas de nível e lupa de conferência",
      `
      <path class="art-faint" d="M92 148c6-48 44-82 88-80 42 2 76 34 78 76 2 42-32 74-74 76-44 2-84-28-92-72Z"/>
      <path class="art-line" d="M118 148c5-34 30-58 64-57 32 1 58 25 59 57 1 32-24 56-56 57-34 1-66-25-67-57Z"/>
      <path class="art-faint" d="M144 148c4-22 20-38 42-37 22 1 38 17 39 38 1 21-16 37-38 38-22 1-44-17-43-39Z"/>
      <path class="art-faint" d="M56 224C116 204 174 180 238 132"/>
      <circle class="art-dot-soft" cx="238" cy="132" r="3"/>
      <path class="art-faint" d="M344 64V36m0 0-6 10h12Z"/>
      <g class="art-float art-float--slow">
        <circle class="art-accent" cx="272" cy="194" r="25"/>
        <circle class="art-faint" cx="272" cy="194" r="14"/>
        <path class="art-line" d="M290 212l26 26"/>
        <circle class="art-dot-soft" cx="272" cy="194" r="2.6"/>
      </g>
      `
    ),

  broken: () =>
    OPEN(
      "Página quebrada com interrogação",
      `
      <path class="art-line art-paper" d="M66 58h268v170l-24 12 -22 -12 -24 12 -22 -12 -24 12 -22 -12 -24 12 -22 -12 -24 12 -22 -12 -24 12 -22 -12 -24 12 -14 -12Z"/>
      <path class="art-faint" d="M66 86h268"/>
      <circle class="art-dot-soft" cx="82" cy="72" r="2.6"/>
      <circle class="art-dot-soft" cx="96" cy="72" r="2.6"/>
      <circle class="art-dot-soft" cx="110" cy="72" r="2.6"/>
      <path class="art-accent art-draw" d="M296 96l-22 24 18 14-28 28"/>
      <text x="186" y="206" text-anchor="middle" font-family="Georgia, serif" font-size="76" fill="var(--ink-2)">?</text>
      `
    ),
};

export const pageArt = {
  inicio: "orbit",
  aprender: "layers",
  glossario: "index",
  tipos: "clouds",
  catalogo: "tiles",
  encontrar: "path",
  cursos: "steps",
  ia: "prompt",
  sobre: "contours",
  naoEncontrado: "broken",
};
