import React, { useState } from "react";
import Tesseract from "tesseract.js";
import "./AdvertisementExtractor.css";

function AdvertisementExtractor() {
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [extractedText, setExtractedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [language, setLanguage] = useState("eng");
  const [analysis, setAnalysis] = useState(null);
  const [hashtags, setHashtags] = useState([]);
  const [summary, setSummary] = useState("");

  // Upload advertisement images
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setImages(files);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
    setExtractedText("");
    setAnalysis(null);
    setHashtags([]);
    setSummary("");
    setProgress(0);
  };

  // Extract text using OCR
  const extractText = async () => {
    if (images.length === 0) {
      alert("Please upload advertisement images!");
      return;
    }

    setLoading(true);
    setProgress(0);

    try {
      let allText = "";

      for (let i = 0; i < images.length; i++) {
        const result = await Tesseract.recognize(
          images[i],
          language,
          {
            logger: (message) => {
              if (message.status === "recognizing text") {
                const currentProgress =
                  ((i + message.progress) / images.length) * 100;

                setProgress(Math.round(currentProgress));
              }
            },
          }
        );

        allText += `\n\nAdvertisement ${i + 1}\n`;
        allText += result.data.text;
      }

      setExtractedText(allText.trim());
      setSummary("");
    } catch (error) {
      console.error(error);
      alert("Text extraction failed!");
    }

    setLoading(false);
  };

  // Basic OCR text cleanup
  const correctText = () => {
  const cleaned = extractedText
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 0)
    .join("\n");

  setExtractedText(cleaned);
  alert("Text formatting completed!");
};
  // Advertisement content analysis
  const analyzeAdvertisement = () => {
    if (!extractedText.trim()) {
      alert("Extract advertisement text first!");
      return;
    }

    const text = extractedText.toLowerCase();

    const prices =
      extractedText.match(
        /(?:₹|rs\.?|inr)\s?\d+(?:,\d+)*(?:\.\d+)?/gi
      ) || [];

    const phoneNumbers =
      extractedText.match(/\b\d{10}\b/g) || [];

    const emails =
      extractedText.match(
        /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi
      ) || [];

    const offerWords = [
      "discount",
      "sale",
      "offer",
      "free",
      "limited",
      "save",
      "deal",
    ];

    const foundOffers = offerWords.filter((word) =>
      text.includes(word)
    );

    setAnalysis({
      prices,
      phoneNumbers,
      emails,
      foundOffers,
    });
  };

  // AI Advertisement Summary
  const generateSummary = async () => {
    if (!extractedText.trim()) {
      alert("Please extract advertisement text first!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com/advertisement-summary",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: extractedText,
            language: "English",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Summary generation failed"
        );
      }

      setSummary(data.summary);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Automatic hashtag generation
  const generateHashtags = () => {
    if (!extractedText.trim()) {
      alert("Extract advertisement text first!");
      return;
    }

    const stopWords = [
      "the",
      "and",
      "for",
      "with",
      "this",
      "that",
      "your",
      "our",
      "from",
      "are",
      "you",
      "was",
      "will",
      "have",
      "has",
    ];

    const words = extractedText
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(
        (word) =>
          word.length > 3 && !stopWords.includes(word)
      );

    const uniqueWords = [...new Set(words)].slice(0, 15);

    setHashtags(
      uniqueWords.map((word) => "#" + word)
    );
  };

  // Copy extracted text
  const copyText = () => {
    navigator.clipboard.writeText(extractedText);
    alert("Text copied successfully!");
  };

  // Download extracted text
  const downloadText = () => {
    const blob = new Blob([extractedText], {
      type: "text/plain",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "advertisement-text.txt";
    link.click();

    URL.revokeObjectURL(link.href);
  };

  // Reset everything
  const reset = () => {
    previews.forEach((url) => URL.revokeObjectURL(url));

    setImages([]);
    setPreviews([]);
    setExtractedText("");
    setAnalysis(null);
    setHashtags([]);
    setSummary("");
    setProgress(0);
  };

  return (
    <div className="ocr-page">
      <div className="ocr-header">
        <span className="ocr-label">MODULE 03</span>

        <h1>Smart Advertisement OCR</h1>

        <p>
          Extract, clean and analyze advertisement text
          using OCR technology.
        </p>
      </div>

      <div className="ocr-grid">
        {/* Upload Section */}
        <div className="ocr-card">
          <h2>Upload Advertisement</h2>

          <p className="ocr-subtitle">
            Upload one or multiple advertisement images.
          </p>

          <label className="ocr-upload">
            <div className="upload-icon">📁</div>

            <h3>Upload Images</h3>

            <p>Click to browse your files</p>

            <span>PNG, JPG, JPEG supported</span>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
            />
          </label>

          <label className="ocr-subtitle">
            Select OCR Language
          </label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="eng">English</option>
            <option value="tam">Tamil</option>
            <option value="eng+tam">English + Tamil</option>
          </select>

          {previews.length > 0 && (
            <div className="ocr-preview">
              <h3>Image Previews ({previews.length})</h3>

              {previews.map((preview, index) => (
                <img
                  key={index}
                  src={preview}
                  alt={`Advertisement ${index + 1}`}
                />
              ))}
            </div>
          )}

          <button
            className="ocr-extract-btn"
            onClick={extractText}
            disabled={loading || images.length === 0}
          >
            {loading ? "Processing..." : "✨ Extract Text"}
          </button>

          <button
            className="ocr-copy-btn"
            onClick={generateSummary}
            disabled={loading || !extractedText.trim()}
          >
            🤖 Generate AI Advertisement Summary
          </button>

          {loading && (
            <div className="ocr-progress">
              <div className="ocr-progress-bar">
                <div
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p>Processing... {progress}%</p>
            </div>
          )}

          <button
            className="ocr-reset-btn"
            onClick={reset}
          >
            Reset
          </button>
        </div>

        {/* Extracted Text Section */}
        <div className="ocr-card">
          <h2>Extracted Text</h2>

          <p className="ocr-subtitle">
            Your advertisement text appears here.
          </p>

          {extractedText ? (
            <>
              <textarea
                className="ocr-result"
                value={extractedText}
                onChange={(e) =>
                  setExtractedText(e.target.value)
                }
              />

              <button
                className="ocr-copy-btn"
                onClick={copyText}
              >
                📋 Copy Text
              </button>

              <button
                className="ocr-copy-btn"
                onClick={downloadText}
              >
                ⬇ Download Text
              </button>

              <button
                className="ocr-copy-btn"
                onClick={correctText}
              >
                ✨ Clean Text Formatting
              </button>

              <button
                className="ocr-copy-btn"
                onClick={analyzeAdvertisement}
              >
                📊 Analyze Advertisement
              </button>

              <button
                className="ocr-copy-btn"
                onClick={generateHashtags}
              >
                # Generate Hashtags
              </button>
            </>
          ) : (
            <div className="ocr-empty">
              <div>📝</div>

              <h3>No text extracted yet</h3>

              <p>
                Upload images and click Extract Text.
              </p>
            </div>
          )}

          {/* AI Summary Result */}
          {summary && (
            <div className="ocr-analysis">
              <h2>🤖 AI Advertisement Summary</h2>

              <div className="summary-content">
                {summary}
              </div>

              <button
                className="ocr-copy-btn"
                onClick={() =>
                  navigator.clipboard.writeText(summary)
                }
              >
                📋 Copy Summary
              </button>
            </div>
          )}

          {/* Advertisement Analysis */}
          {analysis && (
            <div className="ocr-analysis">
              <h2>Advertisement Analysis</h2>

              <p>
                <b>Prices:</b>{" "}
                {analysis.prices.join(", ") || "None found"}
              </p>

              <p>
                <b>Phone Numbers:</b>{" "}
                {analysis.phoneNumbers.join(", ") || "None found"}
              </p>

              <p>
                <b>Email Addresses:</b>{" "}
                {analysis.emails.join(", ") || "None found"}
              </p>

              <p>
                <b>Offers:</b>{" "}
                {analysis.foundOffers.join(", ") || "None found"}
              </p>
            </div>
          )}

          {/* Generated Hashtags */}
          {hashtags.length > 0 && (
            <div className="ocr-analysis">
              <h2>Generated Hashtags</h2>

              <p>{hashtags.join(" ")}</p>

              <button
                className="ocr-copy-btn"
                onClick={() =>
                  navigator.clipboard.writeText(
                    hashtags.join(" ")
                  )
                }
              >
                📋 Copy Hashtags
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdvertisementExtractor;