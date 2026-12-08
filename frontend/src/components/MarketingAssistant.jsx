import React, { useState } from "react";
import "./MarketingAssistant.css";

function MarketingAssistant() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [product, setProduct] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [marketingGoal, setMarketingGoal] = useState("");
  const [language, setLanguage] = useState("English");

  const [strategy, setStrategy] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStrategy("");
    setError("");

    try {
      const response = await fetch(
        "https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com/marketing-assistant",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            businessName,
            businessType,
            product,
            targetAudience,
            marketingGoal,
            language,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Strategy generation failed."
        );
      }

      setStrategy(data.message);

    } catch (err) {
      setError(err.message || "Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  const copyStrategy = async () => {
    try {
      await navigator.clipboard.writeText(strategy);
      alert("Marketing strategy copied successfully!");
    } catch {
      alert("Unable to copy strategy.");
    }
  };

  const downloadStrategy = () => {
    const blob = new Blob([strategy], {
      type: "text/plain;charset=utf-8",
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${businessName || "Marketing"}_Strategy.txt`;

    link.click();

    window.URL.revokeObjectURL(url);
  };

  const resetForm = () => {
    setBusinessName("");
    setBusinessType("");
    setProduct("");
    setTargetAudience("");
    setMarketingGoal("");
    setLanguage("English");
    setStrategy("");
    setError("");
  };

  return (
    <div className="marketing-page">

      {/* HERO SECTION */}

      <div className="marketing-hero">

        <span className="marketing-badge">
          ✨ ADVANCED AI MARKETING INTELLIGENCE
        </span>

        <h1>AI Marketing Assistant</h1>

        <p>
          Generate intelligent business strategies, discover
          growth opportunities and create powerful marketing plans
          using Artificial Intelligence.
        </p>

      </div>

      <div className="marketing-workspace">

        {/* BUSINESS FORM */}

        <div className="marketing-form-card">

          <div className="marketing-form-heading">

            <div className="marketing-form-icon">
              🚀
            </div>

            <div>
              <h2>Business Information</h2>
              <p>Provide your business details to generate a strategy.</p>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="marketing-field">

              <label>Business Name</label>

              <input
                type="text"
                placeholder="Enter your business name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
              />

            </div>

            <div className="marketing-field">

              <label>Business Category</label>

              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                required
              >
                <option value="">Select Business Category</option>
                <option value="Education">Education</option>
                <option value="Fashion">Fashion</option>
                <option value="Food">Food</option>
                <option value="Technology">Technology</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Beauty">Beauty</option>
                <option value="Travel and Tourism">Travel and Tourism</option>
                <option value="Real Estate">Real Estate</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Finance">Finance</option>
                <option value="Other">Other</option>
              </select>

            </div>

            <div className="marketing-field">

              <label>Product or Service</label>

              <input
                type="text"
                placeholder="What product or service do you offer?"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
              />

            </div>

            <div className="marketing-field">

              <label>Target Audience</label>

              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                required
              >
                <option value="">Select Target Audience</option>
                <option value="Students">Students</option>
                <option value="Working Professionals">
                  Working Professionals
                </option>
                <option value="Business Owners">Business Owners</option>
                <option value="Parents and Families">
                  Parents and Families
                </option>
                <option value="Teenagers">Teenagers</option>
                <option value="General Public">General Public</option>
                <option value="Senior Citizens">Senior Citizens</option>
              </select>

            </div>

            <div className="marketing-field">

              <label>Marketing Goal</label>

              <select
                value={marketingGoal}
                onChange={(e) => setMarketingGoal(e.target.value)}
                required
              >
                <option value="">Select Marketing Goal</option>
                <option value="Increase Sales">Increase Sales</option>
                <option value="Brand Awareness">Brand Awareness</option>
                <option value="Get More Customers">Get More Customers</option>
                <option value="Increase Engagement">
                  Increase Engagement
                </option>
                <option value="Generate Leads">Generate Leads</option>
                <option value="Improve Customer Retention">
                  Improve Customer Retention
                </option>
                <option value="Launch New Product">
                  Launch New Product
                </option>
              </select>

            </div>

            {/* LANGUAGE SELECTION */}

            <div className="marketing-field">

              <label>🌍 Strategy Language</label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="English">English</option>
                <option value="Tamil">Tamil</option>
                <option value="Hindi">Hindi</option>
                <option value="Telugu">Telugu</option>
                <option value="Malayalam">Malayalam</option>
                <option value="Kannada">Kannada</option>
                <option value="Bengali">Bengali</option>
                <option value="Marathi">Marathi</option>
                <option value="Gujarati">Gujarati</option>
                <option value="Punjabi">Punjabi</option>
                <option value="Urdu">Urdu</option>
                <option value="French">French</option>
                <option value="Spanish">Spanish</option>
                <option value="German">German</option>
                <option value="Arabic">Arabic</option>
                <option value="Chinese">Chinese</option>
                <option value="Japanese">Japanese</option>
                <option value="Korean">Korean</option>
              </select>

            </div>

            {/* BUTTONS */}

            <div className="marketing-actions">

              <button
                type="submit"
                className="marketing-generate-btn"
                disabled={loading}
              >
                {loading
                  ? "Generating Strategy..."
                  : "✨ Generate Advanced Strategy →"}
              </button>

              <button
                type="button"
                className="marketing-reset-btn"
                onClick={resetForm}
              >
                Reset
              </button>

            </div>

          </form>

        </div>

        {/* STRATEGY OUTPUT */}

        <div className="marketing-output-card">

          <div className="marketing-output-heading">

            <div>
              <span>AI GENERATED RESULT</span>
              <h2>Advanced Marketing Strategy</h2>
            </div>

            <div className="marketing-output-icon">
              ✦
            </div>

          </div>

          {loading ? (

            <div className="marketing-loading">

              <div className="marketing-loader"></div>

              <h3>Building your marketing strategy...</h3>

              <p>
                AI is analysing your business and preparing
                personalized marketing recommendations.
              </p>

            </div>

          ) : error ? (

            <div className="marketing-empty">
              <div className="marketing-empty-icon">⚠️</div>
              <h3>Unable to Generate Strategy</h3>
              <p>{error}</p>
            </div>

          ) : strategy ? (

            <div className="marketing-result">

              <div className="marketing-result-text">
                {strategy}
              </div>

              <div className="marketing-result-actions">

                <button
                  className="marketing-copy-btn"
                  onClick={copyStrategy}
                >
                  📋 Copy Strategy
                </button>

                <button
                  className="marketing-copy-btn"
                  onClick={downloadStrategy}
                >
                  📥 Download Strategy
                </button>

              </div>

            </div>

          ) : (

            <div className="marketing-empty">

              <div className="marketing-empty-icon">
                📈
              </div>

              <h3>Your Advanced Strategy Will Appear Here</h3>

              <p>
                Enter your business information, select your preferred
                language and generate a personalized marketing plan.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default MarketingAssistant;