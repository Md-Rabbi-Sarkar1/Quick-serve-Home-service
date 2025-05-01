import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { AuthContext } from '../Provider/AuthProvider'
import { useNavigate } from 'react-router-dom'

const axiosInstance = axios.create({
    baseURL: 'https://quick-serve-xi.vercel.app',
    withCredentials: true
})

export default function useAxios() {
    const { logoutaccount } = useContext(AuthContext)
    const nevigate = useNavigate()
    useEffect(() => {
        axiosInstance.interceptors.response.use(response => {
            return response
        }, error => {
            if (error.status === 401 || error.status === 403) {
                logoutaccount()
                    .then(() => {
                        // console.log("logged out user")
                        nevigate('/login')
                    })
                    .catch(error => console.log(error))
            }
        })
    }, [])
    return axiosInstance
}
