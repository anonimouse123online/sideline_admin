// AdminPanel.jsx
import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import UsersTable from "./UsersTable";
import JobsTable from "./JobsTable";
import ApplicantsTable from "./ApplicantsTable";
import VerificationsTable from "./VerificationsTable";

const AdminPanel = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [activeSection, setActiveSection] = useState("Dashboard");

  const [stats, setStats] = useState({
    users: 0,
    jobs: 0,
    applicants: 0,
    verifications: 0
  });

  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [verifications, setVerifications] = useState([]);

  const sections = [
    "Dashboard",
    "Users",
    "Jobs",
    "Applicants",
    "Verifications",
    "Reports",
    "Settings"
  ];

  // --------------------- FETCH FUNCTIONS --------------------- //

  const fetchDashboardStats = async () => {
    try {
      const [usersRes, jobsRes, applicantsRes, verifyRes] = await Promise.all([
        fetch(`${API_URL}/admin/users/count`),
        fetch(`${API_URL}/admin/jobs/count`),
        fetch(`${API_URL}/admin/applicants/count`),
        fetch(`${API_URL}/admin/verify-account`)
      ]);

      const [usersData, jobsData, applicantsData, verifyData] = await Promise.all([
        usersRes.json(),
        jobsRes.json(),
        applicantsRes.json(),
        verifyRes.json()
      ]);

      setStats({
        users: usersData.count || 0,
        jobs: jobsData.count || 0,
        applicants: applicantsData.count || 0,
        verifications: Array.isArray(verifyData) ? verifyData.length : 0
      });
    } catch (err) {
      console.error("❌ Dashboard stats error:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/users`);
      setUsers(await res.json());
    } catch (err) {
      console.error("❌ Error fetching users:", err);
    }
  };

  const fetchJobs = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/jobs`);
      setJobs(await res.json());
    } catch (err) {
      console.error("❌ Error fetching jobs:", err);
    }
  };

  const fetchApplicants = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/applicants`); // fixed route
      if (!res.ok) throw new Error("Failed to fetch applicants");
      const data = await res.json();
      setApplicants(data.map(a => ({ ...a, sent_email: !!a.sent_email })));
    } catch (err) {
      console.error("❌ Error fetching applicants:", err);
    }
  };

  const fetchVerifications = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/verify-account`);
      if (!res.ok) throw new Error("Failed to fetch verifications");
      const data = await res.json();
      setVerifications(data.map(v => ({ ...v, sent_email: !!v.sent_email })));
    } catch (err) {
      console.error("❌ Error fetching verifications:", err);
    }
  };

  // --------------------- UPDATE FUNCTIONS --------------------- //

  // Update applicant status
  const updateApplicantStatus = async (id, status) => {
    if (!["pending", "approved", "rejected"].includes(status)) return;

    try {
      const res = await fetch(`${API_URL}/admin/applicants/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      const data = await res.json();
      if (!res.ok) return alert(data.error || "Failed to update applicant");

      alert(data.message);
      await fetchApplicants(); // refresh applicants
    } catch (err) {
      console.error("❌ Applicant update error:", err);
      alert("Failed to update applicant");
    }
  };

  // Update verification status (Mark Sent)
  const updateVerificationStatus = async (userId, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/applicants/${userId}/sent-email`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sent_email: newStatus })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update verification");

      // Refresh both tables
      fetchVerifications();
      fetchApplicants();

      if (newStatus) {
        alert(`✅ User ${userId} is now verified. Their profile will show verified.`);
      } else {
        alert(`❌ User ${userId} verification removed.`);
      }
    } catch (err) {
      console.error("❌ Verification update error:", err);
      alert("Failed to update verification");
    }
  };

  // --------------------- AUTO LOAD ON SECTION SWITCH --------------------- //

  useEffect(() => {
    switch (activeSection) {
      case "Dashboard":
        fetchDashboardStats();
        break;
      case "Users":
        fetchUsers();
        break;
      case "Jobs":
        fetchJobs();
        break;
      case "Applicants":
        fetchApplicants();
        break;
      case "Verifications":
        fetchVerifications();
        break;
      default:
        break;
    }
  }, [activeSection]);

  // --------------------- RENDER --------------------- //
  return (
    <div className="admin-container">
      <Sidebar
        sections={sections}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="main-content">
        <header><h1>{activeSection}</h1></header>

        <section className="content">
          {activeSection === "Dashboard" && <Dashboard stats={stats} />}
          {activeSection === "Users" && <UsersTable users={users} />}
          {activeSection === "Jobs" && <JobsTable jobs={jobs} />}
          {activeSection === "Applicants" && (
            <ApplicantsTable
              applicants={applicants}
              updateApplicantStatus={updateApplicantStatus}
              showEmailStatus={true}
            />
          )}
          {activeSection === "Verifications" && (
            <VerificationsTable
              verifications={verifications}
              updateVerificationStatus={updateVerificationStatus}
            />
          )}
          {activeSection === "Reports" && <p>Reports coming soon...</p>}
          {activeSection === "Settings" && <p>Settings coming soon...</p>}
        </section>
      </main>
    </div>
  );
};

export default AdminPanel;
