import React from "react";
import './index.css';
import aboutimg from "../../Asset/images/aboutimg.jpeg";

function Aboutus() {
    return (
        <>

            <section className="about-section" id="about">
                <div className="container mt-5">
                    <h4 className="card_second_head text-start"><span className="card_content_name">About Us </span></h4>
                    <div className="row clearfix">

                        <div className="content-column col-md-6 col-sm-12 col-xs-12">
                            <div className="inner-column">
                                <div className="sec-title">
                                    <h2><strong>KAVALKARAN </strong><br /> <strong>SURVEILLANCE APP</strong></h2>
                                </div>
                                <div className="text">
                                    <p >
                                        Technology Meets Human Oversight: Automated monitoring supplemented by expert teams.
                                        * Rapid Responses: Immediate escalation to local authorities.
                                        * Affordable Security: A comprehensive solution without the high costs of physical guards.
                                        Ready to Secure Your Premises?
                                    </p>
                                </div>
                                <div className="email">
                                    Request Quote: <span className="theme_color">https://www.kavalkaran.com or Call Us Now +91 99999 00000</span>
                                </div>

                            </div>
                        </div>


                        <div className="image-column col-md-6 col-sm-12 col-xs-12">
                            <div className="inner-column" data-wow-delay="0ms" data-wow-duration="1500ms">
                                <div className="image">
                                    <img src={aboutimg} alt="About Us" />

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Aboutus;
