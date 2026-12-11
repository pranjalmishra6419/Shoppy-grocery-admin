
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
import '../Pages/CSS/Category.css'
import DashboardLayout from '../Components/DashboardLayout'

const Category = () => {

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [categoryName, setCategoryName] = useState('')
    const [categories, setCategories] = useState([])
    const [image, setImage] = useState(null)
    const [category, setCategory] = useState([])

    // Open Modal
    const openModal = () => {
        setIsModalOpen(true)
    }

    // Close Modal
    const closeModal = () => {
        setIsModalOpen(false)
        setCategoryName('')
        setImage(null)
    }
    // Add Category API
    const handleAddCategory = async () => {
        if (!categoryName.trim()) {
            alert('Please enter category name')
            return
        }
        if (!image) {
            alert('Please select category image')
            return
        }

        try {

            const formData = new FormData()

            formData.append('categoryName', categoryName)
            formData.append('image', image)

            const res = await axios.post(
                `${API}/api/category/add`,
                formData,
                {
                    headers: {
                        'Authorization': localStorage.getItem('token')
                    }
                }
            )

            console.log(res.data)
            alert('Category added successfully!')

            // Reset Form
            setCategoryName('')
            setImage(null)

            // Close Modal
            setIsModalOpen(false)

        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    // Active / Inactive
    const toggleStatus = (id) => {
        setCategories(
            categories.map((item) =>
                item.id === id
                    ? { ...item, status: !item.status }
                    : item
            )
        )

    }
    const fetchCategory = async () => {
        try {
            const res = await axios.get(`${API}/api/category/get-all`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }

            })
            console.log(res);
            setCategory(res.data.category);

        } catch (error) {
            console.log(error)

        }
    }
    useEffect(() => {
        if (!localStorage.getItem('token')) {
            window.location.href = '/'
        }
        else {
            fetchCategory()
        }

    }, [])

    return (
        <DashboardLayout>

            <div className="category-page">

                {/* Header */}
                <div className="category-header">

                    <div>
                        <h2>All Categories</h2>
                        <p>Manage your product categories</p>
                    </div>
                    <button className="add-category-btn" onClick={openModal} >+ Add Category </button>
                </div>

                {/* Category Table */}
                <div className="category-table">

                    <table>
                        <thead>
                            <tr>
                                <th>Sr.No</th>
                                <th>Category Name</th>
                                <th>Slug</th>
                                <th>Image</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                             category.length > 0 ? (
                                category.map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{index + 1}</td>
                                        <td>{item.categoryName}</td>
                                        <td>{item.slug}</td>
                                        <td>
                                            <img
                                                src={item.image}
                                                alt={item.categoryName}
                                                width="60"
                                                height="60"
                                                style={{
                                                    objectFit: 'cover',
                                                    borderRadius: '10px'
                                                }}
                                            />
                                        </td>
                                        <td>
                                            <button>Edit</button>
                                            <button>Delete</button>
                                        </td>
                                    </tr>

                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="empty-message">
                                        No categories added yet
                                    </td>
                                </tr>

                            )}
                        </tbody>

                    </table>

                </div>

                {/* Modal */}
                {isModalOpen && (

                    <div className="modal-overlay">

                        <div className="category-modal">

                            {/* Modal Header */}
                            <div className="modal-header">

                                <h3>Add New Category</h3>

                                <button
                                    className="close-btn"
                                    onClick={closeModal}
                                >
                                    &times;
                                </button>

                            </div>

                            {/* Modal Body */}
                            <div className="modal-body">

                                <label>Category Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter category name"
                                    value={categoryName}
                                    onChange={(e) =>
                                        setCategoryName(e.target.value)
                                    }
                                />

                                <label>Category Image</label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        setImage(e.target.files[0])
                                    }
                                />

                            </div>

                            {/* Modal Footer */}
                            <div className="modal-footer">

                                <button
                                    className="cancel-btn"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="save-btn"
                                    onClick={handleAddCategory}
                                >
                                    Save Category
                                </button>

                            </div>

                        </div>

                    </div>

                )}

            </div>

        </DashboardLayout>
    )
}

export default Category
