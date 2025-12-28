import React, { useState, useEffect } from 'react';
import { FaCalendarAlt, FaClock, FaCheck, FaTimes, FaSpinner, FaInfoCircle, FaPrint, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import './MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Fetch bookings data
  useEffect(() => {
    // In production, replace with actual API call
    const fetchBookings = async () => {
      setLoading(true);
      try {
        // Mock data - replace with API call
        const mockBookings = [
          {
            id: 'BK-2025-001',
            vehicleType: 'Small Van',
            vehicleImage: 'https://via.placeholder.com/100x80?text=Small+Van',
            startDate: '2025-03-15',
            endDate: '2025-03-16',
            startTime: '10:00 AM',
            endTime: '09:00 AM',
            duration: '23 hours',
            status: 'confirmed',
            price: 45.00,
            location: '123 Main St, Anytown',
            returnLocation: '123 Main St, Anytown',
            features: ['GPS', 'Air Conditioning'],
            paymentMethod: 'Credit Card (**** 4582)',
            bookingDate: '2025-03-01'
          },
          {
            id: 'BK-2025-002',
            vehicleType: 'Medium Truck',
            vehicleImage: 'https://via.placeholder.com/100x80?text=Medium+Truck',
            startDate: '2025-03-20',
            endDate: '2025-03-21',
            startTime: '09:00 AM',
            endTime: '06:00 PM',
            duration: '1 day, 9 hours',
            status: 'pending',
            price: 75.00,
            location: '456 Oak Ave, Somewhere',
            returnLocation: '456 Oak Ave, Somewhere',
            features: ['Dolly', 'Loading Ramp', 'GPS'],
            paymentMethod: 'PayPal',
            bookingDate: '2025-03-05'
          },
          {
            id: 'BK-2025-003',
            vehicleType: 'Box Truck',
            vehicleImage: 'https://via.placeholder.com/100x80?text=Box+Truck',
            startDate: '2025-02-28',
            endDate: '2025-03-01',
            startTime: '08:00 AM',
            endTime: '08:00 AM',
            duration: '1 day',
            status: 'completed',
            price: 95.00,
            location: '789 Pine Rd, Elsewhere',
            returnLocation: '789 Pine Rd, Elsewhere',
            features: ['Hydraulic Lift', 'Moving Supplies', 'GPS'],
            paymentMethod: 'Credit Card (**** 7390)',
            bookingDate: '2025-02-15'
          },
          {
            id: 'BK-2025-004',
            vehicleType: 'Pickup Truck',
            vehicleImage: 'https://via.placeholder.com/100x80?text=Pickup+Truck',
            startDate: '2025-03-10',
            endDate: '2025-03-10',
            startTime: '10:00 AM',
            endTime: '06:00 PM',
            duration: '8 hours',
            status: 'cancelled',
            price: 60.00,
            location: '101 Elm St, Nowhere',
            returnLocation: '101 Elm St, Nowhere',
            features: ['All Wheel Drive', 'GPS'],
            paymentMethod: 'Credit Card (**** 2345)',
            bookingDate: '2025-03-02',
            cancellationReason: 'Weather conditions'
          },
          {
            id: 'BK-2025-005',
            vehicleType: 'Large Truck',
            vehicleImage: 'https://via.placeholder.com/100x80?text=Large+Truck',
            startDate: '2025-03-25',
            endDate: '2025-03-27',
            startTime: '09:00 AM',
            endTime: '06:00 PM',
            duration: '2 days, 9 hours',
            status: 'confirmed',
            price: 240.00,
            location: '222 Maple Dr, Anyplace',
            returnLocation: '222 Maple Dr, Anyplace',
            features: ['Hydraulic Lift', 'Moving Blankets', 'Dolly', 'GPS'],
            paymentMethod: 'Credit Card (**** 8901)',
            bookingDate: '2025-03-07'
          }
        ];

        setBookings(mockBookings);
        setFilteredBookings(mockBookings);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Filter bookings based on status
  useEffect(() => {
    let filtered = [...bookings];

    // Apply status filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(booking => booking.status === activeFilter);
    }

    // Apply search term
    if (searchTerm) {
      filtered = filtered.filter(booking =>
        booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.vehicleType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBookings(filtered);
  }, [bookings, activeFilter, searchTerm]);

  // Format date to display nicely
  const formatDate = (dateString) => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Get status badge based on booking status
  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed':
        return <span className="status-badge confirmed"><FaCheck /> Confirmed</span>;
      case 'pending':
        return <span className="status-badge pending"><FaSpinner /> Pending</span>;
      case 'completed':
        return <span className="status-badge completed"><FaCheck /> Completed</span>;
      case 'cancelled':
        return <span className="status-badge cancelled"><FaTimes /> Cancelled</span>;
      default:
        return <span className="status-badge">{status}</span>;
    }
  };

  // View booking details
  const viewBookingDetails = (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  // Cancel booking
  const cancelBooking = (bookingId) => {
    // In production, this would be an API call
    const updatedBookings = bookings.map(booking => {
      if (booking.id === bookingId) {
        return { ...booking, status: 'cancelled', cancellationReason: 'User cancelled' };
      }
      return booking;
    });

    setBookings(updatedBookings);
    setShowDetailsModal(false);
  };

  // Modal for booking details
  const BookingDetailsModal = () => {
    if (!selectedBooking) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Booking Details - {selectedBooking.id}</h3>
            <button className="close-modal-btn" onClick={() => setShowDetailsModal(false)}>×</button>
          </div>

          <div className="modal-body">
            <div className="booking-detail-row">
              <img
                src={selectedBooking.vehicleImage}
                alt={selectedBooking.vehicleType}
                className="booking-detail-image"
              />
              <div className="booking-detail-info">
                <h4>{selectedBooking.vehicleType}</h4>
                {getStatusBadge(selectedBooking.status)}
                <p>Booked on: {formatDate(selectedBooking.bookingDate)}</p>
              </div>
            </div>

            <div className="booking-detail-section">
              <h4>Rental Details</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Pickup Date:</span>
                  <span className="detail-value">{formatDate(selectedBooking.startDate)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Pickup Time:</span>
                  <span className="detail-value">{selectedBooking.startTime}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Return Date:</span>
                  <span className="detail-value">{formatDate(selectedBooking.endDate)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Return Time:</span>
                  <span className="detail-value">{selectedBooking.endTime}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Duration:</span>
                  <span className="detail-value">{selectedBooking.duration}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Price:</span>
                  <span className="detail-value">${selectedBooking.price.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="booking-detail-section">
              <h4>Location Details</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Pickup Location:</span>
                  <span className="detail-value">{selectedBooking.location}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Return Location:</span>
                  <span className="detail-value">{selectedBooking.returnLocation}</span>
                </div>
              </div>
            </div>

            <div className="booking-detail-section">
              <h4>Vehicle Features</h4>
              <ul className="feature-list">
                {selectedBooking.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="booking-detail-section">
              <h4>Payment Information</h4>
              <p>Payment Method: {selectedBooking.paymentMethod}</p>
            </div>

            {selectedBooking.cancellationReason && (
              <div className="booking-detail-section cancellation-reason">
                <h4>Cancellation Reason</h4>
                <p>{selectedBooking.cancellationReason}</p>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <div className="modal-actions">
              <button className="print-btn">
                <FaPrint /> Print Details
              </button>
              <button className="download-btn">
                <FaDownload /> Download Receipt
              </button>
              {selectedBooking.status === 'confirmed' || selectedBooking.status === 'pending' ? (
                <button
                  className="cancel-booking-btn"
                  onClick={() => cancelBooking(selectedBooking.id)}
                >
                  <FaTimes /> Cancel Booking
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bookings-container">
      <h2><FaCalendarAlt /> My Bookings</h2>

      <div className="bookings-actions">
        <div className="bookings-search">
          <input
            type="text"
            placeholder="Search by booking ID, vehicle type, location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="bookings-filters">
          <button
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${activeFilter === 'confirmed' ? 'active' : ''}`}
            onClick={() => setActiveFilter('confirmed')}
          >
            Confirmed
          </button>
          <button
            className={`filter-btn ${activeFilter === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveFilter('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-btn ${activeFilter === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveFilter('completed')}
          >
            Completed
          </button>
          <button
            className={`filter-btn ${activeFilter === 'cancelled' ? 'active' : ''}`}
            onClick={() => setActiveFilter('cancelled')}
          >
            Cancelled
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">Loading your bookings...</div>
      ) : filteredBookings.length > 0 ? (
        <div className="bookings-list">
          {filteredBookings.map(booking => (
            <div className={`booking-card ${booking.status}`} key={booking.id}>
              <div className="booking-header">
                <div className="booking-id">
                  <FaInfoCircle /> {booking.id}
                </div>
                <div className="booking-status">
                  {getStatusBadge(booking.status)}
                </div>
              </div>

              <div className="booking-content">
                <div className="booking-vehicle">
                  <img src={booking.vehicleImage} alt={booking.vehicleType} />
                  <h4>{booking.vehicleType}</h4>
                </div>

                <div className="booking-details">
                  <div className="booking-date">
                    <div className="pickup">
                      <span className="label">Pickup:</span>
                      <span className="value">{formatDate(booking.startDate)}, {booking.startTime}</span>
                    </div>
                    <div className="return">
                      <span className="label">Return:</span>
                      <span className="value">{formatDate(booking.endDate)}, {booking.endTime}</span>
                    </div>
                  </div>

                  <div className="booking-location">
                    <FaMapMarkerAlt /> {booking.location}
                  </div>

                  <div className="booking-price">
                    <span className="price-label">Total:</span>
                    <span className="price-value">${booking.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  <button
                    className="view-details-btn"
                    onClick={() => viewBookingDetails(booking)}
                  >
                    View Details
                  </button>

                  {(booking.status === 'confirmed' || booking.status === 'pending') && (
                    <button
                      className="cancel-btn"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-bookings">
          <h3>No bookings found</h3>
          <p>
            {activeFilter !== 'all'
              ? `You don't have any ${activeFilter} bookings at the moment.`
              : searchTerm
                ? `No bookings match your search for "${searchTerm}".`
                : `You haven't made any bookings yet.`
            }
          </p>
          {(activeFilter !== 'all' || searchTerm) && (
            <button
              className="clear-filters-btn"
              onClick={() => {
                setActiveFilter('all');
                setSearchTerm('');
              }}
            >
              Show All Bookings
            </button>
          )}
        </div>
      )}

      {showDetailsModal && <BookingDetailsModal />}
    </div>
  );
};

export default MyBookings;