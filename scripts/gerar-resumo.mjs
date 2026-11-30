import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => JSON.parse(readFileSync(path.join(root, "data", name + ".json"), "utf8"));
const catalogo = read("catalogo");
const modulos = read("modulos");
const glossario = read("glossario");

const counts = new Map();
for (const service of catalogo.servicos) {
  for (const area of service.areas) counts.set(area, (counts.get(area) ?? 0) + 1);
}
const areas = Object.entries(catalogo.areas)
  .filter(([id]) => counts.has(id))
  .map(([id, nome]) => ({ id, nome, count: counts.get(id) }));

const resumo = {
  snapshot: catalogo.snapshot,
  servicos: catalogo.servicos.length,
  provedores: new Set(catalogo.servicos.map((s) => s.provedor)).size,
  termos: glossario.termos.length,
  modulos: modulos.itens.length,
  areas,
  modulosDestaque: modulos.itens.slice(0, 4).map((m) => ({
    id: m.id,
    numero: m.numero,
    titulo: m.titulo,
    chamada: m.chamada,
    cartoes: m.cartoes.length,
    quiz: m.quiz.length,
  })),
  gratisSempre: catalogo.servicos.filter((s) => s.gratis === "sempre").length,
};

mkdirSync(path.join(root, "scripts"), { recursive: true });
writeFileSync(path.join(root, "data", "resumo.json"), JSON.stringify(resumo, null, 2) + "\n");
console.log("resumo ok", resumo.servicos, resumo.provedores, resumo.termos, resumo.modulos);
