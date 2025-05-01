import React, { useContext } from 'react'
import { useLoaderData, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Provider/AuthProvider';
import axios from 'axios';
import { Helmet, HelmetProvider } from 'react-helmet-async'
import Swal from 'sweetalert2';

export default function Updateservice() {
  const { _id, serviceName, serviceImage, serviceLocation, servicePrice, serviceDescription } = useLoaderData();
  const naviget = useNavigate()
  const handleupdate = (e) => {
    e.preventDefault();
    const input = e.target
    const serviceName = input.serviceName.value
    const serviceImage = input.serviceImage.value
    const servicePrice = input.servicePrice.value
    const serviceLocation = input.serviceLocation.value
    const serviceDescription = input.serviceDescription.value

    const data = {
      serviceName,
      serviceImage,
      servicePrice,
      serviceLocation,
      serviceDescription
    }
    axios.put(`https://quick-serve-xi.vercel.app/services/${_id}`, (data))
      .then(res => {
        // console.log(res.data)
        if (res.data.modifiedCount > 0) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "You successfully update",
            showConfirmButton: false,
            timer: 1500
          });
        }
        naviget('/manageservice')
      })

  }
  return (
    <HelmetProvider>
      <Helmet>
        <title>Updateservice</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>
      <div className="hero bg-base-200 min-h-screen mt-16">
        <div className="hero-content flex-col ">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold">Service Update Plz!</h1>
            {/* <ToastContainer></ToastContainer> */}
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <form onSubmit={handleupdate} className="card-body">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Service Name</span>
                </label>
                <input type="text" defaultValue={serviceName} name='serviceName' placeholder="Name" className="input input-bordered" required />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Service Photo Url</span>
                </label>
                <input type="url" defaultValue={serviceImage} name='serviceImage' placeholder="Photo Url" className="input input-bordered" required />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Price</span>
                </label>
                <input name='servicePrice' defaultValue={servicePrice} type="text" placeholder="price" className="input input-bordered" required />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Service Area</span>
                </label>
                <input name='serviceLocation' defaultValue={serviceLocation} type="text" placeholder=" Area" className="input input-bordered" title="Must contain at least one uppercase and lowercase letter, and at least 6 or more characters" />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <textarea
                  placeholder="Description" defaultValue={serviceDescription} name='serviceDescription'
                  className="textarea textarea-bordered textarea-lg w-full max-w-xs"></textarea>
              </div>
              <div className="form-control mt-6">
                <button className="btn btn-primary">Update now</button>
              </div>
            </form>
          </div>
        </div>
      </div></HelmetProvider>
  )
}
