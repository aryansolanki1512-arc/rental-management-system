import React, { useState, useEffect } from 'react';
import { FaFilter, FaMapMarkerAlt, FaTruckMoving, FaWeightHanging, FaDollarSign } from 'react-icons/fa';
import './Vehicles.css';
import { useNavigate } from 'react-router-dom';

const Vehicles = () => {
    const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    vehicleType: '',
    minCapacity: '',
    maxPrice: '',
    maxDistance: '',
  });
  const handleViewDetails = (vehicle) => {
    navigate('/VehicleDetails', { state: { vehicle } });
  };
  
  // Fetch vehicles data
   useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://127.0.0.1:8000/backendapi/get-car-data/');
        const result = await response.json();
        console.log("Full API Response:", result);

        const car = result.cardata;
        console.log(car)
        const mockVehicles = [];

        for (const key in car) {
          mockVehicles.push({
            id:car[key].id,
            type: car[key].type,
            capacity: car[key].capacity,
            price: car[key].price,
            priceFormatted: car[key].price,
            distance: car[key].distance,
            distanceFormatted: car[key].distance,
            image: car[key].image,
            features: [car[key].features],
            available: true,
            rating: 4.5,
            reviews: 32
          });
        }

        setVehicles(mockVehicles);
        setFilteredVehicles(mockVehicles);
         } catch (error) {
        console.error('Error fetching vehicles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);
  // Filter vehicles based on user selections
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value
    });
    
    // Apply filters
    applyFilters({
      ...filters,
      [name]: value
    });
  };
  
  const applyFilters = (currentFilters) => {
    let filtered = [...vehicles];
    
    // Filter by vehicle type
    if (currentFilters.vehicleType) {
      filtered = filtered.filter(vehicle => 
        vehicle.type.toLowerCase().includes(currentFilters.vehicleType.toLowerCase())
      );
    }
    
    // Filter by capacity
    if (currentFilters.minCapacity) {
      filtered = filtered.filter(vehicle => {
        const capacity = parseInt(vehicle.capacity);
        return !isNaN(capacity) && capacity >= parseInt(currentFilters.minCapacity);
      });
    }
    
    // Filter by price
    if (currentFilters.maxPrice) {
      filtered = filtered.filter(vehicle => 
        vehicle.price <= parseInt(currentFilters.maxPrice)
      );
    }
    
    // Filter by distance
    if (currentFilters.maxDistance) {
      filtered = filtered.filter(vehicle => 
        vehicle.distance <= parseFloat(currentFilters.maxDistance)
      );
    }
    
    setFilteredVehicles(filtered);
  };
  
  // Clear all filters
  const clearFilters = () => {
    setFilters({
      vehicleType: '',
      minCapacity: '',
      maxPrice: '',
      maxDistance: '',
    });
    setFilteredVehicles(vehicles);
  };
  
  return (
    <div className="vehicles-container">
      <h2>Find Rental Vehicles</h2>
      
      <div className="vehicles-layout">
        {/* Filter Sidebar */}
        <div className="filters-sidebar">
          <div className="filters-header">
            <h3><FaFilter /> Filters</h3>
            <button className="clear-filters-btn" onClick={clearFilters}>Clear All</button>
          </div>
          
          <div className="filter-group">
            <label htmlFor="vehicleType">Vehicle Type</label>
            <select 
              id="vehicleType" 
              name="vehicleType" 
              value={filters.vehicleType}
              onChange={handleFilterChange}
            >
              <option value="">All Types</option>
              <option value="van">Van</option>
              <option value="truck">Truck</option>
              <option value="pickup">Pickup</option>
              <option value="box">Box Truck</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label htmlFor="minCapacity">
              <FaWeightHanging /> Minimum Capacity (kg)
            </label>
            <input 
              type="number" 
              id="minCapacity" 
              name="minCapacity" 
              value={filters.minCapacity}
              onChange={handleFilterChange}
              placeholder="Min Capacity"
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="maxPrice">
              <FaDollarSign /> Maximum Price ($/day)
            </label>
            <input 
              type="number" 
              id="maxPrice" 
              name="maxPrice" 
              value={filters.maxPrice}
              onChange={handleFilterChange}
              placeholder="Max Price"
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="maxDistance">
              <FaMapMarkerAlt /> Maximum Distance (km)
            </label>
            <input 
              type="number" 
              id="maxDistance" 
              name="maxDistance" 
              value={filters.maxDistance}
              onChange={handleFilterChange}
              placeholder="Max Distance"
            />
          </div>
        </div>
        
        {/* Vehicle Listings */}
        <div className="vehicles-list">
          {loading ? (
            <div className="loading-spinner">Loading vehicles...</div>
          ) : filteredVehicles.length > 0 ? (
            filteredVehicles.map(vehicle => (
              <div className={`vehicle-card ${!vehicle.available ? 'unavailable' : ''}`} key={vehicle.id}>
                <div className="vehicle-image">
                  <img src={vehicle.image} alt={vehicle.type} />
                  {!vehicle.available && <div className="unavailable-badge">Currently Unavailable</div>}
                </div>
                
                <div className="vehicle-details">
                  <h3 className="vehicle-title">{vehicle.type}</h3>
                  <div className="vehicle-rating">
                    ★ {vehicle.rating} ({vehicle.reviews} reviews)
                  </div>
                  
                  <div className="vehicle-info">
                    <p><FaTruckMoving /> Capacity: {vehicle.capacity}</p>
                    <p><FaMapMarkerAlt /> Distance: {vehicle.distanceFormatted}</p>
                    <p><FaDollarSign /> Price: {vehicle.priceFormatted}</p>
                  </div>
                  
                  <div className="vehicle-features">
                    <h4>Features:</h4>
                    <ul>
                      {vehicle.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="vehicle-actions">
                  <button
                  className="view-details-btn"
                 onClick={() => handleViewDetails(vehicle)}
                >
                   View Details
                </button>
                 <button
                  className="book-now-btn"
                  disabled={!vehicle.available}
                  onClick={() => navigate(`/confirm-order?vehicleId=${vehicle.id}&type=${vehicle.type}&capacity=${vehicle.capacity}&price=${vehicle.price}&distance=${vehicle.distance}`)}
                    >
                    Book Now
                    </button>

                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <h3>No vehicles match your search criteria</h3>
              <p>Try adjusting your filters or search terms</p>
              <button className="clear-filters-btn" onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Vehicles;