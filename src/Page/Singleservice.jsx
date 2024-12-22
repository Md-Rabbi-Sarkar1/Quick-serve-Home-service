import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
AOS.init();
export default function Singleservice({service}) {
const {_id,serviceImage,serviceName,serviceDescription,serviceProviderImage,serviceProviderName,servicePrice} = service;
// console.log(service)
  return (
    <div data-aos="fade-down" className="card bg-base-100 w-96 shadow-xl mx-auto my-5">
  <figure>
    <img
      src={serviceImage}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">Service Name: {serviceName}</h2>
    <p>{serviceDescription}</p>
    <p>{servicePrice}</p>
    <img src={serviceProviderImage} alt="" />
    <p>{serviceProviderName}</p>
    <div className="card-actions justify-end">
      <Link to={`/services/${_id}`}><button className="btn btn-primary">Details</button></Link>
    </div>
  </div>
</div>
  )
}
