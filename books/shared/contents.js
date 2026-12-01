/* Renders the contents grid and stats on a book's cover page (uses window.BOOK from book.js). */
(() => {
  const { PARTS, READY, file, DEF } = window.BOOK || {};
  const toc = document.getElementById("toc");
  if (!PARTS || !toc) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  toc.innerHTML = PARTS.map(p => `
    <div class="toc-part" style="--c1:${p.c1};--c2:${p.c2}"><b>${esc(p.name.split("·")[0])}</b><span>${esc(p.name.split("·")[1] || "")}</span></div>
    <div class="toc-list">${p.ch.map(([n, t, d]) => {
      const ok = READY.has(n);
      return `<a class="toc-item${ok ? "" : " soon"}" style="--c1:${p.c1};--c2:${p.c2}" href="${ok ? file(n) : "#"}"${ok ? "" : ' aria-disabled="true" tabindex="-1"'}>
        <span class="n">${n}</span><span><b>${esc(t)}</b><small>${esc(d)}</small></span><span class="st${ok ? " ok" : ""}">${ok ? "READ" : "SOON"}</span></a>`;
    }).join("")}</div>`).join("");
  const st = document.getElementById("stats");
  if (st && DEF.stats) st.innerHTML = DEF.stats.map(([b, s]) => `<div><b>${b}</b><small>${s}</small></div>`).join("");
})();
