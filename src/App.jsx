import { useEffect, useState } from "react";
import Form from "./components/form";
import UserTable from "./components/userTable";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("users"));
    if (stored) setUsers(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const addUser = (user) => {
    if (editUser) {
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
      setEditUser(null);
      toast.success("User updated successfully!");
    } else {
      setUsers([...users, { ...user, id: Date.now() }]);
      toast.success("User added successfully!");
    }
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
    toast.success("User deleted successfully!");
  };

  const editData = (user) => {
    setEditUser(user);
  };

  return (
    <div className="container">
      <h1>React CRUD Application</h1>

      <Form
        addUser={addUser}
        editUser={editUser}
        search={search}
        setSearch={setSearch}
      />

      <UserTable
        users={users.filter((user) =>
          user.name.toLowerCase().includes(search.toLowerCase()),
        )}
        deleteUser={deleteUser}
        editData={editData}
      />

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;
