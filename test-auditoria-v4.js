const { JSDOM } = require("jsdom");
const fs = require("fs");
const html = fs.readFileSync("./index.html", "utf8");
const dom = new JSDOM(html, { runScripts: "outside-only", url: "https://example.org/" });
const { window } = dom;
window.Element.prototype.scrollIntoView = function () {};
const real = console.log;
window.console = { log(){}, info(){}, warn(){}, table(){}, error(){} };
window.eval(fs.readFileSync("./app.js", "utf8") + "\n;window.__P=PRODUCTS;window.__sortSizes=sortSizes;");
window.document.dispatchEvent(new window.Event("DOMContentLoaded"));
console.log = real;

const $ = s => window.document.querySelector(s);
const $$ = s => Array.from(window.document.querySelectorAll(s));
const cards = () => $$("#productsGrid .product-card:not(.skeleton-card)");
const prods = () => cards().map(c => P.find(p => p.id === Number(c.dataset.id)));
const click = el => el.dispatchEvent(new window.window.MouseEvent("click", { bubbles: true, cancelable: true }));
const wait = (ms = 400) => new Promise(r => setTimeout(r, ms));
const P = window.__P;
let fail = 0;
const ok = (n, c, x = "") => { console.log((c ? "  ✔ " : "  ✘ ") + n + (c ? "" : "  → " + x)); if (!c) fail++; };
const chip = (sel, attr, val) => $$(sel).find(b => b.dataset[attr] === val);

(async () => {
  console.log("\n1) FILTRADO: TALLAS (coincidencia exacta de Array)");
  window.applyDepartment("hombre"); await wait();
  for (const talla of ["M", "L", "42", "40R"]) {
    const c = chip("#sizeChipsWrap .size-chip-filter", "size", talla);
    if (!c) { ok("existe chip " + talla, false); continue; }
    window.resetAllFilters(); await wait();
    click(chip("#sizeChipsWrap .size-chip-filter", "size", talla)); await wait();
    const malas = prods().filter(p => !p.sizes.includes(talla));
    const esperadas = P.filter(p => p.departments[0] === "hombre" && p.sizes.includes(talla)).length;
    ok(`Talla "${talla}" → SOLO piezas con esa talla (${cards().length}/${esperadas})`,
      malas.length === 0 && cards().length === esperadas, malas.map(p => p.id).join(","));
  }

  console.log("\n2) FILTRADO: PRECIO (String del slider → Number)");
  for (const limite of [170, 60, 490]) {
    window.resetAllFilters(); await wait();
    const r = $("#priceRange");
    r.value = String(limite);
    r.dispatchEvent(new window.Event("input", { bubbles: true }));
    await wait();
    const caras = prods().filter(p => Number(p.price) > limite);
    const esperadas = P.filter(p => p.departments[0] === "hombre" && Number(p.price) <= limite).length;
    ok(`Límite $${limite} → nada por encima (${cards().length}/${esperadas})`,
      caras.length === 0 && cards().length === esperadas,
      caras.map(p => p.id + ":$" + p.price).join(","));
  }
  ok("State.maxPrice es Number, no String", typeof window.State.maxPrice === "number");
  window.State.maxPrice = "170";
  ok("Un maxPrice String se compara igual de bien",
    window.getFilteredPool(true).every(p => Number(p.price) <= 170));
  window.State.maxPrice = 490;

  console.log("\n3) FILTRADO: CATEGORÍA Y COLOR");
  window.resetAllFilters(); await wait();
  click(chip("#subcatPillsWrap .subcat-pill", "subcat", "calzado")); await wait();
  ok("Categoría 'calzado' → solo calzado",
    prods().length > 0 && prods().every(p => p.subcategory === "calzado"));
  window.resetAllFilters(); await wait();
  const dot = $$("#colorChipsWrap .color-dot-filter")[2];
  const cname = dot.dataset.color;
  click(dot); await wait();
  ok(`Color "${cname}" → solo piezas con ese color`,
    prods().length > 0 && prods().every(p => p.colors.some(c => c.name === cname)));

  console.log("\n4) FACETAS EN CASCADA (la causa real del fallo)");
  window.resetAllFilters(); await wait();
  click(chip("#subcatPillsWrap .subcat-pill", "subcat", "calzado")); await wait();
  const ofrecidas = $$("#sizeChipsWrap .size-chip-filter").map(b => b.dataset.size);
  const reales = [...new Set(prods().flatMap(p => p.sizes))];
  ok("Las tallas ofrecidas son EXACTAMENTE las que existen en calzado",
    ofrecidas.length === reales.length && ofrecidas.every(s => reales.includes(s)),
    "ofrece: " + ofrecidas.join(",") + " | reales: " + reales.join(","));
  ok("Ya no se ofrecen tallas de ropa dentro de calzado",
    !ofrecidas.some(s => ["S", "M", "L", "XL"].includes(s)));
  ok("Ya no se ofrecen medidas de accesorios (ml, cm, mm)",
    !ofrecidas.some(s => /ml|cm|mm|Bifold/i.test(s)));
  let cero = 0;
  for (const s of ofrecidas) {
    window.resetAllFilters(); await wait(160);
    click(chip("#subcatPillsWrap .subcat-pill", "subcat", "calzado")); await wait(160);
    click(chip("#sizeChipsWrap .size-chip-filter", "size", s)); await wait(160);
    if (cards().length === 0) cero++;
  }
  ok("NINGUNA combinación categoría+talla del panel da 0 resultados", cero === 0, cero + " combinaciones vacías");
  window.resetAllFilters(); await wait();
  click(chip("#subcatPillsWrap .subcat-pill", "subcat", "calzado")); await wait();
  ok("Las demás categorías siguen accesibles (no se autoexcluye el panel)",
    $$("#subcatPillsWrap .subcat-pill").length > 2, String($$("#subcatPillsWrap .subcat-pill").length));
  const sz = $$("#sizeChipsWrap .size-chip-filter")[0].dataset.size;
  click(chip("#sizeChipsWrap .size-chip-filter", "size", sz)); await wait();
  ok("La talla elegida sigue visible para poder deseleccionarla",
    !!chip("#sizeChipsWrap .size-chip-filter", "size", sz));
  click(chip("#sizeChipsWrap .size-chip-filter", "size", sz)); await wait();
  ok("Deseleccionar la talla restaura los resultados", prods().every(p => p.subcategory === "calzado") && cards().length === 2);

  console.log("\n5) COMBINACIÓN DE LOS CUATRO FILTROS A LA VEZ");
  window.applyDepartment("mujer"); await wait();
  click(chip("#subcatPillsWrap .subcat-pill", "subcat", "vestidos")); await wait();
  const t = $$("#sizeChipsWrap .size-chip-filter")[0].dataset.size;
  click(chip("#sizeChipsWrap .size-chip-filter", "size", t)); await wait();
  const rr = $("#priceRange"); rr.value = "300"; rr.dispatchEvent(new window.Event("input", { bubbles: true })); await wait();
  const res = prods();
  ok("Categoría+talla+precio se aplican como AND estricto",
    res.every(p => p.subcategory === "vestidos" && p.sizes.includes(t) && Number(p.price) <= 300 && p.departments[0] === "mujer"),
    res.map(p => p.id).join(","));
  const esperado = P.filter(p => p.departments[0] === "mujer" && p.subcategory === "vestidos" && p.sizes.includes(t) && p.price <= 300).length;
  ok("El recuento coincide con el cálculo manual (" + res.length + "/" + esperado + ")", res.length === esperado);

  console.log("\n6) ESCAPE AUTOMÁTICO DE BÚSQUEDA");
  window.applyDepartment("infantil"); await wait();
  const inp = $("#searchInput");
  inp.value = "reloj"; inp.dispatchEvent(new window.Event("input", { bubbles: true }));
  await wait(600);
  ok("Buscar 'reloj' en Infantil YA devuelve resultados", cards().length > 0, String(cards().length));
  ok("El alcance pasó a global automáticamente", window.State.searchScope === "global");
  ok("Marcado como ampliación automática", window.State.scopeAutoEscalated === true);
  ok("#globalScopeNotice visible", $("#globalScopeNotice").style.display === "flex");
  ok("El aviso explica la ampliación", /ampliamos la búsqueda/i.test($("#globalScopeMessage").textContent));
  ok("El aviso lleva la clase is-auto", $("#globalScopeNotice").classList.contains("is-auto"));
  ok("Todos los resultados son relojes", prods().every(p => p.subcategory === "relojes"));
  ok("El botón de alcance lo refleja", /Ampliado a/i.test($("#searchScopeToggle").textContent));

  inp.value = "pelele"; inp.dispatchEvent(new window.Event("input", { bubbles: true }));
  await wait(600);
  ok("Al buscar algo que SÍ existe en Infantil, vuelve al departamento",
    window.State.searchScope === "department" && window.State.scopeAutoEscalated === false,
    window.State.searchScope);
  ok("Y el aviso se oculta", $("#globalScopeNotice").style.display === "none");
  ok("Los resultados son solo infantiles", prods().every(p => p.departments[0] === "infantil"));

  inp.value = ""; inp.dispatchEvent(new window.Event("input", { bubbles: true }));
  await wait(600);
  ok("Al borrar la búsqueda el alcance queda en departamento", window.State.searchScope === "department");

  inp.value = "xyzqwerty"; inp.dispatchEvent(new window.Event("input", { bubbles: true }));
  await wait(600);
  ok("Si no hay resultados en NINGÚN sitio, se muestra el estado vacío",
    cards().length === 0 && $("#emptyCatalog").style.display === "block");
  ok("Y no se amplía el alcance inútilmente", window.State.scopeAutoEscalated === false);

  window.resetAllFilters(); await wait();
  click($("#searchScopeToggle"));
  ok("La elección MANUAL de alcance global se respeta",
    window.State.searchScope === "global" && window.State.scopeAutoEscalated === false);

  console.log("\n7) ASSETS: DUPLICADOS Y ENLACE ROTO");
  const sid = u => (String(u).match(/photo-[\w-]+/) || ["?"])[0];
  const pares = [[105, 115, "Pantalón Sartorial vs Gurkha"], [111, 120, "Collar Figaró vs Pulsera"],
                 [207, 218, "Collar Medalla vs Pulsera Rígida"], [103, 113, "Camisa Resort vs Popelín"]];
  pares.forEach(([a, b, label]) => {
    const pa = P.find(p => p.id === a), pb = P.find(p => p.id === b);
    ok(`${label} (${a}/${b}) ya NO comparten foto`, sid(pa.image) !== sid(pb.image),
      sid(pa.image));
  });
  ok("El collar 207 tiene una foto nueva (el 404 sustituido)",
    sid(P.find(p => p.id === 207).image) === "photo-1611591437281-460bfbe1220a",
    sid(P.find(p => p.id === 207).image));
  const todas = P.map(p => sid(p.image));
  const dups = todas.filter((v, i) => todas.indexOf(v) !== i);
  ok("CERO fotos principales repetidas en las 56 piezas", dups.length === 0, dups.join(","));
  const RX = /^https:\/\/images\.unsplash\.com\/photo-[0-9a-zA-Z_-]+\?q=80&w=\d+&auto=format&fit=crop$/;
  ok("Todas las URLs mantienen la estructura limpia", P.every(p => RX.test(p.image)));
  ok("Ninguna apunta a Unsplash+ (de pago)", !P.some(p => /plus\.unsplash/.test(p.image)));

  console.log("\n8) SIN REGRESIONES");
  window.applyDepartment("hombre"); await wait();
  ok("Aislamiento departamental intacto", prods().every(p => p.departments[0] === "hombre"));
  const a = window.auditCatalog(false);
  ok("Auditoría: cero cruces entre departamentos", a.crucesDeDepartamento.length === 0);
  ok("Auditoría: cero fotos repetidas en todo el catálogo", a.fotosRepetidas.length === 0, a.fotosRepetidas.join(" | "));
  ok("Auditoría: infantil sigue con foto única", a.infantilUnico === true);
  ok("Auditoría: cero URLs sin normalizar", (a.urlsNoNormalizadas || []).length === 0);
  ok("Ordenación natural de tallas", JSON.stringify(window.__sortSizes(["100 ml", "42", "M", "S", "XL", "30"]))
    === JSON.stringify(["S", "M", "XL", "30", "42", "100 ml"]),
    JSON.stringify(window.__sortSizes(["100 ml", "42", "M", "S", "XL", "30"])));
  ok("Sin onclick en línea", !html.includes("onclick="));
  ok("Sin IDs duplicados", (() => { const i = $$("[id]").map(e => e.id); return new Set(i).size === i.length; })());
  window.applyDepartment("mujer"); await wait();
  click($("[data-quickview]"));
  ok("La ficha rápida sigue abriendo", $("#quickViewModal").classList.contains("active"));
  click($("#modalAddToCartBtn"));
  ok("La bolsa sigue funcionando", window.State.cart.length === 1);

  console.log("\n" + (fail === 0 ? "✅ TODAS LAS PRUEBAS PASAN" : "❌ " + fail + " fallo(s)"));
  process.exit(fail ? 1 : 0);
})();
