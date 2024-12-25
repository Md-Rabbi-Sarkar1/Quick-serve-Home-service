import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../Provider/AuthProvider'
import { Link } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import Swal from 'sweetalert2'
export default function Manageservice() {
  const [services, setservicess] =useState([])
const {user} = useContext(AuthContext)

useEffect(()=>{
  fetch(`http://localhost:3000/services/?email=${user.email}`)
  .then(res=>res.json())
  .then(data=> setservicess(data))

},[user.email])

const handledelete =(id) =>{
axios.delete(`http://localhost:3000/services/${id}`)
  .then(res=>{
    console.log(res.data)
    const reamininingservice = services.filter(s=>s._id !==id);
    setservicess(reamininingservice)
if(res.data.deletedCount >0){
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "You successfully delete",
            showConfirmButton: false,
            timer: 1500
          });
    }
  })
}
  return (
        <HelmetProvider>
          <Helmet>
            <title>Manage service</title>
            <meta name='description' content='Beginner friendly page for learning React Helmet.' />
          </Helmet>
    <div>
     {services.map((s,index)=>    <div key={index}  data-aos="fade-down" className="card bg-base-100 w-96 shadow-xl mx-auto my-5">
  <figure>
    <img
      src={s.serviceImage}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">Service Name: {s.serviceName}</h2>
    <p>{s.serviceDescription}</p>
    <p>{s.servicePrice}</p>
    <img src={s.serviceProviderImage} alt="" />
    <p>{s.erviceProviderName}</p>
    <div className="card-actions justify-end">
      <Link to={`/updateservice/${s._id}`}><button className="btn btn-primary">Update</button></Link>
      <button onClick={()=>handledelete(s._id)} className="btn btn-primary">Delete</button>
    </div>
  </div>
</div>)}
    </div></HelmetProvider>
  )
}
