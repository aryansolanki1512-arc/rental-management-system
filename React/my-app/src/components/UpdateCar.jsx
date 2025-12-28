import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./UpdateCar.css";

const UpdateCar = () => {
  const navigate = useNavigate();
  const { carId } = useParams(); // Get car ID from URL

  // State Variables
  const [carData, setCarData] = useState({
    type: "",
    capacity: "",
    price: "",
    distance: "",
    features: "",
  });
  const [image, setImage] = useState(null);

  // Fetch vehicle data
  useEffect(() => {
    const fetchCarData = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/backendapi/get-car-data/");
        const result = await response.json();
        const vehicle = result.cardata.find((vehicle) => vehicle.id === parseInt(carId, 10));

        if (vehicle) {
          setCarData({
            type: vehicle.type,
            capacity: vehicle.capacity,
            price: vehicle.price,
            distance: vehicle.distance,
            features: vehicle.features,
          });
        } else {
          alert("Vehicle not found");
          navigate("/admin");
        }
      } catch (error) {
        console.error("Error fetching car data:", error);
        alert("Error fetching vehicle data");
      }
    };

    fetchCarData();
  }, [carId, navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setCarData({ ...carData, [e.target.name]: e.target.value });
  };

  // Handle image change
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("cid",parseInt(carId))
    formData.append("type", carData.type);
    formData.append("capacity", carData.capacity);
    formData.append("price", carData.price);
    formData.append("distance", carData.distance);
    formData.append("features", carData.features);
    if (image) formData.append("image", image);

    try {
      await axios.post(`http://127.0.0.1:8000/backendapi/update-vehicle/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Vehicle updated successfully!");
      navigate("/admin");
    } catch (error) {
      console.error("Error updating vehicle:", error.response || error);
      alert("Error updating vehicle");
    }
  };

  return (
    <div className="update-vehicle-container">
      <h2>Update Vehicle</h2>
     <form onSubmit={handleSubmit} className="vehicle-form" encType="multipart/form-data">
        <label>Vehicle Type</label>
        <input type="text" name="type" value={carData.type} onChange={handleChange} required />

        <label>Capacity</label>
        <input type="text" name="capacity" value={carData.capacity} onChange={handleChange} required />

        <label>Price</label>
        <input type="text" name="price" value={carData.price} onChange={handleChange} required />

        <label>Distance</label>
        <input type="text" name="distance" value={carData.distance} onChange={handleChange} required />

        <label>Features</label>
        <input type="text" name="features" value={carData.features} onChange={handleChange} required />

        <label>Vehicle Image</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />

        <button type="submit" className="submit-btn">Update Vehicle</button>
        <button type="button" className="cancel-btn" onClick={() => navigate("/admin")}>Cancel</button>
      </form>
    </div>
  );
};

export default UpdateCar;
