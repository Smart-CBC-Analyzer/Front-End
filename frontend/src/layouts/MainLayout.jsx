import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

// Page information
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

// Shared layout for logged-in pages
function MainLayout({ onLogout }) {
  const location = useLocation();

  const current = pageInfo[location.pathname] || [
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

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            className="page-content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.25,
              ease: "easeOut"
            }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default MainLayout;
