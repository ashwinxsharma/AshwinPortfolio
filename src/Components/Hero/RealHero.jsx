import React from 'react'
import HeroMain from './HeroMain'
import HeroImg from './HeroImg'
import imgg from '../images/Dev.png'

import imggg from '../images/Hero5.jpg'

const RealHero = () => {
  return (
    <div className=' flex  bg-[url( "../images/Dev.png" )] h-screen '  >
        <HeroMain />
        <HeroImg />
        
    </div>
  )
}

export default RealHero