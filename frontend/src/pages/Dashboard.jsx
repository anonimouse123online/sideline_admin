import React from "react";
import "./Dashboard.css";

const Dashboard = ({ stats }) => {
  return (
    <div className="dashboard-stats">
      <div className="stat-card users">
        <h2>{stats.users}</h2>
        <p>Total Users</p>
      </div>
      <div className="stat-card jobs">
        <h2>{stats.jobs}</h2>
        <p>Total Jobs</p>
      </div>
      <div className="stat-card applicants">
        <h2>{stats.applicants}</h2>
        <p>Total Applicants</p>
      </div>
      <div className="stat-card verifications">
        <h2>{stats.verifications}</h2>
        <p>Pending Verifications</p>
      </div>
    </div>
  );
};

export default Dashboard;
