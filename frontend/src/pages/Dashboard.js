import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {

  const [data, setData] = useState({
    total_users: 0,
    total_stores: 0,
    total_ratings: 0
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/dashboard")
      .then((res) => {
        setData(res.data);
      });
  }, []);

  return (
    <div className="dashboard-container">

      <h1 className="dashboard-title">
        📊 Store Rating Dashboard
      </h1>

      <p className="dashboard-subtitle">
        Welcome to your Admin Control Panel
      </p>

      <div className="dashboard-grid">

        <div className="dashboard-card users-card">
          <h2>👥</h2>
          <h1>{data.total_users}</h1>
          <h4>Total Users</h4>
        </div>

        <div className="dashboard-card stores-card">
          <h2>🏪</h2>
          <h1>{data.total_stores}</h1>
          <h4>Total Stores</h4>
        </div>

        <div className="dashboard-card ratings-card">
          <h2>⭐</h2>
          <h1>{data.total_ratings}</h1>
          <h4>Total Ratings</h4>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;