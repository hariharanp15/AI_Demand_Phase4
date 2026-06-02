import { useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div>
        <h2 className="navbar-title">
          AI Demand Forecasting
        </h2>

        <p className="navbar-subtitle">
          Admin Control Panel
        </p>
      </div>

      <div className="profile-section">
        <button
          className="theme-toggle"
          onClick={() => {
            document.body.classList.toggle(
              "light-mode"
            );
          }}
        >
          Theme
        </button>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminNavbar;