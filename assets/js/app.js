(function () {
  const data = window.CYBER_PORTFOLIO;
  const root = document.getElementById("appRoot");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalBadge = document.getElementById("modalBadge");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  let termHistory = [
    { type: "cmd", text: "whoami" },
    { type: "ok", text: "lymax1337 (Kael-santoli) — Cybersecurity & DFIR Practitioner" },
    { type: "cmd", text: "cat focus.txt" },
    { type: "out", text: "Red Team Foundations · Blue Team / Sherlocks · Linux & Python Tooling" },
  ];
  let labFilter = "all";
  let labQuery = "";

  function getRoute() {
    const h = window.location.hash.replace(/^#/, "") || "/";
    return ["/", "/labs", "/projects", "/roadmap", "/content"].includes(h) ? h : "/";
  }

  function setActiveNav(route) {
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.route === route));
    mainNav.classList.remove("open");
  }

  function openModal(badge, title, bodyHtml) {
    modalBadge.textContent = badge;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));

  function runTerminalCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    termHistory.push({ type: "cmd", text: raw.trim() });
    if (cmd === "clear") {
      termHistory = [];
    } else if (cmd === "help") {
      termHistory.push({ type: "gold", text: "Comandos: whoami | skills | labs | projects | roadmap | socials | clear" });
    } else if (cmd === "whoami") {
      termHistory.push({ type: "ok", text: "lymax1337 · Kael-santoli | Cisco Intro to Cyber | Kali WSL + HTB" });
    } else if (cmd === "skills") {
      termHistory.push({ type: "out", text: data.arsenal.join(" · ") });
    } else if (cmd === "labs") {
      termHistory.push({ type: "gold", text: "Resueltos: Archetype (Starting Point), Brutus (DFIR), CincoDeTiburon (PCAP/XOR)" });
    } else if (cmd === "projects") {
      termHistory.push({ type: "out", text: "Wireshark SuperLab · Kali HTB Launcher · writype-HTB · Tor Lab · AutoSub Studio" });
    } else if (cmd === "roadmap") {
      termHistory.push({ type: "gold", text: "Objetivo: Junior Pentester / SOC Tier 1 · +20 Writeups · Tooling en Python" });
    } else if (cmd === "socials") {
      termHistory.push({ type: "ok", text: "GitHub: github.com/Kael-santoli | YouTube: Kali Linux desde Cero" });
    } else {
      termHistory.push({ type: "out", text: `zsh: command not found: ${cmd}. Prueba 'help'.` });
    }
    renderTerminalLines();
  }

  function renderTerminalLines() {
    const box = document.getElementById("termOutput");
    if (!box) return;
    box.innerHTML = termHistory
      .map((item) => {
        if (item.type === "cmd") {
          return `<div class="term-line"><span class="term-prompt">lymax@eclipse</span>:<span class="term-path">~/ciber</span>$ ${escapeHtml(item.text)}</div>`;
        }
        const cls = item.type === "ok" ? "term-ok" : item.type === "gold" ? "term-gold" : "term-out";
        return `<div class="term-line ${cls}">${escapeHtml(item.text)}</div>`;
      })
      .join("");
    box.scrollTop = box.scrollHeight;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderLabCard(lab) {
    const catCls = lab.category === "blue" ? "blue" : "";
    const catLabel = lab.category === "blue" ? "BLUE TEAM / DFIR" : "RED TEAM / PENTEST";
    return `
      <article class="card">
        <div class="card-media">
          <img src="${lab.image}" alt="${escapeHtml(lab.name)}" loading="lazy" />
          <span class="card-tag ${catCls}">${catLabel}</span>
        </div>
        <div class="card-body">
          <div class="eyebrow">${escapeHtml(lab.platform)} · ${escapeHtml(lab.os)}</div>
          <h3 class="card-title">${escapeHtml(lab.name)}</h3>
          <p class="card-text">${escapeHtml(lab.summary)}</p>
          <div class="tag-list">${lab.tags.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}</div>
          <div class="card-actions">
            <button class="btn-outline-sm" data-lab-open="${lab.id}">Ver Metodología</button>
            <a href="${lab.repoPath}" target="_blank" rel="noopener" class="nav-link" style="padding:6px 10px;">GitHub &rarr;</a>
          </div>
        </div>
      </article>`;
  }

  function renderProjectCard(proj) {
    return `
      <article class="card">
        <div class="card-media">
          <img src="${proj.image}" alt="${escapeHtml(proj.name)}" loading="lazy" />
          <span class="card-tag gold">${escapeHtml(proj.badge)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(proj.name)}</h3>
          <p class="card-text">${escapeHtml(proj.summary)}</p>
          <div class="tag-list">${proj.stack.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}</div>
          <div class="card-actions">
            <button class="btn-outline-sm" data-proj-open="${proj.id}">Ver Arquitectura &amp; Código</button>
          </div>
        </div>
      </article>`;
  }

  function renderHome() {
    return `
      <section class="hero">
        <div class="hero-bg" aria-hidden="true"></div>
        <div class="container hero-grid">
          <div>
            <div class="status-pill"><span class="status-dot"></span> KALI WSL2 · HACK THE BOX · DFIR &amp; PENTESTING</div>
            <h1>Del <span class="accent">Eclipse</span> a la <span class="gold">Terminal</span>: Ciberseguridad sin filtros.</h1>
            <p class="hero-desc">${escapeHtml(data.profile.bio)}</p>
            <div class="hero-actions">
              <a href="#/labs" class="btn-primary">Explorar Labs HTB</a>
              <a href="#/projects" class="btn-secondary">Ver Mini Proyectos</a>
              <a href="#/roadmap" class="btn-outline-sm" style="padding:12px 18px;font-size:0.95rem;">Hoja de Ruta</a>
            </div>
            <div class="hero-metrics">
              <div class="metric-box"><div class="metric-val">3 Labs</div><div class="metric-lbl">HTB Machine &amp; Sherlocks</div></div>
              <div class="metric-box"><div class="metric-val">5 Tools</div><div class="metric-lbl">Mini Proyectos Propios</div></div>
              <div class="metric-box"><div class="metric-val">Cisco</div><div class="metric-lbl">Intro to Cybersecurity</div></div>
            </div>
          </div>

          <div class="terminal-card">
            <div class="terminal-head">
              <div class="term-dots"><span class="r"></span><span class="y"></span><span class="g"></span></div>
              <span class="term-title">lymax@DESKTOP-78617TL — zsh</span>
            </div>
            <div class="terminal-emblem">
              <img src="assets/img/brand-ly1337.png" alt="Ly 1337" />
              <div class="emblem-meta">
                <strong>OPERADOR: lymax1337</strong>
                <span>Entorno: Kali Linux · OpenVPN HTB · Python 3</span>
              </div>
            </div>
            <div class="term-body" id="termOutput"></div>
            <form class="term-input-row" id="termForm">
              <span class="term-prompt">$</span>
              <input type="text" id="termInput" placeholder="escribe un comando (help, skills, labs, roadmap)..." autocomplete="off" />
            </form>
            <div class="term-chips">
              <button type="button" class="term-chip" data-cmd="whoami">whoami</button>
              <button type="button" class="term-chip" data-cmd="skills">skills</button>
              <button type="button" class="term-chip" data-cmd="labs">labs</button>
              <button type="button" class="term-chip" data-cmd="projects">projects</button>
              <button type="button" class="term-chip" data-cmd="roadmap">roadmap</button>
              <button type="button" class="term-chip" data-cmd="clear">clear</button>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="cert-panel">
            <img src="assets/img/cisco-cyber.png" alt="Cisco Introduction to Cybersecurity" />
            <div>
              <div class="eyebrow">ACREDITACIÓN Y STACK TÉCNICO</div>
              <h2 class="section-title" style="margin-bottom:8px;">Cisco Networking Academy · Introduction to Cybersecurity</h2>
              <p class="section-sub" style="margin-bottom:14px;">Base formal en seguridad de redes, amenazas, hardening de sistemas y principios de defensa y análisis forense, aplicada directamente en laboratorios prácticos.</p>
              <div class="tag-list" style="margin-bottom:0;">
                ${data.arsenal.map((s) => `<span class="pill">${escapeHtml(s)}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:10px;">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">EVIDENCIA PRÁCTICA</div>
              <h2 class="section-title">Últimos Laboratorios HTB</h2>
            </div>
            <a href="#/labs" class="btn-outline-sm">Ver todos los labs &rarr;</a>
          </div>
          <div class="grid-3">${data.labs.map(renderLabCard).join("")}</div>
        </div>
      </section>

      <section class="section" style="padding-top:10px;">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">HERRAMIENTAS Y AUTOMATIZACIÓN</div>
              <h2 class="section-title">Mini Proyectos Construidos</h2>
            </div>
            <a href="#/projects" class="btn-outline-sm">Ver todos los proyectos &rarr;</a>
          </div>
          <div class="grid-3">${data.projects.slice(0, 3).map(renderProjectCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderLabsPage() {
    const filtered = data.labs.filter((l) => {
      const okCat = labFilter === "all" || l.category === labFilter;
      const q = labQuery.trim().toLowerCase();
      const okQ = !q || l.name.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q) || l.tags.some((t) => t.toLowerCase().includes(q));
      return okCat && okQ;
    });

    return `
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">HACK THE BOX · RED TEAM &amp; DFIR</div>
              <h2 class="section-title">Laboratorios Resueltos</h2>
              <p class="section-sub">Cada laboratorio documenta el vector técnico, los scripts de apoyo y las medidas reales de remediación, sin publicar flags ni material restringido.</p>
            </div>
            <a href="${data.profile.writeupsRepo}" target="_blank" rel="noopener" class="btn-outline-sm">Ir a writype-HTB &rarr;</a>
          </div>

          <div class="filter-bar">
            <div class="filter-pills">
              <button class="filter-btn ${labFilter === "all" ? "active" : ""}" data-filter="all">Todos (${data.labs.length})</button>
              <button class="filter-btn ${labFilter === "red" ? "active" : ""}" data-filter="red">Red Team / Machines</button>
              <button class="filter-btn ${labFilter === "blue" ? "active" : ""}" data-filter="blue">Blue Team / Sherlocks</button>
            </div>
            <input type="search" id="labSearch" class="search-input" placeholder="Filtrar por herramienta o tag..." value="${escapeHtml(labQuery)}" />
          </div>

          <div class="grid-3">
            ${filtered.length ? filtered.map(renderLabCard).join("") : `<p class="section-sub">No hay laboratorios que coincidan con "${escapeHtml(labQuery)}".</p>`}
          </div>
        </div>
      </section>
    `;
  }

  function renderProjectsPage() {
    return `
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">TOOLING LOCAL &amp; LABORATORIOS PROPIOS</div>
              <h2 class="section-title">Mini Proyectos de Ciberseguridad y Automatización</h2>
              <p class="section-sub">Scripts, entornos y automatizaciones reales construidas entre Kali Linux WSL y Windows para acelerar el análisis de red, forense y divulgación técnica.</p>
            </div>
          </div>
          <div class="grid-3">${data.projects.map(renderProjectCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderRoadmapPage() {
    return `
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">VISIÓN DE CARRERA · SOLO CIBERSEGURIDAD</div>
              <h2 class="section-title">Hacia dónde apuntamos</h2>
              <p class="section-sub">Evolución técnica estructurada desde fundamentos de terminal y redes hasta operación profesional en Pentesting y Análisis SOC / DFIR.</p>
            </div>
          </div>
          <div class="timeline">
            ${data.roadmap.map((p) => `
              <div class="phase-card ${p.type}">
                <div class="phase-head">
                  <h3>${escapeHtml(p.phase)}</h3>
                  <span class="phase-status">${escapeHtml(p.status)}</span>
                </div>
                <ul class="phase-list">${p.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderContentPage() {
    return `
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">DIVULGACIÓN TÉCNICA &amp; CANALES</div>
              <h2 class="section-title">Contenido, Repositorios y Contacto</h2>
              <p class="section-sub">Documentación abierta en GitHub y clases prácticas paso a paso para dominar la terminal de Kali Linux sin rodeos.</p>
            </div>
          </div>

          <div class="grid-2">
            <article class="card">
              <div class="card-media">
                <img src="assets/img/hero-eclipse-cyber.png" alt="YouTube Kali Linux" />
                <span class="card-tag">YOUTUBE · SERIE KALI DESDE CERO</span>
              </div>
              <div class="card-body">
                <h3 class="card-title">Comandos Básicos de Kali Linux desde Cero</h3>
                <p class="card-text">Primer video publicado (11:58): usuarios y permisos (<code>whoami</code>, <code>sudo su</code>), navegación (<code>pwd</code>, <code>ls -l</code>, <code>cd</code>), comodines, edición (<code>nano</code>, <code>cat</code>, <code>cp</code>) y pruebas ICMP con redirección (<code>ping -c</code>).</p>
                <div class="card-actions">
                  <a href="${data.profile.youtubeVideo}" target="_blank" rel="noopener" class="btn-primary">Ver Video en YouTube</a>
                </div>
              </div>
            </article>

            <article class="card">
              <div class="card-media">
                <img src="assets/img/brand-ly1337.png" alt="GitHub Kael-santoli" />
                <span class="card-tag gold">GITHUB · KAEL-SANTOLI</span>
              </div>
              <div class="card-body">
                <h3 class="card-title">Repositorios y Writeups Técnicos</h3>
                <p class="card-text">Código fuente, scripts de análisis forense en Python (<code>utmp.py</code>, <code>xor.py</code>, <code>parse_procs.py</code>), plantillas de documentación HTB y este mismo portafolio.</p>
                <div class="tag-list">
                  <span class="pill">GitHub: Kael-santoli</span>
                  <span class="pill">Alias: lymax1337</span>
                </div>
                <div class="card-actions">
                  <a href="${data.profile.githubUrl}" target="_blank" rel="noopener" class="btn-primary">Perfil GitHub</a>
                  <a href="${data.profile.writeupsRepo}" target="_blank" rel="noopener" class="btn-secondary">Repo writype-HTB</a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  function bindDynamicEvents(route) {
    if (route === "/") {
      renderTerminalLines();
      const form = document.getElementById("termForm");
      const inp = document.getElementById("termInput");
      if (form && inp) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          runTerminalCmd(inp.value);
          inp.value = "";
        });
      }
      document.querySelectorAll(".term-chip").forEach((btn) => {
        btn.addEventListener("click", () => runTerminalCmd(btn.dataset.cmd));
      });
    }

    if (route === "/labs") {
      document.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          labFilter = btn.dataset.filter;
          render();
        });
      });
      const srch = document.getElementById("labSearch");
      if (srch) {
        srch.addEventListener("input", (e) => {
          labQuery = e.target.value;
          render();
          const el = document.getElementById("labSearch");
          if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
        });
      }
    }

    document.querySelectorAll("[data-lab-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lab = data.labs.find((x) => x.id === btn.dataset.labOpen);
        if (!lab) return;
        const html = `
          <p>${escapeHtml(lab.details.objective)}</p>
          <h4>// METODOLOGÍA EJECUTADA</h4>
          <ul class="phase-list">${lab.details.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          <h4>// COMANDOS CLAVE</h4>
          <div class="code-box">${escapeHtml(lab.details.snippet)}</div>
          <h4>// REMEDIACIÓN RECOMENDADA</h4>
          <p>${escapeHtml(lab.details.mitigation)}</p>
          <div style="margin-top:6px;"><a href="${lab.repoPath}" target="_blank" rel="noopener" class="btn-primary">Abrir carpeta en GitHub</a></div>
        `;
        openModal(`${lab.platform} · ${lab.os}`, lab.name, html);
      });
    });

    document.querySelectorAll("[data-proj-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = data.projects.find((x) => x.id === btn.dataset.projOpen);
        if (!proj) return;
        const html = `
          <p>${escapeHtml(proj.architecture)}</p>
          <h4>// STACK</h4>
          <div class="tag-list">${proj.stack.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}</div>
          <h4>// FRAGMENTO / USO REAL</h4>
          <div class="code-box">${escapeHtml(proj.code)}</div>
        `;
        openModal(proj.badge, proj.name, html);
      });
    });
  }

  function render() {
    const route = getRoute();
    setActiveNav(route);
    if (route === "/labs") root.innerHTML = renderLabsPage();
    else if (route === "/projects") root.innerHTML = renderProjectsPage();
    else if (route === "/roadmap") root.innerHTML = renderRoadmapPage();
    else if (route === "/content") root.innerHTML = renderContentPage();
    else root.innerHTML = renderHome();
    bindDynamicEvents(route);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", render);
  render();
})();
