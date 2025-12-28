import React, { useState, useEffect } from 'react';
import './History.css';

const History = () => {
  const [rentalHistory, setRentalHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const uid = sessionStorage.getItem("userId");
  console.log(uid);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/backendapi/get-order-data/');
        const result = await response.json();
        console.log(result);

        // Filter based on uid
        const filteredData = result.data.filter(item => item.uid == uid);

        setRentalHistory(filteredData.map(item => ({
          id: item.id,
          vehicleType: item.vehicle,
          location: item.location,
          payment_method:item.payment_method
        })));
      } catch (error) {
        console.error('Failed to fetch rental history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  return (
    <div className="history-section">
      <h2>Your Rental History</h2>

      {loading ? (
        <div className="loading-spinner">Loading history...</div>
      ) : rentalHistory.length > 0 ? (
        <div className="history-table-container">
          <table className="history-table">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Location</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {rentalHistory.map(rental => (
                <tr key={rental.id}>
                  <td>{rental.vehicleType}</td>
                  <td>{rental.location}</td>
                  <td>{rental.payment_method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-history">
          <p>No rental history found.</p>
        </div>
      )}
    </div>
  );
};

export default History;
