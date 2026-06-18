import { createRequire } from "node:module";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(__dirname, "..");
const dataPath = resolve(projectRoot, "sales", "brigadeiro-menu-data.json");
const htmlPath = resolve(projectRoot, "sales", "brigadeiro-sabores-sales.html");
const pdfPath = resolve(projectRoot, "sales", "brigadeiro-sabores-sales.pdf");
const nodeModulesRequire = createRequire(
  "/Users/leonardo.fernandes/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json"
);
const { chromium } = nodeModulesRequire("playwright");

const data = JSON.parse(await readFile(dataPath, "utf8"));

const money = (value) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: value % 1 === 0 ? 0 : 2
  }).format(value);

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const packageRows = data.packages
  .map(
    (pkg) => `
      <tr>
        <td>${pkg.pieces} uds</td>
        <td>${money(pkg.price)}</td>
        <td>${pkg.maxFlavors} sabores</td>
        <td>${money(pkg.price / pkg.pieces)}</td>
      </tr>`
  )
  .join("");

const groupedFlavors = Object.groupBy(data.flavors, (flavor) => flavor.category);
const categoryOrder = ["Tradicionales", "Especiales", "Con fruta", "Con relleno y premium"];

const flavorSectionByCategory = (category) => {
  const flavors = groupedFlavors[category] ?? [];
  return `
    <section class="flavor-section">
      <div class="section-heading">
        <p>Sabores</p>
        <h2>${escapeHtml(category)}</h2>
      </div>
      <div class="flavor-grid">
        ${flavors
          .map(
            (flavor) => `
              <article class="flavor-card">
                <span class="swatch" style="--swatch:${flavor.color}"></span>
                <div>
                  <div class="flavor-topline">
                    <h3>${escapeHtml(flavor.name)}</h3>
                    <strong>${money(flavor.price)}</strong>
                  </div>
                  <p>${escapeHtml(flavor.desc)}</p>
                </div>
              </article>`
          )
          .join("")}
      </div>
    </section>`;
};

const extraItems = data.extras
  .map(
    (extra) => `
      <li>
        <strong>${escapeHtml(extra.label)}</strong>
        <span>${escapeHtml(extra.value)}</span>
      </li>`
  )
  .join("");

const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(data.brand.name)} - Sabores y pedidos</title>
    <style>
      :root {
        --primary: #591100;
        --primary-dark: #3b0b00;
        --secondary: #b9586c;
        --cream: #fff8dc;
        --paper: #fffdf8;
        --caramel: #d2691e;
        --gold: #d9a632;
        --ink: #31211c;
        --muted: #725d55;
        --line: #eadbd2;
      }

      @page {
        size: A4;
        margin: 0;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        background: var(--paper);
        color: var(--ink);
        font-family: Arial, Helvetica, sans-serif;
        line-height: 1.42;
      }

      .page {
        min-height: 297mm;
        padding: 18mm;
        break-after: page;
        position: relative;
        overflow: hidden;
      }

      .page:last-child {
        break-after: auto;
      }

      .cover {
        display: grid;
        grid-template-rows: auto 1fr auto;
        gap: 18mm;
        background:
          linear-gradient(135deg, rgba(89, 17, 0, 0.92), rgba(185, 88, 108, 0.78)),
          url("./assets/vo_prima.jpg") center / cover;
        color: white;
      }

      .brand-row,
      .footer-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }

      .logo {
        width: 118px;
        height: 118px;
        object-fit: contain;
        border-radius: 10px;
        box-shadow: 0 10px 28px rgba(59, 11, 0, 0.28);
      }

      .eyebrow {
        margin: 0 0 10px;
        color: var(--secondary);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }

      .cover .eyebrow {
        color: #ffdfe6;
      }

      h1,
      h2,
      h3 {
        font-family: Georgia, "Times New Roman", serif;
        margin: 0;
        letter-spacing: 0;
      }

      h1 {
        max-width: 620px;
        font-size: 58px;
        line-height: 0.98;
        font-weight: 400;
      }

      .cover-copy {
        align-self: center;
      }

      .cover-copy p {
        max-width: 520px;
        margin: 20px 0 0;
        font-size: 19px;
      }

      .pill-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 28px;
      }

      .pill {
        border: 1px solid rgba(255,255,255,0.55);
        border-radius: 999px;
        padding: 8px 12px;
        background: rgba(255,255,255,0.12);
        font-size: 13px;
      }

      .cta-box {
        max-width: 360px;
        border-left: 3px solid #ffdfe6;
        padding-left: 16px;
        font-size: 15px;
      }

      .intro {
        background:
          radial-gradient(circle at top right, rgba(185, 88, 108, 0.13), transparent 36%),
          var(--paper);
      }

      .two-column {
        display: grid;
        grid-template-columns: 1fr 0.92fr;
        gap: 28px;
        align-items: start;
      }

      .section-heading {
        margin-bottom: 18px;
      }

      .section-heading p {
        margin: 0 0 6px;
        color: var(--secondary);
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.11em;
        text-transform: uppercase;
      }

      .section-heading h2 {
        color: var(--primary);
        font-size: 34px;
        line-height: 1.05;
        font-weight: 400;
      }

      .lead {
        color: var(--muted);
        font-size: 16px;
        margin: 0 0 18px;
      }

      .note {
        border-radius: 8px;
        background: #fff1f4;
        border: 1px solid #f0c8d0;
        color: var(--primary);
        padding: 14px 16px;
        font-size: 13px;
      }

      .package-table {
        width: 100%;
        border-collapse: collapse;
        overflow: hidden;
        border-radius: 8px;
        box-shadow: 0 6px 24px rgba(89, 17, 0, 0.08);
        background: white;
      }

      .package-table th,
      .package-table td {
        padding: 10px 12px;
        text-align: left;
        border-bottom: 1px solid var(--line);
        font-size: 12px;
      }

      .package-table th {
        background: var(--primary);
        color: white;
        font-size: 10px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .package-table tr:last-child td {
        border-bottom: 0;
      }

      .extras {
        list-style: none;
        padding: 0;
        margin: 18px 0 0;
        display: grid;
        gap: 9px;
      }

      .extras li {
        display: grid;
        gap: 2px;
        padding: 12px 14px;
        border-radius: 8px;
        background: white;
        border: 1px solid var(--line);
      }

      .extras strong {
        color: var(--primary);
        font-size: 12px;
      }

      .extras span {
        color: var(--muted);
        font-size: 12px;
      }

      .flavor-page {
        background:
          linear-gradient(90deg, rgba(255, 248, 220, 0.85), rgba(255,255,255,0.88)),
          var(--paper);
      }

      .flavor-section {
        margin-bottom: 18px;
      }

      .flavor-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .flavor-card {
        min-height: 88px;
        display: grid;
        grid-template-columns: 20px 1fr;
        gap: 10px;
        padding: 12px;
        background: white;
        border: 1px solid var(--line);
        border-radius: 8px;
        box-shadow: 0 3px 12px rgba(89, 17, 0, 0.045);
      }

      .swatch {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--swatch);
        border: 1px solid rgba(89, 17, 0, 0.24);
        margin-top: 3px;
      }

      .flavor-topline {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }

      .flavor-card h3 {
        color: var(--primary);
        font-size: 15px;
        line-height: 1.12;
      }

      .flavor-card strong {
        color: var(--secondary);
        font-size: 12px;
        white-space: nowrap;
      }

      .flavor-card p {
        margin: 5px 0 0;
        color: var(--muted);
        font-size: 11.5px;
      }

      .closing {
        display: grid;
        grid-template-columns: 1fr 0.78fr;
        gap: 22px;
        align-items: center;
        background:
          radial-gradient(circle at top left, rgba(217, 166, 50, 0.22), transparent 35%),
          linear-gradient(140deg, #fffdf8 0%, #fff4e3 100%);
      }

      .closing-card {
        background: white;
        border: 1px solid var(--line);
        border-radius: 8px;
        padding: 20px;
        box-shadow: 0 8px 28px rgba(89, 17, 0, 0.1);
      }

      .steps {
        counter-reset: steps;
        list-style: none;
        padding: 0;
        margin: 18px 0;
        display: grid;
        gap: 12px;
      }

      .steps li {
        counter-increment: steps;
        display: grid;
        grid-template-columns: 32px 1fr;
        gap: 12px;
        align-items: start;
      }

      .steps li::before {
        content: counter(steps);
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: var(--primary);
        color: white;
        font-weight: 700;
      }

      .small-print {
        color: var(--muted);
        font-size: 10.5px;
      }

      .footer {
        position: absolute;
        left: 18mm;
        right: 18mm;
        bottom: 10mm;
        display: flex;
        justify-content: space-between;
        gap: 18px;
        color: var(--muted);
        font-size: 10px;
      }
    </style>
  </head>
  <body>
    <main>
      <section class="page cover">
        <div class="brand-row">
          <img class="logo" src="./assets/brigadeiro-logo.png" alt="${escapeHtml(data.brand.name)}" />
          <span>${escapeHtml(data.brand.instagram)}</span>
        </div>
        <div class="cover-copy">
          <p class="eyebrow">Sabores y pedidos</p>
          <h1>${escapeHtml(data.brand.name)}</h1>
          <p>${escapeHtml(data.brand.headline)}. ${escapeHtml(data.brand.tagline)}</p>
          <div class="pill-row">
            <span class="pill">Hechos a mano</span>
            <span class="pill">Receta familiar</span>
            <span class="pill">Brasil en Barcelona</span>
            <span class="pill">Para regalos y eventos</span>
          </div>
        </div>
        <div class="footer-row">
          <div class="cta-box">${escapeHtml(data.brand.cta)}</div>
          <span>${escapeHtml(data.brand.website)}</span>
        </div>
      </section>

      <section class="page intro">
        <div class="two-column">
          <div>
            <div class="section-heading">
              <p>Como pedir</p>
              <h2>Elige tu caja y combina tus sabores favoritos.</h2>
            </div>
            <p class="lead">Cada brigadeiro se prepara artesanalmente, con el sabor de Brasil y el cuidado de una receta de familia. Perfecto para regalar, compartir o celebrar.</p>
            <div class="note">Para eventos, empresas, aniversarios o bodas, escribe con antelacion para preparar una propuesta a medida.</div>
            <ul class="extras">${extraItems}</ul>
          </div>
          <div>
            <div class="section-heading">
              <p>Paquetes</p>
              <h2>Precios de referencia</h2>
            </div>
            <table class="package-table">
              <thead>
                <tr>
                  <th>Caja</th>
                  <th>Precio</th>
                  <th>Sabores</th>
                  <th>Ref./ud</th>
                </tr>
              </thead>
              <tbody>${packageRows}</tbody>
            </table>
            <p class="small-print">Precios consultados el ${escapeHtml(data.source.consultedAt)} en ${escapeHtml(data.source.website)}. Confirmar disponibilidad, sabores y entrega antes de cerrar el pedido.</p>
          </div>
        </div>
        <div class="footer">
          <span>${escapeHtml(data.brand.name)}</span>
          <span>Sabores y pedidos</span>
        </div>
      </section>

      <section class="page flavor-page">
        ${flavorSectionByCategory("Tradicionales")}
        ${flavorSectionByCategory("Especiales")}
        <div class="footer">
          <span>${escapeHtml(data.brand.instagram)}</span>
          <span>Brigadeiros artesanales</span>
        </div>
      </section>

      <section class="page flavor-page">
        ${flavorSectionByCategory("Con fruta")}
        <div class="footer">
          <span>${escapeHtml(data.brand.instagram)}</span>
          <span>Sabores con fruta y memoria brasilena</span>
        </div>
      </section>

      <section class="page flavor-page">
        ${flavorSectionByCategory("Con relleno y premium")}
        <div class="footer">
          <span>${escapeHtml(data.brand.instagram)}</span>
          <span>Hechos con carino en Barcelona</span>
        </div>
      </section>

      <section class="page closing">
        <div>
          <div class="section-heading">
            <p>Celebraciones</p>
            <h2>Para regalos, fiestas y momentos que merecen algo especial.</h2>
          </div>
          <p class="lead">Brigadeiros artesanales para aniversarios, bodas, eventos de empresa, encuentros familiares y detalles dulces con sabor brasileno.</p>
          <ol class="steps">
            <li><span>Elige el tamano de la caja o cuenta el numero aproximado de personas.</span></li>
            <li><span>Selecciona tus sabores favoritos segun el maximo de la caja.</span></li>
            <li><span>Escribe para confirmar fecha, entrega y disponibilidad.</span></li>
          </ol>
        </div>
        <aside class="closing-card">
          <img class="logo" src="./assets/brigadeiro-logo.png" alt="${escapeHtml(data.brand.name)}" />
          <h2 style="margin-top:18px;color:var(--primary);font-size:30px;">Reserva tu caja</h2>
          <p class="lead">Pedidos por WhatsApp o en la web. Para eventos, Ju prepara una propuesta segun fecha, cantidad y estilo de celebracion.</p>
          <p><strong>${escapeHtml(data.brand.instagram)}</strong><br />${escapeHtml(data.brand.website)}</p>
          <p class="small-print">${escapeHtml(data.source.note)}</p>
        </aside>
        <div class="footer">
          <span>${escapeHtml(data.brand.name)}</span>
          <span>Un pedacito de Brasil en Barcelona</span>
        </div>
      </section>
    </main>
  </body>
</html>`;

await mkdir(dirname(htmlPath), { recursive: true });
await writeFile(htmlPath, html, "utf8");

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true
  });
} finally {
  await browser.close();
}

console.log(`HTML: ${htmlPath}`);
console.log(`PDF: ${pdfPath}`);
