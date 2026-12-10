const spanish = {
  "Demo views": "Vistas de la demostración",
  "Language": "Idioma",
  "Counter": "Mostrador",
  "Operations": "Operaciones",
  "Owner": "Dueño",
  "Fictional business": "Negocio ficticio",
  "Parts counter": "Mostrador de piezas",
  "Look up a part and review the sample sale.": "Busca una pieza y revisa la venta de muestra.",
  "Part search": "Búsqueda de piezas",
  "Sample catalog": "Catálogo de muestra",
  "Search by part number or name": "Busca por número o nombre de pieza",
  "Example: DEMO-ALT-01": "Ejemplo: DEMO-ALT-01",
  "24 V alternator": "Alternador de 24 V",
  "Oil filter": "Filtro de aceite",
  "Drive belt": "Correa de transmisión",
  "· Shelf": "· Estante",
  "6 in stock": "6 en inventario",
  "18 in stock": "18 en inventario",
  "9 in stock": "9 en inventario",
  "No sample parts match.": "No hay piezas de muestra que coincidan.",
  "Current sale": "Venta actual",
  "Sample receipt": "Recibo de muestra",
  "Customer": "Cliente",
  "Demo Fleet 01": "Flota de muestra 01",
  "1 × 24 V alternator": "1 × Alternador de 24 V",
  "2 × Oil filter": "2 × Filtro de aceite",
  "Sample core charge": "Cargo de muestra por casco",
  "Example total": "Total de ejemplo",
  "Operations queue": "Cola de operaciones",
  "Review an inventory exception and see the next action.": "Revisa una excepción de inventario y el siguiente paso.",
  "Needs attention": "Requiere atención",
  "3 sample tasks": "3 tareas de muestra",
  "Receiving": "Recepción",
  "Count mismatch on receipt DEMO-014": "Diferencia de conteo en el recibo DEMO-014",
  "Expected 12 oil filters. Counted 10. Confirm the delivery before posting the receipt.": "Se esperaban 12 filtros de aceite. Se contaron 10. Confirma la entrega antes de registrar el recibo.",
  "Inventory": "Inventario",
  "Reorder 24 V alternators": "Reponer alternadores de 24 V",
  "6 are on hand. The sample reorder point is 8.": "Hay 6 unidades. El punto de pedido de muestra es 8.",
  "Transfer": "Transferencia",
  "Confirm stock transfer DEMO-006": "Confirmar transferencia DEMO-006",
  "4 drive belts are awaiting confirmation at the sample destination.": "4 correas de transmisión esperan confirmación en el destino de muestra.",
  "Receipt at a glance": "Resumen del recibo",
  "Oil filter · DEMO-FLT-02": "Filtro de aceite · DEMO-FLT-02",
  "Expected": "Esperado",
  "Counted": "Contado",
  "Difference": "Diferencia",
  "Next action: verify the carton count.": "Siguiente paso: verifica el conteo de cajas.",
  "Owner overview": "Resumen del dueño",
  "Sales, register status, and items that need a decision.": "Ventas, estado de caja y asuntos que requieren una decisión.",
  "Sales today": "Ventas de hoy",
  "Sample sales": "Ventas de muestra",
  "Gross margin": "Margen bruto",
  "Sample margin": "Margen de muestra",
  "Register": "Caja",
  "Open": "Abierta",
  "No variance": "Sin descuadre",
  "Exceptions": "Excepciones",
  "Need review": "Requieren revisión",
  "2 sample items": "2 asuntos de muestra",
  "Approval": "Aprobación",
  "Review sample purchase DEMO-021": "Revisar la compra de muestra DEMO-021",
  "Stock replenishment · $368.00": "Reposición de inventario · $368.00",
  "Check receipt DEMO-014": "Revisar recibo DEMO-014",
  "Two items are missing from the sample delivery.": "Faltan dos artículos en la entrega de muestra.",
  "Demonstration prototype": "Prototipo de demostración",
  "Sample data": "Datos de muestra",
  "Accounting is a future phase": "La contabilidad es una fase futura"
};

const content = [...document.querySelectorAll("[data-copy]")].map(element => [element, element.textContent]);
const languageButtons = document.querySelectorAll("[data-language-option]");
const viewLinks = document.querySelectorAll("[data-view]");
const search = document.querySelector("#part-search");
const parts = [...document.querySelectorAll("[data-part]")];

function filterParts() {
  const query = search.value.trim().toLocaleLowerCase();
  for (const part of parts) {
    part.hidden = !part.textContent.toLocaleLowerCase().includes(query);
  }
  document.querySelector("#empty-search").hidden = parts.some(part => !part.hidden);
}

function showView(view) {
  for (const link of viewLinks) {
    const active = link.dataset.view === view;
    document.getElementById(link.dataset.view).hidden = !active;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function setLanguage(language) {
  const lookup = language === "es" ? spanish : {};
  document.documentElement.lang = language;
  document.title = "ClearCounter ERP | " + (lookup["Demonstration prototype"] || "Demonstration prototype");
  for (const [element, text] of content) element.textContent = lookup[text] || text;
  for (const element of document.querySelectorAll("[data-copy-label]")) {
    const label = element.dataset.copyLabel;
    element.setAttribute("aria-label", lookup[label] || label);
  }
  search.placeholder = lookup[search.dataset.copyPlaceholder] || search.dataset.copyPlaceholder;
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.languageOption === language));
  }
  filterParts();
}

const syncRoute = () => {
  const params = new URLSearchParams(location.search);
  const view = params.get("view");
  const language = params.get("lang") || localStorage.getItem("jbcdevelopment-language") || navigator.language;
  showView([...viewLinks].some(link => link.dataset.view === view) ? view : "counter");
  setLanguage(language.startsWith("es") ? "es" : "en");
};

for (const link of viewLinks) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(link.href);
    url.searchParams.set("lang", document.documentElement.lang);
    url.hash = "";
    history.pushState(null, "", url);
    syncRoute();
  });
}
for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const url = new URL(location.href);
    url.searchParams.set("lang", button.dataset.languageOption);
    history.replaceState(null, "", url);
    syncRoute();
  });
}
search.addEventListener("input", filterParts);
window.addEventListener("popstate", syncRoute);
syncRoute();
