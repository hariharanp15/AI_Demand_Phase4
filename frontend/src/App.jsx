import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DatasetUpload from "./pages/DatasetUpload";
import Forecast from "./pages/Forecast";
import Reports from "./pages/Reports";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";
import "./styles/dashboard.css";
import "./styles/admin.css";
import Automation from "./pages/Automation";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import ForecastInsights from "./pages/ForecastInsights";

function App() {

  return (
    <AuthProvider>

      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <DatasetUpload />
              </ProtectedRoute>
            }
          />

          <Route
            path="/forecast"
            element={
              <ProtectedRoute>
                <Forecast />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={<Admin />}
          />

<Route
  path="/automation"
  element={<Automation />}
/>

<Route
  path="/forecast-insights"
  element={<ForecastInsights />}
/>

<Route
  path="/profile"
  element={<Profile />}
/>

        </Routes>

      </BrowserRouter>

    </AuthProvider>
  );
}

export default App;