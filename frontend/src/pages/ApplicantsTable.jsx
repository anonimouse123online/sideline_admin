import React from "react";
const API_URL = import.meta.env.VITE_API_URL;

const ApplicantsTable = ({ applicants, updateApplicantStatus, refreshApplicants }) => {
  const handleUpdateStatus = async (id, status) => {
    console.log("Updating applicant status:", { id, status }); 
  try {
    const res = await fetch(`${API_URL}/api/admin/applicants/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    console.log("Updating applicant status:", { id, status }); 
    if (!res.ok) throw new Error(data.error || "Failed to update status");
    refreshApplicants();
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};


  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>User</th>
          <th>Job ID</th>
          <th>Position</th>
          <th>Status</th>
          <th>Verification</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {applicants.map((a) => (
          <tr key={a.id}>
            <td>{a.id}</td>
            <td>{a.first_name} {a.last_name}</td>
            <td>{a.job_id}</td>
            <td>{a.position}</td>
            <td>{a.status}</td>
           <td>
  {a.email_sent ? (
    <span
      style={{
        display: "inline-block",
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        backgroundColor: "green",
      }}
      title="User sent email"
    />
  ) : (
    <span
      style={{
        display: "inline-block",
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        backgroundColor: "black",
      }}
      title="User has not sent email"
    />
  )}
</td>
<td>
 <button
  onClick={() => {
    console.log("Approve button clicked for applicant:", a.id);
    handleUpdateStatus(a.id, "approved");
  }}
  disabled={!a.email_sent}
>
  Approve
</button>

<button
  onClick={() => {
    console.log("Reject button clicked for applicant:", a.id);
    handleUpdateStatus(a.id, "rejected");
  }}
  disabled={!a.email_sent}
>
  Reject
</button>

</td>

          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ApplicantsTable;
