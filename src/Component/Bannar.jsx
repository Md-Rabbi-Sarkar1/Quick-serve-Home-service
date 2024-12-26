import React from 'react'

export default function Bannar() {
  return (
    <div
      className="hero min-h-screen w-[90%] mx-auto h-[50%]"
      style={{
        backgroundImage: "url(https://i.ibb.co.com/gwMLKm0/bannar3.png)",
      }}>
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
          <p className="mb-5">
            "Your Neighborhood's Top Service Providers Are Here! Explore services in Dhaka, Comilla, and beyond. Reliable, Affordable, and Just a Tap Away!"
          </p>
          <button className="btn btn-primary">Let's Explor</button>
        </div>
      </div>
    </div>
  )
}
