import { useState } from "react";
import {
  Film,
  Popcorn,
  Tv,
  Image,
  DollarSign,
  Target,
  FileText,
  MessageSquare,
  BarChart3,
  Cpu,
  Zap,
  Check
} from "../components/Icons";
import "./Dashboard.css";

const statistics = [
  { icon: Film, value: "1,000,590", label: "Indexed Feature Films", color: "crimson" },
  { icon: Popcorn, value: "136,391", label: "Anime & OVA Series", color: "pink" },
  { icon: Tv, value: "45,213", label: "Television & Web Shows", color: "emerald" },
  { icon: Image, value: "49,990", label: "Visual Poster Vectors", color: "amber" }
];

const telemetryEngines = [
  {
    icon: Film,
    title: "Movie FAISS Engine",
    group: "vector",
    metric: "384-Dim MMAP",
    status: "Active",
    detail: "IndexFlatIP cosine retrieval across 1,000,590 movie profiles with memory-mapped CSV row store.",
    color: "crimson"
  },
  {
    icon: Popcorn,
    title: "Anime Vector Store",
    group: "vector",
    metric: "384-Dim MMAP",
    status: "Active",
    detail: "Shared FastEmbed BGE-small-en-v1.5 pipeline with franchise & theme separation.",
    color: "pink"
  },
  {
    icon: Tv,
    title: "Web Series Matcher",
    group: "vector",
    metric: "384-Dim MMAP",
    status: "Active",
    detail: "Episodic plot embedding search tuned for multi-season story pacing.",
    color: "emerald"
  },
  {
    icon: Image,
    title: "MobileNetV2 Poster Vision",
    group: "vector",
    metric: "1280-Dim Hybrid",
    status: "Active",
    detail: "Visual feature extraction fused with 40% semantic metadata re-ranking.",
    color: "amber"
  },
  {
    icon: MessageSquare,
    title: "Bi-LSTM Sentiment NLP",
    group: "neural",
    metric: "Keras Sequence",
    status: "Active",
    detail: "200-token padded review classifier evaluating positive vs. negative audience sentiment.",
    color: "plum"
  },
  {
    icon: DollarSign,
    title: "Box Office Revenue DNN",
    group: "neural",
    metric: "12-Feature Scaler",
    status: "Active",
    detail: "Log-scaled deep regression predicting international theatrical gross.",
    color: "emerald"
  },
  {
    icon: Target,
    title: "Success Classifier",
    group: "neural",
    metric: "3-Class Softmax",
    status: "Active",
    detail: "Classifies film economics into Hit, Average, or Flop outcomes.",
    color: "amber"
  },
  {
    icon: FileText,
    title: "Groq Synopsis & RAG",
    group: "neural",
    metric: "Cloud LLM API",
    status: "Active",
    detail: "Low-latency summarization & conversational movie synthesis powered by Groq.",
    color: "crimson"
  }
];

const filterTabs = [
  { id: "all", label: "All Pipelines (8)" },
  { id: "vector", label: "FAISS Vector Engines (4)" },
  { id: "neural", label: "Neural & LLM Models (4)" }
];

function Dashboard() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleEngines = telemetryEngines.filter(
    (item) => activeFilter === "all" || item.group === activeFilter
  );

  return (
    <div className="dashboard-page-v2">
      <main className="dashboard-container-v2">
        <section className="dashboard-hero-v2">
          <div className="dashboard-badge-v2">
            <BarChart3 size={14} />
            <span>SYSTEM TELEMETRY & MODEL MONITOR</span>
          </div>
          <h1>
            CinemaMind <span className="dash-gradient-text">Engine Telemetry</span>
          </h1>
          <p>
            Inspect live corpus capacity, FAISS memory-mapped vector indices, and deep neural model health across the platform.
          </p>
        </section>

        <section className="dashboard-stats-grid">
          {statistics.map((stat, idx) => {
            const StatIcon = stat.icon;
            return (
              <div key={idx} className={`stat-card-v2 ${stat.color}`}>
                <div className="stat-icon-wrap">
                  <StatIcon size={24} />
                </div>
                <div className="stat-content">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            );
          })}
        </section>

        <section className="dashboard-section-block">
          <div className="telemetry-toolbar">
            <div>
              <span className="section-eyebrow">ARCHITECTURE INVENTORY</span>
              <h2>Active Model Pipelines</h2>
            </div>

            <div className="telemetry-filter-bar">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`telemetry-filter-btn ${activeFilter === tab.id ? "active" : ""}`}
                  onClick={() => setActiveFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="telemetry-grid">
            {visibleEngines.map((engine) => {
              const EngineIcon = engine.icon;
              return (
                <div key={engine.title} className={`telemetry-card ${engine.color}`}>
                  <div className="telemetry-card-top">
                    <div className="engine-icon-box">
                      <EngineIcon size={20} />
                    </div>
                    <span className="engine-badge">{engine.metric}</span>
                  </div>

                  <h3>{engine.title}</h3>
                  <p>{engine.detail}</p>

                  <div className="telemetry-status-row">
                    <span className="telemetry-active-pill">
                      <Check size={12} />
                      <span>{engine.status}</span>
                    </span>
                    <span className="telemetry-mode-note">
                      <Zap size={12} />
                      <span>Ready</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="system-health-banner">
          <div className="health-left">
            <span className="status-live-dot" />
            <div>
              <strong>Runtime Memory Architecture: Optimized</strong>
              <span>Shared FastEmbed ONNX • Memory-mapped FAISS indices • On-disk byte-offset CSV lookup</span>
            </div>
          </div>
          <div className="health-spec-pill">
            <Cpu size={15} />
            <span>8 / 8 Pipelines Online</span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
