import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

// Shared layout for logged-in pages
function MainLayout({ onLogout }) {
  const location = useLocation();

  // Page titles and descriptions
  const pageInfo = {
    "/": [
      "Clinical Overview",
      "Monitor CBC screening activity and recent patient analyses."
    ],
    "/new-analysis": [
      "New CBC Analysis",
      "Enter patient information and complete blood count values."
    ],
    "/history": [
      "Patient History",
      "Review previous screening records and reports."
    ]
  };

  const current =
    pageInfo[location.pathname] || [
      "Analysis Results",
      "Review the selected CBC record."
    ];

  return (
    <div className="app-shell">
      <Sidebar onLogout={onLogout} />

      <main className="main-area">
        <Header
          title={current[0]}
          subtitle={current[1]}
        />

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
