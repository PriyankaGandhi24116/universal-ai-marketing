import React, { useState } from "react";
import "./CampaignAnalyzer.css";

function CampaignAnalyzer() {
  const [campaignName, setCampaignName] = useState("");
  const [budget, setBudget] = useState("");
  const [spent, setSpent] = useState("");
  const [impressions, setImpressions] = useState("");
  const [clicks, setClicks] = useState("");
  const [conversions, setConversions] = useState("");
  const [revenue, setRevenue] = useState("");

  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const analyzeCampaign = (e) => {
    e.preventDefault();
    setError("");
    setResults(null);

    const values = {
      budget: Number(budget),
      spent: Number(spent),
      impressions: Number(impressions),
      clicks: Number(clicks),
      conversions: Number(conversions),
      revenue: Number(revenue),
    };

    if (
      Object.values(values).some(
        (value) => !Number.isFinite(value) || value < 0
      )
    ) {
      setError("Please enter valid non-negative numbers.");
      return;
    }

    if (
      values.budget <= 0 ||
      values.impressions <= 0 ||
      values.clicks > values.impressions ||
      values.conversions > values.clicks
    ) {
      setError("Check your budget, impressions, clicks and conversions.");
      return;
    }

    if (values.spent > values.budget) {
      setError("Amount spent cannot exceed the campaign budget.");
      return;
    }

    const ctr = (values.clicks / values.impressions) * 100;

    const cpc =
      values.clicks > 0 ? values.spent / values.clicks : 0;

    const conversionRate =
      values.clicks > 0
        ? (values.conversions / values.clicks) * 100
        : 0;

    const roi =
      values.spent > 0
        ? ((values.revenue - values.spent) / values.spent) * 100
        : null;

    const profit = values.revenue - values.spent;

    const budgetUsage =
      (values.spent / values.budget) * 100;

    setResults({
      campaignName,
      impressions: values.impressions,
      clicks: values.clicks,
      conversions: values.conversions,
      ctr,
      cpc,
      conversionRate,
      roi,
      profit,
      budget: values.budget,
      spent: values.spent,
      revenue: values.revenue,
      budgetUsage,
    });
  };

  const resetForm = () => {
    setCampaignName("");
    setBudget("");
    setSpent("");
    setImpressions("");
    setClicks("");
    setConversions("");
    setRevenue("");
    setResults(null);
    setError("");
  };

  return (
    <div className="campaign-analyzer">

      {/* HEADER */}

      <div className="campaign-header">
        <span className="campaign-tag">CAMPAIGN ANALYTICS</span>
        <h1>Campaign Performance Analyzer</h1>
        <p>
          Measure your marketing performance with important campaign metrics.
        </p>
      </div>

      {/* INPUT FORM */}

      <form className="campaign-form" onSubmit={analyzeCampaign}>

        <div className="campaign-field">
          <label>Campaign Name</label>
          <input
            type="text"
            placeholder="Example: Summer Sale Campaign"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            required
          />
        </div>

        <div className="campaign-field">
          <label>Total Budget (₹)</label>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="Enter total budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
          />
        </div>

        <div className="campaign-field">
          <label>Amount Spent (₹)</label>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="Enter amount spent"
            value={spent}
            onChange={(e) => setSpent(e.target.value)}
            required
          />
        </div>

        <div className="campaign-field">
          <label>Total Impressions</label>
          <input
            type="number"
            min="0"
            step="1"
            placeholder="Enter impressions"
            value={impressions}
            onChange={(e) => setImpressions(e.target.value)}
            required
          />
        </div>

        <div className="campaign-field">
          <label>Total Clicks</label>
          <input
            type="number"
            min="0"
            step="1"
            placeholder="Enter clicks"
            value={clicks}
            onChange={(e) => setClicks(e.target.value)}
            required
          />
        </div>

        <div className="campaign-field">
          <label>Total Conversions</label>
          <input
            type="number"
            min="0"
            step="1"
            placeholder="Enter conversions"
            value={conversions}
            onChange={(e) => setConversions(e.target.value)}
            required
          />
        </div>

        <div className="campaign-field">
          <label>Total Revenue (₹)</label>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="Enter revenue"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            required
          />
        </div>

        <div className="campaign-actions">
          <button type="submit" className="analyze-button">
            📊 Analyze Campaign
          </button>

          <button
            type="button"
            className="reset-button"
            onClick={resetForm}
          >
            Reset
          </button>
        </div>

      </form>

      {error && <p className="campaign-error">{error}</p>}

      {/* FEATURE 1: KPI DASHBOARD */}

      {results && (
        <div className="campaign-results">

          <h2>📊 Campaign KPI Dashboard</h2>
          <p className="report-name">{results.campaignName}</p>

          <div className="metric-grid">

            <div className="metric-card">
              <span>👁️ Total Impressions</span>
              <h3>{results.impressions.toLocaleString("en-IN")}</h3>
              <small>People who saw your campaign</small>
            </div>

            <div className="metric-card">
              <span>🖱️ Total Clicks</span>
              <h3>{results.clicks.toLocaleString("en-IN")}</h3>
              <small>Campaign clicks</small>
            </div>

            <div className="metric-card">
              <span>🎯 Total Conversions</span>
              <h3>{results.conversions.toLocaleString("en-IN")}</h3>
              <small>Successful conversions</small>
            </div>

            <div className="metric-card">
              <span>📈 Click-Through Rate</span>
              <h3>{results.ctr.toFixed(2)}%</h3>
              <small>CTR</small>
            </div>

            <div className="metric-card">
              <span>💹 Conversion Rate</span>
              <h3>{results.conversionRate.toFixed(2)}%</h3>
              <small>CR</small>
            </div>

            <div className="metric-card">
              <span>💰 Cost Per Click</span>
              <h3>₹{results.cpc.toFixed(2)}</h3>
              <small>CPC</small>
            </div>

            <div className="metric-card">
              <span>📊 Return on Investment</span>
              <h3>
                {results.roi === null
                  ? "N/A"
                  : `${results.roi.toFixed(2)}%`}
              </h3>
              <small>ROI</small>
            </div>

            <div className="metric-card">
              <span>💵 Total Profit / Loss</span>
              <h3>₹{results.profit.toFixed(2)}</h3>
              <small>Revenue - Amount Spent</small>
            </div>

            <div className="metric-card">
              <span>🏦 Remaining Budget</span>
              <h3>₹{(results.budget - results.spent).toFixed(2)}</h3>
              <small>Available budget</small>
            </div>

          </div>

          {/* BUDGET USAGE */}

          <div className="metric-card">
            <span>📉 Campaign Budget Usage</span>

            <h3>{results.budgetUsage.toFixed(2)}%</h3>

            <div
              style={{
                width: "100%",
                height: "12px",
                background: "#e5e7eb",
                borderRadius: "10px",
                overflow: "hidden",
                marginTop: "12px",
              }}
            >
              <div
                style={{
                  width: `${Math.min(results.budgetUsage, 100)}%`,
                  height: "100%",
                  background: "#7048e8",
                  borderRadius: "10px",
                }}
              />
            </div>

            <small>
              ₹{results.spent.toFixed(2)} spent out of ₹
              {results.budget.toFixed(2)}
            </small>
          </div>

        </div>
      )}

    </div>
  );
}

export default CampaignAnalyzer;
