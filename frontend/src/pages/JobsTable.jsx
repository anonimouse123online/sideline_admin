import React from "react";

const JobsTable = ({ jobs, deleteJob }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Description</th>
          <th>Contact Email</th>
          <th>Action</th> {/* Add this column */}
        </tr>
      </thead>
      <tbody>
        {jobs.map((j) => (
          <tr key={j.id}>
            <td>{j.id}</td>
            <td>{j.title}</td>
            <td>{j.description}</td>
            <td>{j.contact_email}</td>
            <td>
              <button onClick={() => deleteJob(j.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default JobsTable;
