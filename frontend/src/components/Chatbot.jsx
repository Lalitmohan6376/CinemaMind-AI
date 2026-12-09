import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  X,
  Trash2,
  Copy,
  ChevronRight,
  Maximize2,
  Minimize2,
  ThumbsUp,
  Check
} from "./Icons";
import "./Chatbot.css";

const suggestions = [
  "Explain the ending of Interstellar",
  "Top sci-fi movies like Blade Runner",
  "Recommend mind-bending anime",
  "Themes behind Nolan's Inception",
  "What drives box office blockbusters?"
];

const chatModes = [
  { id: "balanced", label: "Balanced", tone: "velvet", hint: "" },
  { id: "lore", label: "Deep Lore", tone: "amber", hint: "Give a deep thematic and cinematic analysis: " },
  { id: "quick", label: "Quick Picks", tone: "emerald", hint: "Keep the response concise with crisp bullet points: " }
];

function getTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeMode, setActiveMode] = useState("balanced");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [likedMessages, setLikedMessages] = useState({});
  const [messages, setMessages] = useState([
    {
      type: "bot",
      time: getTimeLabel(),
      text: "Welcome to CinemaMind Concierge. Switch response modes above or ask about story themes, endings, and curated film picks.",
      points: [
        "Balanced for conversational movie insights",
        "Deep Lore for symbolism & director breakdowns",
        "Quick Picks for rapid spoiler-free suggestions"
      ]
    }
  ]);

  const inputRef = useRef(null);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 200);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text = message) => {
    const userMessage = text.trim();
    if (!userMessage || loading) return;

    const currentMode = chatModes.find((m) => m.id === activeMode) || chatModes[0];
    const queryPayload = currentMode.hint ? `${currentMode.hint}${userMessage}` : userMessage;

    setMessages((prev) => [
      ...prev,
      { type: "user", time: getTimeLabel(), text: userMessage, points: [] }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: queryPayload })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Chat request failed");

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          time: getTimeLabel(),
          text: data.answer || "I couldn't find a detailed answer for that.",
          points: Array.isArray(data.points) ? data.points : []
        }
      ]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          time: getTimeLabel(),
          text: "I couldn't reach the backend server right now. Ensure the CinemaMind API is online at localhost:5000.",
          points: []
        }
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    if (loading) return;
    setLikedMessages({});
    setMessages([
      {
        type: "bot",
        time: getTimeLabel(),
        text: "Conversation refreshed. Ask me about any film, anime series, plot twist, or box-office question.",
        points: []
      }
    ]);
    setMessage("");
  };

  const copyMessage = (txt, pts, idx) => {
    const full = pts?.length ? `${txt}\n\n${pts.map((p) => `- ${p}`).join("\n")}` : txt;
    navigator.clipboard?.writeText(full);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const toggleLike = (idx) => {
    setLikedMessages((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const activeModeObj = chatModes.find((m) => m.id === activeMode) || chatModes[0];

  return (
    <>
      <section
        className={`chatbot-window-v2 ${open ? "is-open" : "is-closed"} ${expanded ? "is-expanded" : ""} mode-${activeModeObj.tone}`}
        aria-label="CinemaMind AI Concierge"
        aria-hidden={!open}
      >
        <header className="chat-header-v2">
          <div className="chat-brand-group">
            <div className="chat-avatar-ring">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="chat-title-row">
                <h3>CinemaMind Concierge</h3>
                <span className="chat-mode-tag">{activeModeObj.label}</span>
              </div>
              <div className="chat-online-status">
                <span className="live-ping" />
                <span>AI Cinema & Story Companion</span>
              </div>
            </div>
          </div>

          <div className="chat-header-controls">
            <button
              type="button"
              className="chat-btn-icon expand-btn"
              onClick={() => setExpanded(!expanded)}
              title={expanded ? "Compact view" : "Expand workspace"}
            >
              {expanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
            <button
              type="button"
              className="chat-btn-icon"
              onClick={clearChat}
              disabled={loading}
              title="Clear conversation"
            >
              <Trash2 size={15} />
            </button>
            <button
              type="button"
              className="chat-btn-icon close-btn"
              onClick={() => setOpen(false)}
              title="Close assistant"
            >
              <X size={17} />
            </button>
          </div>
        </header>

        <div className="chat-modes-strip">
          <span className="modes-strip-label">Tone:</span>
          <div className="modes-pill-row">
            {chatModes.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`chat-mode-pill tone-${m.tone} ${activeMode === m.id ? "active" : ""}`}
                onClick={() => setActiveMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="chat-suggestions-bar">
          <span className="suggestion-label">Try:</span>
          <div className="suggestions-scroll-track">
            {suggestions.map((q, idx) => (
              <button
                key={idx}
                type="button"
                className="suggestion-chip"
                onClick={() => sendMessage(q)}
                disabled={loading}
              >
                <span>{q}</span>
                <ChevronRight size={12} />
              </button>
            ))}
          </div>
        </div>

        <div className="chat-messages-scroll" ref={messagesRef}>
          {messages.map((item, index) => (
            <div className={`chat-bubble-row ${item.type}`} key={index}>
              {item.type === "bot" && (
                <div className="bot-bubble-avatar">
                  <Sparkles size={14} />
                </div>
              )}

              <div className="bubble-payload">
                <div className="bubble-meta-row">
                  <span>{item.type === "bot" ? "CINEMAMIND AI" : "YOU"}</span>
                  <span className="bubble-time">{item.time}</span>
                  {item.type === "bot" && (
                    <div className="bubble-actions-inline">
                      <button
                        type="button"
                        className={`bubble-action-btn ${likedMessages[index] ? "liked" : ""}`}
                        onClick={() => toggleLike(index)}
                        title="Helpful response"
                      >
                        <ThumbsUp size={12} filled={!!likedMessages[index]} />
                      </button>
                      <button
                        type="button"
                        className={`bubble-action-btn ${copiedIndex === index ? "copied" : ""}`}
                        onClick={() => copyMessage(item.text, item.points, index)}
                        title="Copy answer"
                      >
                        {copiedIndex === index ? <Check size={12} /> : <Copy size={12} />}
                        {copiedIndex === index && <span className="copied-tag">Copied</span>}
                      </button>
                    </div>
                  )}
                </div>

                <div className="bubble-text-box">
                  <p>{item.text}</p>
                  {item.points?.length > 0 && (
                    <ul className="bubble-bullet-points">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="chat-bubble-row bot">
              <div className="bot-bubble-avatar thinking">
                <Sparkles size={14} />
              </div>
              <div className="bubble-payload">
                <div className="bubble-text-box loading-dots">
                  <div className="dots-row">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                  <small>Synthesizing CinemaMind intelligence...</small>
                </div>
              </div>
            </div>
          )}
        </div>

        <form
          className="chat-input-container"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
        >
          <div className="chat-input-wrapper">
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask about movies, plots, directors, or endings..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
              maxLength={400}
            />
            <button
              type="submit"
              className="chat-submit-btn"
              disabled={loading || !message.trim()}
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </div>
          <div className="chat-input-hint">
            <span>Enter to send</span>
            <span>{message.length}/400</span>
          </div>
        </form>
      </section>

      <button
        type="button"
        className={`floating-assistant-btn ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close AI Concierge" : "Open AI Concierge"}
        title={open ? "Close Assistant" : "Open CinemaMind AI Concierge"}
      >
        {open ? (
          <X size={22} />
        ) : (
          <>
            <Sparkles size={18} className="assistant-sparkle" />
            <span className="assistant-text">AI Concierge</span>
          </>
        )}
      </button>
    </>
  );
}

export default Chatbot;
