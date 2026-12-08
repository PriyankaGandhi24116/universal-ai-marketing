import React, { useState } from "react";
import "./MarketingTools.css";

function MarketingTools() {
  const [feature, setFeature] = useState("marketing-tips");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [product, setProduct] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [language, setLanguage] = useState("English");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const features = {
    "marketing-tips": {
      title: "AI Marketing Tips",
      endpoint: "/marketing-tips",
      resultKey: "tips",
    },
    "generate-caption": {
      title: "Social Media Captions",
      endpoint: "/generate-caption",
      resultKey: "captions",
    },
    "generate-hashtags": {
      title: "Hashtag Generator",
      endpoint: "/generate-hashtags",
      resultKey: "hashtags",
    },
    "generate-ad-headlines": {
      title: "Ad Headline Generator",
      endpoint: "/generate-ad-headlines",
      resultKey: "headlines",
    },
    "business-growth-tips": {
      title: "Business Growth Tips",
      endpoint: "/business-growth-tips",
      resultKey: "growthTips",
    },
  };

  const handleGenerate = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult("");

    const requestData = {
      businessType,
      product,
      language,
    };

    if (
      feature === "generate-caption" ||
      feature === "generate-hashtags"
    ) {
      requestData.platform = platform;
    }

    if (feature === "generate-ad-headlines") {
      requestData.targetAudience = targetAudience;
      requestData.platform = "Google Ads";
    }

    if (feature === "business-growth-tips") {
      requestData.businessName = businessName;
      requestData.targetAudience = targetAudience;
    }

    try {
      const response = await fetch(
        `https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com${features[feature].endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Generation failed.");
      }

      setResult(
        data[features[feature].resultKey] || "No result received."
      );
    } catch (err) {
      setError(err.message || "Connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="marketing-tools">
      <h1>AI Marketing Tools</h1>

      <p>
        Choose a feature and generate marketing ideas for your business.
      </p>

      <form onSubmit={handleGenerate}>

        {/* FEATURE SELECTION */}
        <label>Select Feature</label>

        <select
          value={feature}
          onChange={(e) => {
            setFeature(e.target.value);
            setResult("");
            setError("");
          }}
        >
          {Object.entries(features).map(([key, item]) => (
            <option key={key} value={key}>
              {item.title}
            </option>
          ))}
        </select>

        {/* BUSINESS NAME */}
        {feature === "business-growth-tips" && (
          <>
            <label>Business Name</label>

            <input
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Enter business name"
              required
            />
          </>
        )}

        {/* BUSINESS TYPE */}
        <label>Business Type</label>

        <input
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          placeholder="Example: Clothing Store"
          required
        />

        {/* PRODUCT */}
        <label>Product or Service</label>

        <input
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="Enter your product or service"
          required
        />

        {/* TARGET AUDIENCE */}
        {(feature === "generate-ad-headlines" ||
          feature === "business-growth-tips") && (
          <>
            <label>Target Audience</label>

            <input
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="Example: Women aged 18 to 35"
              required
            />
          </>
        )}

        {/* SOCIAL MEDIA PLATFORM */}
        {(feature === "generate-caption" ||
          feature === "generate-hashtags") && (
          <>
            <label>Social Media Platform</label>

            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              <option>Instagram</option>
              <option>Facebook</option>
              <option>LinkedIn</option>
              <option>YouTube</option>
            </select>
          </>
        )}

        {/* LANGUAGE SELECTION */}
        <label>Language</label>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Tamil</option>
          <option>Hindi</option>
          <option>Telugu</option>
          <option>Malayalam</option>
          <option>Kannada</option>
          <option>Bengali</option>
          <option>Marathi</option>
          <option>Gujarati</option>
          <option>Punjabi</option>
          <option>Urdu</option>
          <option>French</option>
          <option>Spanish</option>
          <option>German</option>
          <option>Arabic</option>
          <option>Chinese</option>
          <option>Japanese</option>
          <option>Korean</option>
        </select>

        {/* GENERATE BUTTON */}
        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>

      </form>

      {/* ERROR MESSAGE */}
      {error && <p className="error">{error}</p>}

      {/* GENERATED RESULT */}
      {result && (
        <div className="marketing-result">
          <h2>Generated Result</h2>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}

export default MarketingTools;
