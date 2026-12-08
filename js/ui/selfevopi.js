import { h } from "../core/dom.js";

const SELFEVOPI_URL = "https://kelvinoliveiracode.github.io/SelfEvoPI-site/";
const SELFEVOPI_SUMMARY = "O SelfEvoPI é uma CLI para agentes de código com roteamento, memória, testes de regressão e sandbox no Windows. Destina-se a quem programa com esses agentes e precisa verificar mudanças antes de promovê-las.";
const PANEL_ID = "selfevopi-panel";

function markPair() {
  return [
    h("img", { class: "selfevopi-mark", src: "assets/selfevopi-mark.svg", alt: "", width: 28, height: 28 }),
    h("img", { class: "selfevopi-mark-white", src: "assets/selfevopi-mark-white.svg", alt: "", width: 28, height: 28 }),
  ];
}

export function mountSelfEvoPI(target = document.body) {
  const existing = target.querySelector(".selfevopi-widget");
  if (existing) return existing;

  let isOpen = false;
  let widget;
  let panel;
  let toggle;

  function setOpen(value) {
    isOpen = value;
    panel.hidden = !value;
    toggle.setAttribute("aria-expanded", String(value));
  }

  function removeWidget() {
    document.removeEventListener("keydown", onKeydown);
    widget.remove();
  }

  function onKeydown(event) {
    if (event.key === "Escape" && isOpen) {
      setOpen(false);
      toggle.focus();
    }
  }

  const closeButton = h("button", { type: "button", class: "selfevopi-close", text: "Fechar", onclick: removeWidget });
  const link = h("a", { class: "selfevopi-link", href: SELFEVOPI_URL, target: "_blank", rel: "noopener noreferrer", text: "Abrir o site" });
  const summary = h("p", { class: "selfevopi-summary", text: SELFEVOPI_SUMMARY });
  const title = h("h2", { class: "selfevopi-title", text: "SelfEvoPI" });
  const head = h("div", { class: "selfevopi-head" }, ...markPair(), title);
  const actions = h("div", { class: "selfevopi-actions" }, link, closeButton);

  panel = h("section", { id: PANEL_ID, class: "selfevopi-panel", role: "region", "aria-label": "Projeto SelfEvoPI", hidden: true }, head, summary, actions);

  toggle = h(
    "button",
    { type: "button", class: "selfevopi-toggle", "aria-expanded": "false", "aria-controls": PANEL_ID, onclick: () => setOpen(!isOpen) },
    ...markPair(),
    h("span", { text: "SelfEvoPI" }),
  );

  widget = h("div", { class: "selfevopi-widget" }, panel, toggle);
  document.addEventListener("keydown", onKeydown);
  target.append(widget);
  return widget;
}
