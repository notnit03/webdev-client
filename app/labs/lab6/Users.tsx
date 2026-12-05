"use client";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "./client";
import type { LabUser } from "./client";
export default function Users() {
  const [users, setUsers] = useState<LabUser[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [error, setError] = useState("");
  const run = async (action: () => Promise<void>) => {
    try {
      setError("");
      await action();
    } catch {
      setError("Unable to reach the server");
    }
  };
  const fetchUsers = () => run(async () => setUsers(await client.findAllUsers()));
  const filterByRole = (next: string) =>
    run(async () => {
      setRole(next);
      setName("");
      setUsers(next ? await client.findUsersByRole(next) : await client.findAllUsers());
    });
  const filterByName = (next: string) =>
    run(async () => {
      setName(next);
      setRole("");
      setUsers(next ? await client.findUsersByPartialName(next) : await client.findAllUsers());
    });
  const createUser = () =>
    run(async () => {
      const user = await client.createUser({
        firstName: "New",
        lastName: `User ${users.length + 1}`,
        username: `newuser${Date.now()}`,
        password: "password123",
        role: "STUDENT",
      });
      setUsers([...users, user]);
    });
  const saveName = (user: LabUser) =>
    run(async () => {
      const [firstName, ...rest] = editName.trim().split(" ");
      const saved = await client.updateUser({
        ...user,
        firstName,
        lastName: rest.join(" ") || user.lastName,
      });
      setUsers(users.map((u) => (u._id === user._id ? saved : u)));
      setEditingId(null);
    });
  const deleteUser = (user: LabUser) =>
    run(async () => {
      await client.deleteUser(user._id);
      setUsers(users.filter((u) => u._id !== user._id));
    });
  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <button
        type="button"
        onClick={createUser}
        className="mb-2 inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm text-white"
      >
        <FaPlus /> Users
      </button>
      <br />
      <input
        value={name}
        onChange={(e) => filterByName(e.target.value)}
        placeholder="Search people"
        className="me-2 mb-2 rounded border border-neutral-300 px-2 py-1"
      />
      <select
        value={role}
        onChange={(e) => filterByRole(e.target.value)}
        className="mb-2 rounded border border-neutral-300 px-2 py-1"
      >
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      {error && <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full max-w-2xl border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="p-2">Name</th>
              <th className="p-2">Role</th>
              <th className="p-2">Email</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="odd:bg-neutral-50">
                <td className="p-2">
                  {editingId === user._id ? (
                    <input
                      autoFocus
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveName(user);
                      }}
                      className="rounded border border-neutral-300 px-2 py-0.5"
                    />
                  ) : (
                    <span
                      className="cursor-pointer"
                      onClick={() => {
                        setEditingId(user._id);
                        setEditName(`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim());
                      }}
                    >
                      {user.firstName} {user.lastName}
                    </span>
                  )}
                </td>
                <td className="p-2">{user.role}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2">
                  <button
                    type="button"
                    onClick={() => deleteUser(user)}
                    className="rounded bg-red-600 px-2 py-0.5 text-sm text-white"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <hr />
    </div>
  );
}
