import React from 'react'
import slide_1 from "../../images/gamersImg/gamesCollection/slider/sli_1.jpg"
import slide_2 from "../../images/gamersImg/gamesCollection/slider/active_sld.jpg"
import slide_3 from "../../images/gamersImg/gamesCollection/slider/active_slide2.jpg"
import slide_4 from "../../images/gamersImg/gamesCollection/slider/sli_7.jpg"
import slide_5 from "../../images/gamersImg/gamesCollection/slider/sli_5.jpg"
import slide_6 from "../../images/gamersImg/gamesCollection/slider/sli_2.png"
import slide_7 from "../../images/gamersImg/gamesCollection/slider/sl_6.jpg"

export default function GamingSlider() {
    return (
        <div>
            <div id="carouselExampleFade" className="carousel  slide carousel-fade  m-4 ">
                <div className="carousel-inner shadow-lg bg-body-tertiary rounded ">
                    <div className="carousel-item active">
                        <img src={slide_1} className="d-block w-100 carl-img" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={slide_2} className="d-block w-100 carl-img" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={slide_3} className="d-block w-100 carl-img" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={slide_4} className="d-block w-100 carl-img" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={slide_5} className="d-block w-100 carl-img" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={slide_6} className="d-block w-100 carl-img" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={slide_7} className="d-block w-100 carl-img" alt="..." />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

        </div>
    )
}
