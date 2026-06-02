import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  MdEdit,
  MdLogout,
} from "react-icons/md";

const Navbar = () => {

  const navigate = useNavigate();

  const dropdownRef = useRef();

  const user = JSON.parse(
    localStorage.getItem("user")
  ) || {};

  const [darkMode, setDarkMode] =
    useState(true);

  const [showProfile, setShowProfile] =
    useState(false);

    useEffect(() => {

      if (darkMode) {
    
        document.body.classList.remove(
          "light-mode"
        );
    
        localStorage.setItem(
          "theme",
          "dark"
        );
    
      } else {
    
        document.body.classList.add(
          "light-mode"
        );
    
        localStorage.setItem(
          "theme",
          "light"
        );
      }
    
    }, [darkMode]);

  useEffect(() => {

    const handleClickOutside = (
      event
    ) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {
        setShowProfile(false);
      }

    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");

  };

  const firstLetter =
    user?.name?.charAt(0)?.toUpperCase() ||
    user?.username?.charAt(0)?.toUpperCase() ||
    "U";

  return (

    <div className="navbar">

      <div>

        <h2 className="navbar-title">
          AI Demand Forecasting
        </h2>

        <p className="navbar-subtitle">
          Smart Analytics Dashboard
        </p>

      </div>

      <div className="profile-section">

 

        <button
          className="theme-toggle"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {
            darkMode
              ? "Light Mode"
              : "Dark Mode"
          }
        </button>


      </div>

        <div
          className="profile-wrapper"
          ref={dropdownRef}
        >

          <div
            className="profile-avatar"
            onClick={() =>
              setShowProfile(
                !showProfile
              )
            }
          >
            {firstLetter}
          </div>

          {showProfile && (

            <div className="profile-dropdown">

              <div className="profile-top">

                <div className="profile-large-avatar">
                  {firstLetter}
                </div>

                <div>

                  <h3>
                    {
                      user.name ||
                      user.username
                    }
                  </h3>

                  <p>
                    {user.email}
                  </p>

                </div>

              </div>

              <div className="profile-info">

                <p>
                  <strong>ID:</strong>
                  {" "}
                  {user.id}
                </p>

                <p>
                  <strong>Name:</strong>
                  {" "}
                  {
                    user.name ||
                    user.username
                  }
                </p>

                <p>
                  <strong>Email:</strong>
                  {" "}
                  {user.email}
                </p>

                <p>
                  <strong>Role:</strong>
                  {" "}
                  {user.role}
                </p>

              </div>

              <button
                className="profile-action-btn"
                onClick={() =>
                  navigate("/profile")
                }
              >
                <MdEdit />
                Edit Profile
              </button>

              <button
                className="logout-btn-profile"
                onClick={handleLogout}
              >
                <MdLogout />
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    
  );
};

export default Navbar;


      
