import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaTruckMoving, FaMapMarkerAlt, FaWeightHanging, FaDollarSign } from 'react-icons/fa';
import './VehicleDetails.css';

const VehicleDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const vehicle = location.state?.vehicle;

  if (!vehicle) {
    return <div>Error: No vehicle data found.</div>;
  }

  const handleBooking = () => {
    navigate('/confirm-order', { state: { vehicle } });
  };

  return (
    <div className="vehicle-details-container">
      <h2>{vehicle.type} Details</h2>
      <img src={vehicle.image} alt={vehicle.type} className="vehicle-image" />
      <p><FaWeightHanging /> Capacity: {vehicle.capacity} kg</p>
      <p><FaMapMarkerAlt /> Distance: {vehicle.distance} km</p>
      <p><FaDollarSign /> Price: ${vehicle.price}/day</p>
      <h4>Features:</h4>
      <ul>
        {vehicle.features.map((feature, index) => <li key={index}>{feature}</li>)}
      </ul>
      
      <button className="book-now-btn" onClick={handleBooking}>Book Now</button>
    </div>
  );
};

export default VehicleDetails;
