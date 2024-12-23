import React from 'react'
import { useLoaderData } from 'react-router-dom'

export default function Bookedservice() {
  const services= useLoaderData()
  console.log(services)
  return (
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
    </div>
  )
}
