import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import UsersTable from "./UsersTable";
import JobsTable from "./JobsTable";
import ApplicantsTable from "./ApplicantsTable";

const AdminPanel = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  console.log("🌐 Fetching verifications from backend:", API_URL);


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
    "Reports",
    "Settings"
  ];
  const toggleEmailSent = async (id, email_sent) => {
  try {
    const res = await fetch(`${API_URL}/api/admin/applicants/${id}/email-sent`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email_sent })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    fetchApplicants(); // refresh list
  } catch (err) {
    console.error("Failed to update email_sent:", err);
  }
};



  const fetchDashboardStats = async (userId) => {
  try {
    const [usersRes, jobsRes, applicantsRes, verifyRes] = await Promise.all([
      fetch(`${API_URL}/api/admin/users/count`),
      fetch(`${API_URL}/api/admin/jobs/count`),
      fetch(`${API_URL}/api/admin/applicants/count`),
      userId
        ? fetch(`${API_URL}/api/admin/verify-account/user/${userId}`)
        : Promise.resolve({ json: async () => ({ verification: null }) })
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
      verifications: verifyData.verification ? 1 : 0
    });
  } catch (err) {
    console.error("❌ Dashboard stats error:", err);
  }
};


  const fetchVerifications = async () => {
    try {
      console.log("🌐 Fetching verifications from backend:", `${API_URL}/admin/verify-account`);
      const res = await fetch(`${API_URL}/admin/verify-account`);
      if (!res.ok) throw new Error("Failed to fetch verifications");
      const data = await res.json();
      setVerifications(data.map(v => ({ ...v, sent_email: !!v.sent_email })));
    } catch (err) {
      console.error("❌ Error fetching verifications:", err);
    }
  };

 const updateApplicantStatus = async (id, status) => {
  try {
    const res = await fetch(`${API_URL}/api/admin/applicants/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Error updating applicant:", data.error);
      alert(data.error || "Failed to update applicant");
      return;
    }

    // refresh applicants after update
    fetchApplicants();
  } catch (err) {
    console.error("❌ Applicant update error:", err);
    alert("Failed to update applicant");
  }
};


const updateVerificationStatus = async (userId, approved) => {
  if (!userId) throw new Error("User ID is required"); 

  try {
    const res = await fetch(`${API_URL}/applicants/${userId}/sent-email`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sent_email: approved }) 
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Failed to update verification");
    }

    return res.json();
  } catch (err) {
    console.error("Error in updateVerificationStatus:", err);
    throw err;
  }
};
const fetchUsers = async () => {
  try {
    const res = await fetch(`${API_URL}/api/admin/users`);
    const data = await res.json();
    setUsers(data); // save data in state
  } catch (err) {
    console.error(" Error fetching users:", err);
  }
};

const fetchJobs = async () => {
  try {
    const res = await fetch(`${API_URL}/api/admin/jobs`);
    const data = await res.json();
    setJobs(data); 
  } catch (err) {
    console.error("Error fetching jobs:", err);
  }
};

const fetchApplicants = async () => {
  try {
    const res = await fetch(`${API_URL}/api/admin/applicants`);
    const data = await res.json();
    setApplicants(data.map(a => ({ ...a, sent_email: !!a.sent_email })));
  } catch (err) {
    console.error("Error fetching applicants:", err);
  }
};

  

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
              refreshApplicants={fetchApplicants}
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
