import React from "react";

const JobsTable = ({ jobs }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Description</th>
          <th>Contact Email</th>
        </tr>
      </thead>
      <tbody>
        {jobs.map((j) => (
          <tr key={j.id}>
            <td>{j.id}</td>
            <td>{j.title}</td>
            <td>{j.description}</td>
            <td>{j.contact_email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default JobsTable;
