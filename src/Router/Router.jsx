import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../Layout/Layout'
import Error from '../Page/Error'
import Home from '../Page/Home'
import Login from '../Page/Login'
import Register from '../Page/Register'
import Addservice from '../Page/Addservice'
import Manageservice from '../Page/Manageservice'
import Bookedservice from '../Page/Bookedservice'
import Servicetodo from '../Page/Servicetodo'
import PrivateRoute from '../Privaterouter/PrivateRoute'
import Allservices from '../Page/Allservices'
import ServiceDetails from '../Page/ServiceDetails'
import Popularservice from '../Component/Popularservice'


const router = createBrowserRouter([
    {
        path:'/',
        element:<Layout></Layout>,
        title:"this is home",
        errorElement:<Error></Error>,
        children:[
           {
            path:'/',
            element:<Home></Home>,
            title:"my home page"
           },
           {
            path:'/login',
            element:<Login></Login>
           },
           {
            path:'/register',
            element:<Register></Register>
           },
           {
            path:'/populerservice',
            element:<Popularservice></Popularservice>,
            loader:()=> fetch('http://localhost:3000/populerservice')
           },
           {
            path:'/allservices',
            element:<Allservices></Allservices>,
            loader:() => fetch('http://localhost:3000/services')
           },
           {
            path:'/services/:id',
            element:<ServiceDetails></ServiceDetails>,
            loader:({params})=>fetch(`http://localhost:3000/services/${params.id}`)
           },
           {
            path:'/addservice',
            element:<PrivateRoute><Addservice></Addservice></PrivateRoute>
           },
           {
            path:'/manageservice',
            element:<PrivateRoute><Manageservice></Manageservice></PrivateRoute>
           },
           {
            path:'/bookedservice',
            element:<PrivateRoute><Bookedservice></Bookedservice></PrivateRoute>
           },
           {
            path:'/servicetodo',
            element:<PrivateRoute><Servicetodo></Servicetodo></PrivateRoute>
           },
        ]
    }
])

export default router
