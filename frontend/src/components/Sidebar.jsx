import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import {
  Activity,
  ClipboardPlus,
  FileClock,
  LayoutDashboard,
  LogOut,
  Droplet,
  Sparkles
} from "lucide-react";

// Main navigation sidebar
function Sidebar({ onLogout }) {
  const links = [
    {
      to: "/",
      label: "Dashboard",
      icon: LayoutDashboard,
      end: true
    },
    {
      to: "/new-analysis",
      label: "New Analysis",
      icon: ClipboardPlus
    },
    {
      to: "/history",
      label: "Patient History",
      icon: FileClock
    }
  ];

  return (
    <motion.aside
      className="sidebar"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {/* App branding */}
      <motion.div
        className="brand"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <motion.div
          className="brand-icon"
          whileHover={{ rotate: -8, scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          <Droplet size={23} />
        </motion.div>

        <div>
          <strong>Smart CBC</strong>
          <span>ANALYZER</span>
        </div>
      </motion.div>

      <motion.p
        className="nav-caption"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        WORKSPACE
      </motion.p>

      {/* Main navigation links */}
      <nav className="side-nav" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon, end }, index) => (
          <motion.div
            key={to}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.15 + index * 0.08,
              duration: 0.3
            }}
          >
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {({ isActive }) => (
                <>
                  <motion.span
                    className="nav-icon"
                    animate={{
                      scale: isActive ? 1.05 : 1
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon size={19} />
                  </motion.span>

                  <span>{label}</span>

                  {isActive && (
                    <motion.span
                      className="nav-active-indicator"
                      layoutId="sidebar-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Sidebar footer */}
      <div className="sidebar-bottom">
        <motion.div
          className="help-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.35 }}
        >
          <div className="help-card-icon">
            <Activity size={19} />
            <Sparkles size={11} />
          </div>

          <strong>Clinical support</strong>

          <p>
            Screening assistance for healthcare teams.
          </p>
        </motion.div>

        <motion.button
          className="logout-button"
          onClick={onLogout}
          type="button"
          title="Sign out of your account"
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.97 }}
        >
          <LogOut size={18} />
          <span>Sign out</span>
        </motion.button>
      </div>
    </motion.aside>
  );
}

export default Sidebar;
