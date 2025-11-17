import React from "react";
import './index.css';
import image3 from "../../Asset/images/banner.jpg";
import image1 from "../../Asset/images/banner-1.jpg";
import image2 from "../../Asset/images/banner-3.avif";

function Banner() {
    return (
        <>
            <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={image1} className="d-block w-100" alt="First Slide" />
                        <div className="carousel-caption">
                            
                          <p className="w-50 mt-4 text-start">
                          <h4>
                              <strong> KAVALKARAN</strong> 
                            </h4>
                          Welcome to Kavalkaran, an advanced digital monitoring security system designed to provide
                           round-the-clock protection for your banks, 
                          jewellery shops, houses, factories, and other establishments.
                          </p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={image2} className="d-block w-100" alt="Second Slide" />
                        <div className="carousel-caption">
                        <p className="w-50 mt-4 text-start">
                          <h4>
                              <strong> KAVALKARAN</strong> 
                            </h4>
                          Welcome to Kavalkaran, an advanced digital monitoring security system designed to provide
                           round-the-clock protection for your banks, 
                          jewellery shops, houses, factories, and other establishments.
                          </p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={image3} className="d-block w-100" alt="Third Slide" />
                        <div className="carousel-caption">
                        <p className="w-50 mt-4 text-start">
                          <h4>
                              <strong> KAVALKARAN</strong> 
                            </h4>
                          Welcome to Kavalkaran, an advanced digital monitoring security system designed to provide
                           round-the-clock protection for your banks, 
                          jewellery shops, houses, factories, and other establishments.
                          </p>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </>
    );
}

export default Banner;
