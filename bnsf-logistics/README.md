# BNSF Logistics Dashboard

This is a full-stack project I built as an example to show some of my experience with SQL, React, Node.js and some APIs. This dashboard is to help manage freight shipments. Where you can see all your shipments and add new ones. With added real-world functionality it would all be able to update itself.

## What's Inside

### Backend
- **Node.js + Express**: Handles all the server stuff and API calls
- **MySQL Database**: Stores all the shipment info safely
- **API Routes**: 
  - GET `/api/shipments` - Gets all shipments
  - POST `/api/shipments` - Adds a new shipment

### Frontend
- **React**: Makes a nice web interface
- **Form to add shipments**: Put in tracking number, destination, and status
- **Shipment cards**: Shows all shipments in a grid with colors for different statuses


## What Could This Be Used For?
- **For a shipping company**: Employees could quickly add new shipments and track their status
- **For customers**: They could check where their package is without calling customer service
- **For managers**: See all shipments at a glance, spot delays, and make decisions faster
- **For drivers**: Update shipment status right from their phone

It could grow into a full logistics management system with user accounts, notifications, GPS tracking

## How to Run it
### Set Up the Database
1. Install MySQL on your computer if you don't have it
2. Create a database (name it whatever you want)
3. In the `backend` folder, copy `.env.example` to `.env` and fill in your database details:
   ```
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=your_database_name
   ```

### Run the Backend
1. Open a terminal and go to the `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Start the server: `npm start`
   - It should say "BNSF Logistics API active on port 5000"

### Run the Frontend
1. Open another terminal and go to the `client` folder: `cd client`
2. Install dependencies: `npm install`
3. Start the React app: `npm start`
   - It should open http://localhost:3000 in your browser


