import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Film,
  Popcorn,
  Tv,
  Image,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Star,
  Target,
  Zap,
  Check,
  Compass,
  Layers
} from "../components/Icons";

const trendingShowcase = [
  {
    title: "Interstellar",
    genre: "Sci-Fi • Adventure",
    year: "2014",
    rating: "8.7",
    tag: "Mind-Bending",
    desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80",
    route: "/movie-ai",
    prompt: "Title: Interstellar\nGenre: Science Fiction, Drama\nOverview: A group of astronauts travel through a wormhole to find a new home for humanity."
  },
  {
    title: "Attack on Titan",
    genre: "Action • Dark Fantasy",
    year: "2013-2023",
    rating: "9.1",
    tag: "Epic Anime",
    desc: "Humanity fights for survival behind colossal walls guarding them from gigantic man-eating humanoids.",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
    route: "/anime-ai",
    prompt: "Title: Attack on Titan\nGenre: Action, Dark Fantasy\nOverview: Humanity fights for survival against giant creatures threatening existence."
  },
  {
    title: "Dark",
    genre: "Mystery • Sci-Fi",
    year: "2017-2020",
    rating: "8.7",
    tag: "Masterpiece",
    desc: "A family saga with a supernatural twist, set in a German town where two children disappear mysteriously.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    route: "/webseries-ai",
    prompt: "Title: Dark\nGenre: Mystery, Sci-Fi, Drama\nOverview: A family discovers a mysterious connection between different generations across time."
  },
  {
    title: "Blade Runner 2049",
    genre: "Cyberpunk • Mystery",
    year: "2017",
    rating: "8.0",
    tag: "Visual Feast",
    desc: "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard.",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
    route: "/movie-ai",
    prompt: "Title: Blade Runner 2049\nGenre: Science Fiction, Mystery\nOverview: A blade runner unearths a secret that could plunge what remains of society into chaos."
  }
];

const architectureSteps = [
  {
    step: "01",
    icon: Film,
    title: "Natural Language Input",
    desc: "Describe what you loved: \"A quiet psychological thriller about an isolated research station.\""
  },
  {
    step: "02",
    icon: Sparkles,
    title: "Vector Embedding Space",
    desc: "Our neural model projects your query into 384-dimensional semantic space, capturing subtext and mood."
  },
  {
    step: "03",
    icon: Target,
    title: "Curated Precision",
    desc: "Receive ranked suggestions complete with posters, synopses, and relevance tailored to your taste."
  }
];

export function Home() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [activeStep, setActiveStep] = useState(1);

  const handleLaunchPrompt = (item) => {
    navigate(item.route, { state: { prefill: item.prompt } });
  };

  return (
    <main className="home-v2">
      <div className="home-glow glow-primary" />
      <div className="home-glow glow-cyan" />
      <div className="home-glow glow-center" />

      <section className="hero-v2">
        <div className="hero-v2-container">
          <div className="hero-v2-left">
            <div className="hero-pill-badge">
              <Sparkles size={14} className="badge-sparkle" />
              <span>Semantic Entertainment Engine</span>
              <span className="badge-live">v2.5</span>
            </div>

            <h1 className="hero-v2-title">
              Discover Cinema <br />
              <span className="hero-gradient-text">Through Deep AI</span>
            </h1>

            <p className="hero-v2-description">
              Move beyond rigid genre tags. CinemaMind analyzes story semantics, emotional tone, and visual composition across 1M+ films, anime, and series.
            </p>

            <div className="hero-cta-group">
              <Link to="/movie-ai" className="btn-hero-primary">
                <Film size={18} />
                <span>Start Discovery</span>
                <ArrowRight size={18} />
              </Link>

              <a href="#how-it-works" className="btn-hero-secondary">
                <Compass size={18} />
                <span>How It Works</span>
              </a>
            </div>

            <div className="hero-trust-bar">
              <div className="trust-item">
                <Check size={14} className="trust-check" />
                <span>1M+ Indexed Works</span>
              </div>
              <div className="trust-item">
                <Check size={14} className="trust-check" />
                <span>384-Dim Embeddings</span>
              </div>
              <div className="trust-item">
                <Check size={14} className="trust-check" />
                <span>Zero Spoilers</span>
              </div>
            </div>
          </div>

          <div className="hero-v2-right">
            <div className="hero-card-display">
              <div className="interactive-spotlight-card">
                <div className="spotlight-header">
                  <div className="spotlight-badge">
                    <Sparkles size={13} />
                    <span>AI CURATED SPOTLIGHT</span>
                  </div>
                  <div className="spotlight-rating">
                    <Star size={14} fill="#fbbf24" className="star-gold" />
                    <span>{trendingShowcase[activeTab].rating}</span>
                  </div>
                </div>

                <div className="spotlight-image-container" key={`img-${activeTab}`}>
                  <img
                    src={trendingShowcase[activeTab].image}
                    alt={trendingShowcase[activeTab].title}
                    className="spotlight-img"
                  />
                  <div className="spotlight-img-overlay" />
                  <span className="spotlight-tag">{trendingShowcase[activeTab].tag}</span>
                </div>

                <div className="spotlight-body" key={`body-${activeTab}`}>
                  <div className="spotlight-meta">
                    <span className="spotlight-year">{trendingShowcase[activeTab].year}</span>
                    <span className="meta-dot">•</span>
                    <span className="spotlight-genre">{trendingShowcase[activeTab].genre}</span>
                  </div>
                  <h3 className="spotlight-title">{trendingShowcase[activeTab].title}</h3>
                  <p className="spotlight-desc">{trendingShowcase[activeTab].desc}</p>

                  <div className="spotlight-actions">
                    <button
                      type="button"
                      className="spotlight-run-btn"
                      onClick={() => handleLaunchPrompt(trendingShowcase[activeTab])}
                    >
                      <Zap size={14} />
                      <span>Find Similar With AI</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="spotlight-tab-bar">
                  {trendingShowcase.map((item, idx) => (
                    <button
                      key={item.title}
                      type="button"
                      className={`spotlight-tab-btn ${activeTab === idx ? "active" : ""}`}
                      onClick={() => setActiveTab(idx)}
                    >
                      <span>{item.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="floating-metric-card metric-left">
                <div className="metric-icon-box">
                  <Target size={18} />
                </div>
                <div>
                  <strong>99.4% Match</strong>
                  <span>Semantic vector precision</span>
                </div>
              </div>

              <div className="floating-metric-card metric-right">
                <div className="metric-icon-box cyan-box">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <strong>FAISS Engine</strong>
                  <span>Memory-mapped retrieval</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="stats-strip-container">
          <div className="stat-strip-box">
            <div className="stat-strip-num">1,000,590</div>
            <div className="stat-strip-label">Movies & Story Profiles</div>
          </div>
          <div className="stat-strip-divider" />
          <div className="stat-strip-box">
            <div className="stat-strip-num">136,391</div>
            <div className="stat-strip-label">Anime & Manga Works</div>
          </div>
          <div className="stat-strip-divider" />
          <div className="stat-strip-box">
            <div className="stat-strip-num">49,990</div>
            <div className="stat-strip-label">Poster Vision Vectors</div>
          </div>
          <div className="stat-strip-divider" />
          <div className="stat-strip-box">
            <div className="stat-strip-num">45,213</div>
            <div className="stat-strip-label">Web Series Catalog</div>
          </div>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="section-head text-center">
          <div className="eyebrow-pill">
            <Layers size={13} />
            <span>DISCOVERY WORLDS</span>
          </div>
          <h2>Four Dedicated Discovery Engines</h2>
          <p>Jump straight into Movies, Anime, Web Series, or Poster Vision. Access predictive NLP & financial models anytime via AI Studio in the top bar.</p>
        </div>

        <div className="capabilities-grid">
          <div className="cap-card" onClick={() => navigate("/movie-ai")}>
            <div className="cap-icon-box violet">
              <Film size={24} />
            </div>
            <h3>Movie Semantic Discovery</h3>
            <p>Input your favorite storyline, themes, or twists. Uncover films sharing matching narrative DNA.</p>
            <div className="cap-link">
              <span>Open Movie AI</span>
              <ArrowRight size={15} />
            </div>
          </div>

          <div className="cap-card" onClick={() => navigate("/anime-ai")}>
            <div className="cap-icon-box cyan">
              <Popcorn size={24} />
            </div>
            <h3>Anime & Manga Intelligence</h3>
            <p>Discover gems across shonen, seinen, psychological thrillers, and supernatural worlds.</p>
            <div className="cap-link">
              <span>Open Anime AI</span>
              <ArrowRight size={15} />
            </div>
          </div>

          <div className="cap-card" onClick={() => navigate("/webseries-ai")}>
            <div className="cap-icon-box emerald">
              <Tv size={24} />
            </div>
            <h3>Web Series Recommender</h3>
            <p>Find gripping multi-season television shows tailored to your pacing and mystery taste.</p>
            <div className="cap-link">
              <span>Open Series AI</span>
              <ArrowRight size={15} />
            </div>
          </div>

          <div className="cap-card" onClick={() => navigate("/poster-ai")}>
            <div className="cap-icon-box pink">
              <Image size={24} />
            </div>
            <h3>Poster Vision Search</h3>
            <p>Upload any movie poster or artwork. MobileNetV2 maps aesthetic composition to matching films.</p>
            <div className="cap-link">
              <span>Open Poster Vision</span>
              <ArrowRight size={15} />
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works-v2" id="how-it-works">
        <div className="section-head text-center">
          <div className="eyebrow-pill">
            <Compass size={13} />
            <span>THE ARCHITECTURE</span>
          </div>
          <h2>How CinemaMind Understands Your Taste</h2>
          <p>Tap any stage below to inspect how neural search processes your request.</p>
        </div>

        <div className="workflow-grid">
          {architectureSteps.map((item, idx) => {
            const StepIcon = item.icon;
            return (
              <div key={item.step} style={{ display: "contents" }}>
                <div
                  className={`workflow-step ${activeStep === idx ? "active-step" : ""}`}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveStep(idx);
                  }}
                >
                  <div className="step-badge">{item.step}</div>
                  <div className="step-icon-wrap">
                    <StepIcon size={26} />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
                {idx < architectureSteps.length - 1 && (
                  <div className="workflow-arrow-wrap">
                    <ArrowRight size={22} className="workflow-connector" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
