import React from 'react'
import GamingSlider from './GamingSlider'
import ActionGames from './ActionGames'
import Footer from '../footer/Footer'
import RacingGames from './RacingGames'

export default function Games() {
  return (
    <div>
        <GamingSlider/>
        <ActionGames/>
        <RacingGames/>
        <Footer/>
    </div>
  )
}
