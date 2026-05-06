import React from 'react'
import Marquee from "react-fast-marquee";

export default function MagneticCursor () {
    
  return (
    <div className='m-2'>
        <Marquee
      speed={50}
      gradient={false}
      pauseOnHover={true}
      style={{ background: "black", color: "#00e5ff", fontSize: "20px" }}
    >
      🎮 Welcome to Gaming Cafe! | 💻 Book Your PC Now! | 🏆 Daily Tournaments Coming Soon!
    </Marquee>
    </div>
  )
}

