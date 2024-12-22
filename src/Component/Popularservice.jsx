import React, { useEffect, useState } from 'react'
import Singleservice from '../Page/Singleservice'
import { Link } from 'react-router-dom'


export default function Popularservice() {
const [populerservice, setpopulerservice] = useState([])
    useEffect(() => {
        fetch("http://localhost:3000/populerservice")
          .then(res => res.json())
          .then(data => setpopulerservice(data))
      }, [])
  return (
    <div>
        {
            populerservice.map(ps=><Singleservice key={populerservice._id} service={ps}></Singleservice>)
        }
        <Link to='/allservices'><button className='btn mb-5'>See all service</button></Link>
    </div>
  )
}
