import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import icon from '../assets/icon1.png'
import { Result } from 'postcss';
import { AuthContext } from '../Provider/AuthProvider';


export default function Nav() {
  const { user, logoutaccount } = useContext(AuthContext)


  const handleLogOut = () => {
    logoutaccount()
      .then(result => console.log(result))
      .catch(error => console.log(error.messege))
  }
  return (
    <div className="navbar bg-slate-200">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow text-black">
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/allservices'>Services</Link></li>
            {user?<li>
              <button>Dashboard</button>
              <ul className="p-2">
                <Link to='/addservice'> <li>Add Service</li></Link>
                <Link to='manageservice'><li>Manage Services</li></Link>
                <Link to={`/bookedservice/${user.email}`}> <li>Booked-Service</li></Link>
                <Link to={`/todoservice/${user.email}`}><li>Service-TO-DO</li> </Link>




              </ul>
            </li>:''}




          </ul>
        </div>
        <img src={icon} alt="" />
        <button className="btn btn-ghost text-xl text-black"><Link to='/'>Quickserve</Link></button>
      </div>
      <div className="navbar-center hidden lg:flex text-black">
        <ul className="menu menu-horizontal px-1">
        
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/allservices'>Services</Link></li>
          {user?<li>
            <details>
              <summary>Dashboard</summary>
              <ul className="p-2">
                <Link to='/addservice'> <li>Add Service</li></Link>
                <Link to='manageservice'> <li>Manage Services</li></Link>
                <Link to={`/bookedservice/${user.email}`}> <li>Booked-Service</li></Link>
                <Link to={`/todoservice/${user.email}`}><li>Service-TO-DO</li> </Link>

              </ul>
            </details>
          </li>:''}



        </ul>
      </div>

      <div className="navbar-end">

        {user ? <> <button onClick={handleLogOut} className="btn">LogOut</button></> : <><Link to='login'><button className="btn mr-2">Login</button></Link></>}
        <div className='relative group ml-2'><img className='w-10 rounded-xl' src={user?.photoURL} alt="" />
          <div
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full 
            bg-gray-800 text-white text-sm py-1 px-2 rounded opacity-0 
            group-hover:opacity-100 transition-opacity duration-300">
            {user?.displayName}
          </div></div>
      </div>
    </div>
  )
}
