import React from "react";
import "../pages/Sidebar.css";

const Sidebar = ({ sections, activeSection, setActiveSection }) => {
  return (
    <aside className="sidebar">
      <h2 className="logo">Sideline Admin</h2>
      <nav>
        {sections.map((section) => (
          <button
            key={section}
            className={`sidebar-btn ${activeSection === section ? "active" : ""}`}
            onClick={() => setActiveSection(section)}
          >
            {section}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
