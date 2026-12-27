const BLUEPRINTS = {
  growth: {
    title: 'Hierarchical Multi-Agent Growth & Performance Diagnostics',
    summary:
      '9-agent orchestrated analytical pipeline built on Google ADK and deployed to Vertex AI Reasoning Engine. A root coordinator sequences cohort benchmarking, 5 parallel external market-signal sub-agents, causal root-cause synthesis, and automated executive Google Docs publishing.',
    impact: 'Google ADK · 8 Sub-Agents · 40–50% Faster Reporting',
    nodes: [
      {
        step: '01 · Orchestration',
        title: 'Chief Coordinator Agent',
        detail: 'Manages global stage state, sequences sub-agents, and enforces typed Pydantic I/O boundaries.'
      },
      {
        step: '02 · Cohort Benchmarking',
        title: 'Sheet & Geo Reader Agent',
        detail: 'Ingests multi-cohort performance sheets via OAuth2, joins geo-coordinates, and ranks top/bottom cohorts.'
      },
      {
        step: '03 · Parallel Fan-Out',
        title: '5 External Signal Agents',
        detail: 'Concurrent ThreadPool queries across Weather Archives, Places Reviews, BLS/FRED Macro, Local & Industry News.'
      },
      {
        step: '04 · Causal Synthesis',
        title: 'Diagnostic Insights Agent',
        detail: 'Separates external macro/weather headwinds from internal operational execution gaps via YAML-configured prompts.'
      },
      {
        step: '05 · Auto-Publishing',
        title: 'Google Docs Report Agent',
        detail: 'Generates paginated landscape executive briefings (TL;DRs, cohort tables, macro matrix) straight to Google Drive.'
      }
    ],
    highlights: [
      {
        label: 'Multi-Modal Telemetry',
        text: 'Correlates structured cohort KPIs against historical weather anomalies, geo-biased sentiment, and labor data.'
      },
      {
        label: 'Production Reliability',
        text: 'Strongly typed Pydantic schemas across every tool boundary, YAML-externalized prompts, and regex fallbacks.'
      },
      {
        label: 'Executive Turnaround',
        text: 'Delivers ready-to-share Google Docs briefings autonomously, cutting recurring analyst effort by 40–50%.'
      }
    ]
  },
  vendor: {
    title: 'Hybrid Deterministic + LLM Entity-Resolution & Governance Agent',
    summary:
      'Enterprise master-data governance agent on Vertex AI Agent Engine that deduplicates fragmented supplier variants into canonical parent entities with zero-token fast paths, O(N) inverted-index candidate retrieval, and human-in-the-loop Drive staging.',
    impact: 'Inverted Index + LLM · Human-in-the-Loop Governance',
    nodes: [
      {
        step: '01 · Sub-ms Cache',
        title: 'Fast Dictionary Lookup',
        detail: 'In-memory hash index resolves known canonical parents and historical aliases in sub-millisecond time.'
      },
      {
        step: '02 · Morphology & Index',
        title: 'Inverted Token Builder',
        detail: 'Strips legal suffixes (LLC, Inc, GmbH) and builds token inverted indices to avoid O(N²) comparisons.'
      },
      {
        step: '03 · Adaptive Batching',
        title: 'Zero-Token + LLM Resolver',
        detail: 'Maps standalone entities without model quota; slices heavy clusters into 350-record concurrent Gemini batches.'
      },
      {
        step: '04 · Governance Gate',
        title: 'Drive Staging Workbook',
        detail: 'Generates dual-tab Excel review sheets in Google Drive for human governance sign-off before mutation.'
      },
      {
        step: '05 · Two-Way Sync',
        title: 'Master Registry Commit',
        detail: 'Commits approved canonical mappings to the Master Dictionary and supports bidirectional chat lookups.'
      }
    ],
    highlights: [
      {
        label: 'Algorithmic Efficiency',
        text: 'Combines hash caching, regex morphology rules, and inverted-index candidate pooling to minimize token spend.'
      },
      {
        label: 'Stream Fault-Tolerance',
        text: 'Adaptive 350-record sub-chunking prevents Vertex AI stream timeouts and thread-pool starvation on large uploads.'
      },
      {
        label: 'Auditable State Mutation',
        text: 'Enforces human-in-the-loop staging approval before writing back to enterprise master reference data.'
      }
    ]
  },
  ops: {
    title: 'MCP Operational Channel Audit & PostgreSQL Grounded RAG',
    summary:
      'Scheduled headless workflow agents and PostgreSQL RAG assistants built for operational channels—automating resilient MCP thread extraction, taxonomy classification, resolution state auditing, statistical spike detection, and grounded Q&A.',
    impact: 'MCP + Exponential Backoff · 100% Thread Audit',
    nodes: [
      {
        step: '01 · Resilient MCP',
        title: 'Channel & Thread Extractor',
        detail: 'Ingests daily threads and replies via MCP tools with randomized-jitter exponential backoff.'
      },
      {
        step: '02 · Batch Taxonomy',
        title: 'Classifier Sub-Agent',
        detail: 'Maps unstructured operational chatter into config-driven issue taxonomies within bounded chunks.'
      },
      {
        step: '03 · Outcome Audit',
        title: 'Resolution Auditor Agent',
        detail: 'Audits reply chains into Resolved, Unresolved, No-Response, or Non-Actionable states.'
      },
      {
        step: '04 · Anomaly Math',
        title: 'Baseline Spike Detector',
        detail: 'Benchmarks daily category volumes against rolling historical baselines to surface incident spikes.'
      },
      {
        step: '05 · Grounded RAG',
        title: 'PostgreSQL Q&A Store',
        detail: 'Indexes curated historical threads in PostgreSQL for instant, citation-grounded stakeholder self-serve.'
      }
    ],
    highlights: [
      {
        label: 'Protocol-Native Ingestion',
        text: 'Uses Model Context Protocol (MCP) connectors with retry resilience to survive API rate limits.'
      },
      {
        label: 'Closed-Loop Operations',
        text: 'Pairs automated daily Drive CSV/Markdown audit packages with interactive RAG self-service.'
      },
      {
        label: 'Governance & Grounding',
        text: 'Strict context-faithfulness checks and deterministic category schemas prevent hallucinated triage.'
      }
    ]
  },
  mlops: {
    title: 'Cloud-Native GCP ML Pipeline & MLOps Architecture',
    summary:
      'Standardized cloud ML training and batch inference workflow migrating legacy production pipelines onto Google Cloud Platform with automated CI/CD, Airflow orchestration, and Datadog observability.',
    impact: 'Vertex AI · BigQuery · Cloud Composer (Airflow)',
    nodes: [
      {
        step: '01 · Git & CI/CD',
        title: 'PR Merge Automation',
        detail: 'Automated Docker image builds and Kubernetes / DAG deployments triggered on pull-request merge.'
      },
      {
        step: '02 · Orchestration',
        title: 'Cloud Composer (Airflow)',
        detail: 'Schedules end-to-end feature generation, training, evaluation, and batch prediction DAGs.'
      },
      {
        step: '03 · Compute & Data',
        title: 'BigQuery & Dataproc',
        detail: 'Executes scalable SQL and Spark transformations across GCS and BigQuery datasets.'
      },
      {
        step: '04 · Model Lifecycle',
        title: 'Vertex AI & MLOps SDK',
        detail: 'Onboards models into standardized internal MLOps templates and Vertex AI registry.'
      },
      {
        step: '05 · Observability',
        title: 'Datadog Monitoring',
        detail: 'Tracks pipeline SLAs, runtime telemetry, and health alerts across environments.'
      }
    ],
    highlights: [
      {
        label: 'Cloud Target Stack',
        text: 'Vertex AI, BigQuery, Cloud Composer (Airflow), Dataproc Serverless, and Google Cloud Storage.'
      },
      {
        label: 'Reproducibility',
        text: 'Standardized internal MLOps framework eliminates ad-hoc scripts across model pipelines.'
      },
      {
        label: 'Operational Visibility',
        text: 'Integrated Datadog telemetry and PR-driven CI/CD keep deployments auditable and reliable.'
      }
    ]
  }
};

function renderBlueprint(key) {
  const panel = document.getElementById('blueprintPanel');
  const data = BLUEPRINTS[key];
  if (!panel || !data) return;

  const nodesHtml = data.nodes
    .map(
      (n) => `
      <div class="bp-node">
        <span class="bp-node-step">${n.step}</span>
        <div class="bp-node-title">${n.title}</div>
        <p class="bp-node-detail">${n.detail}</p>
      </div>`
    )
    .join('');

  const highlightsHtml = data.highlights
    .map(
      (h) => `
      <div class="bp-highlight-item">
        <strong>${h.label}</strong>
        <span>${h.text}</span>
      </div>`
    )
    .join('');

  panel.innerHTML = `
    <div class="bp-header">
      <div>
        <h3 class="bp-title">${data.title}</h3>
        <p class="bp-summary">${data.summary}</p>
      </div>
      <span class="bp-impact-pill">${data.impact}</span>
    </div>
    <div class="bp-nodes">${nodesHtml}</div>
    <div class="bp-highlights">${highlightsHtml}</div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  // Initial Blueprint render
  renderBlueprint('growth');

  // Blueprint Tabs
  const tabs = document.querySelectorAll('.blueprint-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderBlueprint(tab.dataset.blueprint);
    });
  });

  // Project Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Theme Toggle (persisted)
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy Email Toast
  const toast = document.getElementById('toast');
  let toastTimer = null;
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'bhavya.ss829@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        if (toast) {
          toast.textContent = `Copied ${email} to clipboard!`;
          toast.classList.add('show');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // Dynamic Year
  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
