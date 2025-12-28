import { useState } from "react";
import "./PasswordInput.css";
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

const PasswordChange = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
const uid=sessionStorage.getItem('userId');
console.log(uid);
    const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
     const response = await axios.post('http://127.0.0.1:8000/backendapi/password-changing/', {
                  uid,
                  oldPassword,
                  newPassword
            });
        console.log('Password saved successfully:', response.data);
        alert("Password has been Changed");
         navigate("/");
        }catch (error) {
            alert("Invaild Old Password");
        }
  };

  return (
    <div className="password-form-container">
      <form onSubmit={handleSubmit} className="password-form">
        <label className="password-label">Change Password:</label>
        <input
          type="password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          placeholder="Enter your old password"
          required
          className="password-input"
        />
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Enter your new password"
          required
          className="password-input"
        />
        <button type="submit" className="submit-button">Submit</button>
      </form>
    </div>
  );
};

export default PasswordChange;
