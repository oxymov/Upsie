const SITE_CONFIG = {
  hfAuthor: "Jeandl",
  hfRepos: {
    v2Q4: "Jeandl/Cathy-AMDEC-12B-v2-Q4_K_M-GGUF",
    v2Fp16: "Jeandl/Cathy-AMDEC-12B-v2",
    v1Q4: "Jeandl/Cathy-AMDEC-12B-v1-Q4_K_M-GGUF",
    v1Fp16: "Jeandl/Cathy-AMDEC-12B-v1"
  },
  hfLinks: {
    q4: "https://huggingface.co/Jeandl/Cathy-AMDEC-12B-v2-Q4_K_M-GGUF",
    fp16: "https://huggingface.co/Jeandl/Cathy-AMDEC-12B-v2",
    "v1-q4": "https://huggingface.co/Jeandl/Cathy-AMDEC-12B-v1-Q4_K_M-GGUF",
    "v1-fp16": "https://huggingface.co/Jeandl/Cathy-AMDEC-12B-v1",
    profile: "https://huggingface.co/Jeandl"
  },
  contactEmail: "contact@upsie.dev"
};

/* Relevé vérifié sur l'API Hugging Face le 15/12/2026 (utilisé avant réponse ou hors-ligne) */
const HF_STATS_FALLBACK = {
  snapshotDate: "15/12/2026",
  v2Q4: { month: 433, total: 433 },
  v2Fp16: { month: 91, total: 91 },
  v1Q4: { month: 1281, total: 1281 },
  v1Fp16: { month: 296, total: 296 },
  v2: { month: 524, total: 524 },
  v1: { month: 1577, total: 1577 },
  allCathy: { month: 2101, total: 2101 }
};

let hfStatsState = { ...HF_STATS_FALLBACK, live: false };
let activeFormat = "q4";

const numberFormatter = new Intl.NumberFormat("fr-FR");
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
   Catégories disponibles : "cathy", "uso", "update", "projet"
   Statuts disponibles    : "new" (NOUVEAU), "live" (DISPONIBLE),
                            "progress" (EN COURS), "soon" (À VENIR)
   ========================================================================== */
const UPDATES_AND_PROJECTS = [
  {
    category: "cathy",
    status: "new",
    statusLabel: "NOUVEAU",
    date: "v2.0 • Déc. 2026",
    title: "Sortie de Cathy-AMDEC-12B-v2",
    description:
      "Nouvelle version basée sur Mistral-Nemo-12B avec un dataset +140 % plus riche : 83/100 sur les tableaux AMDEC exploitables, meilleur calcul IPR et licence Apache 2.0.",
    tag: "Modèle 12B",
    linkLabel: "Installer la v2",
    linkHref: "#guide"
  },
  {
    category: "uso",
    status: "progress",
    statusLabel: "EN PRÉPARATION",
    date: "USO v1 • Bientôt",
    title: "USO v1 — Choix des matériaux",
    description:
      "Préparation d'un nouveau modèle dédié à la sélection des matériaux à partir de bases de données actives, en prenant en compte des milliers de combinaisons et de nombreuses propriétés.",
    tag: "Matériaux",
    linkLabel: "Contribuer",
    linkHref: "#contribuer",
    presetDomain: "Choix des matériaux (USO v1)"
  },
  {
    category: "update",
    status: "progress",
    statusLabel: "EN COURS",
    date: "Cathy v2.x",
    title: "Renforcer l'AMDEC Produit neuf / Process",
    description:
      "Suite au benchmark v2, nous collectons des grilles AMDEC produit neuf et process pour faire progresser ce volet. Vos bases restent strictement privées.",
    tag: "Appel à données",
    linkLabel: "Participer",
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
    linkHref: "#contribuer",
    presetDomain: "Qualité & Résolution de problèmes (8D)"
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
    category: "cathy",
    status: "soon",
    statusLabel: "ARCHIVE",
    date: "v1.0 • Déc. 2026",
    title: "Sortie de Cathy-AMDEC-12B-v1",
    description:
      "Première version Open Weight publiée sur Hugging Face en Q4 GGUF et 16 bits. Elle reste accessible en archive depuis notre profil.",
    tag: "Archive v1",
    linkLabel: "Voir sur Hugging Face",
    linkHref: SITE_CONFIG.hfLinks["v1-q4"]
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
  freinage: {
    prompt: "AMDEC structurée : système de freinage d'urgence d'un véhicule électrique (ISO 26262).",
    entries: [
      {
        name: "Actionneur hydraulique",
        g: 9,
        f: 3,
        d: 4,
        ipr: 108,
        level: "high",
        detail: "Fuite liquide / perte d'étanchéité → Rupture joint torique"
      },
      {
        name: "Électrovanne de régulation",
        g: 9,
        f: 2,
        d: 4,
        ipr: 72,
        level: "mid",
        detail: "Blocage en position ouverte → Contamination fluide / bobine"
      },
      {
        name: "Capteur de pression",
        g: 7,
        f: 2,
        d: 3,
        ipr: 42,
        level: "",
        detail: "Dérive du signal analogique → Vieillissement / décalage"
      }
    ],
    diagnostic: "▲ Diagnostic : 1 risque critique (IPR > 100) • 2 modérés"
  },
  pompe: {
    prompt: "AMDEC moyen : pompe hydraulique haute pression sur presse d'atelier.",
    entries: [
      {
        name: "Joint torique d'étanchéité",
        g: 8,
        f: 4,
        d: 4,
        ipr: 128,
        level: "high",
        detail: "Fuite externe → Usure thermique ou surpression transitoire"
      },
      {
        name: "Clapet de décharge",
        g: 9,
        f: 2,
        d: 4,
        ipr: 72,
        level: "mid",
        detail: "Ouverture bloquée → Grippage ressort / impuretés huile"
      },
      {
        name: "Filtre d'aspiration",
        g: 5,
        f: 4,
        d: 3,
        ipr: 60,
        level: "mid",
        detail: "Colmatage progressif → Espacement excessif des vidanges"
      }
    ],
    diagnostic: "▲ Diagnostic : 1 risque critique • Remplacement joint préventif 2 000 h"
  },
  soudure: {
    prompt: "AMDEC procédé : dérive de position sur poste de soudure robotisé.",
    entries: [
      {
        name: "Gabarit de bridage pièce",
        g: 8,
        f: 3,
        d: 5,
        ipr: 120,
        level: "high",
        detail: "Cordon décalé → Jeu mécanique / non-conformité tardive"
      },
      {
        name: "Buse & fil d'apport",
        g: 6,
        f: 4,
        d: 3,
        ipr: 72,
        level: "mid",
        detail: "Manque de pénétration → Encrassement buse / débit gaz"
      },
      {
        name: "Capteur présence pièce",
        g: 7,
        f: 2,
        d: 3,
        ipr: 42,
        level: "",
        detail: "Faux signal OK → Projections de soudure sur la cellule"
      }
    ],
    diagnostic: "▲ Diagnostic : 1 risque critique • Contrôle 1re pièce + capteur bridage"
  }
};

const FORMAT_SPECS = {
  q4: {
    size: "~7,5 Go",
    vram: "8 à 12 Go VRAM (GPU)",
    ram: "16 Go RAM (Mac / CPU)",
    usage: "Idéal pour PC & Mac courants",
    hfKey: "q4",
    hfLabel: "Voir la v2 Q4 sur Hugging Face\u00A0↗",
    statLabel: "V2 • Q4 GGUF",
    note:
      "Recommandé pour 95 % des utilisateurs : quasi aucune perte de qualité pratique, fluide sur un PC équipé d'une carte graphique récente (ex. RTX 3060 12 Go / 4060 / 4070) ou sur un Mac Apple Silicon 16 Go."
  },
  fp16: {
    size: "~24,5 Go",
    vram: "28 à 32 Go VRAM (GPU)",
    ram: "36 à 48 Go mémoire unifiée",
    usage: "Serveur interne & précision max",
    hfKey: "fp16",
    hfLabel: "Voir la v2 16 bits sur Hugging Face\u00A0↗",
    statLabel: "V2 • 16 bits",
    note:
      "Format pleine précision (BF16 / safetensors, basé sur Mistral-Nemo-12B). Destiné aux stations de travail, serveurs dédiés (ex. GPU 32 Go / 48 Go ou bi-GPU 24 Go) ou Mac Studio 36 Go+ pour le fine-tuning et l'évaluation rigoureuse."
  }
};

function formatCount(value) {
  return numberFormatter.format(Math.max(0, Math.round(Number(value) || 0)));
}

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
  initDomainPresetLinks();
  initContributionForm();
  initFaqAccordion();
  initScrollSpy();
  initHuggingFaceStats();
});

function initLogoFallback() {
  const logoImages = document.querySelectorAll("[data-logo-fallback]");

  function applyFallback(img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = LOGO_FALLBACK_SVG;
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
    const key = el.dataset.hfLink;
    const url = SITE_CONFIG.hfLinks[key];
    if (url) {
      el.setAttribute("href", url);
    }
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
    outputEl.textContent = "";

    data.entries.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "demo-entry";

      const top = document.createElement("div");
      top.className = "demo-entry__top";

      const name = document.createElement("span");
      name.className = "demo-entry__name";
      name.textContent = entry.name;

      const scores = document.createElement("span");
      scores.className = "demo-entry__scores";
      scores.textContent = `G${entry.g} · F${entry.f} · D${entry.d} `;

      const ipr = document.createElement("span");
      ipr.className = "demo-ipr" + (entry.level ? ` demo-ipr--${entry.level}` : "");
      ipr.textContent = `IPR ${entry.ipr}`;
      scores.appendChild(ipr);

      top.appendChild(name);
      top.appendChild(scores);

      const detail = document.createElement("div");
      detail.className = "demo-entry__detail";
      detail.textContent = entry.detail;

      row.appendChild(top);
      row.appendChild(detail);
      outputEl.appendChild(row);
    });

    const diag = document.createElement("div");
    diag.className = "demo-diag";
    diag.textContent = data.diagnostic;
    outputEl.appendChild(diag);

    chips.forEach((chip) => {
      const active = chip.dataset.demo === key;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => renderDemo(chip.dataset.demo));
  });

  if (!outputEl.children.length) {
    renderDemo("freinage");
  }
}

function renderHfStats() {
  const spec = FORMAT_SPECS[activeFormat] || FORMAT_SPECS.q4;
  const fmtStats = activeFormat === "fp16" ? hfStatsState.v2Fp16 : hfStatsState.v2Q4;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("hf-stat-fmt-label", spec.statLabel);
  setText("hf-stat-fmt-total", formatCount(fmtStats.total));
  setText("hf-stat-fmt-month", `${formatCount(fmtStats.month)} sur 30 jours`);

  setText("hf-stat-v2-total", formatCount(hfStatsState.v2.total));
  setText("hf-stat-v2-month", `${formatCount(hfStatsState.v2.month)} sur 30 jours`);

  setText("hf-stat-all-total", formatCount(hfStatsState.allCathy.total));
  setText("hf-stat-all-month", `${formatCount(hfStatsState.allCathy.month)} sur 30 jours`);

  setText("hf-stat-v1-total", formatCount(hfStatsState.v1.total));
  setText("hero-hf-total", formatCount(hfStatsState.allCathy.total));
  setText("hero-hf-v2", formatCount(hfStatsState.v2.total));

  ["hf-live-dot", "hero-live-dot"].forEach((id) => {
    const dot = document.getElementById(id);
    if (dot) dot.classList.toggle("is-live", Boolean(hfStatsState.live));
  });
}

async function initHuggingFaceStats() {
  renderHfStats();

  const statusEl = document.getElementById("hf-stats-status");
  const apiUrl = `https://huggingface.co/api/models?author=${encodeURIComponent(
    SITE_CONFIG.hfAuthor
  )}&expand[]=downloads&expand[]=downloadsAllTime`;

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 6000) : null;

  try {
    const response = await fetch(apiUrl, {
      method: "GET",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { Accept: "application/json" },
      signal: controller ? controller.signal : undefined
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const models = await response.json();
    if (!Array.isArray(models) || !models.length) {
      throw new Error("Empty model list");
    }

    const byId = new Map();
    const allCathy = { month: 0, total: 0 };

    models.forEach((m) => {
      if (!m || typeof m.id !== "string") return;
      const month = typeof m.downloads === "number" ? m.downloads : 0;
      const total = typeof m.downloadsAllTime === "number" ? m.downloadsAllTime : month;
      byId.set(m.id, { month, total });

      if (m.id.startsWith(`${SITE_CONFIG.hfAuthor}/Cathy-AMDEC`)) {
        allCathy.month += month;
        allCathy.total += total;
      }
    });

    const pick = (repoId, fallback) => byId.get(repoId) || fallback;
    const v2Q4 = pick(SITE_CONFIG.hfRepos.v2Q4, HF_STATS_FALLBACK.v2Q4);
    const v2Fp16 = pick(SITE_CONFIG.hfRepos.v2Fp16, HF_STATS_FALLBACK.v2Fp16);
    const v1Q4 = pick(SITE_CONFIG.hfRepos.v1Q4, HF_STATS_FALLBACK.v1Q4);
    const v1Fp16 = pick(SITE_CONFIG.hfRepos.v1Fp16, HF_STATS_FALLBACK.v1Fp16);

    const v2 = { month: v2Q4.month + v2Fp16.month, total: v2Q4.total + v2Fp16.total };
    const v1 = { month: v1Q4.month + v1Fp16.month, total: v1Q4.total + v1Fp16.total };

    hfStatsState = {
      snapshotDate: HF_STATS_FALLBACK.snapshotDate,
      v2Q4,
      v2Fp16,
      v1Q4,
      v1Fp16,
      v2,
      v1,
      allCathy: allCathy.total > 0 ? allCathy : { month: v1.month + v2.month, total: v1.total + v2.total },
      live: true
    };

    renderHfStats();
    if (statusEl) {
      statusEl.textContent = "Synchronisé en direct via Hugging Face (total & 30 j.)";
    }
  } catch {
    if (statusEl) {
      statusEl.textContent = `Dernier relevé Hugging Face du ${HF_STATS_FALLBACK.snapshotDate} (cumulé & 30 j.)`;
    }
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function initFormatSwitcher() {
  const buttons = document.querySelectorAll("[data-format]");
  const elSize = document.getElementById("spec-size");
  const elVram = document.getElementById("spec-vram");
  const elRam = document.getElementById("spec-ram");
  const elUsage = document.getElementById("spec-usage");
  const elNote = document.getElementById("spec-note");
  const elHfLink = document.getElementById("model-hf-link");
  if (!buttons.length || !elSize) return;

  function selectFormat(fmt) {
    const spec = FORMAT_SPECS[fmt];
    if (!spec) return;

    activeFormat = fmt;
    elSize.textContent = spec.size;
    elVram.textContent = spec.vram;
    elRam.textContent = spec.ram;
    elUsage.textContent = spec.usage;
    elNote.textContent = spec.note;

    if (elHfLink && SITE_CONFIG.hfLinks[spec.hfKey]) {
      elHfLink.setAttribute("href", SITE_CONFIG.hfLinks[spec.hfKey]);
      elHfLink.dataset.hfLink = spec.hfKey;
      elHfLink.textContent = spec.hfLabel;
    }

    buttons.forEach((btn) => {
      const active = btn.dataset.format === fmt;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderHfStats();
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
          "Avec 8 Go de VRAM (+ 16 Go de RAM système), Cathy-AMDEC-12B-v2 en Q4 fonctionne bien avec LM Studio ou Ollama en partageant une petite partie avec la RAM.";
      } else if (memory === "16") {
        badge = "Q4 OPTIMAL & FLUIDE";
        headline = "Configuration idéale pour la version Q4.";
        text =
          "Avec 12 à 24 Go de VRAM, Cathy-AMDEC-12B-v2 en Q4 (~7,5 Go) tient entièrement en carte graphique : réponses rapides et confortables, 100 % hors-ligne.";
      } else {
        badge = "Q4 ET 16 BITS COMPATIBLES";
        headline = "Votre machine peut lancer la version 16 bits !";
        text =
          "Avec 32 Go+ de VRAM, vous pouvez charger Cathy-AMDEC-12B-v2 en 16 bits (~24,5 Go) à précision maximale, ou profiter d'une vitesse éclair en Q4.";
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
          "Les puces M1/M2/M3/M4 avec 16 à 24 Go de mémoire unifiée font tourner Cathy-AMDEC-12B-v2 en Q4 sans effort via LM Studio ou Ollama.";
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
          "Avec 16 Go de RAM, Cathy v2 Q4 tourne localement via Ollama ou LM Studio. La génération sera plus lente que sur GPU, mais 100 % fonctionnelle et gratuite.";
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
      machineBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      updateResult();
    });
  });

  memBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      memory = btn.dataset.memory;
      memBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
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
      .map((item) => {
        const isExternal = item.linkHref.startsWith("http");
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        const preset = item.presetDomain
          ? ` data-preset-domain="${item.presetDomain.replace(/"/g, "&quot;")}"`
          : "";
        const arrow = isExternal ? "↗" : "→";
        return `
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
          <a class="update-link" href="${item.linkHref}"${attrs}${preset}>${item.linkLabel} ${arrow}</a>
        </div>
      </article>`;
      })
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

function initDomainPresetLinks() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-preset-domain]");
    if (!trigger) return;
    const select = document.getElementById("contrib-domain");
    if (!select) return;
    const value = trigger.dataset.presetDomain;
    const exists = Array.from(select.options).some((opt) => opt.value === value);
    if (exists) {
      select.value = value;
    }
  });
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
      `Bonjour l'équipe Upsie AI,`,
      ``,
      `Je souhaite contribuer ou proposer une ressource pour l'entraînement :`,
      `- Nom / Organisation : ${name || "Anonyme"}`,
      `- Domaine industriel : ${domain}`,
      `- Détails : ${details || "À préciser"}`,
      ``,
      `Je confirme comprendre que les données transmises serviront uniquement à l'entraînement et ne seront ni publiées ni divulguées.`
    ].join("\n");

    const mailto = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
      `[Contribution Upsie AI] ${domain}`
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
