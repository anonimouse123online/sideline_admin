import React from "react";

const VerificationsTable = ({ verifications, updateVerificationStatus }) => {
  if (!verifications || verifications.length === 0) {
    return <p>No verifications found.</p>;
  }

  return (
    <table className="verifications-table">
      <thead>
        <tr>
          <th>User ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Sent Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {verifications.map((ver) => (
          <tr key={ver.user_id}>
            <td>{ver.user_id}</td>
            <td>{ver.first_name} {ver.last_name}</td>
            <td>{ver.email}</td>
            <td>{ver.sent_email ? "✅ Sent" : "❌ Not Sent"}</td>
            <td>
              <button
                onClick={async () => {
                  try {
                    // Call backend with correct boolean
                    await updateVerificationStatus(ver.user_id, !ver.sent_email);

                    // Optional: local update for instant UI feedback
                    ver.sent_email = !ver.sent_email;
                  } catch (err) {
                    console.error("❌ Failed to update verification:", err);
                  }
                }}
                style={{
                  padding: "4px 10px",
                  backgroundColor: ver.sent_email ? "#f87171" : "#34d399",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                {ver.sent_email ? "Mark Not Sent" : "Mark Sent"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default VerificationsTable;
