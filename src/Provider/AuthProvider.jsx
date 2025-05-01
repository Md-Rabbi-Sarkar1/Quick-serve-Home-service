
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react'
import { auth } from '../firebase.init';
import axios from 'axios';

export const AuthContext = createContext(null)

const provider = new GoogleAuthProvider();

export default function AuthProvider({ children }) {

  const [loading, setloading] = useState(true)
  const [user, setUser] = useState(null)

  const createuserwithemail = (email, passowrd) => {
    setloading(true)
    return createUserWithEmailAndPassword(auth, email, passowrd)
  }

  const signinwithemail = (email, passowrd) => {
    setloading(true)
    return signInWithEmailAndPassword(auth, email, passowrd)
  }

  const signinwithgoogle = () => {
    setloading(true)
    return signInWithPopup(auth, provider)
  }

  const logoutaccount = () => {
    setloading(true)
    return signOut(auth)
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser)
      if (currentUser?.email) {
        const user = { email: currentUser.email }
        axios.post('https://quick-serve-xi.vercel.app/jwt', user, { withCredentials: true })
          .then(res => {
            // console.log(res.data)
            setloading(false)
          })
      }
      else {
        axios.post('https://quick-serve-xi.vercel.app/logout', {}, { withCredentials: true })
          .then(res => {
            // console.log(res.data)
            setloading(false)
          })
      }
    })
    return () => {
      unsubscribe();
    }
  }, [])

  const authInfo = {
    user,
    loading,
    createuserwithemail,
    signinwithemail,
    signinwithgoogle,
    logoutaccount
  }
  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  )
}
