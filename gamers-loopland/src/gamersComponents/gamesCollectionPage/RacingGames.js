import React from 'react'
import  game1 from "../../images/gamersImg/gamesCollection/racingGames/img1.jpg"
import  game2 from "../../images/gamersImg/gamesCollection/racingGames/img2.jpg"
import  game3 from "../../images/gamersImg/gamesCollection/racingGames/img3.jpg"
import  game4 from "../../images/gamersImg/gamesCollection/racingGames/img4.jpg"
import  game5 from "../../images/gamersImg/gamesCollection/racingGames/img5.jpg"
import  game6 from "../../images/gamersImg/gamesCollection/racingGames/img6.jpg"

export default function RacingGames() {
    return (
        <div>
            <div className="container py-5">
                <h2 className="text-center text-white mb-5 fs-1">🎮 Racing Games 🎮</h2>

                <div id="multiCardRowCarousel" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">

                        <div className="carousel-item active">
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="cards">
                                        <img src={game1} className="card-img-top shadow bg-body-tertiary rounded" alt="CS"/>
                                            <div className="card-body text-center">
                                                <h5 className="card-title pt-4 text-white">Marvels Spider Man </h5>
                                            </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="cards">
                                        <img src={game2} className="card-img-top shadow bg-body-tertiary rounded" alt="Physics"/>
                                            <div className="card-body text-center">
                                                <h5 className="card-title pt-4 text-white">WWE-2k24-2024-games</h5>
                                            </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="cards">
                                        <img src={game3} className="card-img-top shadow bg-body-tertiary rounded" alt="Chemistry"/>
                                            <div className="card-body text-center">
                                                <h5 className="card-title pt-4 text-white">Suicide-squad-kill</h5>
                                            </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="carousel-item">
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="cards">
                                        <img src={game4} className="card-img-top shadow bg-body-tertiary rounded" alt="Math"/>
                                            <div className="card-body text-center">
                                                <h5 className="card-title pt-4 text-white">Call of Duty Modern</h5>
                                            </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="cards">
                                        <img src={game5} className="card-img-top shadow bg-body-tertiary rounded" alt="Biology"/>
                                            <div className="card-body text-center">
                                                <h5 className="card-title pt-4 text-white">Assassins Creed</h5>
                                            </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="cards">
                                        <img src={game6} className="card-img-top shadow bg-body-tertiary rounded" alt="English"/>
                                            <div className="card-body text-center">
                                                <h5 className="card-title pt-4 text-white ">Lost Soul Aside</h5>
                                            </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <button className="carousel-control-prev" type="button" data-bs-target="#multiCardRowCarousel" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#multiCardRowCarousel" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </div>
        </div>
    )
}
