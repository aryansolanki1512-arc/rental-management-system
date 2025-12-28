import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css';
import Vehicles from './Vehicles';
import MyBookings from './MyBookings';
import History from './History';
import Profile from './Profile';

import { FaHome, FaTruck, FaCalendarAlt, FaHistory, FaUser, FaSignOutAlt, FaSearch, FaCreditCard, FaComments, FaTimes } from 'react-icons/fa';

// ChatBot Component
const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi there! I'm your Rental Assistant. How can I help you today?", isBot: true }
  ]);
  const [inputText, setInputText] = useState('');
  const [conversationContext, setConversationContext] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    // Add user message
    setMessages([...messages, { text: inputText, isBot: false }]);
    
    // Show typing indicator
    setIsTyping(true);
    
    // Simulate bot response
    setTimeout(() => {
      setIsTyping(false);
      processUserMessage(inputText);
    }, 1000);
    
    setInputText('');
  };

  const processUserMessage = (message) => {
    let botResponse = "I'll look into that for you.";
    const lowercaseMsg = message.toLowerCase();
    
    // If we have active context, handle follow-up
    if (conversationContext) {
      if (conversationContext.type === 'booking') {
        if (lowercaseMsg.includes('yes') || lowercaseMsg.includes('sure')) {
          botResponse = "Great! I'll redirect you to the booking page. Just click on 'Find Vehicles' in the sidebar.";
          setConversationContext(null); // Reset context
        } else if (lowercaseMsg.includes('no')) {
          botResponse = "No problem. Is there anything else I can help you with?";
          setConversationContext(null); // Reset context
        } else {
          botResponse = "Would you like me to help you book a vehicle now? Just say yes or no.";
        }
      }
      // Add more context types as needed
    } 
    // Otherwise process as a new question
    else {
      if (lowercaseMsg.includes('book') || lowercaseMsg.includes('reserve')) {
        botResponse = "To book a vehicle, you can use the 'Book Now' button on any vehicle card, or visit the 'Find Vehicles' tab. Would you like to do that now?";
        setConversationContext({ type: 'booking' });
      } else if (lowercaseMsg.includes('cancel')) {
        botResponse = "You can cancel a booking from the 'My Bookings' section up to 24 hours before your scheduled pickup time.";
      } else if (lowercaseMsg.includes('payment') || lowercaseMsg.includes('pay')) {
        botResponse = "We accept all major credit cards, PayPal, and Apple Pay. You can update your payment method in the Profile section.";
      } else if (lowercaseMsg.includes('insurance') || lowercaseMsg.includes('coverage')) {
        botResponse = "Basic insurance is included with all rentals. Additional coverage options are available during checkout.";
      } else if (lowercaseMsg.includes('extend') || lowercaseMsg.includes('extension')) {
        botResponse = "You can extend your rental through the 'My Bookings' section up to 12 hours before your scheduled return time.";
      } else if (lowercaseMsg.includes('damage') || lowercaseMsg.includes('accident')) {
        botResponse = "In case of damage or an accident, please contact our emergency support line at 1-800-RENTAL-HELP immediately.";
      } else if (lowercaseMsg.includes('late') || lowercaseMsg.includes('delay')) {
        botResponse = "Late returns may incur additional fees. Please contact support if you anticipate returning the vehicle late.";
      } else if (lowercaseMsg.includes('requirements') || lowercaseMsg.includes('eligible')) {
        botResponse = "To rent a vehicle, you must be at least 21 years old with a valid driver's license. Some vehicle types may require drivers to be 25+.";
      }
    }
    
    setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
  };

  const renderQuickReplies = () => {
    const suggestions = [
      "How do I book a vehicle?",
      "What are the payment methods?",
      "Cancellation policy",
      "Contact support"
    ];
    
    return (
      <div className="quick-replies">
        {suggestions.map((suggestion, index) => (
          <button 
            key={index} 
            onClick={() => {
              setInputText(suggestion);
              handleSend({ preventDefault: () => {} });
            }}
            className="quick-reply-btn"
          >
            {suggestion}
          </button>
        ))}
      </div>
    );
  };

  return (
    <>
      <button className="chat-toggle" onClick={toggleChat}>
        <FaComments />
        <span className="sr-only">Chat with assistant</span>
      </button>
      
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Rental Assistant</h3>
            <button onClick={toggleChat}><FaTimes /></button>
          </div>
          
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.isBot ? 'bot' : 'user'}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="message bot typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
          </div>
          
          {isOpen && messages.length === 1 && renderQuickReplies()}
          
          <form className="chat-input" onSubmit={handleSend}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your question..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </>
  );
};

// Add the BookingForm component
const BookingForm = ({ vehicle, onClose }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pickupDate: '',
    returnDate: '',
    fullName: '',
    email: '',
    phone: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Process booking
    console.log("Booking submitted:", formData, "for vehicle:", vehicle);
    
    // Redirect with success message
    navigate('/dashboard', { 
      state: { 
        bookingSuccess: true,
        vehicleType: vehicle.type
      } 
    });
    
    // Close the form
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Book {vehicle.type}</h3>
          <button onClick={onClose} className="close-button">×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label htmlFor="pickupDate">Pickup Date</label>
            <input
              type="date"
              id="pickupDate"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="returnDate">Return Date</label>
            <input
              type="date"
              id="returnDate"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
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
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="vehicle-summary">
            <h4>Vehicle Summary</h4>
            <p>Type: {vehicle.type}</p>
            <p>Capacity: {vehicle.capacity}</p>
            <p>Price: {vehicle.price}</p>
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
            <button type="submit" className="confirm-btn">Confirm Booking</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('home');
  const [userName, setUserName] = useState('User');
  const [recentBookings, setRecentBookings] = useState([]);
  const [nearbyVehicles, setNearbyVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  
  // Check for booking success message from location state (after redirect)
  useEffect(() => {
    if (location.state?.bookingSuccess) {
      setShowSuccessMessage(true);
      // Clear success message after 5 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
        // Clear the location state
        navigate(location.pathname, { replace: true, state: {} });
      }, 5000);
    }
  }, [location, navigate]);

  // Mock data - replace with API calls in production
  useEffect(() => {
    // Simulate fetching user data
    setUserName('Jake Gyllenhaal');
    
    // Simulate fetching recent bookings
    setRecentBookings([
      { id: 1, vehicleType: 'Small Van', date: '2025-03-15', status: 'Confirmed', price: '$45.00' },
      { id: 2, vehicleType: 'Medium Truck', date: '2025-03-20', status: 'Pending', price: '$75.00' },
    ]);
    
    // Simulate fetching nearby vehicles
    setNearbyVehicles([
      { id: 1, type: 'Small Van', capacity: '500 kg', price: '$45/day', distance: '2.5 km' },
      { id: 2, type: 'Medium Truck', capacity: '1500 kg', price: '$75/day', distance: '3.2 km' },
      { id: 3, type: 'Large Truck', capacity: '3000 kg', price: '$120/day', distance: '4.1 km' },
    ]);
  }, []);
  
  const handleLogout = () => {
    // Handle logout logic here - clear tokens, sessions, etc.
    navigate('/'); // Redirect to login page
  };
  
  const handleBookNow = (vehicle) => {
    setSelectedVehicle(vehicle);
    setShowBookingForm(true);
  };
  
  const closeBookingForm = () => {
    setShowBookingForm(false);
    setSelectedVehicle(null);
  };
  
  // Different content sections based on active tab
  const renderContent = () => {
    switch(activeTab) {
      case 'home':
        return (
          <div className="dashboard-home">
            {showSuccessMessage && (
              <div className="success-message">
                <p>
                  <strong>Booking Successful!</strong> Your {location.state?.vehicleType} has been booked successfully. 
                  Check the "My Bookings" tab for details.
                </p>
                <button className="close-message" onClick={() => setShowSuccessMessage(false)}>×</button>
              </div>
            )}
            
            <h2>Welcome back, {userName}!</h2>
            
            <div className="quick-stats">
              <div className="stat-card">
                <h3>Recent Bookings</h3>
                <p className="stat-number">{recentBookings.length}</p>
              </div>
              <div className="stat-card">
                <h3>Completed Moves</h3>
                <p className="stat-number">8</p>
              </div>
              <div className="stat-card">
                <h3>Available Vehicles</h3>
                <p className="stat-number">24</p>
              </div>
            </div>
            
            <div className="recent-activity">
              <h3>Recent Bookings</h3>
              {recentBookings.length > 0 ? (
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>Vehicle</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map(booking => (
                      <tr key={booking.id}>
                        <td>{booking.vehicleType}</td>
                        <td>{booking.date}</td>
                        <td>
                          <span className={`status-badge ${booking.status.toLowerCase()}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>{booking.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="no-data">No recent bookings found.</p>
              )}
            </div>
            
            <div className="nearby-vehicles">
              <h3>Vehicles Near You</h3>
              <div className="vehicle-cards">
                {nearbyVehicles.map(vehicle => (
                  <div className="vehicle-card" key={vehicle.id}>
                    <h4>{vehicle.type}</h4>
                    <p>Capacity: {vehicle.capacity}</p>
                    <p>Price: {vehicle.price}</p>
                    <p>Distance: {vehicle.distance}</p>
                    <button 
                      className="book-now-btn" 
                      onClick={() => handleBookNow(vehicle)}
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'vehicles':
        return <Vehicles onBookNow={handleBookNow} />; // Pass the booking handler to Vehicles too
        
      case 'bookings':
        return <MyBookings />; 
        
      case 'history':
        return <History />; 
        
      case 'profile':
        return <Profile />; 
        
      default:
        return <div>Select a tab</div>;
    }
  };
  
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        <div className="logo-container">
          <img src="resized_logo.jpg" alt="Rental Vehicle Finder" className="logo" />
          <h3>Rental Vehicle Finder</h3>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            <li className={activeTab === 'home' ? 'active' : ''} onClick={() => setActiveTab('home')}>
              <FaHome /> <span>Home</span>
            </li>
            <li className={activeTab === 'vehicles' ? 'active' : ''} onClick={() => setActiveTab('vehicles')}>
              <FaTruck /> <span>Find Vehicles</span>
            </li>
            <li className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>
              <FaCalendarAlt /> <span>My Bookings</span>
            </li>
            <li className={activeTab === 'history' ? 'active' : ''} onClick={() => setActiveTab('history')}>
              <FaHistory /> <span>History</span>
            </li>
            <li className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
              <FaUser /> <span>Profile</span>
            </li>
          </ul>
        </nav>
        
        <div className="sidebar-footer">
          <button className="logout-button" onClick={handleLogout}>
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-search">
            <FaSearch />
            <input type="text" placeholder="Search for vehicles, bookings..." />
          </div>
          
          <div className="header-actions">
            <div className="notifications">
              <button className="notification-bell">
                {/* Notification bell icon */}
                🔔
                <span className="notification-badge">3</span>
              </button>
            </div>
            
            <div className="user-menu">
              <div className="user-avatar">
                {/* This would be the user's profile picture */}
                {userName.charAt(0)}
              </div>
              <span className="user-name">{userName}</span>
            </div>
          </div>
        </header>
        
        {/* Content Area */}
        <main className="dashboard-content">
          {renderContent()}
        </main>
      </div>
      
      {/* AI Chatbot */}
      <ChatBot />
      
      {/* Booking Form Modal */}
      {showBookingForm && selectedVehicle && (
        <BookingForm 
          vehicle={selectedVehicle} 
          onClose={closeBookingForm} 
        />
      )}
    </div>
  );
};

export default Dashboard;