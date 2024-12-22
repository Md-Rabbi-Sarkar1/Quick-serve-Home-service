import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../Layout/Layout'
import Error from '../Page/Error'
import Home from '../Page/Home'
import Login from '../Page/Login'
import Register from '../Page/Register'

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
           }
        ]
    }
])

export default router
