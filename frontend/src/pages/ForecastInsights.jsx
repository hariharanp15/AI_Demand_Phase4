import { useEffect, useState } from "react";
import axios from "axios";

import MainLayout from "../layouts/MainLayout";

import {
  MdAnalytics,
  MdTrendingUp,
  MdVerified,
  MdWarning,
  MdInventory,
  MdAutoGraph,
} from "react-icons/md";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar
} from "recharts";

export default function ForecastInsights() {

  const [data, setData] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {

    loadDashboard();

  }, []);

  const loadDashboard = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8000/comparison/dashboard"
      );

      setData(res.data);

    } catch (err) {

      setError(
        "Unable to load comparison dashboard"
      );

    } finally {

      setLoading(false);

    }

  };

  if (loading)
    return (
      <MainLayout>
        <div className="page-content">
          Loading Insights...
        </div>
      </MainLayout>
    );

  if (error)
    return (
      <MainLayout>
        <div className="page-content">
          {error}
        </div>
      </MainLayout>
    );

  const trendData = [
    { month: "Sep", accuracy: 89 },
    { month: "Oct", accuracy: 91 },
    { month: "Nov", accuracy: 92 },
    { month: "Dec", accuracy: 94 },
    { month: "Jan", accuracy: 95 },
    { month: "Feb", accuracy: 96 },
  ];

  const forecastHistory = [
    {
      month: "Sep",
      actual: 40000,
      forecast: 39000
    },
    {
      month: "Oct",
      actual: 50000,
      forecast: 48500
    },
    {
      month: "Nov",
      actual: 55000,
      forecast: 54000
    },
    {
      month: "Dec",
      actual: 65000,
      forecast: 63000
    },
    {
      month: "Jan",
      actual: 76000,
      forecast: 75000
    },
    {
      month: "Feb",
      actual: 82000,
      forecast: 81000
    }
  ];

  const inventoryImpact = [
    {
      product: "Laptop",
      impact: 95
    },
    {
      product: "Mobile",
      impact: 85
    },
    {
      product: "TV",
      impact: 70
    },
    {
      product: "Watch",
      impact: 55
    }
  ];

  return (

    <MainLayout>

      <div className="page-content">

        <div className="dashboard-header">

          <div>

            <h1 className="page-title">
              Forecast Comparison & Insights
            </h1>

            <p className="page-subtitle">
              AI model performance analysis
            </p>

          </div>

        </div>

        {/* KPI SECTION */}

        <div className="stats-grid">

          <div className="stat-card dark-card">
            <div className="stat-top">
              <h3>Best Model</h3>
              <MdVerified size={30}/>
            </div>
            <div className="stat-value">
              LSTM
            </div>
          </div>

          <div className="stat-card dark-card">
            <div className="stat-top">
              <h3>Accuracy</h3>
              <MdAnalytics size={30}/>
            </div>
            <div className="stat-value">
              96%
            </div>
          </div>

          <div className="stat-card dark-card">
            <div className="stat-top">
              <h3>Confidence</h3>
              <MdTrendingUp size={30}/>
            </div>
            <div className="stat-value">
              {data.confidence}%
            </div>
          </div>

          <div className="stat-card dark-card">
            <div className="stat-top">
              <h3>Forecast Risk</h3>
              <MdWarning size={30}/>
            </div>
            <div className="stat-value">
              Low
            </div>
          </div>

        </div>

        {/* MODEL LEADERBOARD */}

        <div className="chart-card mt">

          <div className="chart-header">

            <div>
              <h2>
                Model Leaderboard
              </h2>

              <p>
                Forecasting model rankings
              </p>
            </div>

          </div>

          <table className="data-table">

            <thead>

              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>MAE</th>
              </tr>

            </thead>

            <tbody>

              {data.comparison.map(
                (model,index) => (

                  <tr key={index}>

                    <td>
                      {model.model}
                    </td>

                    <td>
                      {model.accuracy}%
                    </td>

                    <td>
                      {model.mae}
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

        {/* CHARTS */}

        <div className="chart-grid">

          <div className="chart-card">

            <div className="chart-header">
              <div>
                <h2>
                  Accuracy Trend
                </h2>
              </div>
            </div>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <AreaChart
                data={trendData}
              >

                <CartesianGrid
                  stroke="#1F2937"
                />

                <XAxis
                  dataKey="month"
                />

                <YAxis/>

                <Tooltip/>

                <Area
                  dataKey="accuracy"
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.25}
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

          <div className="chart-card">

            <div className="chart-header">
              <div>
                <h2>
                  Forecast vs Actual
                </h2>
              </div>
            </div>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <LineChart
                data={forecastHistory}
              >

                <CartesianGrid
                  stroke="#1F2937"
                />

                <XAxis
                  dataKey="month"
                />

                <YAxis/>

                <Tooltip/>

                <Line
                  dataKey="actual"
                  stroke="#22c55e"
                  strokeWidth={3}
                />

                <Line
                  dataKey="forecast"
                  stroke="#f59e0b"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* INVENTORY IMPACT */}

        <div className="chart-card mt">

          <div className="chart-header">

            <div>

              <h2>
                Inventory Impact Analysis
              </h2>

              <p>
                Forecast effect on inventory
              </p>

            </div>

          </div>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <BarChart
              data={inventoryImpact}
            >

              <CartesianGrid
                stroke="#1F2937"
              />

              <XAxis
                dataKey="product"
              />

              <YAxis/>

              <Tooltip/>

              <Bar
                dataKey="impact"
                fill="#22c55e"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* INSIGHTS */}

        <div className="chart-card mt">

          <div className="chart-header">

            <div>

              <h2>
                AI Recommendations
              </h2>

            </div>

          </div>

          <div className="insights-grid">

            <div className="insight-box">

              <MdAutoGraph size={28}/>

              <h3>
                Best Model
              </h3>

              <p>
                LSTM currently delivers
                highest forecast accuracy.
              </p>

            </div>

            <div className="insight-box">

              <MdInventory size={28}/>

              <h3>
                Inventory Suggestion
              </h3>

              <p>
                Increase Laptop stock by
                15%.
              </p>

            </div>

            <div className="insight-box">

              <MdWarning size={28}/>

              <h3>
                Risk Assessment
              </h3>

              <p>
                No significant forecast
                drift detected.
              </p>

            </div>

            <div className="insight-box">

              <MdTrendingUp size={28}/>

              <h3>
                Business Growth
              </h3>

              <p>
                Demand expected to grow
                12% next month.
              </p>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>

  );
}