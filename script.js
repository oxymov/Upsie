const SITE_CONFIG = {
  hfRepoId: "Jeandl/Cathy-AMDEC-12B-v1",
  hfUrl: "https://huggingface.co/Jeandl/Cathy-AMDEC-12B-v1/",
  contactEmail: "contact@upsie.dev"
};

const UPDATES_DEFAULT_LIMIT = 3;

const LOGO_FALLBACK_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22" shape-rendering="crispEdges">
      <rect x="5" y="0" width="12" height="1" fill="#000000"/>
      <rect x="4" y="1" width="1" height="2" fill="#000000"/>
      <rect x="17" y="1" width="1" height="2" fill="#000000"/>
      <rect x="5" y="1" width="12" height="2" fill="#F28482"/>
      <rect x="3" y="3" width="1" height="2" fill="#000000"/>
      <rect x="18" y="3" width="1" height="2" fill="#000000"/>
      <rect x="4" y="3" width="6" height="2" fill="#F28482"/>
      <rect x="10" y="3" width="2" height="6" fill="#FFFFFF"/>
      <rect x="12" y="3" width="6" height="2" fill="#F28482"/>
      <rect x="2" y="5" width="1" height="2" fill="#000000"/>
      <rect x="19" y="5" width="1" height="2" fill="#000000"/>
      <rect x="3" y="5" width="7" height="2" fill="#F28482"/>
      <rect x="12" y="5" width="7" height="2" fill="#F28482"/>
      <rect x="1" y="7" width="9" height="2" fill="#000000"/>
      <rect x="12" y="7" width="9" height="2" fill="#000000"/>
      <rect x="5" y="8" width="1" height="1" fill="#FFFFFF"/>
      <rect x="13" y="8" width="1" height="1" fill="#FFFFFF"/>
      <rect x="0" y="9" width="1" height="7" fill="#000000"/>
      <rect x="1" y="9" width="2" height="7" fill="#1D1E2C"/>
      <rect x="21" y="9" width="1" height="7" fill="#000000"/>
      <rect x="19" y="9" width="2" height="7" fill="#1D1E2C"/>
      <rect x="3" y="9" width="16" height="2" fill="#000000"/>
      <rect x="3" y="11" width="7" height="1" fill="#000000"/>
      <rect x="10" y="11" width="2" height="1" fill="#FFFFFF"/>
      <rect x="12" y="11" width="7" height="1" fill="#000000"/>
      <rect x="3" y="12" width="1" height="3" fill="#000000"/>
      <rect x="18" y="12" width="1" height="3" fill="#000000"/>
      <rect x="4" y="12" width="3" height="1" fill="#F28482"/>
      <rect x="15" y="12" width="3" height="1" fill="#F28482"/>
      <rect x="7" y="12" width="8" height="1" fill="#FFFFFF"/>
      <rect x="4" y="13" width="1" height="2" fill="#F28482"/>
      <rect x="17" y="13" width="1" height="2" fill="#F28482"/>
      <rect x="5" y="13" width="12" height="6" fill="#FFFFFF"/>
      <rect x="9" y="14" width="4" height="2" fill="#000000"/>
      <rect x="3" y="15" width="2" height="1" fill="#000000"/>
      <rect x="17" y="15" width="2" height="1" fill="#000000"/>
      <rect x="1" y="16" width="1" height="2" fill="#000000"/>
      <rect x="2" y="16" width="2" height="2" fill="#1D1E2C"/>
      <rect x="4" y="16" width="1" height="3" fill="#000000"/>
      <rect x="5" y="16" width="1" height="1" fill="#F28482"/>
      <rect x="10" y="16" width="2" height="2" fill="#000000"/>
      <rect x="16" y="16" width="1" height="1" fill="#F28482"/>
      <rect x="17" y="16" width="1" height="3" fill="#000000"/>
      <rect x="18" y="16" width="2" height="2" fill="#1D1E2C"/>
      <rect x="20" y="16" width="1" height="2" fill="#000000"/>
      <rect x="8" y="17" width="1" height="1" fill="#000000"/>
      <rect x="13" y="17" width="1" height="1" fill="#000000"/>
      <rect x="2" y="18" width="3" height="1" fill="#000000"/>
      <rect x="8" y="18" width="2" height="1" fill="#000000"/>
      <rect x="12" y="18" width="2" height="1" fill="#000000"/>
      <rect x="17" y="18" width="3" height="1" fill="#000000"/>
      <rect x="5" y="19" width="2" height="1" fill="#000000"/>
      <rect x="7" y="19" width="1" height="1" fill="#F28482"/>
      <rect x="8" y="19" width="6" height="1" fill="#FFFFFF"/>
      <rect x="14" y="19" width="1" height="1" fill="#F28482"/>
      <rect x="15" y="19" width="2" height="1" fill="#000000"/>
      <rect x="6" y="20" width="3" height="1" fill="#000000"/>
      <rect x="9" y="20" width="4" height="1" fill="#F28482"/>
      <rect x="13" y="20" width="3" height="1" fill="#000000"/>
      <rect x="8" y="21" width="6" height="1" fill="#000000"/>
    </svg>`
  );

/* ==========================================================================
   ACTUALITÉS & AUTRES PROJETS
   Ajoutez simplement un objet dans ce tableau pour publier une mise à jour
   ou présenter un nouveau projet sur la page.
   Catégories disponibles : "cathy", "update", "projet"
   Statuts disponibles    : "live" (DISPONIBLE), "progress" (EN COURS), "soon" (À VENIR)
   ========================================================================== */
const UPDATES_AND_PROJECTS = [
  {
    category: "cathy",
    status: "live",
    statusLabel: "DISPONIBLE",
    date: "v1.0 • Actuel",
    title: "Sortie de Cathy-AMDEC-12B-v1",
    description:
      "Premier modèle Open Weight spécialisé dans l'analyse AMDEC et les données industrielles. Disponible gratuitement sur Hugging Face en formats 16 bits et Q4.",
    tag: "Modèle 12B",
    linkLabel: "Installer le modèle",
    linkHref: "#guide"
  },
  {
    category: "update",
    status: "progress",
    statusLabel: "EN COURS",
    date: "Prochaine étape",
    title: "Enrichissement AMDEC v1.1 — Appel à données",
    description:
      "Collecte collaborative de grilles AMDEC procédé, produit et moyen. Vos bases restent strictement privées et servent uniquement à affiner la prochaine version.",
    tag: "Communauté",
    linkLabel: "Contribuer",
    linkHref: "#contribuer"
  },
  {
    category: "projet",
    status: "soon",
    statusLabel: "À VENIR",
    date: "Feuille de route",
    title: "Cathy-Qualité & Résolution 8D",
    description:
      "Futur modèle dédié aux rapports 8D, analyses causes racines (5 Pourquoi, Ishikawa) et retours d'expérience qualité en usine.",
    tag: "Autre projet",
    linkLabel: "Proposer un besoin",
    linkHref: "#contribuer"
  },
  {
    category: "projet",
    status: "soon",
    statusLabel: "À VENIR",
    date: "Feuille de route",
    title: "Boîte à outils locale AMDEC",
    description:
      "Interface légère et hors-ligne pour importer vos tableaux CSV/Excel et interroger Cathy localement, sans aucune ligne de commande.",
    tag: "Outil gratuit",
    linkLabel: "Suivre l'évolution",
    linkHref: "#contribuer"
  },
  {
    category: "update",
    status: "progress",
    statusLabel: "EN COURS",
    date: "Documentation",
    title: "Guides de déploiement PME & ateliers",
    description:
      "Fiches pratiques pour héberger Cathy sur un poste local ou un serveur interne d'entreprise, 100 % isolé d'Internet.",
    tag: "Ressource",
    linkLabel: "Voir le guide",
    linkHref: "#guide"
  },
  {
    category: "projet",
    status: "soon",
    statusLabel: "EXPLORATION",
    date: "Ouvert aux idées",
    title: "Votre prochain domaine industriel ?",
    description:
      "Maintenance préventive, sécurité procédés (HAZOP), métrologie ou logistique : la feuille de route évolue selon les contributions de chacun.",
    tag: "Collaboratif",
    linkLabel: "Suggérer un domaine",
    linkHref: "#contribuer"
  }
];

const AMDEC_DEMOS = {
  pompe: {
    prompt: "AMDEC rapide : joint d'étanchéité sur pompe hydraulique haute pression.",
    rows: [
      { key: "Mode de défaillance", val: "Fuite externe au niveau du joint torique" },
      { key: "Cause probable", val: "Usure thermique ou surpression transitoire" },
      { key: "Effet système", val: "Chute de pression, arrêt ligne et risque glissade" },
      { key: "Action préventive", val: "Contrôle pression + remplacement préventif 2 000 h" }
    ]
  },
  soudure: {
    prompt: "AMDEC procédé : dérive de position sur poste de soudure robotisé.",
    rows: [
      { key: "Mode de défaillance", val: "Cordon décalé / manque de pénétration" },
      { key: "Cause probable", val: "Jeu mécanique du gabarit de bridage pièce" },
      { key: "Effet client", val: "Non-conformité mécanique détectée tardivement" },
      { key: "Action préventive", val: "Capteur présence bridage + contrôle 1re pièce" }
    ]
  },
  capteur: {
    prompt: "AMDEC moyen : dérive d'un capteur de température sur four industriel.",
    rows: [
      { key: "Mode de défaillance", val: "Mesure sous-estimée de 15 °C en continu" },
      { key: "Cause probable", val: "Encrassement sonde ou dérive d'étalonnage" },
      { key: "Effet produit", val: "Surchauffe du lot et rebut matière" },
      { key: "Action préventive", val: "Double sonde redondante + étalonnage trimestriel" }
    ]
  }
};

const FORMAT_SPECS = {
  q4: {
    size: "~7,5 Go",
    vram: "8 à 12 Go VRAM (GPU)",
    ram: "16 Go RAM (Mac / CPU)",
    usage: "Idéal pour PC & Mac courants",
    note:
      "Recommandé pour 95 % des utilisateurs : quasi aucune perte de qualité pratique, fluide sur un PC équipé d'une carte graphique récente (ex. RTX 3060 12 Go / 4060 / 4070) ou sur un Mac Apple Silicon 16 Go."
  },
  fp16: {
    size: "~24,5 Go",
    vram: "28 à 32 Go VRAM (GPU)",
    ram: "36 à 48 Go mémoire unifiée",
    usage: "Serveur interne & précision max",
    note:
      "Format pleine précision (16 bits). Destiné aux stations de travail, serveurs dédiés (ex. GPU 32 Go / 48 Go ou bi-GPU 24 Go) ou Mac Pro / Studio 36 Go+ pour le fine-tuning et l'évaluation rigoureuse."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initLogoFallback();
  initSiteConfigLinks();
  initMobileNav();
  initHeroDemo();
  initFormatSwitcher();
  initHardwareChecker();
  initGuideTabs();
  initCopyButtons();
  initUpdatesGrid();
  initContributionForm();
  initFaqAccordion();
  initScrollSpy();
});

function initLogoFallback() {
  const logoImages = document.querySelectorAll("[data-logo-fallback]");
  const favicon = document.getElementById("site-favicon");

  function applyFallback(img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = LOGO_FALLBACK_SVG;

    if (favicon && !favicon.dataset.fallbackApplied) {
      favicon.dataset.fallbackApplied = "true";
      favicon.type = "image/svg+xml";
      favicon.href = LOGO_FALLBACK_SVG;
    }
  }

  logoImages.forEach((img) => {
    img.addEventListener("error", () => applyFallback(img));
    if (img.complete && img.naturalWidth === 0) {
      applyFallback(img);
    }
  });
}

function initSiteConfigLinks() {
  document.querySelectorAll("[data-hf-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.hfUrl);
  });
}

function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initHeroDemo() {
  const chips = document.querySelectorAll("[data-demo]");
  const promptEl = document.getElementById("demo-prompt-text");
  const outputEl = document.getElementById("demo-output");
  if (!chips.length || !promptEl || !outputEl) return;

  function renderDemo(key) {
    const data = AMDEC_DEMOS[key];
    if (!data) return;

    promptEl.textContent = data.prompt;
    outputEl.innerHTML = data.rows
      .map(
        (r) =>
          `<div class="demo-output__row"><span class="demo-key">${r.key} :</span> ${r.val}</div>`
      )
      .join("");

    chips.forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.demo === key);
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => renderDemo(chip.dataset.demo));
  });

  if (!outputEl.children.length) {
    renderDemo("pompe");
  }
}

function initFormatSwitcher() {
  const buttons = document.querySelectorAll("[data-format]");
  const elSize = document.getElementById("spec-size");
  const elVram = document.getElementById("spec-vram");
  const elRam = document.getElementById("spec-ram");
  const elUsage = document.getElementById("spec-usage");
  const elNote = document.getElementById("spec-note");
  if (!buttons.length || !elSize) return;

  function selectFormat(fmt) {
    const spec = FORMAT_SPECS[fmt];
    if (!spec) return;

    elSize.textContent = spec.size;
    elVram.textContent = spec.vram;
    elRam.textContent = spec.ram;
    elUsage.textContent = spec.usage;
    elNote.textContent = spec.note;

    buttons.forEach((btn) => {
      const active = btn.dataset.format === fmt;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => selectFormat(btn.dataset.format));
  });

  if (!elNote.textContent.trim()) {
    selectFormat("q4");
  }
}

function initHardwareChecker() {
  const machineBtns = document.querySelectorAll("[data-machine]");
  const memBtns = document.querySelectorAll("[data-memory]");
  const badgeEl = document.getElementById("checker-badge");
  const headlineEl = document.getElementById("checker-headline");
  const textEl = document.getElementById("checker-text");
  if (!machineBtns.length || !memBtns.length) return;

  let machine = "gpu";
  let memory = "16";

  function updateResult() {
    let badge = "FORMAT Q4 RECOMMANDÉ";
    let headline = "";
    let text = "";

    if (machine === "gpu") {
      if (memory === "8") {
        badge = "Q4 POSSIBLE (HYBRIDE)";
        headline = "Ça tourne en Q4 avec 8 Go de VRAM !";
        text =
          "Avec 8 Go de VRAM (+ 16 Go de RAM système), Cathy-AMDEC-12B-v1 en Q4 fonctionne bien avec LM Studio ou Ollama en partageant une petite partie avec la RAM.";
      } else if (memory === "16") {
        badge = "Q4 OPTIMAL & FLUIDE";
        headline = "Configuration idéale pour la version Q4.";
        text =
          "Avec 12 à 16 Go de VRAM, le modèle Q4 (~7,5 Go) tient entièrement en carte graphique : réponses rapides et confortables, 100 % hors-ligne.";
      } else {
        badge = "Q4 ET 16 BITS COMPATIBLES";
        headline = "Votre machine peut lancer la version 16 bits !";
        text =
          "Avec 32 Go+ de VRAM, vous pouvez charger Cathy-AMDEC-12B-v1 en 16 bits (~24,5 Go) à précision maximale, ou profiter d'une vitesse éclair en Q4.";
      }
    } else if (machine === "mac") {
      if (memory === "8") {
        badge = "UN PEU JUSTE (8 GO)";
        headline = "8 Go de mémoire unifiée est limite pour un 12B.";
        text =
          "Le modèle Q4 pèse ~7,5 Go : sur un Mac 8 Go, le système risque de ralentir fortement. Privilégiez un Mac 16 Go+ ou un poste partagé en local.";
      } else if (memory === "16") {
        badge = "Q4 OPTIMAL SUR MAC";
        headline = "Très fluide en Q4 sur Mac Apple Silicon 16 Go+.";
        text =
          "Les puces M1/M2/M3/M4 avec 16 à 24 Go de mémoire unifiée font tourner Cathy-AMDEC-12B-v1 en Q4 sans effort via LM Studio ou Ollama.";
      } else {
        badge = "Q4 & 16 BITS COMPATIBLES";
        headline = "Votre Mac supporte même la version 16 bits !";
        text =
          "Avec 36 Go+ de mémoire unifiée, vous pouvez exécuter le format 16 bits complet (~24,5 Go) ou garder la version Q4 pour une réactivité maximale.";
      }
    } else {
      if (memory === "8") {
        badge = "MÉMOIRE INSUFFISANTE";
        headline = "16 Go de RAM sont recommandés minimum.";
        text =
          "Avec 8 Go de RAM sans carte graphique dédiée, un modèle 12B ne peut pas se charger confortablement. Il faudra au moins 16 Go de RAM.";
      } else if (memory === "16") {
        badge = "Q4 SUR CPU (PLUS LENT)";
        headline = "Possible en Q4 sur processeur (sans carte graphique).";
        text =
          "Avec 16 Go de RAM, Cathy Q4 tourne localement via Ollama ou LM Studio. La génération sera plus lente que sur GPU, mais 100 % fonctionnelle et gratuite.";
      } else {
        badge = "Q4 CONFORTABLE SUR CPU";
        headline = "Bonne marge en Q4 sur CPU (32 Go+ RAM).";
        text =
          "Vous avez largement assez de mémoire pour charger la version Q4 sans ralentir vos autres logiciels. Pour la 16 bits rapide, un GPU reste recommandé.";
      }
    }

    badgeEl.textContent = badge;
    headlineEl.textContent = headline;
    textEl.textContent = text;
  }

  machineBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      machine = btn.dataset.machine;
      machineBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateResult();
    });
  });

  memBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      memory = btn.dataset.memory;
      memBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateResult();
    });
  });

  if (!headlineEl.textContent.trim()) {
    updateResult();
  }
}

function initGuideTabs() {
  const tabs = document.querySelectorAll("[data-guide-tab]");
  const panels = document.querySelectorAll("[data-guide-panel]");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.guideTab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.guidePanel === target);
      });
    });
  });
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      const text = codeEl.innerText.trim();
      const originalText = btn.textContent;

      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copié !";
        btn.classList.add("is-copied");
      } catch {
        const range = document.createRange();
        range.selectNodeContents(codeEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        btn.textContent = "Sélectionné";
      }

      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove("is-copied");
      }, 1800);
    });
  });
}

function initUpdatesGrid() {
  const grid = document.getElementById("updates-grid");
  const moreWrap = document.getElementById("updates-more-wrap");
  const filters = document.querySelectorAll("[data-filter]");
  if (!grid) return;

  let currentFilter = "all";
  let isExpanded = false;

  function bindMoreButton() {
    if (!moreWrap) return;
    const moreBtn = moreWrap.querySelector(".updates-more-btn");
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        isExpanded = !isExpanded;
        render();
      });
    }
  }

  function render() {
    const items =
      currentFilter === "all"
        ? UPDATES_AND_PROJECTS
        : UPDATES_AND_PROJECTS.filter((item) => item.category === currentFilter);

    const hasOverflow = items.length > UPDATES_DEFAULT_LIMIT;
    const visibleItems =
      hasOverflow && !isExpanded ? items.slice(0, UPDATES_DEFAULT_LIMIT) : items;

    grid.innerHTML = visibleItems
      .map(
        (item) => `
      <article class="update-card">
        <div>
          <div class="update-card__meta">
            <span class="status-tag status-tag--${item.status}">${item.statusLabel}</span>
            <span class="update-card__date">${item.date}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
        <div class="update-card__foot">
          <span>${item.tag}</span>
          <a class="update-link" href="${item.linkHref}">${item.linkLabel} →</a>
        </div>
      </article>`
      )
      .join("");

    if (!moreWrap) return;

    if (hasOverflow) {
      const remaining = items.length - UPDATES_DEFAULT_LIMIT;
      const label = isExpanded ? "Voir moins −" : `Voir plus (+${remaining})`;
      moreWrap.innerHTML = `<button type="button" class="updates-more-btn" aria-expanded="${isExpanded}">${label}</button>`;
      bindMoreButton();
    } else {
      moreWrap.innerHTML = "";
    }
  }

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      isExpanded = false;
      filters.forEach((f) => f.classList.toggle("is-active", f === btn));
      render();
    });
  });

  if (grid.children.length > 0) {
    bindMoreButton();
  } else {
    render();
  }
}

function initContributionForm() {
  const form = document.getElementById("contribute-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contrib-name").value.trim();
    const domain = document.getElementById("contrib-domain").value;
    const details = document.getElementById("contrib-details").value.trim();

    const summary = [
      `Bonjour l'équipe Cathy AI,`,
      ``,
      `Je souhaite contribuer ou proposer une ressource pour l'entraînement :`,
      `- Nom / Organisation : ${name || "Anonyme"}`,
      `- Domaine industriel : ${domain}`,
      `- Détails : ${details || "À préciser"}`,
      ``,
      `Je confirme comprendre que les données transmises serviront uniquement à l'entraînement et ne seront ni publiées ni divulguées.`
    ].join("\n");

    const mailto = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
      `[Contribution Cathy AI] ${domain}`
    )}&body=${encodeURIComponent(summary)}`;

    feedback.innerHTML = `
      <strong>Merci pour votre initiative !</strong>
      Aucune donnée n'est envoyée par ce site : votre message est préparé localement.<br>
      <a href="${mailto}" style="color: var(--coral); text-decoration: underline; font-weight: 600;">
        Ouvrir dans votre messagerie (${SITE_CONFIG.contactEmail})
      </a>
      &nbsp;•&nbsp;
      <button type="button" id="copy-summary-btn" style="background:none;border:0;color:#fff;text-decoration:underline;padding:0;font-weight:600;">
        Copier le récapitulatif
      </button>
    `;
    feedback.classList.add("is-visible");

    const copySummaryBtn = document.getElementById("copy-summary-btn");
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(summary);
          copySummaryBtn.textContent = "Récapitulatif copié !";
        } catch {
          copySummaryBtn.textContent = "Copie non supportée";
        }
      });
    }
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}