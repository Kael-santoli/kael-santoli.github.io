(function () {
  const D = window.CYBER_NOTES;
  const mainCol = document.getElementById("mainCol");
  const rightRail = document.getElementById("rightRail");
  const sideNavLinks = Array.from(document.querySelectorAll(".side-link"));
  const sidebar = document.getElementById("sidebar");
  const mobileBtn = document.getElementById("mobileMenuBtn");

  let filterCat = "all";
  let searchQ = "";

  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    if (raw.startsWith("/labs/")) {
      const id = raw.slice("/labs/".length);
      const lab = D.labs.find((x) => x.id === id);
      if (lab) return { name: "lab-detail", lab };
    }
    if (["/", "/labs", "/certs", "/projects", "/roadmap", "/content"].includes(raw)) {
      return { name: raw };
    }
    return { name: "/" };
  }

  function setNav(routeName) {
    const target = routeName === "lab-detail" ? "/labs" : routeName;
    sideNavLinks.forEach((a) => a.classList.toggle("active", a.dataset.route === target));
    sidebar.classList.remove("open");
  }

  function renderCodeBlock(lang, code) {
    const id = "cb_" + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-block">
        <div class="code-head">
          <span>${esc(lang)}</span>
          <button type="button" class="copy-btn" data-copy-target="${id}">Copiar</button>
        </div>
        <pre id="${id}">${esc(code)}</pre>
      </div>`;
  }

  function renderMachineRow(lab) {
    const isBlue = lab.category === "blue";
    const badgeText = isBlue ? "SHERLOCK · DFIR" : "MACHINE · PENTEST";
    return `
      <article class="machine-row">
        <a href="#/labs/${lab.id}" class="machine-thumb-link" title="Abrir writeup de ${esc(lab.name)}">
          <img src="${lab.image}" alt="${esc(lab.name)}" loading="lazy" />
          <span class="machine-thumb-badge ${isBlue ? "blue" : ""}">${badgeText}</span>
        </a>
        <div class="machine-info">
          <div>
            <div class="machine-meta">${esc(lab.platform)} · ${esc(lab.os)} · ${esc(lab.date)}</div>
            <a href="#/labs/${lab.id}" class="machine-title-link">${esc(lab.name)}</a>
            <p class="machine-desc">${esc(lab.summary)}</p>
          </div>
          <div class="tag-row">
            ${lab.tags.map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}
            <a href="#/labs/${lab.id}" style="margin-left:auto;font-family:var(--font-mono);font-size:0.78rem;">Leer writeup &rarr;</a>
          </div>
        </div>
      </article>`;
  }

  function renderHome() {
    mainCol.innerHTML = `
      <div class="eclipse-banner">
        <img src="assets/img/hero-eclipse-cyber.png" alt="Berserk Eclipse Cybersecurity" />
        <div class="eclipse-caption">
          <div>
            <h1>${esc(D.profile.fullName)} · ${esc(D.profile.alias)}</h1>
            <p>Ciberseguridad ofensiva, análisis forense DFIR, laboratorios Hack The Box y certificaciones Cisco / Fortinet / Qualys.</p>
          </div>
          <a href="#/certs" style="font-family:var(--font-mono);font-size:0.82rem;">Ver ${D.badges.length + D.otherCerts.length} certificados &rarr;</a>
        </div>
      </div>

      <h2 class="page-h1" style="font-size:1.2rem;margin-bottom:12px;">Insignias Destacadas</h2>
      <div class="cert-grid">
        ${D.badges.slice(0, 4).map((b) => `
          <div class="cert-card">
            <img src="${b.image}" alt="${esc(b.name)}" />
            <div>
              <div class="cert-issuer">${esc(b.issuer)}</div>
              <div class="cert-name">${esc(b.name)}</div>
              <div class="cert-meta">${esc(b.date)} · ID: ${esc(b.certId)}</div>
            </div>
          </div>
        `).join("")}
      </div>

      <h2 class="page-h1" style="font-size:1.2rem;margin-bottom:12px;">Máquinas y Sherlocks HTB (clic en la imagen oficial para abrir)</h2>
      <div class="machine-feed">
        ${D.labs.map(renderMachineRow).join("")}
      </div>
    `;
    renderDefaultRail();
  }

  function renderLabsList() {
    const list = D.labs.filter((l) => {
      const okCat = filterCat === "all" || l.category === filterCat;
      const q = searchQ.trim().toLowerCase();
      const okQ = !q || l.name.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q) || l.tags.some((t) => t.toLowerCase().includes(q));
      return okCat && okQ;
    });

    mainCol.innerHTML = `
      <div class="crumb"><a href="#/">~/inicio</a> / labs</div>
      <h1 class="page-h1">Writeups Hack The Box (${D.labs.length})</h1>
      <p class="page-lead">Imágenes oficiales de Hack The Box. Haz clic en cualquier emblema para abrir la guía técnica completa.</p>

      <div class="filter-bar">
        <div class="filter-pills">
          <button class="f-btn ${filterCat === "all" ? "active" : ""}" data-cat="all">Todos (${D.labs.length})</button>
          <button class="f-btn ${filterCat === "red" ? "active" : ""}" data-cat="red">Red Team / Machines</button>
          <button class="f-btn ${filterCat === "blue" ? "active" : ""}" data-cat="blue">Blue Team / Sherlocks</button>
        </div>
        <input type="search" id="labSearchInput" class="f-search" placeholder="Filtrar tag o herramienta..." value="${esc(searchQ)}" />
      </div>

      <div class="machine-feed">
        ${list.length ? list.map(renderMachineRow).join("") : `<p class="page-lead">Sin resultados para "${esc(searchQ)}".</p>`}
      </div>
    `;

    document.querySelectorAll("[data-cat]").forEach((b) => {
      b.addEventListener("click", () => { filterCat = b.dataset.cat; render(); });
    });
    const inp = document.getElementById("labSearchInput");
    if (inp) {
      inp.addEventListener("input", (e) => {
        searchQ = e.target.value;
        render();
        const f = document.getElementById("labSearchInput");
        if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
      });
    }
    renderDefaultRail();
  }

  function renderCertsPage() {
    mainCol.innerHTML = `
      <div class="crumb"><a href="#/">~/inicio</a> / certs</div>
      <h1 class="page-h1">Insignias Oficiales y Certificaciones</h1>
      <p class="page-lead">Acreditaciones verificadas obtenidas por <strong>${esc(D.profile.fullName)}</strong> en Cisco Networking Academy, Fortinet Training Institute y Qualys.</p>

      <div class="cert-grid">
        ${D.badges.map((b) => `
          <div class="cert-card">
            <img src="${b.image}" alt="${esc(b.name)}" />
            <div>
              <div class="cert-issuer">${esc(b.issuer)}</div>
              <div class="cert-name">${esc(b.name)}</div>
              <div class="cert-meta">${esc(b.date)}</div>
              <div class="cert-meta">ID: ${esc(b.certId)}</div>
              <a href="${b.verifyUrl}" target="_blank" rel="noopener" style="font-family:var(--font-mono);font-size:0.74rem;">Ver insignia / validar &rarr;</a>
            </div>
          </div>
        `).join("")}
      </div>

      <h2 class="page-h1" style="font-size:1.15rem;margin-bottom:10px;">Certificados Adicionales (Qualys &amp; Cisco Foundations)</h2>
      <div class="data-table-wrap" style="margin-top:0;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Certificado</th>
              <th>Entidad</th>
              <th>Fecha / ID</th>
            </tr>
          </thead>
          <tbody>
            ${D.otherCerts.map((c) => `
              <tr>
                <td><strong>${esc(c.name)}</strong></td>
                <td>${esc(c.issuer)}</td>
                <td style="font-family:var(--font-mono);font-size:0.76rem;">${esc(c.date)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
    renderDefaultRail();
  }

  function renderLabDetail(lab) {
    mainCol.innerHTML = `
      <div class="crumb"><a href="#/">~/inicio</a> / <a href="#/labs">labs</a> / ${esc(lab.id)}</div>
      <article class="article-box">
        <div class="article-hero-wrap">
          <img src="${lab.image}" alt="${esc(lab.name)}" class="article-hero-img" />
          <div>
            <div class="machine-meta">${esc(lab.platform)} · ${esc(lab.os)} · ${esc(lab.difficulty)} · ${esc(lab.date)}</div>
            <h1 class="page-h1">${esc(lab.name)}</h1>
            <p class="page-lead" style="margin-bottom:10px;">${esc(lab.summary)}</p>
            <div class="tag-row">
              ${lab.tags.map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}
            </div>
          </div>
        </div>

        ${lab.sections.map((sec) => `
          <section id="sec-${sec.id}">
            <h2>${esc(sec.title)}</h2>
            ${(sec.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
            ${sec.code ? renderCodeBlock(sec.codeLang || "bash", sec.code) : ""}
            ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
            ${sec.code2 ? renderCodeBlock(sec.code2Lang || "text", sec.code2) : ""}
          </section>
        `).join("")}
      </article>
    `;

    rightRail.innerHTML = `
      <div class="rail-card">
        <div class="rail-title">Ficha de Máquina</div>
        <ul class="rail-list">
          <li><strong>Nombre:</strong> ${esc(lab.name)}</li>
          <li><strong>OS / Tipo:</strong> ${esc(lab.os)}</li>
          <li><strong>Nivel:</strong> ${esc(lab.difficulty)}</li>
          <li><strong>Repo:</strong> <a href="${lab.repoUrl}" target="_blank" rel="noopener">Ver en writype-HTB &rarr;</a></li>
        </ul>
      </div>
      <div class="rail-card">
        <div class="rail-title">Índice de Contenido</div>
        <ul class="rail-list">
          ${lab.sections.map((s) => `<li><a href="javascript:void(0)" data-scroll="sec-${s.id}">${esc(s.title)}</a></li>`).join("")}
        </ul>
      </div>
      <div class="rail-card">
        <div class="rail-title">Otras Máquinas</div>
        <ul class="rail-list">
          ${D.labs.filter((x) => x.id !== lab.id).map((x) => `<li><a href="#/labs/${x.id}">${esc(x.name)} (${esc(x.os)})</a></li>`).join("")}
        </ul>
      </div>
    `;

    document.querySelectorAll("[data-scroll]").forEach((el) => {
      el.addEventListener("click", () => {
        const target = document.getElementById(el.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderProjects() {
    mainCol.innerHTML = `
      <div class="crumb"><a href="#/">~/inicio</a> / projects</div>
      <h1 class="page-h1">Mini Proyectos y Tooling Local</h1>
      <p class="page-lead">Herramientas y laboratorios propios construidos en Python, Bash y Batch entre Kali Linux WSL y Windows.</p>

      <div class="proj-grid">
        ${D.projects.map((p) => `
          <article class="proj-card">
            <img src="${p.image}" alt="${esc(p.name)}" class="proj-img" loading="lazy" />
            <div class="proj-body">
              <div class="machine-meta">${esc(p.category)}</div>
              <h3>${esc(p.name)}</h3>
              <p>${esc(p.summary)}</p>
              ${renderCodeBlock("snippet", p.code)}
              <div class="tag-row">
                ${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
                ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener" style="margin-left:auto;font-family:var(--font-mono);font-size:0.75rem;">GitHub &rarr;</a>` : ""}
              </div>
            </div>
          </article>
        `).join("")}
      </div>
    `;
    renderDefaultRail();
  }

  function renderRoadmap() {
    mainCol.innerHTML = `
      <div class="crumb"><a href="#/">~/inicio</a> / roadmap</div>
      <h1 class="page-h1">Hoja de Ruta en Ciberseguridad</h1>
      <p class="page-lead">Progresión técnica enfocada exclusivamente en seguridad ofensiva, análisis forense (DFIR) y operaciones SOC.</p>

      <div class="roadmap-list">
        ${D.roadmap.map((r) => `
          <div class="rm-card ${r.type}">
            <div class="rm-head">
              <h3>${esc(r.phase)}</h3>
              <span class="rm-status">${esc(r.status)}</span>
            </div>
            <ul style="margin-left:18px;color:#cfc8dc;font-size:0.9rem;">
              ${r.items.map((i) => `<li style="margin-bottom:5px;">${esc(i)}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>
    `;
    renderDefaultRail();
  }

  function renderContent() {
    mainCol.innerHTML = `
      <div class="crumb"><a href="#/">~/inicio</a> / content</div>
      <h1 class="page-h1">YouTube, Repositorios y Perfil</h1>
      <p class="page-lead">Contenido práctico de terminal Linux y documentación técnica en GitHub.</p>

      <div class="proj-grid">
        <article class="proj-card">
          <img src="assets/img/hero-eclipse-cyber.png" alt="YouTube Kali Linux" class="proj-img" />
          <div class="proj-body">
            <div class="machine-meta">YOUTUBE · SERIE KALI LINUX</div>
            <h3>Comandos Básicos de Kali Linux desde Cero</h3>
            <p>Clase práctica (11:58): usuarios y permisos (<code>whoami</code>, <code>sudo su</code>), navegación (<code>pwd</code>, <code>ls -l</code>, <code>cd</code>), comodines, edición (<code>nano</code>, <code>cat</code>, <code>cp</code>) y pruebas ICMP (<code>ping -c</code>).</p>
            <a href="${D.profile.youtubeVideo}" target="_blank" rel="noopener" style="font-family:var(--font-mono);font-size:0.82rem;">Ver video en YouTube &rarr;</a>
          </div>
        </article>

        <article class="proj-card">
          <img src="assets/img/brand-ly1337.png" alt="GitHub Kael-santoli" class="proj-img" />
          <div class="proj-body">
            <div class="machine-meta">GITHUB · KAEL-SANTOLI</div>
            <h3>Repositorio writype-HTB</h3>
            <p>Writeups reproducibles de Archetype, Brutus y CincoDeTiburon, scripts forenses en Python (<code>utmp.py</code>, <code>xor.py</code>, <code>parse_procs.py</code>) y plantillas para futuros proyectos.</p>
            <a href="${D.profile.writeupsRepo}" target="_blank" rel="noopener" style="font-family:var(--font-mono);font-size:0.82rem;">Abrir writype-HTB &rarr;</a>
          </div>
        </article>
      </div>
    `;
    renderDefaultRail();
  }

  function renderDefaultRail() {
    const allTags = Array.from(new Set(D.labs.flatMap((l) => l.tags)));
    rightRail.innerHTML = `
      <div class="rail-card">
        <div class="rail-title">Insignias Oficiales (${D.badges.length})</div>
        <div class="rail-badges-mini">
          ${D.badges.slice(0, 6).map((b) => `<a href="#/certs" title="${esc(b.name)}"><img src="${b.image}" alt="${esc(b.name)}" /></a>`).join("")}
        </div>
        <div style="margin-top:8px;"><a href="#/certs" style="font-family:var(--font-mono);font-size:0.75rem;">Ver todas (+${D.otherCerts.length} Qualys/Cisco) &rarr;</a></div>
      </div>

      <div class="rail-card">
        <div class="rail-title">Máquinas HTB (${D.labs.length})</div>
        <ul class="rail-list">
          ${D.labs.map((l) => `<li><a href="#/labs/${l.id}">${esc(l.name)}</a> <span style="color:var(--text-muted);font-size:0.75rem;">(${esc(l.os)})</span></li>`).join("")}
        </ul>
      </div>

      <div class="rail-card">
        <div class="rail-title">Etiquetas Técnicas</div>
        <div class="tag-row">
          ${allTags.map((t) => `<a href="#/labs" class="tag" data-quick-tag="${esc(t)}">#${esc(t)}</a>`).join("")}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-quick-tag]").forEach((el) => {
      el.addEventListener("click", () => {
        filterCat = "all";
        searchQ = el.dataset.quickTag;
      });
    });
  }

  function bindCopyButtons() {
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pre = document.getElementById(btn.dataset.copyTarget);
        if (!pre) return;
        navigator.clipboard.writeText(pre.textContent || "").then(() => {
          btn.textContent = "Copiado";
          setTimeout(() => { btn.textContent = "Copiar"; }, 1400);
        });
      });
    });
  }

  function render() {
    const r = parseRoute();
    setNav(r.name);
    if (r.name === "lab-detail") renderLabDetail(r.lab);
    else if (r.name === "/labs") renderLabsList();
    else if (r.name === "/certs") renderCertsPage();
    else if (r.name === "/projects") renderProjects();
    else if (r.name === "/roadmap") renderRoadmap();
    else if (r.name === "/content") renderContent();
    else renderHome();
    bindCopyButtons();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", render);
  render();
})();
