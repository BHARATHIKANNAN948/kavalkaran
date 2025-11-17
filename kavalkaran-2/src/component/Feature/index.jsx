import React from "react";
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faCircleRight } from '@fortawesome/free-solid-svg-icons';
import Imag1 from '../../Assets/Images/doted_img-removebg-preview.png';
function Feature() {

    return (
        <>
            <div className="feature-main" id="feature">
                    <p className="aboutus-header">OUR FUTURES</p>
                    <div className="row">
                        <div className="col-md-1"><img src={Imag1} alt="bk" /> </div>
                        <div className="col-md-6">
                            <div class="text-start p-5">
                                <h5 class="feature-content-head">Connected to Authorities</h5>
                                <p class="feature-font-main"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Our system directly alerts the nearest police station in case of emergencies, providing an added layer of safety.</p>
                                <p class="feature-content-head-1">  Stakeholder Updates :</p>
                                <p class="feature-font-main"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Real-time notifications to property owners and stakeholders ensure you’re always in control. Technology That Powers Confidence.</p>
                                <p class="feature-content-head-1">Web and Mobile Accessibility :</p>
                                <p class="feature-font-main"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Stay informed with our user-friendly web and mobile apps. Cloud Partnerships: Powered by AWS and Google Cloud for
                                    robust, reliable, and secure monitoring. How Kavalkaran Works.</p>
                                <p class="feature-font-main"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" />  Set up the monitoring system for your property.</small></p>
                                <p class="feature-font-main"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Our system monitors the premises and flags any irregularities.</small></p>
                                <p class="feature-font-main"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Human interventions ensure no anomaly goes unnoticed.</small></p>
                                <p class="feature-font-main"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Alerts are sent instantly to stakeholders and the nearest police station.</small></p>
                            </div>
                        </div>

                        <div className="col-md-5">

                        </div>

                    </div>

                    <div className="row">
                        <div className="col-md-5">

                        </div>
                        <div className="col-md-6">
                            <div class="text-start p-5">
                                <h5 class="feature-content-head">  Where Kavalkaran Works Best</h5>
                                <p >Protecting your property and other assets with cutting-edge technology and human oversight.</p>
                                <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Banks</small><br />
                                <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Jewellery Shops</small> <br />
                                <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" />  Homes</small>  <br />
                                <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Factories</small><br />
                                <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Offices</small><br />
                                <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Retail Establishments</small><br />

                                <h5 class="feature-content-head-1">  Technology Meets Human Oversight</h5>
                                <p class="feature-font-main"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Automated monitoring supplemented by expert teams.</p>
                                <h5 class="feature-content-head-1">Rapid Responses: </h5>
                                <p class="feature-font-main"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" />  Immediate escalation to local authorities.</p>
                                <h5 class="feature-content-head-1">Affordable Security:</h5>
                                <p class="feature-font-main"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> A comprehensive solution without the high costs of physical guards.</p>

                            </div>
                        </div>

                        <div className="col-md-1">
                            <img src={Imag1} alt="bk" className="feature-img-dotted" /> 
                            </div>

                    </div>
            </div>

        </>
    )
}

export default Feature;