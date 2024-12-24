import React, { useContext, useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import axios from 'axios'
import { AuthContext } from '../Provider/AuthProvider'
import useAxios from '../Hooks/useAxios'
export default function Bookedservice() {
  const [services,setservices] =useState([])
  const {user} = useContext(AuthContext)
  const axiosSequre  = useAxios();
  useEffect(()=>{
    axiosSequre.get(`/bookedservices/${user.email}`,{withCredentials:true})
  .then(res=>setservices(res.data))  
    console.log(services)
  },[user.email])


  return (
        <HelmetProvider>
          <Helmet>
            <title>Booked service</title>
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
  <img src={s.serviceImage} alt="" />
    <h2 className="card-title">Service Name: {s.serviceName}</h2>
    <p>{s.servicePrice}</p>
    <img src={s.serviceProviderImage} alt="" />
    <p>{s.serviceProviderName}</p>
    <div className="card-actions justify-end">
    </div>
  </div>
</div>)}
    </div></HelmetProvider>
  )
}
