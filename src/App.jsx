import React, { useEffect } from 'react'
import Navbar from './Components/Navbar/Navbar'
import RealHero from './Components/Hero/RealHero'
import HeriFooter from './Components/Hero/HeriFooter'
import AboutMe from './Components/AboutMe/AboutMe'
import Skills from './Components/Skills/Skills'
import Contact from './Components/Contact/Contact'
import Aos from 'aos'
import 'aos/dist/aos.css'
import Experience from './Components/Experience/Experience'
import Projects from './Components/Projects/Projects'




const App = () => {
  
  useEffect(() => {
    Aos.init();
  
   
  }, [])
  
  
  return (
    <div>
    <Navbar />
    <RealHero />
    <HeriFooter />
    <AboutMe />
    <Skills />
    <Experience />
    <Projects />
    <Contact />
    
    
    
    
    </div>
  )
}

export default App