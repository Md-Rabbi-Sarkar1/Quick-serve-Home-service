import React from 'react'
import { Link } from 'react-router-dom'

export default function Error() {
  return (
    <div className='text-center my-10 '>
      <h1>404</h1>
      <Link to='/'><button className='btn'> Back to home</button></Link>
    </div>

  )
}
