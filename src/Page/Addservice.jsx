import React, { useContext } from 'react'
import { AuthContext } from '../Provider/AuthProvider';
import axios from 'axios';
import { Helmet, HelmetProvider } from 'react-helmet-async'
import Swal from 'sweetalert2';
export default function Addservice() {
  const { user } = useContext(AuthContext)
  // console.log(user)
  const handlesubmit = (e) => {
    e.preventDefault();
    const input = e.target
    const serviceName = input.serviceName.value
    const serviceImage = input.serviceImage.value
    const servicePrice = input.servicePrice.value
    const serviceLocation = input.serviceLocation.value
    const serviceDescription = input.serviceDescription.value

    const data = {
      serviceProviderEmail: user.email,
      serviceProviderName: user.displayName,
      serviceProviderImage: user.photoURL,
      serviceName,
      serviceImage,
      servicePrice,
      serviceLocation,
      serviceDescription
    }
    axios.post('https://quick-serve-xi.vercel.app/addservices', (data))
      .then(res => {
        // console.log(res.data)
        if (res.data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your Successfully add service",
            showConfirmButton: false,
            timer: 1500
          });
        }
      })

  }
  return (
    <HelmetProvider>
      <Helmet>
        <title>add service</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>

      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col ">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold">Service Add Plz!</h1>
            {/* <ToastContainer></ToastContainer> */}
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <form onSubmit={handlesubmit} className="card-body">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Service Name</span>
                </label>
                <input type="text" name='serviceName' placeholder="Name" className="input input-bordered" required />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Service Photo Url</span>
                </label>
                <input type="url" name='serviceImage' placeholder="Photo Url" className="input input-bordered" required />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Price</span>
                </label>
                <input name='servicePrice' type="text" placeholder="price" className="input input-bordered" required />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Service Area</span>
                </label>
                <input name='serviceLocation' type="text" placeholder=" Area" className="input input-bordered" title="Must contain at least one uppercase and lowercase letter, and at least 6 or more characters" />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <textarea
                  placeholder="Description" name='serviceDescription'
                  className="textarea textarea-bordered textarea-lg w-full max-w-xs"></textarea>
              </div>
              <div className="form-control mt-4">
                <button className="btn btn-primary">Add now</button>
              </div>
            </form>
          </div>
        </div>
      </div></HelmetProvider>
  )
}
