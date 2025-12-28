import { useNavigate } from "react-router-dom";
import "./Admin.css";
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Admin = () => {
  // Initialize the navigate function
  const navigate = useNavigate();
 const [loading, setLoading] = useState(false);
  const [cars, setCars] = useState([]);
 const [users, setUsers] = useState([]);
  // Function to handle logout
  const handleLogout = () => {
    // You can add any logout logic here (clearing tokens, etc.)
    // For example:
    // localStorage.removeItem("authToken");

    // Navigate to login page - navigate to root which has the Login component
    navigate("/");
  };

  useEffect(() => {
    const isAdmin = sessionStorage.getItem("isAdmin");

    if (isAdmin !== "true") {
      navigate("/");
    }
  }, [navigate]);

 useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://127.0.0.1:8000/backendapi/get-car-data/");
        const result = await response.json();
        console.log("Full API Response:", result);

        if (result.cardata) {
          setCars(result.cardata); // Store car data
        }
      } catch (error) {
        console.error("Error fetching vehicles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);
 useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://127.0.0.1:8000/backendapi/get-data/");
        const result = await response.json();
        console.log("User Data API Response:", result);

        if (result.data) {
          setUsers(result.data);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

const handleSubmit = async (uid) => {
    try {
        const response = await axios.post('http://127.0.0.1:8000/backendapi/remove-user/', {
            uid: uid
        });

        console.log('User Has Been Removed:', response.data);
        alert("User Has Been Removed");

        setUsers(users.filter(user => user.id !== uid));
    } catch (error) {
        console.error("Error removing user:", error);
        alert("Error removing user");
    }
};


const handleDelete = async (vid) => {
    try {
        const response = await axios.post('http://127.0.0.1:8000/backendapi/remove-vehicle/', {
            vid: vid
        });

        console.log('Vehicle Has Been Removed:', response.data);
        alert("Vehicle Has Been Removed");

        setCars(cars.filter(car => car.id !== vid));
    } catch (error) {
        console.error("Error removing vehicle:", error);
        alert("Error removing vehicle");
    }
};

  return (
    <div className="admin-container">

      {/* Main Content */}
      <div className="main-content">
        <div className="top-bar">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>

        {/* Rest of your component remains the same */}
        {/* Statistics Section */}
        <div className="stats-container">
          <div className="stat-box">
            <h3>Users</h3>
            <span>{users.length}</span>
            <p>Total Registered</p>
          </div>
          <div className="stat-box">
            <h3>Orders</h3>
            <span>340</span>
            <p>In Last 30 Days</p>
          </div>
          <div className="stat-box">
            <h3>Vehicles</h3>
            <span>{cars.length}</span>
            <p>Available for Rent</p>
          </div>
          <div className="stat-box">
            <h3>Reports</h3>
            <span>50</span>
            <p>Pending Review</p>
          </div>
        </div>

        {/* Table for Vehicle Rental Requests */}
        <div className="table-container">
           <h2>Vehicle Available</h2>
            <button className="add-btn" onClick={() => navigate("/add-vehicle")}>Add Vehicle</button>

          <table className="requests-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Vehicle Type</th>
                <th>Vehicle Capacity</th>
                <th>Price</th>
                <th>Distance</th>
                <th>Status</th>
                <th>Update</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
                  {cars.length > 0 ? (
                  cars.map((car, index) => (
                    <tr key={index}>
                      <td>{car.id}</td>
                      <td>{car.type}</td>
                      <td>{car.capacity}</td>
                      <td>{car.price}</td>
                      <td>{car.distance}</td>
                      <td><span className="status available">Available</span></td>
                        <td> <button
                        onClick={() => navigate(`/update-vehicle/${car.id}`)}
                        className="action-btn remove">
                        Update
                      </button></td>
                      <td>
                    <button onClick={() => handleDelete(car.id)} className="action-btn remove">Remove Vehicle</button>
                </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No vehicles available</td>
                  </tr>
                )}
            </tbody>
          </table>
        </div>


        {/* Reports Section */}
        <div className="table-container">
          <h2>User Details</h2>
          <table className="reports-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Password</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
    {users.length > 0 ? (
        users.map((user, index) => (
            <tr key={index}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.password}</td>
                <td>
                    <button onClick={() => handleSubmit(user.id)} className="action-btn remove">Remove User</button>
                </td>
            </tr>
        ))
    ) : (
        <tr>
            <td colSpan="5">No users found</td>
        </tr>
    )}
</tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;