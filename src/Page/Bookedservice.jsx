import React, { useContext, useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import axios from 'axios'
import { AuthContext } from '../Provider/AuthProvider'
import useAxios from '../Hooks/useAxios'
export default function Bookedservice() {
  const [services, setservices] = useState([])
  const { user } = useContext(AuthContext)
  const axiosSequre = useAxios();
  useEffect(() => {
    axiosSequre.get(`/bookedservices/${user.email}`,{withCredentials:true})
      .then(res => setservices(res.data))
    // console.log(services)
  }, [user.email])


  return (
    <HelmetProvider>
      <Helmet>
        <title>Booked service</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>
      <div className='my-20'>
        {services.length > 0 ? <>{services?.map((s, index) => <div key={index} data-aos="fade-down" className="card bg-base-100 w-96 shadow-xl mx-auto my-5">
          <figure>
            <img className='no-repeat'
              src={s.serviceImage}
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Service Name: {s.serviceName}</h2>
            <p>Price: {s.servicePrice}</p>
            <img src={s.serviceProviderImage} alt="" />
            <p>{s.serviceProviderName}</p>
            <p>Location: {s.serviceLocation}</p>
            <p>Status: {s.serviceStatus}</p>
          </div>
        </div>)}</> : <h1 className='text-center my-10'>You have no book which you added</h1>}
      </div></HelmetProvider>
  )
}
