import React from 'react'
import event from "../../images/gamersImg/events/game_1.jpg"
import Footer from '../footer/Footer'

export default function GamingEvents() {
  return (
   <div>

            <div className="container my-5">
                <h2 className="text-center text-white mb-4">The Gaming Events</h2>
                <div className="row row-cols-1 row-cols-md-3 g-4">

                    <div className="col">
                        <div className="card game-card h-100">
                            <img src={event} className="card-img-top game-img" alt="Game Image"/>
                                <div className="card-body">
                                    <h5 className="card-title game-title">The Last of Us Part II</h5>
                                    <p className="card-text">A narrative-driven action-adventure game, where players explore the post-apocalyptic world.</p>
                                </div>
                                <div className="card-footer">
                                    <a href="#" className="btn btn-primary">Buy Now</a>
                                </div>
                        </div>
                    </div>

                    <div className="col">
                        <div className="card game-card h-100">
                            <img src={event} className="card-img-top game-img" alt="Game Image"/>
                                <div className="card-body">
                                    <h5 className="card-title game-title">Cyberpunk 2077</h5>
                                    <p className="card-text">Explore the futuristic Night City in this open-world RPG with deep storylines and advanced combat mechanics.</p>
                                </div>
                                <div className="card-footer">
                                    <a href="#" className="btn btn-primary">Buy Now</a>
                                </div>
                        </div>
                    </div>

                    <div className="col">
                        <div className="card game-card h-100">
                            <img src={event} className="card-img-top game-img" alt="Game Image"/>
                                <div className="card-body">
                                    <h5 className="card-title game-title">Red Dead Redemption 2</h5>
                                    <p className="card-text">Experience the Wild West in this action-packed, open-world game with stunning graphics and storytelling.</p>
                                </div>
                                <div className="card-footer">
                                    <a href="#" className="btn btn-primary">Buy Now</a>
                                </div>
                        </div>
                    </div>



                     <div className="col">
                        <div className="card game-card h-100">
                            <img src={event} className="card-img-top game-img" alt="Game Image"/>
                                <div className="card-body">
                                    <h5 className="card-title game-title">The Last of Us Part II</h5>
                                    <p className="card-text">A narrative-driven action-adventure game, where players explore the post-apocalyptic world.</p>
                                </div>
                                <div className="card-footer">
                                    <a href="#" className="btn btn-primary">Buy Now</a>
                                </div>
                        </div>
                    </div>

                    <div className="col">
                        <div className="card game-card h-100">
                            <img src={event} className="card-img-top game-img" alt="Game Image"/>
                                <div className="card-body">
                                    <h5 className="card-title game-title">Cyberpunk 2077</h5>
                                    <p className="card-text">Explore the futuristic Night City in this open-world RPG with deep storylines and advanced combat mechanics.</p>
                                </div>
                                <div className="card-footer">
                                    <a href="#" className="btn btn-primary">Buy Now</a>
                                </div>
                        </div>
                    </div>

                    <div className="col">
                        <div className="card game-card h-100">
                            <img src={event} className="card-img-top game-img" alt="Game Image"/>
                                <div className="card-body">
                                    <h5 className="card-title game-title">Red Dead Redemption 2</h5>
                                    <p className="card-text">Experience the Wild West in this action-packed, open-world game with stunning graphics and storytelling.</p>
                                </div>
                                <div className="card-footer">
                                    <a href="#" className="btn btn-primary">Buy Now</a>
                                </div>
                        </div>
                    </div>

                   

                </div>
            </div>

            <Footer/>
        </div>
  )
}
