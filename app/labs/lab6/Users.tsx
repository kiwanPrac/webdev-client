"use client";

import { useState } from "react";
import axios from "axios";

const USERS_API = `${process.env.NEXT_PUBLIC_HTTP_SERVER}/api/users`;

type User = {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
};

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");

  const findAllUsers = async () => {
    const { data } = await axios.get(USERS_API);
    setUsers(data);
  };

  const findUsersByRole = async (role: string) => {
    setRole(role);

    const { data } = await axios.get(USERS_API, {
      params: { role },
    });

    setUsers(data);
  };

  const findUsersByName = async (name: string) => {
    setName(name);

    const { data } = await axios.get(USERS_API, {
      params: { name },
    });

    setUsers(data);
  };

  return (
    <div>
      <h3>Users</h3>

      <button
        className="btn btn-primary mb-3"
        onClick={findAllUsers}
      >
        Users
      </button>

      <div className="d-flex gap-2 mb-3">
        <select
          className="form-select"
          value={role}
          onChange={(e) => findUsersByRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
          <option value="TA">Assistants</option>
          <option value="USER">Users</option>
        </select>

        <input
          className="form-control"
          placeholder="Search by name"
          value={name}
          onChange={(e) => findUsersByName(e.target.value)}
        />
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>
                {user.firstName} {user.lastName}
              </td>
              <td>{user.role}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}