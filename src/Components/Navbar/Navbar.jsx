import React from 'react'
import NavbarLogo from './NavbarLogo'
import NavbarLinks from './NavbarLinks'
import NavbarButton from './NavbarButton'

const Navbar = () => {
  return (
    <>
      <div className=' text-white flex justify-between m-50 mt-8 border-cyan-600 border-2 rounded-l-full rounded-r-full h-23  ' data-aos='fade down' data-aos-duration='3000'>

        <NavbarLogo />
        <NavbarLinks />
        <NavbarButton />
      </div>
    </>
  )
}

export default Navbar