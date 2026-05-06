import React from 'react'
// import logo from '../../images/gamers-loopland-logo.png'
import MainCard1 from './homePage/MainCard1'
import MagneticCursor from './homePage/MagneticCursor'
import InfoCard from './homePage/InfoCard'
import OurCafes from './homePage/OurCafes'
import StepInto from './homePage/StepInto'
import Footer from './footer/Footer'

export default function HomeDashboard() {
  return (
     <div >



      <MainCard1/>
       <MagneticCursor/>
        <InfoCard/>
        <OurCafes/>
        <StepInto/>
        <Footer/>
    </div>
  )
}
