import React from 'react'
import pdf from '../pdf/Resumex.pdf'
import AOS from 'aos'
import 'aos/dist/aos.css'


const HeroMain = () => {
  return (
    <div  className=' flex flex-col' data-aos='fade-up-right' data-aos-duration='1000'>
    <div className=' ml-26  w-120 '>
        <h2 className=' text-xl text-gray-600 opacity-'> FRONT-END WEB DEVELOPER</h2>
        <h1 className=' text-5xl text-amber-500 mt-10 font-sans '> ASHWIN SHARMA </h1>
        <h2 className=' text-xl text-amber-50 mt-10 leading-8 tracking-wide opacity-55'> A passionate Web developer with experience of more than a year.</h2>
    </div>
     <a className=' text-white bg-cyan-600 border-amber-100 border-2 ml-35 h-15 mt-20 w-35 max-h-8 font-light' href={pdf} download='Resume.pdf'> Download Resume</a>
    </div>
  )
}

export default HeroMain