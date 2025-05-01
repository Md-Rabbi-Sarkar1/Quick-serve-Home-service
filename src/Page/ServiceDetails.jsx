import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
export default function ServiceDetails() {
  const { _id, serviceImage, serviceName, serviceDescription, serviceProviderImage, serviceProviderName, servicePrice, serviceLocation } = useLoaderData()

  return (
    <HelmetProvider>
      <Helmet>
        <title>Details</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>
      <div className="card bg-base-100 w-96 shadow-xl mx-auto my-20 ">
        <figure>
          <img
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
            <Link to={`/afterbook/${_id}`}><button className="btn btn-primary">Book Now</button></Link>
          </div>
        </div>
      </div></HelmetProvider>
  )
}
