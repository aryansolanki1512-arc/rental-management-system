import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword = () => {
    const navigate = useNavigate();
  const [email, setEmail] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://127.0.0.1:8000/backendapi/get-data/');
        const result = await response.json();
      console.log("Full API Response:", result);

    const users = result.data;
     console.log(users)
     const user = users.find(user => user.email === email);

    if(user)
    {
        sessionStorage.setItem("userEmail", user.email);
        navigate("/PasswordInput");
        }
    else{
        alert("Email Does Not Exist");
        }
  };

  return (
    <div className="forgot-container">
      <h2 className="form-title">Forgot Password?</h2>
      <p>Enter your email to receive a password reset link.</p>
      <form onSubmit={handleSubmit} className="forgot-form">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="reset-button">Reset Password</button>
      </form>
      <p className="back-to-login">
        <Link to="/">Back to Login</Link>
      </p>
    </div>
  );
};

export default ForgotPassword;
