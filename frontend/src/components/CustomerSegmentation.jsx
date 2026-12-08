import React, { useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import "./CustomerSegmentation.css";

function CustomerSegmentation() {
  const [customers, setCustomers] = useState([]);
  const [segmentProfiles, setSegmentProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSegment, setSelectedSegment] = useState("All");

  // Chart colours
  const COLORS = ["#7c3aed", "#2563eb", "#f59e0b"];

  // Select CSV File
  const handleFileChange = (event) => {
    setFile(event.target.files[0] || null);
    setCustomers([]);
    setSegmentProfiles([]);
    setError("");
    setMessage("");
    setSearchTerm("");
    setSelectedSegment("All");
  };

  // Analyze Customers
  const handleSegmentation = async () => {
    if (!file) {
      setError("Please upload your customer CSV file first.");
      return;
    }

    setLoading(true);
    setError("");
    setCustomers([]);
    setSegmentProfiles([]);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com/customer-segmentation/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Segmentation failed.");
      }

      setCustomers(data.customers || []);
      setSegmentProfiles(data.segment_profiles || []);

      setMessage(
        data.message || "Analysis completed successfully!"
      );

    } catch (err) {
      setError(err.message || "Backend connection failed.");
    } finally {
      setLoading(false);
    }
  };

  // Download CSV Template
  const downloadTemplate = () => {
    const csvContent =
      "CustomerID,Age,AnnualIncome,SpendingScore\n" +
      "1,22,20000,85\n" +
      "2,35,50000,60\n" +
      "3,45,80000,30\n" +
      "4,28,30000,75\n";

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "customer_template.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Get Customer Segment Name
  const getSegmentName = (segment) => {
    const profile = segmentProfiles.find(
      (item) => Number(item.segment) === Number(segment)
    );

    return profile
      ? profile.name
      : `Customer Group ${Number(segment) + 1}`;
  };

  // Download Segmentation Report
  const downloadReport = () => {
    if (customers.length === 0) {
      setError(
        "Please analyze customers before downloading the report."
      );
      return;
    }

    const headers = [
      "Customer ID",
      "Age",
      "Annual Income",
      "Spending Score",
      "Customer Segment"
    ];

    const rows = customers.map((customer) => [
      customer.CustomerID,
      customer.Age,
      customer.AnnualIncome,
      customer.SpendingScore,
      getSegmentName(customer.Segment)
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Customer_Segmentation_Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Search and Filter Customers
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = String(customer.CustomerID ?? "")
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesSegment =
      selectedSegment === "All" ||
      Number(customer.Segment) === Number(selectedSegment);

    return matchesSearch && matchesSegment;
  });

  // Reset Search and Filter
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedSegment("All");
  };

  // Scatter Chart Data
  const scatterData = customers.map((customer) => ({
    income: Number(customer.AnnualIncome),
    spending: Number(customer.SpendingScore),
    customer: customer.CustomerID
  }));

  // Pie Chart Data
  const chartData = [0, 1, 2].map((segment) => ({
    name: getSegmentName(segment),
    value: customers.filter(
      (customer) => Number(customer.Segment) === segment
    ).length
  }));

  return (
    <div className="segmentation-container">

      {/* PAGE HEADER */}
      <div className="segmentation-header">

        <h1>Customer Intelligence & Segmentation</h1>

        <p>
          Understand customer behaviour, discover valuable customer
          groups and improve your marketing decisions using
          K-Means clustering.
        </p>

      </div>

      {/* CSV UPLOAD SECTION */}
      <div className="segmentation-card">

        <h2>Upload Your Customer Data</h2>

        <p>
          Upload your business customer information in CSV format.
          Our system will analyze your customers and divide them
          into three meaningful groups.
        </p>

        <div className="upload-section">

          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
          />

          {file && (
            <p className="selected-file">
              Selected file: {file.name}
            </p>
          )}

        </div>

        <button
          className="template-button"
          onClick={downloadTemplate}
          type="button"
        >
          Download CSV Template
        </button>

        <button
          onClick={handleSegmentation}
          disabled={loading}
          type="button"
        >
          {loading
            ? "Analyzing Customers..."
            : "Analyze My Customers →"}
        </button>

        {error && (
          <p className="segmentation-error">
            {error}
          </p>
        )}

        {message && (
          <p className="segmentation-success">
            {message}
          </p>
        )}

      </div>

      {/* ANALYSIS RESULTS */}
      {customers.length > 0 && (

        <div className="segmentation-results">

          <h2>Customer Segmentation Results</h2>

          {/* DOWNLOAD REPORT */}
          <button
            type="button"
            onClick={downloadReport}
            className="template-button"
          >
            📥 Download Segmentation Report
          </button>

          <p className="total-customers">
            Total Customers Analyzed: {customers.length}
          </p>

          {/* GROUP SUMMARY */}
          <div className="segment-summary">

            {[0, 1, 2].map((segment) => {

              const count = customers.filter(
                (customer) =>
                  Number(customer.Segment) === segment
              ).length;

              return (
                <div
                  className="segment-box"
                  key={segment}
                >

                  <h3>{getSegmentName(segment)}</h3>

                  <h2>{count}</h2>

                  <p>Customers</p>

                </div>
              );
            })}

          </div>

          {/* PIE CHART */}
          <div className="customer-chart-section">

            <h2>Customer Distribution Analysis</h2>

            <p>
              Visual representation of customers across
              different groups.
            </p>

            <div className="pie-chart-container">

              <ResponsiveContainer width="100%" height={350}>

                <PieChart>

                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(1)}%`
                    }
                  >

                    {chartData.map((entry, index) => (

                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                  <Legend />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* CUSTOMER GROUP INSIGHTS */}
          <div className="customer-profiles">

            <h2>Customer Group Insights</h2>

            <p>
              Discover the characteristics and spending
              behaviour of each customer group.
            </p>

            <div className="profile-grid">

              {segmentProfiles.map((profile) => (

                <div
                  className="profile-card"
                  key={profile.segment}
                >

                  <div className="profile-heading">

                    <span>
                      Customer Group {Number(profile.segment) + 1}
                    </span>

                    <h3>{profile.name}</h3>

                  </div>

                  <p className="profile-description">
                    {profile.description}
                  </p>

                  <div className="profile-details">

                    <div>
                      <span>Customers</span>
                      <strong>{profile.customer_count}</strong>
                    </div>

                    <div>
                      <span>Average Age</span>
                      <strong>
                        {profile.average_age} years
                      </strong>
                    </div>

                    <div>
                      <span>Average Income</span>
                      <strong>
                        ₹
                        {Number(
                          profile.average_income
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div>
                      <span>Spending Score</span>
                      <strong>
                        {profile.average_spending_score}/100
                      </strong>
                    </div>

                  </div>

                  <div className="marketing-recommendation">

                    <h4>💡 Marketing Recommendation</h4>

                    <p>
                      {profile.marketing_recommendation}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* ADVANCED MARKETING STRATEGIES */}
          <div className="customer-profiles">

            <h2>🎯 Advanced Marketing Strategies</h2>

            <p>
              Recommended marketing actions for each customer group.
            </p>

            <div className="profile-grid">

              {segmentProfiles.map((profile) => {

                const spending = Number(
                  profile.average_spending_score
                );

                let strategy;
                let action;

                if (spending >= 70) {

                  strategy = "Loyalty and Premium Marketing";

                  action =
                    "Offer exclusive deals, loyalty rewards, VIP benefits and early access to new products.";

                } else if (spending >= 40) {

                  strategy =
                    "Engagement and Promotional Marketing";

                  action =
                    "Use personalized product recommendations, bundle offers and seasonal discounts.";

                } else {

                  strategy =
                    "Customer Re-engagement Marketing";

                  action =
                    "Use special discounts, email campaigns and attractive offers to encourage purchases.";

                }

                return (

                  <div
                    className="profile-card"
                    key={profile.segment}
                  >

                    <h3 className="profile-heading">
                      {profile.name}
                    </h3>

                    <p>
                      <strong>Marketing Strategy:</strong>
                    </p>

                    <p>{strategy}</p>

                    <div className="marketing-recommendation">

                      <strong>Suggested Actions:</strong>

                      <p>{action}</p>

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

          {/* CUSTOMER BEHAVIOUR INSIGHTS */}
          <div className="customer-profiles">

            <h2>Customer Behaviour Insights</h2>

            <div className="profile-grid">

              {/* HIGH SPENDING */}
              <div className="profile-card">

                <h3 className="profile-heading">
                  💰 High Spending Customers
                </h3>

                <p className="profile-description">
                  Customers with a spending score of 70 or above.
                </p>

                <strong>
                  {
                    customers.filter(
                      (c) => Number(c.SpendingScore) >= 70
                    ).length
                  }
                </strong>

                <p>Customers identified</p>

              </div>

              {/* MODERATE SPENDING */}
              <div className="profile-card">

                <h3 className="profile-heading">
                  🛍️ Moderate Spending Customers
                </h3>

                <p className="profile-description">
                  Customers with a spending score between 40 and 69.
                </p>

                <strong>
                  {
                    customers.filter(
                      (c) =>
                        Number(c.SpendingScore) >= 40 &&
                        Number(c.SpendingScore) < 70
                    ).length
                  }
                </strong>

                <p>Customers identified</p>

              </div>

              {/* LOW SPENDING */}
              <div className="profile-card">

                <h3 className="profile-heading">
                  📉 Low Spending Customers
                </h3>

                <p className="profile-description">
                  Customers with a spending score below 40.
                </p>

                <strong>
                  {
                    customers.filter(
                      (c) => Number(c.SpendingScore) < 40
                    ).length
                  }
                </strong>

                <p>Customers identified</p>

              </div>

            </div>

          </div>

          {/* CUSTOMER BEHAVIOUR SCATTER CHART */}
          <div className="customer-chart-section">

            <h2>Customer Behaviour Analysis</h2>

            <p>
              Understand the relationship between annual income
              and customer spending score.
            </p>

            <div
              className="pie-chart-container"
              style={{ height: "450px" }}
            >

              <ResponsiveContainer width="100%" height="100%">

                <ScatterChart
                  margin={{
                    top: 35,
                    right: 40,
                    bottom: 65,
                    left: 65
                  }}
                >

                  <CartesianGrid strokeDasharray="3 3" />

                  {/* X AXIS - ANNUAL INCOME */}
                  <XAxis
                    type="number"
                    dataKey="income"
                    name="Annual Income"
                    tickFormatter={(value) =>
                      `₹${(value / 1000).toFixed(0)}k`
                    }
                    label={{
                      value: "Annual Income (₹)",
                      position: "insideBottom",
                      offset: -15
                    }}
                  />

                  {/* Y AXIS - CUSTOMER SPENDING SCORE */}
                  <YAxis
                    type="number"
                    dataKey="spending"
                    name="Customer Spending Score"
                    domain={[0, 100]}
                    ticks={[0, 20, 40, 60, 80, 100]}
                    label={{
                      value: "Customer Spending Score (0–100)",
                      angle: -90,
                      position: "insideLeft",
                      style: {
                        textAnchor: "middle"
                      }
                    }}
                  />

                  {/* TOOLTIP */}
                  <Tooltip
                    formatter={(value, name) => [
                      name === "Annual Income"
                        ? `₹${Number(value).toLocaleString("en-IN")}`
                        : value,
                      name
                    ]}
                  />

                  {/* LEGEND */}
                  <Legend
                    verticalAlign="top"
                    align="right"
                  />

                  {/* CUSTOMER POINTS */}
                  <Scatter
                    name="Customers"
                    data={scatterData}
                    fill="#7c3aed"
                  />

                </ScatterChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* CUSTOMER SEARCH AND FILTER */}
          <div className="customer-table-section">

            <h2>🔍 Search and Filter Customers</h2>

            <p>
              Search for customers using their Customer ID
              or filter them by customer group.
            </p>

            <div className="customer-filter-controls">

              <input
                type="text"
                placeholder="Search by Customer ID..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />

              <select
                value={selectedSegment}
                onChange={(event) =>
                  setSelectedSegment(event.target.value)
                }
              >

                <option value="All">
                  All Customer Groups
                </option>

                {segmentProfiles.map((profile) => (

                  <option
                    key={profile.segment}
                    value={profile.segment}
                  >
                    {profile.name}
                  </option>

                ))}

              </select>

              <button
                type="button"
                onClick={resetFilters}
                className="template-button"
              >
                Reset Filters
              </button>

            </div>

            <p className="total-customers">
              Showing {filteredCustomers.length} of {customers.length} customers
            </p>

            {/* CUSTOMER DATA TABLE */}
            <div className="customer-table-wrapper">

              <table>

                <thead>

                  <tr>
                    <th>Customer ID</th>
                    <th>Age</th>
                    <th>Annual Income</th>
                    <th>Spending Score</th>
                    <th>Customer Segment</th>
                  </tr>

                </thead>

                <tbody>

                  {filteredCustomers.length > 0 ? (

                    filteredCustomers.map((customer, index) => (

                      <tr key={`${customer.CustomerID}-${index}`}>

                        <td>{customer.CustomerID}</td>

                        <td>{customer.Age}</td>

                        <td>
                          ₹
                          {Number(
                            customer.AnnualIncome
                          ).toLocaleString("en-IN")}
                        </td>

                        <td>{customer.SpendingScore}</td>

                        <td>
                          {getSegmentName(customer.Segment)}
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="5">
                        No customers found. Try changing your search or filter.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default CustomerSegmentation;