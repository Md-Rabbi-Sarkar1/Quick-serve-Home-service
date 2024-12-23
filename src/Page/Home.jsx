import React, { useEffect, useState } from 'react'
import Popularservice from '../Component/Popularservice'
import Bannar from '../Component/Bannar'
import Blogs from '../Component/Blogs'
import Events from '../Component/Events'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Helmet, HelmetProvider } from 'react-helmet-async'
AOS.init();
export default function Home() {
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
  return (
    <HelmetProvider>
      <Helmet>
        <title>Welcome to Home</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>
      <div className='App'>

        <div className="theme-toggle mb-5">
          <button onClick={toggleTheme}>
            {theme === "dark" ? "🌙 Dark Mode" : "🌞 Light Mode"}
          </button>
        </div>



        <Bannar></Bannar>
        <Popularservice></Popularservice>
        <Blogs></Blogs>
        <Events></Events>
      </div></HelmetProvider>
  )
}
