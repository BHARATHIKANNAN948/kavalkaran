import React from "react";
import './index.css';
import Image1 from '../../Assets/Images/kavalkaran-header-banner.png';

function Banner() {

    return (
        <>
            <div className="banner-container" >
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 banner-con-1">

                            <h1 className="banner-header-text">Kavalkaran Your Trusted Digital Security Solution.</h1>

                            <p className="banner-header-content">An advanced digital monitoring security system designed to
                                provide round-the-clock protection for your banks, jewellery shops,
                                houses, factories, and other establishments.</p>
                            <div>
                            <button className="banner-contact-btn1">Play Store</button>
                            <button className="banner-contact-btn">App Store</button>
                            </div>

                        </div>
                        <div className="col-md-6 banner-image">
                            <img src={Image1} alt="bk" />
                        </div>

                    </div>
                </div>
            </div>

        </>
    )
}

export default Banner;