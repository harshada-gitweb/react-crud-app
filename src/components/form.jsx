import { useEffect, useState } from "react";

const initialState = {
  name: "",
  mobile: "",
  email: "",
  gender: "",
};

function form({ addUser, editUser, search, setSearch }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editUser) {
      setForm(editUser);
    }
  }, [editUser]);

  const validate = () => {
    let err = {};

    if (!form.name.trim()) err.name = "Name required";

    if (!/^[6-9]\d{9}$/.test(form.mobile))
      err.mobile = "Enter valid mobile number";

    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email))
      err.email = "Enter valid email";

    if (!form.gender) err.gender = "Select gender";

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    addUser(form);

    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <span>{errors.name}</span>

      <input
        placeholder="Mobile"
        value={form.mobile}
        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
      />
      <span>{errors.mobile}</span>

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <span>{errors.email}</span>

      <select
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <span>{errors.gender}</span>

      <div className="action-row">
        <button type="submit">{editUser ? "Update User" : "Add User"}</button>

        <input
          type="text"
          placeholder="🔍 Search by Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />
      </div>
    </form>
  );
}

export default form;
