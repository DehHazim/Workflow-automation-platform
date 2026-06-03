const icons = {
  activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
  workflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="6" height="6" rx="1"/><rect x="15" y="4" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M9 7h6M12 10v5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19.07 4.93A10 10 0 1 0 22 12"/><path d="M13 12a1 1 0 1 1-1-1"/><path d="M13.41 10.59 19 5"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 0 1-15.5 6.25"/><path d="M3 12A9 9 0 0 1 18.5 5.75"/><path d="M18 3v4h4"/><path d="M6 21v-4H2"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M6 8h12v4a6 6 0 0 1-12 0V8z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-3"/><path d="M9 9h1M9 13h1M9 17h1M16 13h1M16 17h1"/></svg>',
  route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M12 19h4.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H12"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>'
};

const workflows = [
  {
    name: "Aprovacao de compras",
    status: "Ativo",
    description: "Valida requisicoes, consulta budget no ERP, envia aprovacao por email e registra decisao no PostgreSQL.",
    meta: ["n8n", "Python", "REST API", "Email"]
  },
  {
    name: "Onboarding de clientes",
    status: "Ativo",
    description: "Cria conta, configura permissoes, notifica squads internos e agenda revisao de sucesso do cliente.",
    meta: ["Azure", "CRM", "PostgreSQL"]
  },
  {
    name: "Processamento financeiro",
    status: "Monitorado",
    description: "Concilia dados, normaliza arquivos recebidos, aciona excecoes e publica relatorio executivo.",
    meta: ["Python", "Storage", "BI"]
  }
];

const clients = [
  {
    name: "Atlas Manufacturing",
    sector: "Industria",
    status: "Expansao",
    score: 98,
    flows: 24,
    integrations: 7,
    workload: "82%",
    focus: "Aprovacoes de compras, integracao ERP e notificacoes executivas.",
    tags: ["ERP", "Compras", "SLA"]
  },
  {
    name: "Nexa Health Group",
    sector: "Saude",
    status: "Ativo",
    score: 95,
    flows: 18,
    integrations: 5,
    workload: "69%",
    focus: "Triagem de solicitacoes, processamento seguro de dados e alertas operacionais.",
    tags: ["Compliance", "Email", "Azure"]
  },
  {
    name: "VoltBank Services",
    sector: "Financeiro",
    status: "Critico",
    score: 99,
    flows: 31,
    integrations: 9,
    workload: "91%",
    focus: "Conciliacao financeira, aprovacao multi-etapa e relatorios de auditoria.",
    tags: ["PostgreSQL", "Auditoria", "APIs"]
  },
  {
    name: "Aurum Logistics",
    sector: "Logistica",
    status: "Ativo",
    score: 93,
    flows: 16,
    integrations: 6,
    workload: "64%",
    focus: "Roteirizacao, atualizacoes de pedido e processamento de ocorrencias.",
    tags: ["Operacoes", "REST", "n8n"]
  },
  {
    name: "Lumina Retail Co.",
    sector: "Varejo",
    status: "Piloto",
    score: 88,
    flows: 9,
    integrations: 4,
    workload: "47%",
    focus: "Cadastro de fornecedores, validacao fiscal e acompanhamento de SLA.",
    tags: ["Fornecedores", "Fiscal", "CRM"]
  }
];

const events = [
  ["08:42", "Aprovacao de compras finalizada para Atlas Manufacturing."],
  ["09:16", "Servico Python publicou lote financeiro no PostgreSQL."],
  ["10:03", "Webhook de onboarding recebeu nova conta corporativa."],
  ["10:39", "Relatorio executivo enviado para diretoria de operacoes."]
];

let selectedClient = clients[0];

function injectIcons() {
  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icons[element.dataset.icon] || "";
  });
}

function setRoute(route) {
  const target = route || "overview";
  document.querySelectorAll(".route").forEach((section) => {
    section.classList.toggle("active", section.id === target);
  });
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.route === target);
  });
}

function renderWorkflows() {
  const board = document.querySelector("#workflowBoard");
  board.innerHTML = workflows.map((workflow) => `
    <article class="workflow-card">
      <div class="workflow-top">
        <h3>${workflow.name}</h3>
        <span class="status">${workflow.status}</span>
      </div>
      <p>${workflow.description}</p>
      <div class="workflow-meta">
        ${workflow.meta.map((item) => `<span>${item}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderClients(filter = "") {
  const term = filter.trim().toLowerCase();
  const visibleClients = clients.filter((client) => {
    return [client.name, client.sector, client.status, client.tags.join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });

  const list = document.querySelector("#clientList");
  list.innerHTML = visibleClients.map((client) => `
    <button class="client-row ${client.name === selectedClient.name ? "active" : ""}" type="button" data-client="${client.name}">
      <span class="client-main">
        <span class="client-avatar">${client.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
        <span>
          <strong>${client.name}</strong>
          <p>${client.sector} - ${client.status}</p>
        </span>
      </span>
      <span class="client-score">
        <strong>${client.score}</strong>
        <small>health score</small>
      </span>
    </button>
  `).join("");

  document.querySelectorAll("[data-client]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedClient = clients.find((client) => client.name === button.dataset.client);
      renderClients(document.querySelector("#clientSearch").value);
      renderClientProfile();
    });
  });

  if (!visibleClients.includes(selectedClient) && visibleClients.length) {
    selectedClient = visibleClients[0];
    renderClients(filter);
    renderClientProfile();
  }
}

function renderClientProfile() {
  const profile = document.querySelector("#clientProfile");
  profile.innerHTML = `
    <div class="profile-banner" aria-hidden="true"></div>
    <p class="eyebrow">${selectedClient.sector}</p>
    <h3>${selectedClient.name}</h3>
    <p>${selectedClient.focus}</p>
    <div class="profile-kpis">
      <span><strong>${selectedClient.flows}</strong> workflows</span>
      <span><strong>${selectedClient.integrations}</strong> integracoes</span>
      <span><strong>${selectedClient.workload}</strong> carga automatizada</span>
      <span><strong>${selectedClient.score}</strong> health score</span>
    </div>
    <div class="tag-row">
      ${selectedClient.tags.map((tag) => `<span>${tag}</span>`).join("")}
    </div>
  `;
}

function renderEvents() {
  document.querySelector("#eventFeed").innerHTML = events.map(([time, text]) => `
    <li>
      <strong>${time}</strong>
      <p>${text}</p>
    </li>
  `).join("");
}

function bindEvents() {
  window.addEventListener("hashchange", () => setRoute(location.hash.slice(1)));
  document.querySelector("#clientSearch").addEventListener("input", (event) => {
    renderClients(event.target.value);
  });
  document.querySelector("#syncButton").addEventListener("click", () => {
    const button = document.querySelector("#syncButton");
    button.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      { duration: 650, easing: "ease-out" }
    );
  });
}

injectIcons();
renderWorkflows();
renderClients();
renderClientProfile();
renderEvents();
bindEvents();
setRoute(location.hash.slice(1));
