import { NavLink } from "react-router-dom";
import {
  Activity,
  ClipboardPlus,
  FileClock,
  LayoutDashboard,
  LogOut,
  Droplet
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
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Droplet size={23} />
        </div>

        <div>
          <strong>Smart CBC</strong>
          <span>ANALYZER</span>
        </div>
      </div>

      <p className="nav-caption">WORKSPACE</p>

      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <Activity size={19} />
          <strong>Clinical support</strong>
          <p>Screening assistance for healthcare teams.</p>
        </div>

        <button className="logout-button" onClick={onLogout}>
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
