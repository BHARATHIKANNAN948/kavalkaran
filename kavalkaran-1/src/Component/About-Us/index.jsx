import React from "react";
import Image1 from '../../Assets/Images/contact-bg.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsersViewfinder, faThumbsUp } from '@fortawesome/free-solid-svg-icons';
import './index.css';


function About_us() {

    return (
        <>
            <div className="container about-us-header" id="/about">
                <h4 className="card_second_head text-start"><span className="card_content_name">About Us</span></h4>
            </div>

            <div className="card mt-4 mb-4 border-0">
                <div className="row g-0">
                    <div className="col-md-6">
                        <img src={Image1} className="img-fluid" alt="..." />
                    </div>
                    <div className="col-md-6 about-right-card">
                        <div className="card-body text-start p-5">
                            <h1 className="card-title mt-4"><strong>About Us</strong></h1>
                            <hr className="w-25 text-danger" />
                            <p className="card-text card_first_content mt-4">Welcome to Kavalkaran, an advanced digital monitoring security system designed
                                to provide round-the-clock protection for your banks, jewellery shops, houses,
                                factories, and other establishments.</p>
                            <div className="row d-flex">
                                <div className="col-md-6 d-flex mt-4 gap-4">
                                    <FontAwesomeIcon icon={faUsersViewfinder} size="3x" className="mt-3" color="red" />
                                    <div>
                                        <h1>1234</h1>
                                        <p className="text-danger">Happy Clients</p>
                                    </div>
                                </div>

                                <div className="col-md-6 d-flex mt-4 gap-4">
                                    <FontAwesomeIcon icon={faThumbsUp} size="3x" className="mt-3" color="red" />
                                    <div>
                                        <h1>1234</h1>
                                        <p className="text-danger">Project Done</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About_us;