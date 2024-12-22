import React, { createContext, useState } from 'react'
export const AuthContext = createContext(null)

export default function AuthProvider({children}) {
    const [loading,setLoading] = useState(true)
    const [user, setUser] = useState(null)

const authInfo = {
    user,
    loading
}

  return (
    <AuthContext.Provider value={authInfo}>
        {children}
    </AuthContext.Provider>
  )
}
