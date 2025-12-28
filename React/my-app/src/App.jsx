import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import SocialLogin from "./components/SocialLogin";
import InputField from "./components/InputField";
import Signup from "./components/Signup";
import ForgotPassword from "./components/ForgotPassword";
import Dashboard from "./components/Dashboard";
import PasswordInput from "./components/PasswordInput";
import PasswordChange from "./components/PasswordChange";
import Admin from "./components/Admin";
import VehicleDetails from "./components/VehicleDetails";
import UpdateCar from "./components/UpdateCar";
import AddVehicle from "./components/AddVehicle";
import ConfirmOrder from "./components/ConfirmOrder";
import GenerateOtpEmail from "./components/GenerateOtpEmail"
import { PayPalScriptProvider } from "@paypal/react-paypal-js";


const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await fetch('http://127.0.0.1:8000/backendapi/get-data/');
    const result = await response.json();
    const users = result.data;

    const user = users.find(user => user.email === email && user.password === password);

    if (email === 'admin@gmail.com' && password === '123') {
      sessionStorage.setItem("isAdmin", "true");
      navigate('/admin');
    } else if (user) {
      sessionStorage.setItem("userName", user.name);
      sessionStorage.setItem("userId", user.id);
      sessionStorage.setItem("isAdmin", "false");
      navigate("/dashboard");
    } else {
      alert("Invalid Email OR Password");
    }
  };

  return (
    <div className="login-container">
      <h2 className="form-title">Log in with</h2>
      <SocialLogin />
      <p className="separator"><span>or</span></p>

      <form className="login-form" onSubmit={handleSubmit}>
        <InputField
          type="email"
          placeholder="Email address"
          icon="mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          type="password"
          placeholder="Password"
          icon="lock"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
<div className="forgot-password-container">
          <Link to="/GenerateOtpEmail" className="forgot-password-link">
            Forgot Password?
          </Link>
        </div>        <button type="submit" className="login-button">Log In</button>
      </form>

      <p className="signup-prompt">
        Don&apos;t have an account? <Link to="/signup" className="signup-link">Sign up</Link>
      </p>
    </div>
  );
};

const App = () => {
  return (
    <PayPalScriptProvider options={{ "client-id": "ASOqEUMbSED82wWx15kjHH0fCwOdv3gFcj5r7XiYEtwV220R3bH6GtuRQy7nTISPbSYxp4XQaskD42HS", currency: "USD" }}>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/PasswordInput" element={<PasswordInput />} />
          <Route path="/PasswordChange" element={<PasswordChange />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/GenerateOtpEmail" element={<GenerateOtpEmail />} />
          <Route path="/add-vehicle" element={<AddVehicle />} />
          <Route path="/VehicleDetails" element={<VehicleDetails />} />
          <Route path="/update-vehicle/:carId" element={<UpdateCar />} />
          <Route path="/confirm-order" element={<ConfirmOrder />} />
        </Routes>
      </Router>
    </PayPalScriptProvider>
  );
};

export default App;
