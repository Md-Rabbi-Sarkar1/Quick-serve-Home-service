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
import Updateservice from '../Page/Updateservice'
import Afterbook from '../Page/Afterbook'
import About from '../Page/About'
import Contact from '../Page/Contact'


const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout></Layout>,
        title: "this is home",
        errorElement: <Error></Error>,
        children: [
            {
                path: '/',
                element: <Home></Home>,
                title: "my home page"
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/register',
                element: <Register></Register>
            },
            {
                path: '/populerservice',
                element: <Popularservice></Popularservice>,
                loader: () => fetch('https://quick-serve-xi.vercel.app/populerservice')
            },
            {
                path: '/allservices',
                element: <Allservices></Allservices>,
                loader: () => fetch('https://quick-serve-xi.vercel.app/services')
            },
            {
                path:'/about',
                element:<About></About>
            },
            {
                path:'/contact',
                element:<Contact></Contact>
            },
            {
                path: '/services/:id',
                element: <PrivateRoute><ServiceDetails></ServiceDetails></PrivateRoute>,
                loader: ({ params }) => fetch(`https://quick-serve-xi.vercel.app/services/${params.id}`)
            },
            {
                path: '/addservice',
                element: <PrivateRoute><Addservice></Addservice></PrivateRoute>
            },
            {
                path: '/manageservice',
                element: <PrivateRoute><Manageservice></Manageservice></PrivateRoute>
            },
            {
                path: '/updateservice/:id',
                element: <PrivateRoute><Updateservice></Updateservice></PrivateRoute>,
                loader: ({ params }) => fetch(`https://quick-serve-xi.vercel.app/services/${params.id}`)
            },
            {
                path: 'afterbook/:id',
                element: <PrivateRoute><Afterbook></Afterbook></PrivateRoute>,
                loader: ({ params }) => fetch(`https://quick-serve-xi.vercel.app/services/${params.id}`)
            },
            {
                path: '/bookedservice',
                element: <PrivateRoute><Bookedservice></Bookedservice></PrivateRoute>,
            },
            {
                path: '/todoservice/:email',
                element: <PrivateRoute><Servicetodo></Servicetodo></PrivateRoute>,
                loader: ({ params }) => fetch(`https://quick-serve-xi.vercel.app/todoservice/${params.email}`)
            },
        ]
    }
])

export default router
