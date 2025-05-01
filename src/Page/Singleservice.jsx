import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async'
export default function Singleservice({ service }) {
  const { _id, serviceImage, serviceName, serviceDescription, serviceProviderImage, serviceProviderName, servicePrice, serviceLocation } = service;
  // console.log(service)
  return (
    <HelmetProvider>
      <Helmet>
        <title>Single service</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>
      <div data-aos="fade-down" className="card bg-base-100 w-96 shadow-xl mx-auto my-5 ">
        <figure>
          <img className='w-full'
            src={serviceImage}
            alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">Service Name: {serviceName}</h2>
          <p>{serviceDescription}</p>
          <p>Price: {servicePrice}</p>
          <div className='flex items-center'><img className='w-10 mr-2 rounded-lg' src={serviceProviderImage} alt="" />
            <p>{serviceProviderName}</p></div>
          <p>Location: {serviceLocation}</p>
          <div className="card-actions justify-end">
            <Link to={`/services/${_id}`}><button className="btn btn-primary">Details</button></Link>
          </div>
        </div>
      </div></HelmetProvider>
  )
}
