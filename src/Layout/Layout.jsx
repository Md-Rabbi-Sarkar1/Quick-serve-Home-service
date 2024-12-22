import React from 'react'
import Home from '../Page/Home'
import { Outlet } from 'react-router-dom'
import Nav from '../Component/Nav'

export default function Layout() {
  return (
    <div>
      <Nav></Nav>
         <Outlet></Outlet>
    </div>
   
  )
}
