import React from 'react'
import { Outlet } from 'react-router-dom'
import Nav from '../Component/Nav'
import Foot from '../Component/Foot'

export default function Layout() {
  return (
    <div>
      <Nav></Nav>
      <Outlet></Outlet>
      <Foot></Foot>
    </div>

  )
}
