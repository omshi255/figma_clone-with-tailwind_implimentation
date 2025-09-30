import "aos/dist/aos.css";
import AOS from "aos";
import { ParallaxProvider } from "react-scroll-parallax";
import './App.css';
import HeroSlider from './components/HeroSlider';
import Navbar from './components/Navbar';
import Content from './components/Content';
import Content1 from './components/Features';  
import './index.css';
import { useEffect } from "react";
import Form from "./components/Form.jsx";
import Testimonial  from "./components/Testimonial.jsx"
import CalltoAction from "./components/CalltoAction.jsx";
import ShowCase from "./components/ShowCase.jsx";
import Contact from "./components/Contact.jsx";
import PricingTable from "./components/PricingTable.jsx";
import Team from "./components/Team.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  useEffect(() => {
    AOS.init({ duration: 500, once: true }); 
  }, []);

  return (
    <>
    
    <ParallaxProvider>
      <Navbar />
      <HeroSlider />
      <Content />
    </ParallaxProvider>
    <Content1/>
    <Form/>
    <Testimonial/>
    <CalltoAction/>
    <ShowCase/>
    <Contact/>
     <Team/>
    <PricingTable/>
    <Footer/>
   
    </> 
  );
}

export default App;
