import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Components/navbar.jsx'

import 'remixicon/fonts/remixicon.css'
import Footer from './Components/Footer.jsx'
import PreLoader from './Components/PreLoader.jsx'
import 'animate.css';
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles

const MainApp = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="container mx-auto px-4">
      <Navbar />
      <App />
      <Footer />
    </div>
  );
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PreLoader />
    <MainApp />
  </StrictMode>,
)
