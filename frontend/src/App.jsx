import { Navigate, Route, Routes } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NewAnalysis from "./pages/NewAnalysis";
import Results from "./pages/Results";
import History from "./pages/History";
import MainLayout from "./layouts/MainLayout";

// Main routes and demo authentication
function App() {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("cbc_logged_in") === "true"
  );

  // Handle successful demo login 
  function handleLogin() {
    localStorage.setItem("cbc_logged_in", "true");
    setLoggedIn(true);
  }

  // Handle logout 
  function handleLogout() {
    localStorage.removeItem("cbc_logged_in");
    setLoggedIn(false);
  }

  return (
    <Routes>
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

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
