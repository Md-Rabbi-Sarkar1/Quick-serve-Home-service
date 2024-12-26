import axios from 'axios'
import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import Swal from 'sweetalert2'
export default function Servicetodo() {
  const services = useLoaderData()
  console.log(services)
  const handleStatus = (e, id) => {
    console.log(e.target.value, id)
    const data = {
      serviceStatus: e.target.value
    }
    axios.patch(`http://localhost:3000/todoservice/${id}`, (data))
      .then(res => {
        console.log(res.data)
        if (res.data.modifiedCount > 0) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "You successfully changes status",
            showConfirmButton: false,
            timer: 1500
          });
        }
      })
  }
  return (
    <HelmetProvider>
      <Helmet>
        <title>Todo service</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>
      <div>
        {services.length>0 ? <>{services?.map((s, index) => <div key={index} data-aos="fade-down" className="card bg-base-100 w-96 shadow-xl mx-auto my-5">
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
              <select onChange={(e) => handleStatus(e, s._id)} defaultValue={s.serviceStatus || "Change Status"} className="select select-bordered select-lg w-full max-w-xs">

                <option disabled >Change Status</option>
                <option>Pending</option>
                <option>Working</option>
                <option>Completed</option>
              </select>
            </div>
          </div>
        </div>)}</>:<h1 className='text-center my-10'>Ndbody booked your Service</h1>}
      </div></HelmetProvider>
  )
}
