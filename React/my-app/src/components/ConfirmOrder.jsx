import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { PayPalButtons } from "@paypal/react-paypal-js";
import './ConfirmOrder.css';

const ConfirmOrder = ({ onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const vehicle = {
    id: searchParams.get('vehicleId'),
    type: searchParams.get('type'),
    capacity: searchParams.get('capacity'),
    price: searchParams.get('price'),
    distance: searchParams.get('distance'),
  };

  const uid = sessionStorage.getItem("userId");

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    pickupLocation: '',
    paymentMethod: 'paypal', // default
    specialRequirements: ''
  });

  const [checkout, setCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isFormValid = formData.firstName && formData.lastName && formData.email && formData.phone && formData.pickupLocation;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  const handleBooking = async (paymentStatus = "pending") => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await axios.post('http://localhost:8000/backendapi/get-order/', {
        uid: parseInt(uid),
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        pickup_location: formData.pickupLocation,
        vehicle_id: parseInt(vehicle.id),
        vehicle: vehicle.type,
        payment_method: formData.paymentMethod,
      });

      console.log('Order confirmed:', response.data);
      alert("Order Confirmed!");
      navigate("/dashboard");

    } catch (error) {
      console.error('Error submitting booking:', error);
      setErrorMessage(error.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmClick = () => {
    if (formData.paymentMethod === "cod") {
      handleBooking("pending");
    } else {
      setCheckout(true);
    }
  };

  return (
    <div className="booking-form-overlay">
      <div className="booking-form-container">
        <div className="booking-form-header">
          <h2>Book {vehicle.type}</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="vehicle-summary">
          <h3>Vehicle Details</h3>
          <p><strong>Type:</strong> {vehicle.type}</p>
          <p><strong>Capacity:</strong> {vehicle.capacity}</p>
          <p><strong>Price:</strong> ₹{vehicle.price}</p>
          <p><strong>Distance:</strong> {vehicle.distance}</p>
        </div>

        {errorMessage && (
          <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>
            {errorMessage}
          </div>
        )}

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name*</label>
              <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name*</label>
              <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email*</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number*</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="pickupLocation">Pickup Location*</label>
            <input type="text" id="pickupLocation" name="pickupLocation" value={formData.pickupLocation} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="paymentMethod">Payment Method*</label>
            <select id="paymentMethod" name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
              <option value="paypal">PayPal</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>

          <div className="form-buttons">
            <button type="button" className="cancel-button" onClick={handleCancel}>Cancel</button>

            {!checkout && formData.paymentMethod === "paypal" ? (
              <button
                type="button"
                className="submit-button"
                disabled={!isFormValid || isSubmitting}
                onClick={handleConfirmClick}
              >
                {isSubmitting ? 'Processing...' : 'Proceed to PayPal'}
              </button>
            ) : formData.paymentMethod === "cod" ? (
              <button
                type="button"
                className="submit-button"
                disabled={!isFormValid || isSubmitting}
                onClick={handleConfirmClick}
              >
                {isSubmitting ? 'Booking...' : 'Confirm Booking (COD)'}
              </button>
            ) : null}
          </div>

          {checkout && formData.paymentMethod === "paypal" && (
            <div className="paypal-container" style={{ marginTop: "1rem" }}>
              <PayPalButtons
                style={{ layout: 'vertical' }}
                createOrder={(data, actions) => {
                  return actions.order.create({
                    purchase_units: [{
                      description: `${vehicle.type} Booking`,
                      amount: {
                        currency_code: 'USD',
                        value: vehicle.price.toString(),
                      }
                    }]
                  });
                }}
                onApprove={(data, actions) => {
                  return actions.order.capture().then((details) => {
                    console.log('Payment Approved:', details);
                    handleBooking("paid");
                  });
                }}
                onError={(err) => {
                  console.error('PayPal Error:', err);
                  setErrorMessage("Payment failed. Please try again.");
                }}
              />
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ConfirmOrder;
