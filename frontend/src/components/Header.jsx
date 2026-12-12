
import { Bell, Search } from "lucide-react";

// Shared header for website pages
function Header({ title, subtitle }) {
  return (
    <header className="top-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-actions">
        <label className="header-search">
          <Search size={17} />
          <input placeholder="Search..." />
        </label>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="user-chip">
          <div className="avatar">DR</div>

          <div>
            <strong>Doctor</strong>
            <span>Medical staff</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
