import React, { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../Components/DashboardLayout";
const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
const Contact = () => {
  const [messages, setMessages] = useState([]);
  useEffect(() => {
    axios
      .get(`${API}/api/contact/get-all`, {
        headers: { Authorization: localStorage.getItem("token") },
      })
      .then((res) => setMessages(res.data.contacts || []))
      .catch((err) => console.log(err));
  }, []);
  return (
    <DashboardLayout>
      <div style={{ padding: 20, overflowX: "auto" }}>
        <h2>Contact Messages</h2>
        <table
          width="100%"
          cellPadding="12"
          style={{ borderCollapse: "collapse", background: "#fff" }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Subject</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((m) => (
              <tr key={m._id}>
                <td>{m.name}</td>
                <td>{m.email}</td>
                <td>{m.phone}</td>
                <td>{m.subject}</td>
                <td>{m.message}</td>
              </tr>
            ))}
            {messages.length === 0 && (
              <tr>
                <td colSpan="5">No messages found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};
export default Contact;
