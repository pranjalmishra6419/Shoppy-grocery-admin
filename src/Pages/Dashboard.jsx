import React, { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../Components/DashboardLayout";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
const Dashboard = () => {
  const [counts, setCounts] = useState({
    users: 0,
    products: 0,
    orders: 0,
    sliders: 0,
  });
  useEffect(() => {
    const headers = { Authorization: localStorage.getItem("token") };
    Promise.all([
      axios.get(`${API}/api/user/get-all`, { headers }),
      axios.get(`${API}/api/product/get-all`, { headers }),
      axios.get(`${API}/api/order/get-all`, { headers }),
      axios.get(`${API}/api/slider/get-all`),
    ])
      .then(([u, p, o, s]) =>
        setCounts({
          users: u.data.data?.length || 0,
          products: p.data.products?.length || 0,
          orders: o.data.orders?.length || 0,
          sliders: s.data.sliders?.length || 0,
        }),
      )
      .catch((error) => console.log(error));
  }, []);
  return (
    <DashboardLayout>
      <div style={{ padding: 20 }}>
        <h2>Dashboard</h2>
        <p>Welcome to your admin panel.</p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
            gap: 16,
            marginTop: 25,
          }}
        >
          {Object.entries(counts).map(([name, value]) => (
            <div
              key={name}
              style={{
                padding: 22,
                background: "#fff",
                border: "1px solid #dce3eb",
                borderRadius: 8,
              }}
            >
              <h3 style={{ textTransform: "capitalize" }}>{name}</h3>
              <strong style={{ fontSize: 30 }}>{value}</strong>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};
export default Dashboard;
