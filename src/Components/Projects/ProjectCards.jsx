import React from 'react'

const ProjectCards = () => {
  return (
    <div> 
        <div className=' leading-11 ml-20 mt-20 border-white border-1 w-130  p-5 bg-black rounded-l-full rounded-r-full'>
            <h1 className=' text-4xl text-amber-900 tracking-widest'> E-Commerce Website</h1>
            <h2 className=' text- text-white tracking-wide'> Skills used:  </h2>
            <h2 className=' text-lg text-white tracking-wider'> 1: React js, 2: Tailwind CSS, 3: Javascript </h2>
        </div>

        <div className=' leading-11 ml-220 mt-20 border-white border-3 w-130 rounded-l-full rounded-r-full p-5 bg-black'>
            <h1 className=' text-4xl text-amber-900 tracking-widest'> Portfolio Website</h1>
            <h2 className=' text- text-white tracking-wide'> Skills used:  </h2>
            <h2 className=' text-lg text-white tracking-wider'> 1: React js, 2: Tailwind CSS, 3: Javascript </h2>
        </div>

        <div className=' leading-11 ml-20 mt-20 border-white border-3 w-130 rounded-l-full rounded-r-full p-5 bg-black'>
            <h1 className=' text-4xl text-amber-900 tracking-widest'> AI Voice Assistant</h1>
            <h2 className=' text- text-white tracking-wide'> Skills used:  </h2>
            <h2 className=' text-lg text-white tracking-wider'> 1: React js, 2: Tailwind CSS, 3: Javascript </h2>
        </div>
    </div>
  )
}

export default ProjectCards