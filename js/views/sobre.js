import { h, icon } from "../core/dom.js";
import { getCatalog, getGlossary, getModules, getCourses } from "../core/data.js";
import { viewHead, sectionHead, note } from "../ui/parts.js";
import { art } from "../art.js";

export default async function sobreView() {
  const [catalog, glossary, modules, courses] = await Promise.all([
    getCatalog(),
    getGlossary(),
    getModules(),
    getCourses(),
  ]);

  const facts = [
    ["Versão", "v3, 30 de novembro de 2026"],
    ["Serviços no catálogo", String(catalog.total)],
    ["Termos no glossário", String(glossary.termos.length)],
    ["Módulos", String(modules.itens.length)],
    ["Itens de curso", String(courses.itens.length)],
    ["Dependências externas", "nenhuma"],
    ["Armazenamento", "só o seu navegador"],
    ["Rastreamento", "nenhum"],
  ];

  const node = h(
    "div",
    { class: "view" },
    h(
      "div",
      { class: "page-grid" },
      h(
        "div",
        { class: "col-7" },
        viewHead({
          title: "Um atlas para ser conferido, não para ser acreditado.",
          lede: "O Cloud4All Brasil organiza o que existe de nuvem em português claro. Não vende serviço, não recebe comissão e não ranqueia provedor por dinheiro.",
        })
      ),
      h("div", { class: "col-5 hero-art", html: art("contours") })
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
          "Quem entende a conta, o contrato e o vocabulário escolhe melhor do que quem só segue o ranking do mês. O resto é marketing."
        ),
        h(
          "aside",
          {},
          h(
            "p",
            {},
            "Cada número desta página tem uma origem declarada. Quando o dado é aproximado, está escrito. Quando não foi possível conferir, também."
          ),
          h("a", { class: "text-link", href: "#/catalogo" }, "Ver o catálogo")
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({
        title: "Cinco regras que não mudam.",
        text: "Elas valem para o texto, para o catálogo e para a recomendação.",
      }),
      h(
        "div",
        { class: "about-grid" },
        h(
          "div",
          { class: "principle-list", "data-reveal": "" },
          principle(
            "Preço é dado, não argumento.",
            "Todo valor aparece como faixa aproximada para uso pequeno, com a data do retrato. Nenhum serviço sobe na lista porque paga melhor."
          ),
          principle(
            "Grátis é uma palavra com prazo.",
            "Separamos grátis para sempre, grátis no começo e pago. Nunca somamos as três em um número só para inflar a contagem."
          ),
          principle(
            "A trilha precisa ser visível.",
            "A recomendação mostra cada filtro e quantos serviços sobraram. Se o resultado for vazio, dizemos isso e sugerimos o próximo orçamento."
          ),
          principle(
            "Português antes de sigla.",
            "A sigla aparece depois da explicação, nunca no lugar dela. O glossário existe para isso."
          ),
          principle(
            "O celular é o padrão.",
            "A leitura foi desenhada para uma coluna, alvo de toque grande e pouca rolagem horizontal. O desktop é uma ampliação, não o contrário."
          )
        ),
        h(
          "aside",
          { class: "about-aside" },          h(
            "dl",
            {},
            ...facts.map(([term, value]) =>
              h("div", {}, h("dt", {}, term), h("dd", {}, value))
            )
          ),
          h(
            "p",
            { class: "course-note" },
            icon("info", 14),
            "Os arquivos de dados são JSON locais. O site funciona sem banco, sem API e sem build."
          )
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({
        title: "Como os dados são mantidos.",
        text: "O catálogo é um retrato, não um espelho em tempo real. A diferença importa.",
      }),
      h(
        "div",
        { class: "principle-list", "data-reveal": "" },
        principle(          "Coleta na página oficial.",
          "Nome, finalidade, preço de referência e endereço da documentação vêm do site do provedor. Nada é estimado a partir de blog de terceiro."
        ),
        principle(          "Conversão declarada.",
          "Preços em dólar são convertidos para reais com uma taxa aproximada e arredondados. A taxa aparece na nota do catálogo."
        ),
        principle(          "Gratuidade em três estados.",
          "Grátis para sempre, grátis no começo e pago. Um serviço só entra como grátis para sempre quando a faixa gratuita é permanente."
        ),
        principle(          "Data em cada conferência.",
          "Cursos e plataformas guardam a data em que o link foi aberto. Item que não abriu fica marcado como não conferido, com o motivo."
        ),
        principle(          "Correção é bem-vinda.",
          "Se um preço mudou, o dado antigo é substituído, não escondido. O snapshot do catálogo indica o mês de referência."
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      h(
        "div",
        { class: "about-grid" },
        h(
          "div",
          { class: "prose" },
          h("h2", { class: "display", style: { "font-size": "var(--step-2)" } }, "Projeto independente."),
          h(
            "p",
            { style: { "margin-top": "16px" } },
            "Este site não pertence a provedor de nuvem, escola ou agência. É um material de estudo mantido de forma aberta, com o código e os dados no mesmo lugar."
          ),
          h(
            "p",
            {},
            "As marcas citadas pertencem aos seus donos. A menção serve para identificar o serviço, não para sugerir parceria ou aprovação."
          ),
          h(
            "p",
            {},
            "Tipografia: Fraunces, para títulos, e Archivo, para texto. As duas são abertas e estão servidas do próprio site, sem chamada para servidor de terceiro."
          )
        ),
        h(
          "aside",
          { class: "about-aside" },          h(
            "ul",
            { class: "plain-list" },
            h("li", {}, "Não cria conta e não pede e-mail."),
            h("li", {}, "Não envia seus dados para fora do navegador."),
            h("li", {}, "Não promete economia nem desconto."),
            h("li", {}, "Não substitui a documentação oficial.")
          )
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({
        title: "Dados e código.",
        text: "Cada parte tem uma licença própria.",
      }),
      h(
        "div",
        { class: "prose" },
        h(
          "p",
          {},
          "Dados (CC BY 4.0): catálogo, glossário, cursos e módulos podem ser copiados e adaptados com atribuição. Texto oficial: ",
          h(
            "a",
            { class: "text-link", href: "https://creativecommons.org/licenses/by/4.0/", target: "_blank", rel: "noopener noreferrer" },
            "creativecommons.org/licenses/by/4.0"
          ),
          "."
        ),
        h(
          "p",
          {},
          "Código (MIT): pode ser usado, alterado e redistribuído com o aviso de licença. Texto oficial: ",
          h(
            "a",
            { class: "text-link", href: "https://opensource.org/license/mit", target: "_blank", rel: "noopener noreferrer" },
            "opensource.org/license/mit"
          ),
          "."
        ),
        h(
          "p",
          {},
          "Repositório: ",
          h(
            "a",
            { class: "text-link", href: "https://github.com/KelvinOliveiraCode/cloud4all", target: "_blank", rel: "noopener noreferrer" },
            "github.com/KelvinOliveiraCode/cloud4all"
          ),
          "."
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({ title: "Como citar em ABNT." }),
      h(
        "div",
        { class: "prose" },
        h(
          "p",
          {},
          "OLIVEIRA, Kelvin. Cloud4All Brasil. 2026. Disponível em: ",
          h(
            "a",
            { class: "text-link", href: "https://kelvinoliveiracode.github.io/cloud4all/", target: "_blank", rel: "noopener noreferrer" },
            "https://kelvinoliveiracode.github.io/cloud4all/"
          ),
          ". Acesso em: 08 dez. 2026. DOI: a depositar no Zenodo."
        )
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({ title: "O que mudou por versão." }),
      h(
        "ul",
        { class: "plain-list" },
        h("li", {}, "v3, 30 de novembro de 2026. Retrato com " + catalog.total + " serviços e " + glossary.termos.length + " termos, com data única nos arquivos de dados."),
        h("li", {}, "v2. O registro da versão anterior não está disponível."),
        h("li", {}, "v1. O registro da versão anterior não está disponível.")
      )
    ),

    h(
      "section",
      { class: "section" },
      sectionHead({ title: "Quem mantém o projeto." }),
      h(
        "div",
        { class: "prose" },
        h(
          "p",
          {},
          "Projeto e conteúdo: Kelvin Oliveira. Portfólio: ",
          h(
            "a",
            { class: "text-link", href: "https://kelvinoliveiracode.github.io/portfolio/", target: "_blank", rel: "noopener noreferrer" },
            "kelvinoliveiracode.github.io/portfolio"
          ),
          ". E-mail: ",
          h("a", { class: "text-link", href: "mailto:kelvinrebelosw@gmail.com" }, "kelvinrebelosw@gmail.com"),
          "."
        ),
        h(
          "p",
          {},
          h(
            "a",
            { class: "text-link", href: "mailto:kelvinrebelosw@gmail.com?subject=Encontrei%20um%20erro%20no%20Cloud4All%20Brasil" },
            "Encontrou um erro?"
          ),
          "."
        )
      )
    ),

    h(
      "div",
      { class: "section" },
      note(
        "Todo preço aqui é aproximado e tem data. Antes de contratar, abra a página oficial do provedor e confira a região, o limite do plano e o que gera cobrança extra.",
        "Leia o número com a data ao lado."
      )
    )
  );

  return { node, title: "Sobre e método" };
}

function principle(title, text) {
  return h(
    "article",
    { class: "principle" },
    h("div", {}, h("h3", {}, title), h("p", {}, text))
  );
}
