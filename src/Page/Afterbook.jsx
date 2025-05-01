import React, { useContext } from 'react'
import { AuthContext } from '../Provider/AuthProvider'
import { useLoaderData } from 'react-router-dom'
import axios from 'axios'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import Swal from 'sweetalert2'
export default function Afterbook() {
    const { user } = useContext(AuthContext)
    const { _id, serviceName, serviceImage, servicePrice, serviceProviderName, serviceProviderEmail } = useLoaderData()
    const handlebooked = (e) => {
        e.preventDefault();
        const input= e.target
        const serviceId= input.serviceId.value
        const serviceName= input.serviceName.value
        const serviceImage= input.serviceImage.value
        const servicePrice= input.servicePrice.value
        const serviceProviderName=input.serviceProviderName.value
        const serviceProviderEmail=input.serviceProviderEmail.value
        const userName=input.userName.value 
        const userEmail=input.userEmail.value 
        const serviceTakingDate=input.serviceTakingDate.value 
        const serviceInstruction=input.specialInstruction.value 
        const data={
            serviceId,
            serviceName,
            serviceImage,
            servicePrice,
            serviceProviderName,
            serviceProviderEmail,
            userName,
            userEmail,
            serviceTakingDate,
            serviceInstruction,
            serviceStatus:'pending'
        }
        // console.log(data)
        axios.post('https://quick-serve-xi.vercel.app/bookedservices',(data))
   .then(res=>{
    // console.log(res.data)
    if(res.data.insertedId){
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500
          });
    }
   })
    }
    return (
        <HelmetProvider>
              <Helmet>
                <title>After booked</title>
                <meta name='description' content='Beginner friendly page for learning React Helmet.' />
              </Helmet>
        <div className="hero bg-base-200 min-h-screen mt-10">
            <div className="hero-content flex-col ">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Service Booked Plz!</h1>
                    {/* <ToastContainer></ToastContainer> */}
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <form onSubmit={handlebooked} className="card-body">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Service Id</span>
                            </label>
                            <input type="text" defaultValue={_id} name='serviceId' className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Service Name</span>
                            </label>
                            <input type="text" defaultValue={serviceName} name='serviceName' className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Service Image</span>
                            </label>
                            <input type="url" defaultValue={serviceImage} name='serviceImage' className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Provider Name</span>
                            </label>
                            <input type="text" defaultValue={serviceProviderName} name='serviceProviderName' className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Provider Email</span>
                            </label>
                            <input type="email" defaultValue={serviceProviderEmail} name='serviceProviderEmail' className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">User Name</span>
                            </label>
                            <input type="text" defaultValue={user.displayName} name='userName' className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">User Email</span>
                            </label>
                            <input type="email" defaultValue={user.email} name='userEmail' className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Price</span>
                            </label>
                            <input name='servicePrice' defaultValue={servicePrice} type="text" placeholder="price" className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Service Taking Date</span>
                            </label>
                            <input name='serviceTakingDate' type="date" placeholder="date" className="input input-bordered" />
                        </div>
                        <div>
                            <label className="label">
                                <span className="label-text">Special instrudtion</span>
                            </label>
                            <textarea
                                placeholder="Instruction" name='specialInstruction'
                                className="textarea textarea-bordered textarea-lg w-full max-w-xs"></textarea>
                        </div>
                        <div className="form-control mt-6">
                            <button className="btn btn-primary">Pruchase now</button>
                        </div>
                    </form>
                </div>
            </div>
        </div></HelmetProvider>
    )
}
