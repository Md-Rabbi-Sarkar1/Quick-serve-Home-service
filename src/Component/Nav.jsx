import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import icon from '../assets/icon1.png'
import { AuthContext } from '../Provider/AuthProvider';


export default function Nav() {
  const { user, logoutaccount } = useContext(AuthContext)
  const [theme, setTheme] = useState("light")
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };
  const handleLogOut = () => {
    logoutaccount()
      .then(result => console.log(result))
      .catch(error => console.log(error.messege))
  }
  return (
    <div className="navbar bg-slate-200 px-10 fixed z-10 top-0">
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
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            {user ? <li>
              <button>Dashboard</button>
              <ul className="p-2">
                <li><Link to='/addservice'> Add Service</Link></li>
                <li><Link to='manageservice'>Manage Services</Link></li>
                <li><Link to={`/bookedservice`}>Booked-Service</Link></li>
                <li> <Link to={`/todoservice/${user.email}`}>Service-TO-DO </Link></li>
              </ul>
            </li> : ''}
          </ul>
        </div>
        <img src={icon} alt="" />
        <button className="btn btn-ghost text-xl text-black"><Link to='/'>Quickserve</Link></button>
      </div>
      <div className="navbar-center hidden  z-[1] lg:flex text-black">
        <ul className="menu menu-horizontal px-1">
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/allservices'>Services</Link></li>
          <li><Link to='/about'>About</Link></li>
          <li><Link to='/contact'>Contact</Link></li>
          {user ? <li>
            <details>
              <summary>Dashboard</summary>
              <ul className="p-2">
                <li>  <Link to='/addservice'>Add Service</Link></li>
                <li> <Link to='manageservice'>Manage Services</Link></li>
                <li> <Link to={`/bookedservice`}>Booked-Service</Link></li>
                <li><Link to={`/todoservice/${user.email}`}>Service-TO-DO</Link></li>
              </ul>
            </details>
          </li> : ''}
        </ul>
      </div>
      <div className="theme-toggle flex items-end ml-5">
        <button onClick={toggleTheme}>
          {theme === "dark" ? "🌞" : "🌙"}
        </button>
      </div>
      <div className="navbar-end">
        {user ? <> <button onClick={handleLogOut} className="btn">LogOut</button></> : <><button className="btn mr-2"><Link to='login'>Login</Link></button></>}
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
