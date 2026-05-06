import React from 'react'
import cafe2 from "../../images/gamersImg/2_GAMING_CAFE.jpg"
import cafe1 from "../../images/gamersImg/1_GAMING_CAFE.jpg"
import cafe4 from "../../images/gamersImg/4_GAMING_CAFE.jpg"
import cafe3 from "../../images/gamersImg/3_GAMING_CAFE.jpg"



export default function OurCafes() {
    return (
        <div>
            <h1 className="text-center text-white m-5">Our Gaming Cafes</h1>

            <div className="container">
                <div className="row g-4 justify-content-center">

                    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <div className="card">
                            <img src={cafe1} className="card-img ourCafeImg" alt="Cafe 1" />
                        </div>
                    </div>

                    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <div className="card">
                            <img src={cafe2} className="card-img ourCafeImg" alt="Cafe 2" />
                        </div>
                    </div>

                    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <div className="card">
                            <img src={cafe3} className="card-img ourCafeImg" alt="Cafe 3" />
                        </div>
                    </div>

                    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <div className="card">
                            <img src={cafe4} className="card-img ourCafeImg" alt="Cafe 4" />
                        </div>
                    </div>

                </div>
            </div>
        </div>

    )
}
