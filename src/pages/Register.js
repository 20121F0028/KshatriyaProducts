import axios from "axios";
import { useState } from "react";
import "./Form.css";

function Register() {
  const [data, setData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    axios.post("http://localhost:5000/register", data)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Register</h2>

        <input name="first_name" placeholder="First Name" onChange={handleChange} />
        <input name="last_name" placeholder="Last Name" onChange={handleChange} />

        <input name="email" placeholder="Email *" onChange={handleChange} required />
        <input name="phone" placeholder="Phone *" onChange={handleChange} required />

        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        <button className="btn" onClick={handleSubmit}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;