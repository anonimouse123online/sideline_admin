import React from "react";

const ApplicantsTable = ({ applicants, updateApplicantStatus }) => {
  // helper to update status safely
  const handleUpdateStatus = (id, status) => {
    const validStatuses = ["pending", "approved", "rejected"];
    const sanitizedStatus = status.trim().toLowerCase();

    if (!validStatuses.includes(sanitizedStatus)) {
      alert(`Invalid status. Must be one of: ${validStatuses.join(", ")}`);
      return;
    }

    updateApplicantStatus(id, sanitizedStatus);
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
              <span
                style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: a.verificationSent ? "green" : "black",
                }}
                title={a.verificationSent ? "Verification sent" : "Not sent"}
              />
            </td>
            <td>
              {a.status !== "approved" && (
                <button onClick={() => handleUpdateStatus(a.id, "approved")}>
                  Approve
                </button>
              )}
              {a.status !== "rejected" && (
                <button onClick={() => handleUpdateStatus(a.id, "rejected")}>
                  Reject
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ApplicantsTable;
