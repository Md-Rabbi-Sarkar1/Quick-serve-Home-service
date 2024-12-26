import React from 'react'

export default function Events() {
  return (
    <div className='text-center'>
      <h1 className='text-4xl'>What Our Clients Have To Say</h1>
      <div className='flex justify-center gap-5 m-10 '>
      <iframe className='rounded-3xl' width="560" height="315" src="https://www.youtube.com/embed/Jw7s42Op2ao?si=71qk1PwaR2cHdz_M" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <iframe className='rounded-3xl' width="560" height="315" src="https://www.youtube.com/embed/tOwjEOt1zYU?si=k2FZwGYOhoPWV_PM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  )
}
