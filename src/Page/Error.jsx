import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
export default function Error() {
  return (
    <HelmetProvider>
          <Helmet>
            <title>Error</title>
            <meta name='description' content='Beginner friendly page for learning React Helmet.' />
          </Helmet>
    <div className='text-center my-10 '>
      <h1>404</h1>
      <Link to='/'><button className='btn'> Back to home</button></Link>
    </div></HelmetProvider>

  )
}
