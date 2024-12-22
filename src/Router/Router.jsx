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

const router = createBrowserRouter([
    {
        path:'/',
        element:<Layout></Layout>,
        errorElement:<Error></Error>,
        children:[
           {
            path:'/',
            element:<Home></Home>,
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
            path:'/allservices',
            element:<Allservices></Allservices>
            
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
