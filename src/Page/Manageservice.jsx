import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../Provider/AuthProvider'
import { Link } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import Swal from 'sweetalert2'
export default function Manageservice() {
  const [services, setservicess] = useState([])
  const { user } = useContext(AuthContext)

  useEffect(() => {
    fetch(`https://quick-serve-xi.vercel.app/services/?email=${user.email}`)
      .then(res => res.json())
      .then(data => setservicess(data))

  }, [user.email])

  const handledelete = (id) => {
    axios.delete(`https://quick-serve-xi.vercel.app/services/${id}`)
      .then(res => {
        // console.log(res.data)
        const reamininingservice = services.filter(s => s._id !== id);
        setservicess(reamininingservice)
        if (res.data.deletedCount > 0) {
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
      <div className='my-20'>
        {services.length > 0 ? <>{services.map((s, index) => <div key={index} data-aos="fade-down" className="card bg-base-100 w-96 shadow-xl mx-auto my-5">
          <figure>
            <img
              src={s.serviceImage}
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Service Name: {s.serviceName}</h2>
            <p>{s.serviceDescription}</p>
            <p>Price:{s.servicePrice}</p>
            <div className='flex items-center'><img className='w-10 rounded-lg mr-2' src={s.serviceProviderImage} alt="" />
              <p >{s.serviceProviderName}</p></div>
            <p>Location: {s.serviceLocation}</p>
            <div className="card-actions justify-end">
              <Link to={`/updateservice/${s._id}`}><button className="btn btn-primary">Update</button></Link>
              <button onClick={() => handledelete(s._id)} className="btn btn-primary">Delete</button>
            </div>
          </div>
        </div>)}</> : <div className='flex flex-col justify-center items-center'><h1 className='text-center my-10'>You Have no service which You add </h1><button className='btn btn-primary w-1/5 mb-5'><Link to='/addservice'>PLZ ADD SERVICE</Link></button></div>}
      </div></HelmetProvider>
  )
}
