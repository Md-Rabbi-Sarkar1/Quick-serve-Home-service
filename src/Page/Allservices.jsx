import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import Singleservice from './Singleservice';

export default function Allservices() {
    const services = useLoaderData();
    // console.log(services)
    const [servicess,setservicess] = useState(services)
    const [filterservices,setfilterservices] = useState(services)
    const [searchTerm, setSearchTerm] = useState("");
    useEffect(() => {
      const results = servicess.filter((s) => s?.serviceName?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
      setfilterservices(results)
    }, [searchTerm, servicess])
  return (
    <div className='grid grid-cols-1'>
            <div className='mx-auto text-center my-8 space-x-3 '>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      </div>
      {
        filterservices.length>0?(
          filterservices.map((service,index) =><Singleservice key={index} service={service}> </Singleservice>)
        ):(
          <p>No movies found.</p>
        )
      }
        {}
    </div>
  )
}
