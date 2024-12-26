import React from 'react'

export default function Blogs() {
  return (
    <div className='text-center mt-10'>
      <h1 className='text-4xl'> Our letest Blogs</h1>
      <div className='flex gap-5 justify-center m-10'>
      <iframe className='rounded-3xl' width="560" height="315" src="https://www.youtube.com/embed/5s9i4-G1R2I?si=p2401rGpvEEfoHNh" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <iframe className='rounded-3xl' width="560" height="315" src="https://www.youtube.com/embed/jTrQ90Gtbv8?si=SVoVnIIxD3LfIKXo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  )
}
