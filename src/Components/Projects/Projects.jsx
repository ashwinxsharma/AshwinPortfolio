import React from 'react'
import ProjectText from './ProjectText'
import ProjectCards from './ProjectCards'

const Projects = () => {
  return (
    <div data-aos='zoom-out' data-aos-duration='1000'>
        <ProjectText />
        <ProjectCards />
    </div>
  )
}

export default Projects