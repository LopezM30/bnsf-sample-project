// Import necessary modules for the server
// Express is a web framework for Node.js that simplifies building APIs
const express = require('express');
// CORS allows the frontend client to make requests to this backend server
const cors = require('cors');
// Import the database connection
const db = require('./db');

const app = express();

// allows cross-origin requests from the client
app.use(cors());
// converts JSON body to JavaScript objects
app.use(express.json());

// API Route to get all freight shipments
// GET that retrieves data from the database
app.get('/api/shipments', async (req, res) => {
    try {
        // SQL query to select all records from the shipments table
        const [rows] = await db.query('SELECT * FROM shipments');
        // Send the retrieved data back as JSON response
        res.json(rows);
    } catch (err) {
        // Log the error to the console for debugging
        console.error(err);
        res.status(500).json({ error: "Failed to fetch logistics data" });
    }
});


// Allows creating new shipment records
app.post('/api/shipments', async (req, res) => {
  // Required fields from the request body
  const { tracking_number, destination, status } = req.body;

  // Data validation 
  // check if tracking_number and destination are provided
  if (!tracking_number || !destination) {
    // If not, return a 400 Bad Request error
    return res.status(400).json({ error: "Tracking number and Destination are required" });
  }

  try {
    // Define the SQL INSERT query to add a new shipment
    const query = 'INSERT INTO shipments (tracking_number, destination, status) VALUES (?, ?, ?)';
    // We use [?] placeholders to prevent SQL Injection (Cybersecurity Best Practice)
    // Execute the query with the actual values
    const [result] = await db.query(query, [tracking_number, destination, status || 'Pending']);

    // successful creation
    res.status(201).json({
      id: result.insertId,
      tracking_number,
      destination,
      status: status || 'Pending'
    });
  } catch (err) {
    // Log any database errors
    console.error(err);
    // Return a 500 error for database issues
    res.status(500).json({ error: "Database error" });
  }
});

// Define the port the server will listen on
// Would all be changed for actual use
const PORT = process.env.PORT || 5000;
// Start the server and listen for incoming requests
app.listen(PORT, () => {
    console.log(`BNSF Logistics API active on port ${PORT}`);
});