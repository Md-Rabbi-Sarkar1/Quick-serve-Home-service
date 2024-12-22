import React from 'react'
import { useLoaderData } from 'react-router-dom'
import Singleservice from './Singleservice';

export default function Allservices() {
    const services = useLoaderData();
    console.log(services)
  return (
    <div className='grid grid-cols-1'>
        {services.map(service =><Singleservice key={services._id} service={service}> </Singleservice>)}
    </div>
  )
}
