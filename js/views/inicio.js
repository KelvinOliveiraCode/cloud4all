import { h, icon, formatNumber, tapFeedback } from "../core/dom.js";
import { getResumo } from "../core/data.js";
import { art } from "../art.js";
import { sectionHead } from "../ui/parts.js";

export default async function inicioView() {
  const resumo = await getResumo();
  const dataRetrato = "30 de novembro de 2026";
  const linkState = h("p", { class: "copy-state", role: "status", "aria-live": "polite" });

  const facts = [
    formatNumber(resumo.gratisSempre) + " de " + formatNumber(resumo.servicos) + " serviços são grátis para sempre",
    formatNumber(resumo.termos) + " termos explicados em português claro",
    formatNumber(resumo.provedores) + " provedores com preço e gratuidade declarados",
  ];
  let factIndex = 0;

  const factText = h("p", { class: "lede", "aria-live": "polite" }, facts[0]);
  const factButton = h(
    "button",
    {
      class: "btn btn--quiet",
      type: "button",
      onclick: () => {
        factIndex = (factIndex + 1) % facts.length;
        factText.textContent = facts[factIndex];
        tapFeedback();
      },
    },
    "Ver outro número",
    icon("refresh", 15)
  );

  const node = h(
    "div",
    { class: "view" },
    h(
      "section",
      { class: "hero" },
      h(
        "div",
        { class: "hero-copy" },
        h(
          "h1",
          { class: "display hero-title" },
          "Entender a nuvem sem decoreba."
        ),
        h(
          "p",
          { class: "lede" },
          "Um mapa em português para quem precisa escolher onde hospedar, guardar e rodar. Sem ranking pago, sem promessa de mágica."
        ),
        h(
          "p",
          {},
          formatNumber(resumo.servicos) + " serviços de " + formatNumber(resumo.provedores) + " provedores, " + formatNumber(resumo.termos) + " termos e " + formatNumber(resumo.modulos) + " módulos no retrato de " + dataRetrato + "."
        ),
        h(
          "div",
          { class: "btn-row" },
          h("a", { class: "btn btn--solid", href: "#/encontrar" }, "Encontrar meu serviço", icon("compass", 16)),
          h("a", { class: "btn btn--quiet", href: "#/glossario" }, "Abrir o glossário")
        ),
        h(
          "p",
          { class: "folio", style: { "margin-top": "16px" } },
          "Retrato de " + dataRetrato + ". Antes de contratar, confira a página oficial."
        )
      ),
      h("div", { class: "hero-art", html: art("orbit") })
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({
        title: "Três portas, nenhuma obrigatória.",
        text: "Dá para estudar do zero, filtrar o catálogo ou responder quatro perguntas e receber um ponto de partida.",
      }),
      h(
        "div",
        { class: "doors reveal-group" },
        door(
          "Aprender",
          "Módulos curtos explicam o que é nuvem, quanto custa, onde ficam os dados e como não deixar a conta aberta.",
          "#/aprender",
          "Começar pelos fundamentos"
        ),
        door(
          "Encontrar",
          "Você diz o que quer fazer, quanto pode gastar e quanto aceita configurar. A recomendação mostra a trilha inteira.",
          "#/encontrar",
          "Responder quatro perguntas"
        ),
        door(
          "Catálogo",
          "Filtre " + formatNumber(resumo.servicos) + " serviços por área, provedor, preço e complexidade. Compare até três lado a lado.",
          "#/catalogo",
          "Explorar o catálogo"
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({
        title: "Um caminho em várias paradas.",
        text: "Cada módulo cabe em uma leitura curta e termina com três perguntas para fixar o que importa.",
        aside: h("a", { class: "text-link", href: "#/aprender" }, "Ver todos"),
      }),
      h(
        "div",
        { class: "module-rail", "data-reveal": "" },
        ...resumo.modulosDestaque.map((module) =>
          h(
            "a",
            { class: "module-card", href: "#/aprender/" + module.id },
            h("h3", {}, module.titulo),
            h("p", {}, module.chamada),
            h(
              "span",
              { class: "module-meta" },
              module.cartoes + " cartões · " + module.quiz + " perguntas"
            )
          )
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({
        title: resumo.areas.length + " " + (resumo.areas.length === 1 ? "área" : "áreas") + ", um catálogo só.",
        text: "A área é o primeiro filtro porque elimina metade das opções erradas antes de você olhar preço.",
      }),
      h(
        "div",
        { class: "area-list", "data-reveal": "" },
        ...resumo.areas.map((area, position) =>
          h(
            "a",
            { class: "area-row", href: "#/catalogo?area=" + area.id },
            h("span", { class: "area-name" }, area.nome),
            h("span", { class: "area-count" }, area.count + " serviços")
          )
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      h(
        "div",
        { class: "od-row od-row--stack", style: { "--od-gap": "24px" } },
        h(
          "div",
          { class: "od-fill" },
          h("h2", { class: "display", style: { "font-size": "var(--step-3)", "margin-top": "10px" } }, "Dado bom é dado que você pode conferir."),
          factText,
          h("p", { class: "folio" }, "Fonte: " + dataRetrato + ". Números lidos dos arquivos do catálogo."),
          h("div", { class: "btn-row", style: { "margin-top": "16px" } }, factButton)
        ),
        h("div", { class: "hero-art", html: art("tiles") })
      )
    ),

    h(
      "section",
      { class: "section" },
      h(
        "div",
        { class: "manifesto", "data-reveal": "" },
        h(
          "blockquote",
          {},
          "Nuvem não é um produto que se compra uma vez. É uma pilha de decisões que se revisa ",
          h("em", {}, "todo mês"),
          "."
        ),
        h(
          "aside",
          {},
          h(
            "p",
            {},
            "Por isso este atlas mostra preço aproximado, gratuidade e complexidade no mesmo lugar. E diz quando não sabe."
          ),
          h("a", { class: "text-link", href: "#/sobre" }, "Como os dados são mantidos")
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      h(
        "div",
        { class: "od-row od-row--stack", style: { "--od-gap": "24px" } },
        h(
          "div",
          { class: "od-fill" },
          h("h2", { class: "display", style: { "font-size": "var(--step-3)", "margin-top": "10px" } }, "Leve este site para a IA que você já usa."),
          h(
            "p",
            { class: "prose", style: { "margin-top": "10px" } },
            "Monte uma pergunta com o link do atlas, descreva sua situação e cole na IA. Ela lê o catálogo, sugere um caminho e você confere o preço na página oficial."
          )
        ),
        h(
          "div",
          { class: "btn-row" },
          h("a", { class: "btn btn--solid", href: "#/ia" }, "Copiar convite para IA", icon("copy", 16)),
          h("a", { class: "btn btn--quiet", href: "#/encontrar" }, "Responder quatro perguntas"),
          h(
            "button",
            {
              class: "btn btn--quiet",
              type: "button",
              onclick: async () => {
                try {
                  await navigator.clipboard.writeText(location.origin + location.pathname);
                  linkState.textContent = "Link copiado. Cole na IA que você usa.";
                } catch {
                  linkState.textContent = "Não foi possível copiar. Use o endereço na barra do navegador.";
                }
                tapFeedback();
              },
            },
            "Copiar link",
            icon("copy", 16)
          )
        ),
        linkState
      )
    )
  );

  return { node, title: "Entender e escolher nuvem" };
}

function door(title, text, href, cta) {
  return h(
    "a",
    { class: "door", href },
    h("h3", {}, title),
    h("p", {}, text),
    h("span", { class: "door-arrow" }, cta)
  );
}
