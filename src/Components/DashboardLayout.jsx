
import React, { useEffect, useState } from 'react'
import {
    FaHome,
    FaUser,
    FaShoppingBag,
    FaHeart,
    FaMapMarkerAlt,
    FaCog,
    FaSignOutAlt,
    FaArrowRight,
    FaImages,
    FaEnvelope,
    FaClipboardList
} from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import '../Components/CSS/DashboardLayout.css'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const DashboardLayout = ({ children }) => {
    // const [timmer, setTimmer] = useState(300)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }
    }, [])
    // const resetTimmer = async () => {

    //     setTimeout(300)
    //     const now = Date.now()

    //     if (now - lastActivity.current < 30000) return
    //     lastActivity.current = now

    //     try {
    //         const res = await axios.get(
    //             'http://localhost:3000/api/user/refresh', {
    //             headers: {
    //                 'Authorization': `Bearer ${sessionStorage.getItem('token')}`
    //             }
    //         })
    //         if (res.data.token) {
    //             sessionStorage.setItem('token', res.data.token)
    //         }

    //     } catch (error) {
    //         console.log('Refresh Eroor:', error.response?.data || error.message);
    //     }
    // }

    // const events = ['mousemove', 'click', 'Keydown']
    // events.forEach(event => {
    //     window.addEventListener(event, resetTimmer)
    // })
    // window.addEventListener('mousemove', resetTimmer)
    // window.addEventListener('click', resetTimmer)
    // window.addEventListener('keydown', resetTimmer)
    // const timer = setInterval(() => {
    //     setTimmer((p) => {
    //         if (p <= 1) {
    //             // clearInterval(timer);
    //             sessionStorage.removeItem('token')
    //             navigate('/login')
    //             return 0
    //         }
    //         return p - 1
    //     })
    // }, 1000)
    // return () => {
    //     clearInterval(timer)

    //     events.forEach(events => {
    //         window.removeEventListener(event, resetTimmer)
    //     })
    // }
    // }, [navigate])

    // let time = Math.floor(timmer / 10)
    // let min = Math.floor(timmer / 60)
    // let sec = timmer % 60
    const handleLogout = async () => {
        try {
            const res = await axios.get(`${API}/api/user/logout`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })
            console.log(res);
            if (res.data.success) {
                localStorage.removeItem('token')
                window.location.href = '/'
            }
        } catch (error) {
            console.log('Logout error:', error.response?.data || error.message)
        } finally {
            localStorage.removeItem('token')
            navigate('/')
        }
    }
    return (
        <>

            <div className="simple-dashboard">
                <div className="simple-dashboard-heading">
                    <div>
                        <h2>My Dashboard</h2>
                        <p>Welcome to your personal account</p>
                    </div>
                    {/* <p>{min}:{String(sec).padStart(2, 0)}</p> */}

                    <Link to="/" className="dashboard-home-btn">
                        <FaHome /> Home
                    </Link>
                </div>

                <div className="simple-dashboard-layout">
                    <div className="simple-sidebar">
                        <div className="simple-user">
                            <div className="simple-user-icon">
                                <FaUser />
                            </div>

                            <h3>My Account</h3>
                            <p>Manage your account</p>
                        </div>

                        <div className="simple-menu">

                            <Link to="/dashboard" className="selected">
                                <FaHome /> Dashboard
                            </Link>

                            <Link to="/users">
                                <FaShoppingBag />Users
                            </Link>

                            <Link to="/category">
                                <FaHeart />Category
                            </Link>

                            <Link to="/products">
                                <FaMapMarkerAlt />Products
                            </Link>
                            <Link to="/slider">
                                <FaImages /> Slider
                            </Link>
                            <Link to="/orders">
                                <FaClipboardList /> Orders
                            </Link>
                            <Link to="/contact">
                                <FaEnvelope /> Contact Messages
                            </Link>

                            <Link to="/login" className="simple-logout" onClick={handleLogout}>
                                <FaSignOutAlt /> Logout
                            </Link>

                        </div>

                    </div>
                    <div className="simple-dashboard-content">
                        {children}
                    </div>

                </div>

            </div>
        </>
    )
}

export default DashboardLayout
