import { Link } from "react-router-dom";
import { Clapperboard, Sparkles } from "./Icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="brand footer-brand">
              <div className="brand-icon-wrap">
                <Clapperboard size={20} className="brand-svg" />
              </div>
              <div className="brand-text-group">
                <span className="brand-name">
                  Cinema<span className="brand-gradient">Mind</span>
                </span>
                <span className="brand-tag">AI SUITE</span>
              </div>
            </div>
            <p className="footer-bio">
              Intelligent semantic entertainment engine powered by neural embeddings, deep regression networks, and multi-modal visual retrieval.
            </p>
            <div className="footer-ai-badge">
              <Sparkles size={14} />
              <span>Next-Gen Cinema Intelligence</span>
            </div>
          </div>

          <div className="footer-compact-links">
            <a href="#how-it-works" className="footer-pill-link">
              System Architecture
            </a>
            <Link to="/feedback" className="footer-pill-link">
              Community Feedback
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © {new Date().getFullYear()} CinemaMind AI. All Rights Reserved.
          </div>
          <div className="footer-status-pill">
            <span className="pulse-dot" />
            <span>All AI pipelines operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
