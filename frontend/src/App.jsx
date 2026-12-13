import { Navigate, Route, Routes } from "react-router-dom";
import { useCallback, useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NewAnalysis from "./pages/NewAnalysis";
import Results from "./pages/Results";
import History from "./pages/History";
import MainLayout from "./layouts/MainLayout";

// Check demo login status safely
function getLoginStatus() {
  try {
    return localStorage.getItem("cbc_logged_in") === "true";
  } catch (error) {
    console.error("Could not read login status:", error);
    return false;
  }
}

// Main routes and demo authentication
function App() {
  const [loggedIn, setLoggedIn] = useState(getLoginStatus);

  // Handle successful demo login
  const handleLogin = useCallback(() => {
    try {
      localStorage.setItem("cbc_logged_in", "true");
      setLoggedIn(true);
    } catch (error) {
      console.error("Could not save login status:", error);
      throw new Error("Unable to complete login. Please try again.");
    }
  }, []);

  // Handle logout
  const handleLogout = useCallback(() => {
    try {
      localStorage.removeItem("cbc_logged_in");
    } catch (error) {
      console.error("Could not clear login status:", error);
    }

    setLoggedIn(false);
  }, []);

  return (
    <Routes>
      {/* Login page */}
      <Route
        path="/login"
        element={
          loggedIn ? (
            <Navigate to="/" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      {/* Protected application pages */}
      <Route
        path="/"
        element={
          loggedIn ? (
            <MainLayout onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route index element={<Dashboard />} />

        <Route path="new-analysis" element={<NewAnalysis />} />

        <Route path="results/:id" element={<Results />} />

        <Route path="history" element={<History />} />
      </Route>

      {/* Handle unknown routes */}
      <Route
        path="*"
        element={<Navigate to={loggedIn ? "/" : "/login"} replace />}
      />
    </Routes>
  );
}

export default App;
