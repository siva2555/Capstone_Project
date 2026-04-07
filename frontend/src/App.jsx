import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import Home from "./components/Home";
import ClassImages from "./components/ClassImages";
import AddNotes from "./components/AddNotes";
import AIIntegration from "./components/AIIntegration";
import TeamDetails from "./components/TeamDetails";
import ImageAnalyzer from "./components/ImageAnalyzer";
// 🔥 NEW
import Login from "./components/Login";
import Register from "./components/Register";
import PrivateRoute from "./components/PrivateRoute";

import "./styles.css";

export default function App() {
 const [isLoggedIn, setIsLoggedIn] = useState(false);

 useEffect(() => {
   const token = localStorage.getItem("token");
   setIsLoggedIn(!!token);
 }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <Router>
      <div className="app-container">
        {/* 🔥 HEADER */}
        <header className="header">
          <div>🎓 Student Dashboard</div>

          <div className="auth-buttons">
            {isLoggedIn ? (
              <button onClick={handleLogout}>Logout</button>
            ) : (
              <>
                <NavLink to="/login" className="nav-link">
                  Login
                </NavLink>
                <NavLink to="/register" className="nav-link">
                  Register
                </NavLink>
              </>
            )}
          </div>
        </header>

        {/* 🔥 NAVBAR (ONLY AFTER LOGIN) */}
        {isLoggedIn && (
          <nav>
            <NavLink to="/team" className="nav-link">
              Team Details
            </NavLink>

            <NavLink to="/" className="nav-link">
              Home
            </NavLink>

            <NavLink to="/class-images" className="nav-link">
              Class Images
            </NavLink>

            <NavLink to="/add-notes" className="nav-link">
              Add Notes
            </NavLink>
            <NavLink to="/image-analyzer" className="nav-link">
              Image Analyzer
            </NavLink>

            <NavLink to="/ai" className="nav-link">
              AI Integration
            </NavLink>
          </nav>
        )}

        {/* 🔥 ROUTES */}
        <main>
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* PROTECTED ROUTES */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />

            <Route
              path="/class-images"
              element={
                <PrivateRoute>
                  <ClassImages />
                </PrivateRoute>
              }
            />

            <Route
              path="/add-notes"
              element={
                <PrivateRoute>
                  <AddNotes />
                </PrivateRoute>
              }
            />

            <Route
              path="/ai"
              element={
                <PrivateRoute>
                  <AIIntegration />
                </PrivateRoute>
              }
            />
            <Route path="/image-analyzer" element={<ImageAnalyzer />} />

            <Route
              path="/team"
              element={
                <PrivateRoute>
                  <TeamDetails />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
