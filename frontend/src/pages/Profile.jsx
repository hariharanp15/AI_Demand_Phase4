import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import "../styles/theme.css";
const Profile = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [formData, setFormData] = useState({
    id: user?.id || "",
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "Viewer",
  });

  const handleSave = () => {
    alert("Profile Updated");
  };

  return (
    <MainLayout>
      <div className="profile-page">

        <div className="profile-card">

          <div className="profile-header">

            <div className="profile-avatar-large">
              {formData.name
                ?.charAt(0)
                ?.toUpperCase()}
            </div>

            <div>
              <h2>{formData.name}</h2>
              <p>{formData.email}</p>
            </div>

          </div>

          <div className="profile-form">

            <div className="profile-group">
              <label>User ID</label>

              <input
                value={formData.id}
                disabled
              />
            </div>

            <div className="profile-group">
              <label>Name:   </label>

              <input
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
              />
            </div>

            <div className="profile-group">
              <label>Email: </label>

              <input
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
              />
            </div>

            <div className="profile-group">
              <label>Role</label>

              <input
                value={formData.role}
                disabled
              />
            </div>

            <button
              className="save-profile-btn"
              onClick={handleSave}
            >
              Save Changes
            </button>

          </div>

        </div>
      </div>
    </MainLayout>
  );
};

export default Profile;