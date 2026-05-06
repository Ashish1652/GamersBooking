


import React, { useState } from 'react';
import Typewriter from "typewriter-effect";

import main_card1 from "../../images/gamersImg/main_Card1.jpg";

export default function MainCard1() {
    const [showSecond, setShowSecond] = useState(false);
    const [showThird, setShowThird] = useState(false);

    return (
        <div>
            <div className="card text-bg-dark m-4">
                <img src={main_card1} className="card-img" alt="..." />
                <div className="card-img-overlay p-5">
                    {/* <h5 className="card-title display-4">Gamer's Loopland</h5>
                    <h4 className="card-title fs-2">LIKE NO OTHER</h4>
                    <p className="card-text">EXPLORE OUR LOCATIONS</p>
                    <p className="card-text"><small>Last updated 3 mins ago</small></p> */}

                    {/* First Line */}
                    <div style={{ fontSize: "52px", lineHeight: "1.5" }}>
                        <Typewriter
                            options={{
                                strings:["Hey Gammer's"],
                                autoStart: true,
                                cursor: "",
                                loop: false,
                            }}
                            onInit={(typewriter) => {
                                typewriter
                                    .typeString("Gamer's Loopland")
                                    .callFunction(() => setShowSecond(true))
                                    .start();
                            }}
                        />
                    </div>

                    {/* Second Line */}
                    {showSecond && (
                        <div style={{ fontSize: "28px", fontWeight: "light", lineHeight: "1.0" }}>
                            <Typewriter
                                options={{
                                    autoStart: true,
                                    cursor: "",
                                    loop: false,
                                }}
                                onInit={(typewriter) => {
                                    typewriter
                                        .typeString("Welcome to Gaming Cafe!")
                                        .callFunction(() => setShowThird(true))
                                        .start();
                                }}
                            />
                        </div>
                    )}

                    {/* Third Line */}
                    {showThird && (
                        <div style={{ fontSize: "18px", lineHeight: "2.5" }}>
                            <Typewriter
                                options={{
                                    autoStart: true,
                                    cursor: "",
                                    loop: false,
                                }}
                                onInit={(typewriter) => {
                                    typewriter.typeString("Book Your PC Now!").start();
                                }}
                            />
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
