import { useState } from "react";

import MainLayout from "../layouts/MainLayout";

import {
  MdAutoMode,
  MdAnalytics,
  MdNotifications,
  MdSchedule,
  MdStorage,
  MdCheckCircle,
  MdWarning,
  MdHistory,
} from "react-icons/md";

const Automation = () => {
  const [autoDataset, setAutoDataset] = useState(true);
  const [autoForecast, setAutoForecast] = useState(true);
  const [autoAlerts, setAutoAlerts] = useState(true);
  const [interval, setInterval] = useState("Daily");

  const automationLogs = [
    {
      task: "Dataset Processing",
      status: "Completed",
      time: "10 mins ago",
    },
    {
      task: "Forecast Generation",
      status: "Running",
      time: "2 mins ago",
    },
    {
      task: "Alert Evaluation",
      status: "Completed",
      time: "15 mins ago",
    },
  ];

  return (
    <MainLayout>
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">
            Smart Automation
          </h1>

          <p className="page-subtitle">
            Automated forecasting workflows
          </p>
        </div>
      </div>

      {/* KPI Cards */}

      <div className="stats-grid">

        <div className="stat-card dark-card">
          <div className="stat-top">
            <h3>Active Workflows</h3>
            <MdAutoMode size={30} />
          </div>
          <div className="stat-value">12</div>
        </div>

        <div className="stat-card dark-card">
          <div className="stat-top">
            <h3>Forecast Jobs</h3>
            <MdAnalytics size={30} />
          </div>
          <div className="stat-value">38</div>
        </div>

        <div className="stat-card dark-card">
          <div className="stat-top">
            <h3>Alerts Generated</h3>
            <MdNotifications size={30} />
          </div>
          <div className="stat-value">27</div>
        </div>

        <div className="stat-card dark-card">
          <div className="stat-top">
            <h3>System Health</h3>
            <MdCheckCircle size={30} />
          </div>
          <div className="stat-value">99%</div>
        </div>

      </div>

      {/* Controls */}

      <div className="chart-card mt">

        <div className="chart-header">
          <div>
            <h2>Automation Controls</h2>
            <p>
              Manage workflow execution
            </p>
          </div>
        </div>

        <div className="action-buttons">

          <button className="primary-btn">
            Run Full Workflow
          </button>

          <button className="primary-btn">
            Generate Forecast
          </button>

          <button className="primary-btn">
            Generate Alerts
          </button>

        </div>

      </div>

      {/* Settings */}

      <div className="chart-card mt">

        <div className="chart-header">
          <div>
            <h2>Automation Settings</h2>
            <p>
              Configure automation engine
            </p>
          </div>
        </div>

        <div className="settings-grid">

          <div className="setting-row">
            <label>
              Auto Dataset Processing
            </label>

            <input
              type="checkbox"
              checked={autoDataset}
              onChange={() =>
                setAutoDataset(!autoDataset)
              }
            />
          </div>

          <div className="setting-row">
            <label>
              Recurring Forecasts
            </label>

            <input
              type="checkbox"
              checked={autoForecast}
              onChange={() =>
                setAutoForecast(!autoForecast)
              }
            />
          </div>

          <div className="setting-row">
            <label>
              Automated Alerts
            </label>

            <input
              type="checkbox"
              checked={autoAlerts}
              onChange={() =>
                setAutoAlerts(!autoAlerts)
              }
            />
          </div>

          <div className="setting-row">
            <label>
              Forecast Interval
            </label>

            <select
              value={interval}
              onChange={(e) =>
                setInterval(e.target.value)
              }
              className="chart-filter"
            >
              <option>Hourly</option>
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>

        </div>

      </div>

      {/* Scheduler + Status */}

      <div className="chart-grid">

        <div className="chart-card">

          <h2>
            Scheduler Status
          </h2>

          <div className="status-list">

            <div>
              <MdSchedule />
              Next Forecast:
              06:00 AM
            </div>

            <div>
              <MdStorage />
              Dataset Sync:
              Every Hour
            </div>

            <div>
              <MdNotifications />
              Alert Scan:
              Every 30 Min
            </div>

          </div>

        </div>

        <div className="chart-card">

          <h2>
            Automation Health
          </h2>

          <div className="status-list">

            <div>
              <MdCheckCircle />
              Dataset Processing Active
            </div>

            <div>
              <MdCheckCircle />
              Forecast Engine Running
            </div>

            <div>
              <MdCheckCircle />
              Alert Engine Enabled
            </div>

          </div>

        </div>

      </div>

      {/* Logs */}

      <div className="chart-card mt">

        <div className="chart-header">

          <div>
            <h2>
              Automation History
            </h2>

            <p>
              Recent workflow executions
            </p>

          </div>

        </div>

        <table className="data-table">

          <thead>
            <tr>
              <th>Task</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>

            {automationLogs.map(
              (log, index) => (
                <tr key={index}>
                  <td>{log.task}</td>
                  <td>{log.status}</td>
                  <td>{log.time}</td>
                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

      {/* Alerts */}

      <div className="chart-card mt">

        <div className="chart-header">
          <div>
            <h2>
              Active Alerts
            </h2>
          </div>
        </div>

        <div className="alert-box">
          <MdWarning size={24} />

          <span>
            Inventory for Watches
            below threshold.
          </span>
        </div>

      </div>

    </MainLayout>
  );
};

export default Automation;