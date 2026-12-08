import React, { useEffect, useState } from "react";
import "./App.css";

import MarketingAssistant from "./components/MarketingAssistant";
import ContentGenerator from "./components/ContentGenerator";
import AdvertisementExtractor from "./components/AdvertisementExtractor";
import CustomerSegmentation from "./components/CustomerSegmentation";
import CampaignAnalyzer from "./CampaignAnalyzer";
import MarketingTools from "./MarketingTools";

const modules = [
  {
    number: "01",
    icon: "🤖",
    title: "AI Marketing Assistant",
    description: "Get intelligent marketing strategies and business growth suggestions.",
    color: "purple",
    status: "AI Powered",
  },
  {
    number: "02",
    icon: "✍️",
    title: "AI Content Generator",
    description: "Generate engaging marketing content in English and Tamil.",
    color: "blue",
    status: "AI Powered",
  },
  {
    number: "03",
    icon: "🖼️",
    title: "Advertisement Text Extractor",
    description: "Extract text from advertisement images using OCR technology.",
    color: "orange",
    status: "OCR Enabled",
  },
  {
    number: "04",
    icon: "👥",
    title: "Customer Segmentation",
    description: "Identify customer groups using K-Means machine learning.",
    color: "green",
    status: "ML Powered",
  },
  {
    number: "05",
    icon: "📊",
    title: "Campaign Performance Analyzer",
    description: "Analyze CTR, CPC, conversion rate and ROI with visual reports.",
    color: "pink",
    status: "Analytics",
  },
];

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [activeModule, setActiveModule] = useState("");

  useEffect(() => {
    fetch("https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend unavailable");
        }
        return response.json();
      })
      .then((data) => {
        setBackendStatus(data.status);
      })
      .catch(() => {
        setBackendStatus("Disconnected");
      });
  }, []);

  const openModule = (number) => {
    const moduleRoutes = {
      "01": "marketing",
      "02": "content",
      "03": "advertisement",
      "04": "segmentation",
      "05": "campaign",
    };

    if (moduleRoutes[number]) {
      setActiveModule(moduleRoutes[number]);
    } else {
      alert("This module will be available soon!");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToDashboard = () => {
    setActiveModule("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app">

      <aside className="sidebar">

        <div className="logo">
          <span className="logo-icon">✦</span>
          <div>
            <h2>MarketAI</h2>
            <p>Intelligent Marketing</p>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          <a
            className={`nav-item ${!activeModule ? "active" : ""}`}
            href="#dashboard"
            onClick={goToDashboard}
          >
            ◈ &nbsp; Dashboard
          </a>

          <a
            className="nav-item"
            href="#modules"
            onClick={goToDashboard}
          >
            ◈ &nbsp; AI Modules
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <span>💡</span>
            <h4>Need Help?</h4>
            <p>Explore your intelligent marketing workspace.</p>
          </div>

          <p className="version">Version 1.0.0</p>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">

          <p className="backend-status">
            Backend Status: {backendStatus}
          </p>

          <div className="profile">
            <span>👤</span>
            <div>
              <strong>Administrator</strong>
              <small>Project Workspace</small>
            </div>
          </div>

        </header>

        {!activeModule && (
          <>
            <section className="welcome" id="dashboard">

              <div>
                <span className="welcome-tag">
                  ✦ YOUR AI MARKETING WORKSPACE
                </span>

                <h1>
                  Welcome to <span>MarketAI.</span>
                </h1>

                <p>
                  Your intelligent companion for smarter marketing,
                  creative content and business growth.
                </p>

                <a href="#modules" className="primary-button">
                  Explore Modules →
                </a>
              </div>

              <div className="welcome-art">
                <div className="art-circle">✦</div>
                <span>AI</span>
              </div>

            </section>

            <section className="modules-section" id="modules">

              <div className="section-heading">

                <div>
                  <span className="section-tag">YOUR TOOLKIT</span>
                  <h2>Explore AI Modules</h2>
                  <p>
                    Everything you need to simplify your marketing activities.
                  </p>
                </div>

                <span className="module-count">05 MODULES</span>

              </div>

              <div className="module-grid">

                {modules.map((module) => (
                  <div className="module-card" key={module.number}>

                    <div className="card-top">
                      <div className={`module-icon ${module.color}`}>
                        {module.icon}
                      </div>

                      <span className="module-number">
                        {module.number}
                      </span>
                    </div>

                    <span className="status">{module.status}</span>

                    <h3>{module.title}</h3>
                    <p>{module.description}</p>

                    <button
                      className="open-button"
                      onClick={() => openModule(module.number)}
                    >
                      Open Module <span>→</span>
                    </button>

                  </div>
                ))}

              </div>
            </section>
          </>
        )}

       {activeModule === "marketing" && (
  <section className="module-page">
    <button className="open-button" onClick={goToDashboard}>
      ← Back to Dashboard
    </button>
    <MarketingAssistant />
    <MarketingTools />
  </section>
)}

        {activeModule === "content" && (
          <section className="module-page">
            <button className="open-button" onClick={goToDashboard}>
              ← Back to Dashboard
            </button>
            <ContentGenerator />
          </section>
        )}

        {activeModule === "advertisement" && (
          <section className="module-page">
            <button className="open-button" onClick={goToDashboard}>
              ← Back to Dashboard
            </button>
            <AdvertisementExtractor />
          </section>
        )}

        {activeModule === "segmentation" && (
          <section className="module-page">
            <button className="open-button" onClick={goToDashboard}>
              ← Back to Dashboard
            </button>
            <CustomerSegmentation />
          </section>
        )}
        {activeModule === "campaign" && (
  <section className="module-page">
    <button className="open-button" onClick={goToDashboard}>
      ← Back to Dashboard
    </button>

    <CampaignAnalyzer />
  </section>
)}

        <footer>
          <p>© 2026 Universal AI Marketing Assistant</p>
          <p>Powered by Artificial Intelligence ✦</p>
        </footer>

      </main>
    </div>
  );
}

export default App;