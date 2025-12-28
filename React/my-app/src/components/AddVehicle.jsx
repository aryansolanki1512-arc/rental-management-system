import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddVehicle.css"; // Import CSS for styling

const AddVehicle = () => {
  const navigate = useNavigate();

  // ✅ Define state variables for form fields
  const [type, setType] = useState('');
  const [capacity, setCapacity] = useState('');
  const [price, setPrice] = useState('');
  const [distance, setDistance] = useState('');
  const [features, setFeatures] = useState('');
  const [image, setImage] = useState(null); // Store file object, not string

  // ✅ Handle image change correctly
  const handleImageChange = (e) => {
    setImage(e.target.files[0]); // Store the selected file
  };

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("type", type);
    formData.append("capacity", capacity);
    formData.append("price", price);
    formData.append("distance", distance);
    formData.append("features", features);
    formData.append("image", image); // Upload file properly

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/backendapi/add-vehicle/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      console.log("Data saved successfully:", response.data);
      alert("Vehicle Added");
      navigate("/admin");
    } catch (error) {
      console.error("Error response:", error.response);
      alert("Error in adding vehicle");
    }
  };

  return (
    <div className="add-vehicle-container">
      <h2>Add Vehicle</h2>
      <form onSubmit={handleSubmit} className="vehicle-form" encType="multipart/form-data">
        <label>Vehicle Type</label>
        <input
          type="text"
          name="type"
          placeholder="Enter vehicle type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
        />

        <label>Capacity</label>
        <input
          type="text"
          name="capacity"
          placeholder="Enter capacity"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <label>Distance</label>
        <input
          type="text"
          name="distance"
          placeholder="Enter distance"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          required
        />

        <label>Features</label>
        <input
          type="text"
          name="features"
          placeholder="Enter Features"
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          required
        />

        <label>Vehicle Image</label>
        <input type="file" accept="image/*" onChange={handleImageChange} required />

        <div className="button-group">
          <button type="submit" className="submit-btn">Add Vehicle</button>
          <button type="button" className="cancel-btn" onClick={() => navigate("/admin")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVehicle;
