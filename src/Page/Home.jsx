import Popularservice from '../Component/Popularservice'
import Bannar from '../Component/Bannar'
import Blogs from '../Component/Blogs'
import Events from '../Component/Events'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Helmet, HelmetProvider } from 'react-helmet-async'
AOS.init();
export default function Home() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Welcome to Home</title>
        <meta name='description' content='Beginner friendly page for learning React Helmet.' />
      </Helmet>
      <div className='App'>

        <Bannar></Bannar>
        <Popularservice></Popularservice>
        <Blogs></Blogs>
        <Events></Events>
      </div></HelmetProvider>
  )
}
