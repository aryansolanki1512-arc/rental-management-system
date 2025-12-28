import React, { useState, useEffect } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit, FaKey, FaCreditCard, FaShieldAlt, FaHistory } from 'react-icons/fa';
import './Profile.css'; 
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

const Profile = () => {
     const navigate = useNavigate();

  // User profile state
  const [profile, setProfile] = useState({
     fullName: '',
    email: '',
    phone: '',
    address: '',
    profileImage: null,
    memberSince: '',
    completedRentals:null
  });
 useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/backendapi/get-data/");
        const result = await response.json();
        const uid = sessionStorage.getItem("userId");
        const users = result.data;
         const user = users.find(user => user.id === parseInt(id));

        if(user)
        {

        setProfile({
          fullName: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          address: "",
          profileImage: null,
         memberSince: 'March 2024',
           completedRentals: 8

        });
    }} catch (error) {
        console.log("error");
      }
    };

    fetchData();
  }, []);

  // State for edit mode
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({...profile});

  // Payment methods state
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'Credit Card', last4: '4242', expiry: '05/27', isDefault: true },
    { id: 2, type: 'PayPal', email: 'jake.gyllenhaal@example.com', isDefault: false }
  ]);

  // Activity log state
  const [activityLog, setActivityLog] = useState([
    { id: 1, action: 'Login', date: '2025-03-10 09:23 AM', location: 'Los Angeles, CA' },
    { id: 2, action: 'Booking Created', date: '2025-03-08 02:45 PM', location: 'Los Angeles, CA' },
    { id: 3, action: 'Profile Updated', date: '2025-03-05 11:30 AM', location: 'Los Angeles, CA' }
  ]);

    const id=sessionStorage.getItem('userId');
  // Handle form field changes
 const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedProfile((prev) => ({
        ...prev,
        [name]: value, // Ensure this updates the right field
    }));
};
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
        try{
            const response = await axios.post('http://127.0.0.1:8000/backendapi/update-user/', {
            id:parseInt(id),
            name: editedProfile.fullName,
            email: editedProfile.email,
            phone: editedProfile.phone,
            });

        console.log('Data saved successfully:', response.data);
     setProfile(editedProfile);
    setIsEditing(false);
     }catch (error) {
            console.error('Error saving data:', error.response?.data || error.message);
        }

    // In a real app, you would send this data to your backend
  };

  // Handle profile picture change
  const handleProfilePictureChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEditedProfile({
          ...editedProfile,
          profileImage: e.target.result
        });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Handle password change (mocked)
  const handlePasswordChange = () => {
    // In a real app, you would open a modal for password change
   navigate("/PasswordChange");
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>Your Profile</h2>
        {!isEditing && (
          <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
            <FaEdit /> Edit Profile
          </button>
        )}
      </div>

      <div className="profile-content">
        <div className="profile-section user-info">
          <div className="profile-image-container">
            {profile.profileImage ? (
              <img src={profile.profileImage} alt="Profile" className="profile-image" />
            ) : (
              <div className="profile-image-placeholder">
                {profile.fullName.charAt(0)}
              </div>
            )}
            {isEditing && (
              <div className="profile-image-upload">
                <label htmlFor="profile-image-input" className="upload-label">
                  Change Photo
                </label>
                <input
                  id="profile-image-input"
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePictureChange}
                  className="upload-input"
                />
              </div>
            )}
          </div>

          {isEditing ? (
            <form className="edit-profile-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={editedProfile.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={editedProfile.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={editedProfile.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={editedProfile.address}
                  onChange={handleChange}
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="save-btn">Save Changes</button>
                <button type="button" className="cancel-btn" onClick={() => {
                  setIsEditing(false);
                  setEditedProfile({...profile});
                }}>Cancel</button>
              </div>
            </form>
          ) : (
            <div className="profile-details">
              <div className="detail-item">
                <FaUser className="detail-icon" />
                <div className="detail-content">
                  <h4>Full Name</h4>
                  <p>{profile.fullName}</p>
                </div>
              </div>
              <div className="detail-item">
                <FaEnvelope className="detail-icon" />
                <div className="detail-content">
                  <h4>Email</h4>
                  <p>{profile.email}</p>
                </div>
              </div>
              <div className="detail-item">
                <FaPhone className="detail-icon" />
                <div className="detail-content">
                  <h4>Phone</h4>
                  <p>{profile.phone}</p>
                </div>
              </div>
              <div className="detail-item">
                <FaMapMarkerAlt className="detail-icon" />
                <div className="detail-content">
                  <h4>Address</h4>
                  <p>{profile.address}</p>
                </div>
              </div>
              <div className="detail-item">
                <FaHistory className="detail-icon" />
                <div className="detail-content">
                  <h4>Member Since</h4>
                  <p>{profile.memberSince}</p>
                </div>
              </div>
              <div className="detail-item">
                <FaHistory className="detail-icon" />
                <div className="detail-content">
                  <h4>Completed Rentals</h4>
                  <p>{profile.completedRentals}</p>
                </div>
              </div>
              <button className="change-password-btn" onClick={handlePasswordChange}>
                <FaKey /> Change Password
              </button>
            </div>
          )}
        </div>

        <div className="profile-section payment-methods">
          <div className="section-header">
            <h3>Payment Methods</h3>
            <button className="add-payment-btn">
              <FaCreditCard /> Add New
            </button>
          </div>
          <div className="payment-methods-list">
            {paymentMethods.map(method => (
              <div key={method.id} className={`payment-method-card ${method.isDefault ? 'default' : ''}`}>
                <div className="payment-method-info">
                  <div className="payment-method-type">
                    {method.type === 'Credit Card' ? (
                      <FaCreditCard className="payment-icon" />
                    ) : (
                      <span className="payment-icon paypal">PayPal</span>
                    )}
                    <h4>{method.type}</h4>
                  </div>
                  <div className="payment-method-details">
                    {method.type === 'Credit Card' ? (
                      <p>•••• •••• •••• {method.last4}</p>
                    ) : (
                      <p>{method.email}</p>
                    )}
                    {method.expiry && <p>Expires: {method.expiry}</p>}
                  </div>
                </div>
                <div className="payment-method-actions">
                  {method.isDefault ? (
                    <span className="default-badge">Default</span>
                  ) : (
                    <button className="set-default-btn">Set as Default</button>
                  )}
                  <button className="delete-btn">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-section security">
          <div className="section-header">
            <h3>Security</h3>
            <FaShieldAlt className="section-icon" />
          </div>
          <div className="security-options">
            <div className="security-option">
              <div className="option-info">
                <h4>Two-Factor Authentication</h4>
                <p>Enhance your account security with 2FA</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="security-option">
              <div className="option-info">
                <h4>Login Notifications</h4>
                <p>Get alerted on new device logins</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="profile-section activity-log">
          <div className="section-header">
            <h3>Recent Activity</h3>
            <FaHistory className="section-icon" />
          </div>
          <div className="activity-list">
            {activityLog.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-content">
                  <h4>{activity.action}</h4>
                  <p>{activity.date}</p>
                  <p>From: {activity.location}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="view-all-btn">View All Activity</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;