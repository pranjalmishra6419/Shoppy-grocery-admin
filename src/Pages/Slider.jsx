import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const Slider = () => {
    const [sliders, setSliders] = useState([])
    const [title, setTitle] = useState('')
    const [subtitle, setSubtitle] = useState('')
    const [image, setImage] = useState(null)
    const [loading, setLoading] = useState(false)
    const token = localStorage.getItem('token')

    const fetchSliders = async () => {
        try {
            const res = await axios.get(`${API}/api/slider/get-all`)
            setSliders(res.data.sliders || [])
        } catch (error) { console.log(error) }
    }
    useEffect(() => { fetchSliders() }, [])

    const addSlider = async e => {
        e.preventDefault()
        if (!image) return alert('Please select slider image')
        const data = new FormData()
        data.append('title', title)
        data.append('subtitle', subtitle)
        data.append('image', image)
        try {
            setLoading(true)
            const res = await axios.post(`${API}/api/slider/add`, data, {
               headers: {
                Authorization: `Bearer ${token}`
            }
            })
            alert(res.data.message || 'Slider added')
            setTitle(''); setSubtitle(''); setImage(null)
            e.target.reset()
            fetchSliders()
        } catch (error) { 

        console.log(error.response?.data)
            alert(error.response?.data?.message || 'Unable to add slider') }
        finally { setLoading(false) }
    }

    const deleteSlider = async id => {
        if (!window.confirm('Delete this slider?')) return
        try {
            await axios.delete(`${API}/api/slider/delete/${id}`, { headers: { Authorization: token } })
            fetchSliders()
        } catch (error) { alert(error.response?.data?.message || 'Unable to delete slider') }
    }

    return <DashboardLayout><div style={{padding:20}}>
        <h2>Home Slider</h2><p>Add images here. They will appear automatically on the user website home page.</p>
        <form onSubmit={addSlider} style={{maxWidth:600,display:'grid',gap:12,padding:20,border:'1px solid #ddd',borderRadius:8,margin:'20px 0'}}>
            <label>Slider Title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Enter title" style={inputStyle}/></label>
            <label>Slider Subtitle<textarea value={subtitle} onChange={e=>setSubtitle(e.target.value)} placeholder="Enter subtitle" style={inputStyle}/></label>
            <label>Slider Image<input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} required style={{display:'block',marginTop:8}}/></label>
            <button disabled={loading} style={buttonStyle}>{loading ? 'Uploading...' : 'Add Slider'}</button>
        </form>
        <h3>All Sliders</h3>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16}}>
            {sliders.map(item=><div key={item._id} style={{border:'1px solid #ddd',borderRadius:8,padding:12}}>
                <img src={item.image} alt={item.title} style={{width:'100%',height:140,objectFit:'cover',borderRadius:6}}/>
                <h4>{item.title}</h4><p>{item.subtitle}</p>
                <button onClick={()=>deleteSlider(item._id)} style={{...buttonStyle,background:'#c0392b'}}>Delete</button>
            </div>)}
            {sliders.length===0 && <p>No sliders added yet.</p>}
        </div>
    </div></DashboardLayout>
}
const inputStyle = {display:'block',width:'100%',padding:10,marginTop:6,border:'1px solid #ccc',borderRadius:5,boxSizing:'border-box'}
const buttonStyle = {padding:'10px 18px',background:'#4776a8',color:'#fff',border:0,borderRadius:5,cursor:'pointer'}
export default Slider
