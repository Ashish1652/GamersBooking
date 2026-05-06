import React from 'react'
import logo from '../../images/gamers-loopland-logo.png'

export default function
    () {
    return (
        <div className='pt-5 pb-3'>
            <div className="card w-50  m-5 shadow p-2  navbar-dark black rounded mx-auto border p-3 ">

                <div className="row ">
                    <div className="col-md-4">
                        <img src={logo} className="img-fluid rounded-start m-3 h-auto" alt="..." />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title b link-light mt-4 fs-1">Step Into The Future Of Gaming</h5>
                            <p className="card-text link-light fs-5">Explore A World Of Limitlss Possibilities,Immersive Gameplay,And
                                CompetitiveChallenges. PLAY NOW!</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
