import { useState, useEffect } from "react";

import MainLayout from "../layouts/MainLayout";
import StatCard from "../components/StatCard";

import {
  MdTrendingUp,
  MdAttachMoney,
  MdInventory,
  MdAnalytics,
  MdShoppingCart,
  MdVerified,
} from "react-icons/md";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [salesFilter, setSalesFilter] =
    useState("Last 6 Months");

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
    }
  }, [darkMode]);

  const salesData = [
    { month: "Sep", sales: 40000 },
    { month: "Oct", sales: 50000 },
    { month: "Nov", sales: 55000 },
    { month: "Dec", sales: 65000 },
    { month: "Jan", sales: 76000 },
    { month: "Feb", sales: 82000 },
  ];

  const productData = [
    { name: "Laptop", value: 450 },
    { name: "Mobile", value: 320 },
    { name: "TV", value: 220 },
    { name: "Watch", value: 180 },
    { name: "Camera", value: 150 },
  ];

  const growthData = [
    { month: "Sep", users: 200 },
    { month: "Oct", users: 350 },
    { month: "Nov", users: 500 },
    { month: "Dec", users: 800 },
    { month: "Jan", users: 1200 },
    { month: "Feb", users: 1600 },
  ];

  const forecastComparison = [
    { month: "Sep", actual: 40000, forecast: 38000 },
    { month: "Oct", actual: 50000, forecast: 49000 },
    { month: "Nov", actual: 55000, forecast: 53000 },
    { month: "Dec", actual: 65000, forecast: 62000 },
    { month: "Jan", actual: 76000, forecast: 74000 },
    { month: "Feb", actual: 82000, forecast: 80000 },
  ];

  const categorySales = [
    { name: "Electronics", value: 45 },
    { name: "Fashion", value: 25 },
    { name: "Home", value: 15 },
    { name: "Sports", value: 15 },
  ];

  const inventoryData = [
    { item: "Laptop", stock: 230 },
    { item: "Mobile", stock: 180 },
    { item: "TV", stock: 120 },
    { item: "Watch", stock: 90 },
  ];

  const accuracyTrend = [
    { month: "Sep", accuracy: 89 },
    { month: "Oct", accuracy: 91 },
    { month: "Nov", accuracy: 92 },
    { month: "Dec", accuracy: 94 },
    { month: "Jan", accuracy: 95 },
    { month: "Feb", accuracy: 96 },
  ];

  const COLORS = [
    "#22c55e",
    "#84cc16",
    "#06b6d4",
    "#f59e0b",
  ];

  return (
    <MainLayout>
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">
            Dashboard
          </h1>

          <p className="page-subtitle">
            Welcome back to your AI analytics platform
          </p>
        </div>
      </div>

      {/* KPI CARDS */}

      <div className="stats-grid">

        <StatCard
          title="Total Revenue"
          value="₹2.3Cr"
          icon={<MdAttachMoney size={34} />}
          gradient="pink-gradient"
        />

        <StatCard
          title="Forecast Accuracy"
          value="96%"
          icon={<MdAnalytics size={34} />}
          gradient="dark-card"
        />

        <StatCard
          title="Products"
          value="24"
          icon={<MdInventory size={34} />}
          gradient="dark-card"
        />

        <StatCard
          title="Revenue Growth"
          value="+32%"
          icon={<MdTrendingUp size={34} />}
          gradient="blue-gradient"
        />

        <StatCard
          title="Forecast Confidence"
          value="95%"
          icon={<MdVerified size={34} />}
          gradient="dark-card"
        />

        <StatCard
          title="Best Seller"
          value="Laptop"
          icon={<MdInventory size={34} />}
          gradient="blue-gradient"
        />

        <StatCard
          title="Monthly Profit"
          value="₹82L"
          icon={<MdAttachMoney size={34} />}
          gradient="pink-gradient"
        />

        <StatCard
          title="Total Orders"
          value="18,420"
          icon={<MdShoppingCart size={34} />}
          gradient="dark-card"
        />
      </div>

      {/* CHART ROW 1 */}

      <div className="chart-grid">

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h2>Monthly Sales Trends</h2>
              <p>
                Revenue and demand insights
              </p>
            </div>

            <select
              className="chart-filter"
              value={salesFilter}
              onChange={(e) =>
                setSalesFilter(e.target.value)
              }
            >
              <option>
                Last 6 Months
              </option>

              <option>
                Last Year
              </option>

              <option>
                Custom
              </option>
            </select>
          </div>

          <ResponsiveContainer
            width="100%"
            height={320}
          >
            <LineChart data={salesData}>
              <CartesianGrid stroke="#1F2937" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Line
                dataKey="sales"
                stroke="#22c55e"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h2>Forecast vs Actual</h2>
              <p>Model performance</p>
            </div>
          </div>

          <ResponsiveContainer
            width="100%"
            height={320}
          >
            <LineChart
              data={forecastComparison}
            >
              <CartesianGrid stroke="#1F2937" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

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

      {/* CHART ROW 2 */}

      <div className="chart-grid">

        <div className="chart-card">
          <h2>Top Products</h2>

          <ResponsiveContainer
            width="100%"
            height={320}
          >
            <BarChart data={productData}>
              <CartesianGrid stroke="#1F2937" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />

              <Bar
                dataKey="value"
                fill="#22c55e"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>
            Category Sales Distribution
          </h2>

          <ResponsiveContainer
            width="100%"
            height={320}
          >
            <PieChart>

              <Pie
                data={categorySales}
                dataKey="value"
                outerRadius={110}
              >
                {categorySales.map(
                  (entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  )
                )}
              </Pie>

              <Legend />
              <Tooltip />

            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CHART ROW 3 */}

      <div className="chart-grid">

        <div className="chart-card">
          <h2>User Growth Analytics</h2>

          <ResponsiveContainer
            width="100%"
            height={320}
          >
            <AreaChart data={growthData}>
              <CartesianGrid stroke="#1F2937" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Area
                dataKey="users"
                stroke="#8b5cf6"
                fill="#8b5cf6"
                fillOpacity={0.25}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Forecast Accuracy Trend</h2>

          <ResponsiveContainer
            width="100%"
            height={320}
          >
            <AreaChart
              data={accuracyTrend}
            >
              <CartesianGrid stroke="#1F2937" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Area
                dataKey="accuracy"
                stroke="#22c55e"
                fill="#22c55e"
                fillOpacity={0.25}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* INVENTORY */}

      <div className="chart-card mt">

        <div className="chart-header">
          <div>
            <h2>Inventory Health</h2>
            <p>Current stock status</p>
          </div>
        </div>

        <ResponsiveContainer
          width="100%"
          height={320}
        >
          <BarChart data={inventoryData}>
            <CartesianGrid stroke="#1F2937" />
            <XAxis dataKey="item" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="stock"
              fill="#22c55e"
            />
          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* AI INSIGHTS */}

      <div className="chart-card mt">

        <div className="chart-header">
          <div>
            <h2>AI Business Insights</h2>
            <p>
              Intelligent recommendations
            </p>
          </div>
        </div>

        <div className="insights-grid">

          <div className="insight-box">
            <h3>
              Best Selling Product
            </h3>
            <p>
              Laptop - 450 Units Sold
            </p>
          </div>

          <div className="insight-box">
            <h3>
              Worst Selling Product
            </h3>
            <p>
              Camera - 150 Units Sold
            </p>
          </div>

          <div className="insight-box">
            <h3>
              Stock Alert
            </h3>
            <p>
              Watch inventory below
              threshold
            </p>
          </div>

          <div className="insight-box">
            <h3>
              AI Recommendation
            </h3>
            <p>
              Increase Laptop stock by
              15% for next month.
            </p>
          </div>

        </div>

      </div>
    </MainLayout>
  );
};

export default Dashboard;