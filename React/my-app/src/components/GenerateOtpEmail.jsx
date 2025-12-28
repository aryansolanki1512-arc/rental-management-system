import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useNavigate } from 'react-router-dom';
import ForgotPassword from './ForgotPassword';
import './GenerateOtpEmail.css';

const GenerateOtpEmail = () => {
  const [email, setEmail] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const navigate = useNavigate();

  // Generate a 4-digit OTP (range: 1000 - 9999)
  const generateOTP = () => {
    return Math.floor(1000 + Math.random() * 9000);
  };

  // Handle sending the OTP email
  const handleSendEmail = (e) => {
    e.preventDefault();

    const otp = generateOTP();

    // EmailJS configuration
    const serviceId = 'service_r5yhjag';
    const templateId = 'template_1q7erz1';
    const publicKey = 'j8sY6RVKbJ4iOtvwd';

    const templateParams = {
      email: email,
      passcode: otp,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
alert(`OTP has been sent to ${email}. Check your inbox!`);

        // Store the generated OTP for later verification
        sessionStorage.setItem('otp', otp);
        sessionStorage.setItem('userEmail', email); // Store email for password reset

        // Show the OTP verification form
        setOtpSent(true);
      })
      .catch((error) => {
        console.error('FAILED...', error);
        alert('Failed to send the email. Please try again.');
      });
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    const storedOtp = sessionStorage.getItem('otp');
    const userEmail = sessionStorage.getItem('userEmail');

    console.log("Verifying OTP:", {
      entered: otpInput,
      stored: storedOtp,
      userEmail: userEmail
    });

    if (parseInt(otpInput, 10) === parseInt(storedOtp, 10)) {
      alert('OTP Verified Successfully!');

      // Instead of using state, let's use sessionStorage which is more reliable
      sessionStorage.setItem('verifiedEmail', userEmail);
      sessionStorage.setItem('otpVerified', 'true');

      console.log("OTP verified, redirecting to ForgotPassword with email:", userEmail);

      // Add a small delay to allow the alert to be seen
      setTimeout(() => {
        navigate('/forgot-password');
      }, 1000);
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="otp-container">
      <h2 className="otp-title">{otpSent ? "Verify OTP" : "Send OTP via Email"}</h2>

      {otpSent ? (
        <>
          <p className="otp-subtitle">Enter the OTP sent to your email:</p>
          <form onSubmit={handleVerifyOtp} className="otp-form">
            <input
              className="otp-input"
              type="text"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              required
              placeholder="Enter OTP"
            />
            <button type="submit" className="otp-button">
              Verify OTP
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="otp-subtitle">Enter Email:</p>
          <form onSubmit={handleSendEmail} className="otp-form">
            <input
              className="otp-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="e.g. user@example.com"
            />
            <button type="submit" className="otp-button">
              Send OTP
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default GenerateOtpEmail;