import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from 'axios';
import "./Signup.css";

const Signup = () => {
   const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();

  const handleSubmit = async (e) => {
        e.preventDefault();
         if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        try{
            const response = await axios.post('http://127.0.0.1:8000/backendapi/save-register-data/', {
                   name,
                   email,
                   phone,
                   password
            });
        console.log('Data saved successfully:', response.data);
         navigate("/");
        }catch (error) {
            console.error("Error response:", error.response);
            alert("email already che ketli var register karish login ma ja");
        }
  };

  return (
    <div className="signup-container">
      <h2 className="form-title">Sign Up</h2>
      <form onSubmit={handleSubmit} className="signup-form">
        <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
        <input type="email" name="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}required />
        <input type="tel" name="phone" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        <input type="password" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}required />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}required />

        <label>
             <input type="checkbox" required />
          I agree to the Terms & Conditions
        </label>

        <button type="submit" className="signup-button">Sign Up</button>
      </form>
      <p className="login-prompt">
        Already have an account? <Link to="/" className="login-link">Log in</Link>
      </p>
    </div>
  );
};

export default Signup;
