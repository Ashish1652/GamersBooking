import React from 'react'
import infoCard from '../../images/gamersImg/infoCard.jpg'
import logo from "../../images/gamersImg/infoImg.png"

export default function InfoCard() {
    return (
        <div>
            <div className="card text-bg-dark m-4  ">
                <img src={infoCard} className="card-img gamm-img infoimg" alt="..."/>
                    <div className="card-img-overlay p-5 ">
                        <h5 className="card-title fs-1 text-center">GET READY TO</h5>
                        <h4 className="card-title fs-2 text-center">PLAY, EXPLORE </h4>
                        <p className="card-text text-center">EXPLORE OUR LOCATIONS</p>
                        <img src={logo} className="card-img gamm-img infoLogo mx-auto d-block" alt="..." />

                    </div>
            </div>
        </div>
    )
}

