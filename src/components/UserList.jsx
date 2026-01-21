import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/userservice";
import "../css/register.css";
function UserList() {

  const [users, setUsers] = useState([]);

  const loadUsers = () => {
    getUsers().then(res => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="dv_list">
      <table border="1">
      <thead>
        <tr >
          <th>ID</th>
          <th>Company</th>
          <th>Email</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.userId}>
            <td>{u.userId}</td>
            <td>{u.companyName}</td>
            <td>{u.email}</td>
            <td>{u.companyStatus}</td>
            <td>
              <button onClick={() => {
                deleteUser(u.userId).then(loadUsers);
              }}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

export default UserList;
