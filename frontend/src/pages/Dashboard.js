import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Dashboard() {
  return (
    <div>
      <div className="header">Dashboard</div>

      <div className="dashboard-container">
        <Link to="/login" className="btn">Login</Link>
        <Link to="/register" className="btn">Register</Link>
      </div>
    </div>
  );
}

export default Dashboard;
