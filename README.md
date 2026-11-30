# Cloud4All Brasil, atlas aberto da nuvem

[English](README.en.md) · **Português do Brasil**

Um mapa em português para quem precisa entender, comparar e escolher nuvem. Site estático, sem conta, sem rastreamento, sem build e sem backend. Funciona em qualquer celular e pode ser aberto pelo link do banner.

## Acesse

Abra index.html por um servidor local, porque o conteúdo vem de JSON por HTTP:

~~~bash
python -m http.server 8033
# http://localhost:8033
~~~

Endereço publicado: https://kelvinoliveiracode.github.io/cloud4all/

## O que tem dentro

| Área | Descrição |
| --- | --- |
| Aprender | 10 módulos curtos com cartões e quiz, progresso salvo no navegador. |
| Glossário | 102 termos em 8 categorias, busca sem acento e índice por letra. |
| Catálogo | 145 serviços de 16 provedores, com preço e gratuidade declarados, filtros e comparação de até três. |
| Encontrar | Recomendador de quatro perguntas com trilha auditável e resultado compartilhável. |
| Cursos | 15 caminhos em 6 plataformas oficiais, com data de verificação. |
| Minha IA | Monta um convite com o link do site para levar à IA que você já usa. |

Os diagramas vetoriais moram em js/art.js. Cada cena explica a ideia da seção com traço fino, um acento e geometria clara.

## Novidades desta versão

1. Abertura rápida pelo QR: a home lê data/resumo.json, um arquivo pequeno com as contagens, em vez de buscar três JSON antes de mostrar os números.
2. Uso sem sinal: service worker e manifest deixam o site disponível depois da primeira visita.
3. Resultados com link: filtros do catálogo, do glossário e do recomendador são gravados na URL. Copiar resultado leva junto o endereço da recomendação.
4. Encontrar na barra inferior do celular, no lugar de Glossário, porque é o caminho principal de quem chega pelo banner.
5. Convite para IA: o prompt inclui o endereço do site e pede que a IA leia o catálogo antes de responder.
6. Dados revisados: o plano gratuito da AWS agora aparece como até 6 meses para conta nova, com a explicação sobre contas antigas, conforme a página oficial consultada em novembro de 2026.

## Contratos de honestidade

1. O seletor de orçamento tem prioridade absoluta. Orçamento zero só devolve serviço grátis para sempre.
2. Gratuidade em três estados: sempre, temporário e pago. Teste e crédito nunca viram grátis permanente.
3. Empty state honesto: se nada passa nos filtros, o site diz isso e não força recomendação.
4. Preço vem do catálogo, com data do retrato e conversão declarada. A página oficial do provedor é a fonte final.
5. Números da home vêm dos arquivos de dados, conferidos por teste.

## Dados

| Arquivo | Conteúdo |
| --- | --- |
| data/catalogo.json | 145 serviços com preço, gratuidade e complexidade |
| data/glossario.json | 102 termos |
| data/modulos.json | 10 módulos de aprendizado |
| data/cursos.json | 15 caminhos de estudo |
| data/resumo.json | contagens e destaques da home, gerados por npm run resumo |

## Stack

HTML, CSS e JavaScript puros, sem framework e sem etapa de build. Node aparece só nas ferramentas de verificação. Fontes e ícones são servidos do próprio site.

## Verificação

~~~bash
npm run verify
~~~

O comando gera o resumo, checa sintaxe de todos os módulos, confere classes CSS usadas e definidas, valida os JSON e roda os testes do motor e dos dados. Também executa no GitHub Actions.

## Estrutura

~~~text
.
├── index.html
├── css/                 tokens, primitives, base, layout, components, views, motion
├── js/
│   ├── app.js           roteador, menu, tema e estados globais
│   ├── core/            data, dom, format, store
│   ├── engine/          recommend.js e prompt.js
│   ├── ui/              cards, dialog, particles, parts, reveal
│   └── views/           uma vista por rota
├── data/                catálogo, glossário, módulos, cursos e resumo
├── assets/              fontes e ícone da aplicação
├── scripts/             geração do resumo
├── tests/               testes do motor e dos dados
├── sw.js                cache para uso sem sinal
└── manifest.webmanifest
~~~

## Licença

MIT. Ver LICENSE.
Desenvolvido por Kelvin Oliveira. As marcas citadas pertencem aos seus donos.
