# 🚛 TransitOps  
## Smart Transport Operations Platform


TransitOps is an end-to-end smart transport operations platform designed to digitize and simplify fleet management. The platform enables organizations to manage vehicles, drivers, dispatch operations, maintenance, expenses, and operational analytics from a centralized system.

Traditional logistics companies often depend on spreadsheets and manual records, which leads to scheduling conflicts, inefficient fleet usage, missed maintenance, expired licenses, and poor operational visibility.

TransitOps solves these challenges by providing a modern digital solution for complete transport lifecycle management.

---

# ✨ Key Features

## 🔐 Authentication & Role-Based Access Control

- Secure user authentication using email and password
- Protected application access
- Role-based access control (RBAC)
- Supports operational roles:
  - Fleet Manager
  - Driver
  - Safety Officer
  - Financial Analyst

---

# 📊 Smart Dashboard

A centralized dashboard providing real-time fleet insights and analytics.

### Dashboard Metrics

- Total Vehicles
- Available Vehicles
- Active Trips
- Pending Trips
- Available Drivers
- Fleet Utilization

### Data Visualization

- Fleet status analytics
- Monthly expense analysis
- Operational insights through interactive charts

---

# 🚚 Vehicle Management

Complete vehicle lifecycle management system.

### Vehicle Features

- Add new vehicles
- Update vehicle information
- Delete vehicles
- Search vehicles
- Track vehicle details:

  - Registration Number
  - Vehicle Name / Model
  - Vehicle Type
  - Maximum Load Capacity
  - Odometer Reading
  - Acquisition Cost
  - Vehicle Status

### Vehicle Status

```
Available
On Trip
In Shop
Retired
```

---

# 👨‍✈️ Driver Management

Manage complete driver information and compliance.

### Driver Features

- Create driver profiles
- Update driver details
- Delete driver records
- Track:

  - Driver Name
  - License Number
  - License Expiry Date
  - Contact Number
  - Safety Score
  - Driver Status

### Driver Status

```
Available
On Trip
Off Duty
Suspended
```

---

# 📦 Trip & Dispatch Management

Create and manage transportation operations.

### Trip Creation

Users can create trips by selecting:

- Pickup Location
- Destination
- Cargo Weight
- Available Driver
- Available Vehicle
- Planned Distance

### Trip Lifecycle

```
Draft
   ↓
Dispatched
   ↓
Completed / Cancelled
```

---

# ⚙️ Business Rule Validations

TransitOps applies important operational rules to prevent errors.

Implemented validations:

✅ Vehicle registration number uniqueness  
✅ Cargo weight cannot exceed vehicle capacity  
✅ Only available vehicles can be assigned  
✅ Only eligible drivers can be assigned  
✅ Vehicle and driver status management  
✅ Prevents operational conflicts  

---

# 🔧 Maintenance Management

Manage vehicle maintenance activities.

### Features

- Create maintenance records
- Track maintenance history
- Update vehicle availability

### Maintenance Workflow

```
Available Vehicle

        ↓

Maintenance Created

        ↓

Vehicle Status = In Shop
```

Vehicles under maintenance are removed from dispatch availability.

---

# 💰 Fuel & Expense Management

Track operational expenses and improve cost visibility.

Supported expenses:

- Fuel expenses
- Maintenance costs
- Operational expenses

Dashboard provides expense analytics for better decision-making.

---

# 📈 Analytics & Reports

TransitOps provides operational insights through:

- Fleet utilization tracking
- Expense visualization
- Vehicle status analytics
- Operational performance monitoring

---

# ⭐ Bonus Features Implemented

✅ Dark mode interface  
✅ Responsive web design  
✅ Search functionality  
✅ Filtering support  
✅ Interactive charts and analytics  
✅ Modern dashboard experience  

---

# 🛠 Technology Stack

## Frontend

- React.js
- TypeScript
- Tailwind CSS
- React Router
- React Hook Form
- Zod Validation
- Recharts

## Backend

- Node.js
- Express.js
- TypeScript

## Database

- MongoDB

## Development Tools

- Git & GitHub
- VS Code
- Postman

---

# 📂 Project Structure

```
TransitOps
│
├── frontend
│   │
│   ├── src
│   ├── components
│   ├── pages
│   └── package.json
│
├── backend
│   │
│   ├── src
│   ├── controllers
│   ├── routes
│   ├── models
│   └── package.json
│
└── README.md
```

---

# 🚀 Installation & Setup

## Clone Repository

```bash
git clone <your-github-repository-link>

cd TransitOps
```

---

# Backend Setup

Navigate to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

---

# Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

---


# 🎯 Hackathon Objective

TransitOps aims to transform traditional transport operations by providing:

- Centralized fleet management
- Better resource utilization
- Reduced manual effort
- Improved operational visibility
- Data-driven decision making

---

# 👩‍💻 Team

Built for **Odoo Hackathon 2026**

---

# 📄 License

This project was developed as a hackathon submission.