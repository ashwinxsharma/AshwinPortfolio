import React from 'react'
import aboutme from '../images/aboutme.png'
import pdf from '../pdf/Resumex.pdf'

const AboutMe = () => {
    
  return (

    <div className=' flex justify-between mt-25 gap-10' data-aos='zoom-in' data-aos-duration='1000'>

    <div>
         <h1 className=' text-6xl text-cyan-600 ml-15'>About Me</h1>
            <p className=' text-lg text-white ml-15 mt-12 tracking-wider leading-13'> I’m Ashwin, a web developer  with a passion for programming
        and coding. I specialize in React and front-end development, helping
        students build real-world projects and master modern web technologies. I
        also run a YouTube channel, CodeNest, where I create tutorials and
        courses to guide aspiring developers in their journey toward successful
        careers in tech. Outside of coding, I enjoy continuous learning and
        sharing knowledge to inspire others to achieve their goals.</p>   
    </div>
    
            <img src={aboutme}  className=' w-90 mr-25'/>

    </div>
  )

}

export default AboutMe