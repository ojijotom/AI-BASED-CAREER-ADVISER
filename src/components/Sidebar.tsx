import { Link, NavLink } from "react-router-dom";

const links = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: "⌂",
  },
  {
    to: "/careers",
    label: "Careers",
    icon: "◎",
  },
  {
    to: "/skills",
    label: "Skills",
    icon: "◆",
  },
  {
    to: "/skill-gap",
    label: "Skill Gap",
    icon: "△",
  },
  {
    to: "/jobs",
    label: "Jobs",
    icon: "▣",
  },
  {
    to: "/evidence",
    label: "My Evidence",
    icon: "📄",
  },
  {
    to: "/profile",
    label: "Profile",
    icon: "●",
  },
  {
    to: "/settings",
    label: "Settings",
    icon: "⚙",
  },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <Link to="/" className="brand sidebar-brand">
        <span className="brand-mark">CI</span>
        <span>Career Intelligence</span>
      </Link>

      {/* Main Navigation */}
      <div className="sidebar-section-title">
        MAIN MENU
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive
                ? "side-link active"
                : "side-link"
            }
          >
            <span className="side-icon">
              {link.icon}
            </span>

            <span>
              {link.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Student Profile */}
      <div className="sidebar-footer">
        <div className="mini-profile">

          <div className="avatar">
            AS
          </div>

          <div className="student-info">
            <strong>Alex Student</strong>
            <span>Student</span>
          </div>

        </div>
      </div>

    </aside>
  );
}