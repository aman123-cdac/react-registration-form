import React, { useState } from "react";
import { createUser } from "../services/userservice";
import "../css/register.css";

function UserForm({ refresh }) {

  const [user, setUser] = useState({
    companyName: "",
    authName: "",
    designation: "",
    email: "",
    password: "",
    mobileNo: "",
    companyStatus: "Pending"
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // 🔐 VALIDATION LOGIC
  const validate = () => {
    let temp = {};

    if (!user.companyName || user.companyName.length < 3)
      temp.companyName = "Company name must be at least 3 characters";

    if (!user.authName)
      temp.authName = "Auth name is required";

    if (!user.designation)
      temp.designation = "Designation is required";

    if (!user.email)
      temp.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email))
      temp.email = "Invalid email format";

    if (!user.password || user.password.length < 6)
      temp.password = "Password must be at least 6 characters";

    if (!/^[0-9]{10}$/.test(user.mobileNo))
      temp.mobileNo = "Mobile number must be exactly 10 digits";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    createUser(user)
      .then(() => {
        alert("User registered successfully & email sent");
        refresh();
        setUser({
          companyName: "",
          authName: "",
          designation: "",
          email: "",
          password: "",
          mobileNo: "",
          companyStatus: "Pending"
        });
        setErrors({});
      })
      .catch(err => alert(err))
      .finally(() => setLoading(false));
  };

  return (
    <div className="dv_form">
      <form onSubmit={handleSubmit} noValidate>

        <label><b>Company Name:</b></label>
        <input name="companyName" value={user.companyName} onChange={handleChange} placeholder="Company Name" />
        <span className="error">{errors.companyName}</span>
        <br /><br />
        <label><b>Auth Name:</b></label>
        <input name="authName" value={user.authName} onChange={handleChange} placeholder="Auth Name" />
        <span className="error">{errors.authName}</span>
        <br /><br />
        <label><b>Designation:</b></label>
        <input name="designation" value={user.designation} onChange={handleChange} placeholder="Designation" />
        <span className="error">{errors.designation}</span>
        <br /><br />
        <label><b>Email:</b></label>
        <input name="email" value={user.email} onChange={handleChange} placeholder="Email" />
        <span className="error">{errors.email}</span>
        <br /><br />
        <label><b>Password:</b></label>
        <input type="password" name="password" value={user.password} onChange={handleChange} placeholder="Password" />
        <span className="error">{errors.password}</span>
        <br /><br />
        <label><b>Mobile No:</b></label>
        <input name="mobileNo" value={user.mobileNo} onChange={handleChange} placeholder="Mobile No" />
        <span className="error">{errors.mobileNo}</span>
        <br /><br />
        <label><b>Status: </b></label>
        <select name="companyStatus" value={user.companyStatus} onChange={handleChange}>
          <option>Pending</option>
          <option>Active</option>
          <option>Blocked</option>
        </select>

        <br /><br />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

      </form>
    </div>
  );
}

export default UserForm;
