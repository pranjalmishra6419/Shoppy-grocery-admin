import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Users = () => {
    const [users, setUsers] = useState([])
    const fetchUsers = async () => {
        try {
            const res = await axios.get(`${API}/api/user/get-all`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })
            setUsers(res.data.data || [])
            console.log(res)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <>
            <DashboardLayout>
                <div style={{padding:20,overflowX:'auto'}}>
                    <h1>Users</h1>
                    <table width="100%" cellPadding="12" style={{borderCollapse:'collapse',background:'#fff'}}>
                        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th></tr></thead>
                        <tbody>{users.map(user=><tr key={user._id}><td>{user.name}</td><td>{user.email}</td><td>{user.phone}</td><td>{user.role}</td></tr>)}
                        {users.length===0 && <tr><td colSpan="4">No users found</td></tr>}</tbody>
                    </table>
                </div>
            </DashboardLayout>

        </>
    )
}

export default Users
