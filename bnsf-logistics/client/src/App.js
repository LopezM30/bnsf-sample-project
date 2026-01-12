// Import React and necessary hooks from the React library
// useState: manages data that can change
// useEffect: runs side effects like fetching data
import React, { useState, useEffect } from 'react';
// Import axios for making HTTP requests to the backend API
import axios from 'axios';
// Import the CSS file for styling this component
import './App.css';

function App() {
  // State to store the list of shipments fetched from the backend
  // useState returns an array [current state value, function to update it]
  const [shipments, setShipments] = useState([]);
  
  // State for the form data when adding a new shipment
  // This object holds the values of the form inputs
  const [formData, setFormData] = useState({
    tracking_number: '',
    destination: '',
    status: 'Pending'
  });

  // Gets the shipment data from the API
  useEffect(() => {
    fetchShipments();
  }, []);

  // Function to get shipments from the backend API
  const fetchShipments = async () => {
    try {
      // GET to the backend API endpoint
      const response = await axios.get('http://localhost:5000/api/shipments');
      // Update the shipments state with the data received
      setShipments(response.data);
    } catch (error) {
      // Log any errors that occur during the fetch
      console.error("Error fetching data:", error);
    }
  };

  // Function to handle changes in form inputs. This updates the formData
  const handleChange = (e) => {
    // Existing formData and update the field that changed
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Function to add a new shipment
  const handleSubmit = async (e) => {
    // Prevent the default form submission
    e.preventDefault();
    try {
      // Send a POST request to the backend with the form data. This would get changed to the actual backend URL in production
      await axios.post('http://localhost:5000/api/shipments', formData);
      // Refresh the shipments list to show the new shipment
      fetchShipments(); 
      // Reset the form
      setFormData({ tracking_number: '', destination: '', status: 'Pending' });
    } catch (error) {
      // Log any errors that occur during submission
      console.error("Error adding shipment:", error);
    }
  };
  return (
    // Main div with className for CSS
    <div className="App">
      {/* Header section of the app */}
      <header className="App-header">
        {/* Main title of the application */}
        <h1>BNSF Logistics Dashboard</h1>

        {/* Form section */}
        {/* Container for the form to add new shipments */}
        <div className="form-container">
          <h2>Register New Freight</h2>
          {/* Form element with onSubmit handle */}
          <form onSubmit={handleSubmit}>
            {/* Input field for tracking number */}
            <input 
              type="text" 
              name="tracking_number" 
              placeholder="Tracking Number" 
              value={formData.tracking_number} 
              onChange={handleChange} 
              required 
            />
            {/* Input field for destination */}
            <input 
              type="text" 
              name="destination" 
              placeholder="Destination City" 
              value={formData.destination} 
              onChange={handleChange} 
              required 
            />
            {/* Dropdown select for shipment status */}
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="Pending">Pending</option>
              <option value="In Transit">In Transit</option>
              <option value="Delayed">Delayed</option>
              <option value="Delivered">Delivered</option>
            </select>
            {/* Submit button to add the shipment */}
            <button type="submit">Add Shipment</button>
          </form>
        </div>
        {/* -------------------------------- */}

        {/* Container for displaying the list of shipments */}
        <div className="shipment-grid">
          {/* Map over the shipments array to render each shipment as a card */}
          {shipments.map(ship => (
            // Each shipment card with a unique key because required by React
            // Dynamic className based on status for styling
            <div key={ship.id} className={`card ${ship.status.replace(' ', '-')}`}>
              {/* Display the tracking number as the card title */}
              <h3>{ship.tracking_number}</h3>
              {/* Display the status */}
              <p><strong>Status:</strong> {ship.status}</p>
              {/* Display the destination */}
              <p><strong>Destination:</strong> {ship.destination}</p>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}

// Export the App component so it can be imported and used
export default App;