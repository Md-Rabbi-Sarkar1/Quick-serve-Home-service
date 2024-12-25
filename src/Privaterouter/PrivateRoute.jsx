import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Provider/AuthProvider'

export default function PrivateRoute({ children }) {

    const { loading, user } = useContext(AuthContext)

    if (loading) {
        return <span className="loading text-center loading-spinner loading-lg"></span>
    }
    if (user) {
        return children
    }
    return <Navigate to='/login'></Navigate>
}

