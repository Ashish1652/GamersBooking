import React from 'react'
import about from "../../images/gamersImg/about/extraction-valley.jpg"

export default function About() {
  return (
    <div>
      <div className="card text-bg-dark m-4 ">
    <img src={about} className="card-img gamm-img" alt="..."/>
    <div className="card-img-overlay p-5">
      <h5 className="card-title fs-1">GAMING CAFE </h5>
      <h4 className="card-title fs-2">LIKE NO OTHER</h4>
      <p className="card-text ">EXPLORE OUR LOCATIONS</p>
    </div>
  </div>

    </div>
  )
}
