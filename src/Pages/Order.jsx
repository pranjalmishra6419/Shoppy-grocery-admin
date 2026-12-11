import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const Order = () => {
 const [orders,setOrders]=useState([])
 useEffect(()=>{axios.get(`${API}/api/order/get-all`,{headers:{Authorization:localStorage.getItem('token')}}).then(res=>setOrders(res.data.orders||[])).catch(err=>console.log(err))},[])
 return <DashboardLayout><div style={{padding:20,overflowX:'auto'}}><h2>All Orders</h2><table width="100%" cellPadding="12" style={{borderCollapse:'collapse',background:'#fff'}}><thead><tr><th>Customer</th><th>Product</th><th>Amount</th><th>Phone</th><th>Status</th><th>Date</th></tr></thead><tbody>{orders.map(o=><tr key={o._id}><td>{o.name}<br/>{o.email}</td><td>{o.productId?.productName || '-'}</td><td>₹{o.totalAmount}</td><td>{o.phone}</td><td>{o.status}</td><td>{o.createdAt ? new Date(o.createdAt).toLocaleDateString() : '-'}</td></tr>)}{orders.length===0&&<tr><td colSpan="6">No orders found</td></tr>}</tbody></table></div></DashboardLayout>
}
export default Order
