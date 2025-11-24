import React from "react";

const UsersTable = ({ users }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.first_name} {u.last_name}</td>
            <td>{u.email}</td>
            <td>{u.phone || "N/A"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UsersTable;
