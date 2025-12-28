import { useState } from "react";
import "./PasswordInput.css";
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

const PasswordInput = () => {
  const [password, setPassword] = useState("");
    const navigate = useNavigate();
     const uemail=sessionStorage.getItem('userEmail');

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
     const response = await axios.post('http://127.0.0.1:8000/backendapi/update-password/', {
                  uemail,
                  password
            });
        console.log('Password saved successfully:', response.data);
        alert("Password Has Been Changed");
          sessionStorage.removeItem("userEmail");
         navigate("/");
        }catch (error) {
            console.error("Error response:", error.response);
        }
  };

  return (
    <div className="password-form-container">
      <form onSubmit={handleSubmit} className="password-form">
        <label className="password-label">Enter Reset Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
          className="password-input"
        />
        <button type="submit" className="submit-button">Submit</button>
      </form>
    </div>
  );
};

export default PasswordInput;
