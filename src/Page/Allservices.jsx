import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import Singleservice from './Singleservice';
import { Helmet, HelmetProvider } from 'react-helmet-async'
export default function Allservices() {
    const services = useLoaderData();
    // console.log(services)
    const [servicess,setservicess] = useState(services)
    const [filterservices,setfilterservices] = useState(services)
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'

   
    useEffect(() => {
      const results = servicess.filter((s) => s?.serviceName?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
      setfilterservices(results)
    }, [searchTerm, servicess])

    const sortProducts = (order) => {
      const sortedProducts = [...servicess].sort((a, b) => {
        if (order === 'asc') {
          return a.servicePrice - b.servicePrice; // Ascending order
        } else {
          return b.servicePrice - a.servicePrice; // Descending order
        }
      });
      setservicess(sortedProducts);
    };
  return (
    <HelmetProvider>
          <Helmet>
            <title>all service</title>
            <meta name='description' content='Beginner friendly page for learning React Helmet.' />
          </Helmet>
    <div className='grid grid-cols-1 mt-20'>
            <div className='mx-auto text-center my-8 space-x-3 '>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={() => {
        const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
        setSortOrder(newOrder);
        sortProducts(newOrder);
      }}>
        Sort by Price ({sortOrder === 'asc' ? 'Descending' : 'Ascending'})
      </button>


      </div>
      {
        filterservices.length>0?(
          filterservices.map((service,index) =><div key={index}><Singleservice service={service}> </Singleservice></div>)
        ):(
          <p>No movies found.</p>
        )
      }
        
    </div></HelmetProvider>
  )
}
