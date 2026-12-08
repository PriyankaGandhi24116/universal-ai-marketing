import React, { useState } from "react";


function ContentGenerator() {
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("English");
  const [contentType, setContentType] = useState("Instagram Caption");
  const [tone, setTone] = useState("Professional");
  const [audience, setAudience] = useState("General Customers");

  const [content, setContent] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [callToAction, setCallToAction] = useState("");
  const [seoKeywords, setSeoKeywords] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!topic.trim()) {
      alert("Please enter a topic!");
      return;
    }

    setLoading(true);
    setContent("");
    setHashtags("");
    setCallToAction("");
    setSeoKeywords("");

    try {
      const response = await fetch(
        "https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com/generate-content",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
            language,
            contentType,
            tone,
            audience,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Content generation failed");
      }

      setContent(data.content || "");
      setHashtags(data.hashtags || "");
      setCallToAction(data.call_to_action || "");
      setSeoKeywords(data.seo_keywords || "");

    } catch (error) {
      alert(error.message || "Backend connection failed!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied successfully!");
    } catch {
      alert("Unable to copy text.");
    }
  };

  const resetForm = () => {
    setTopic("");
    setLanguage("English");
    setContentType("Instagram Caption");
    setTone("Professional");
    setAudience("General Customers");
    setContent("");
    setHashtags("");
    setCallToAction("");
    setSeoKeywords("");
  };

  return (
    <div className="content-generator-page">

      <div className="content-hero">
        <span className="content-badge">
          ✨ AI POWERED CONTENT CREATION
        </span>

        <h1>AI Content Generator</h1>

        <p>
          Create engaging marketing content with AI.
          Generate captions, hashtags, CTAs and SEO keywords.
        </p>
      </div>

      <div className="content-workspace">

        {/* INPUT FORM */}

        <div className="content-form-card">

          <div className="form-heading">
            <div className="form-icon">✍️</div>

            <div>
              <h2>Create Your Content</h2>
              <p>Customize your AI-generated content.</p>
            </div>
          </div>

          <form onSubmit={handleGenerate}>

            {/* TOPIC */}

            <div className="content-field">
              <label>Topic or Product Name</label>

              <input
                type="text"
                placeholder="e.g. Organic skincare products"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
              />
            </div>

            {/* 18 LANGUAGES */}

            <div className="content-field">
              <label>🌐 Choose Language</label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="English">🇬🇧 English</option>
                <option value="Tamil">தமிழ் (Tamil)</option>
                <option value="Hindi">हिन्दी (Hindi)</option>
                <option value="Telugu">తెలుగు (Telugu)</option>
                <option value="Malayalam">മലയാളം (Malayalam)</option>
                <option value="Kannada">ಕನ್ನಡ (Kannada)</option>
                <option value="Bengali">বাংলা (Bengali)</option>
                <option value="Marathi">मराठी (Marathi)</option>
                <option value="Gujarati">ગુજરાતી (Gujarati)</option>
                <option value="Punjabi">ਪੰਜਾਬੀ (Punjabi)</option>
                <option value="Urdu">اردو (Urdu)</option>
                <option value="French">🇫🇷 French</option>
                <option value="Spanish">🇪🇸 Spanish</option>
                <option value="German">🇩🇪 German</option>
                <option value="Arabic">العربية (Arabic)</option>
                <option value="Chinese">中文 (Chinese)</option>
                <option value="Japanese">日本語 (Japanese)</option>
                <option value="Korean">한국어 (Korean)</option>
              </select>
            </div>

            {/* CONTENT FORMAT */}

            <div className="content-field">
              <label>📝 Content Format</label>

              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
              >
                <option value="Instagram Caption">Instagram Caption</option>
                <option value="Social Media Post">Social Media Post</option>
                <option value="Advertisement">Advertisement</option>
                <option value="Product Description">Product Description</option>
                <option value="Promotional Message">Promotional Message</option>
              </select>
            </div>

            {/* TONE SELECTOR */}

            <div className="content-field selector-highlight">
              <label>🎨 Select Content Tone</label>

              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                <option value="Professional">Professional</option>
                <option value="Friendly">Friendly</option>
                <option value="Funny">Funny</option>
                <option value="Creative">Creative</option>
                <option value="Persuasive">Persuasive</option>
                <option value="Emotional">Emotional</option>
                <option value="Casual">Casual</option>
                <option value="Inspirational">Inspirational</option>
              </select>
            </div>

            {/* TARGET AUDIENCE */}

            <div className="content-field selector-highlight">
              <label>🎯 Select Target Audience</label>

              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
              >
                <option value="General Customers">General Customers</option>
                <option value="Students">Students</option>
                <option value="Young Adults">Young Adults</option>
                <option value="Business Owners">Business Owners</option>
                <option value="Working Professionals">Working Professionals</option>
                <option value="Parents and Families">Parents and Families</option>
                <option value="Online Shoppers">Online Shoppers</option>
                <option value="Small Business Owners">Small Business Owners</option>
              </select>
            </div>

            {/* BUTTONS */}

            <div className="content-actions">

              <button
                type="submit"
                className="generate-content-btn"
                disabled={loading}
              >
                {loading ? "✨ Generating..." : "✨ Generate Content →"}
              </button>

              <button
                type="button"
                className="reset-content-btn"
                onClick={resetForm}
              >
                Reset
              </button>

            </div>

          </form>
        </div>

        {/* OUTPUT SECTION */}

        <div className="content-output-card">

          <div className="output-heading">
            <div>
              <span className="output-label">
                AI GENERATED RESULT
              </span>

              <h2>Your Content</h2>
            </div>

            <span className="output-icon">✦</span>
          </div>

          {loading ? (

            <div className="content-loading">
              <div className="loader"></div>
              <h3>Creating your content...</h3>
              <p>Please wait while AI prepares your results.</p>
            </div>

          ) : content ? (

            <div className="generated-content">

              <div className="generated-content-text">
                {content}
              </div>

              <button
                className="copy-content-btn"
                onClick={() => copyText(content)}
              >
                📋 Copy Content
              </button>

              {/* HASHTAGS */}

              {hashtags && (
                <div className="content-feature-result">
                  <h3>#️⃣ Generated Hashtags</h3>
                  <p>{hashtags}</p>

                  <button
                    className="copy-content-btn"
                    onClick={() => copyText(hashtags)}
                  >
                    📋 Copy Hashtags
                  </button>
                </div>
              )}

              {/* CALL TO ACTION */}

              {callToAction && (
                <div className="content-feature-result">
                  <h3>📢 Call-to-Action Suggestions</h3>
                  <p>{callToAction}</p>

                  <button
                    className="copy-content-btn"
                    onClick={() => copyText(callToAction)}
                  >
                    📋 Copy CTA
                  </button>
                </div>
              )}

              {/* SEO KEYWORDS */}

              {seoKeywords && (
                <div className="content-feature-result">
                  <h3>🔍 SEO Keywords</h3>
                  <p>{seoKeywords}</p>

                  <button
                    className="copy-content-btn"
                    onClick={() => copyText(seoKeywords)}
                  >
                    📋 Copy Keywords
                  </button>
                </div>
              )}

            </div>

          ) : (

            <div className="empty-content">
              <div className="empty-content-icon">📝</div>

              <h3>Your content will appear here</h3>

              <p>
                Enter your topic, choose your language,
                tone and target audience, then click Generate Content.
              </p>
            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default ContentGenerator;