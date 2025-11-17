import React from "react";
import './index.css';
import Image1 from '../../Assets/Images/product-1.webp';
import Image2 from '../../Assets/Images/Product-3.webp';
import Image3 from '../../Assets/Images/product-4.avif';
import Image4 from '../../Assets/Images/product-5.jpg';
import Image5 from '../../Assets/Images/product-6.webp';
import Image6 from '../../Assets/Images/product-7.webp';
import Image7 from '../../Assets/Images/product-8.webp';


function Home_Products() {

    return (
        <>

            <div className="mt-4" id="products">

                <h4 className="card_second_head text-start"><span className="card_content_name">Products</span></h4>

                <div className="product-container row">
                    <div className="box col-md-3">
                        <div className="imgBx">
                            <img src={Image1}/>
                        </div>
                        <div className="content">
                            <div>
                                <h2>OutDoor Camera</h2>
                                <p> Bullet cameras are cylindrical and are often mounted on walls or ceilings. They are typically
                                     weather-resistant and offer long-range surveillance, making them ideal for
                                      monitoring large areas.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="box col-md-3">
                        <div className="imgBx">
                            <img src={Image2}/>
                        </div>
                        <div className="content">
                            <div>
                                <h2>Dome Camera</h2>
                                <p>The camera’s round, dome-shaped casing is less conspicuous, making it less likely to be tampered with or avoided by intruders.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="box col-md-3">
                        <div className="imgBx">
                            <img src={Image3}/>
                        </div>
                        <div className="content">
                            <div>
                                <h2>Wireless cameras</h2>
                                <p>
                                Wireless cameras provide flexible, easy-to-install surveillance by transmitting video over Wi-Fi, offering remote monitoring and enhanced security without the need for wired connections.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="box col-md-3">
                        <div className="imgBx">
                            <img src={Image4} />
                        </div>
                        <div className="content">
                            <div>
                                <h2>Infrared camera</h2>
                                <p>
                                Infrared cameras capture clear images in low-light or complete darkness by using infrared technology to illuminate the scene.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="box col-md-3">
                        <div className="imgBx">
                            <img src={Image5} />
                        </div>
                        <div className="content">
                            <div>
                                <h2>Bullet camera</h2>
                                <p>
                                Bullet cameras are compact, weatherproof surveillance cameras designed for long-range outdoor monitoring with a visible, deterrent presence.                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="box col-md-3">
                        <div className="imgBx">
                            <img src={Image6} />
                        </div>
                        <div className="content">
                            <div>
                                <h2>Hidden / Covert</h2>
                                <p>

                                Hidden or covert cameras are discreet surveillance devices designed to blend into their surroundings, capturing footage without drawing attention.                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="box col-md-3">
                        <div className="imgBx">
                            <img src={Image7} />
                        </div>
                        <div className="content">
                            <div>
                                <h2>PTZ camera</h2>
                                <p>
                                PTZ cameras offer remote control for pan, tilt, and zoom functions, providing flexible and dynamic surveillance of large areas.                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Home_Products;