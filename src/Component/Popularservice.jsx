import React, { useEffect, useState } from 'react'
import Singleservice from '../Page/Singleservice'
import { Link } from 'react-router-dom'


export default function Popularservice() {
const [populerservice, setpopulerservice] = useState([])
    useEffect(() => {
        fetch("https://quick-serve-xi.vercel.app/populerservice")
          .then(res => res.json())
          .then(data => setpopulerservice(data))
      }, [])
  return (
    <div className='flex flex-col items-center'>
        {
            populerservice.map(ps=><div key={ps._id}><Singleservice service={ps}></Singleservice></div>)
        }
        <button className='btn mb-5 justify-center items-center'><Link to='/allservices'>See all service</Link></button>
    </div>
  )
}
