import React from "react";
import Image1 from '../../Assets/Images/Fe.jpg';
import Image2 from '../../Assets/Images/feature@1.jpg';
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faCircleRight, faQuoteLeft, faQuoteRight } from '@fortawesome/free-solid-svg-icons';// import './index.css';


function Feature() {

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

                    <div class="col-md-6 p-2 text-start feature-right-card-main">
                        <div class="card-body p-2">
                            <h5 class="card-title feature-content-head">Connected to Authorities</h5>
                            <p class="card-text"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Our system directly alerts the nearest police station in case of emergencies, providing an added layer of safety.</p>
                            <h5 class="card-title feature-content-head">  Stakeholder Updates</h5>
                            <p class="card-text"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Real-time notifications to property owners and stakeholders ensure you’re always in control. Technology That Powers Confidence.</p>
                            <h5 class="card-title feature-content-head">Web and Mobile Accessibility</h5>
                            <p class="card-text"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Stay informed with our user-friendly web and mobile apps. Cloud Partnerships: Powered by AWS and Google Cloud for
                                robust, reliable, and secure monitoring. How Kavalkaran Works.</p>
                            <p class="card-text"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" />  Set up the monitoring system for your property.</small></p>
                            <p class="card-text"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Our system monitors the premises and flags any irregularities.</small></p>
                            <p class="card-text"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Human interventions ensure no anomaly goes unnoticed.</small></p>
                            <p class="card-text"><small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Alerts are sent instantly to stakeholders and the nearest police station.</small></p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3 border-0 " >
                <div class="row g-0">
                 
                    <div class="col-md-6 feature-right-card-main text-start">
                        <div class="card-body">
                            <p className="mt-4">Protecting your property and other assets with cutting-edge technology and human oversight.</p>

                            <h5 class="card-title feature-content-head">  Where Kavalkaran Works Best</h5>

                            <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Banks</small><br />
                            <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Jewellery Shops</small> <br />
                            <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" />  Homes</small>  <br />
                            <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Factories</small><br />
                            <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Offices</small><br />
                            <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Retail Establishments</small><br />

                            <h5 class="card-title feature-content-head">  Technology Meets Human Oversight</h5>
                            <p class="card-text"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Automated monitoring supplemented by expert teams.</p>
                            <h5 class="card-title feature-content-head">Rapid Responses: </h5>
                            <p class="card-text"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" />  Immediate escalation to local authorities.</p>
                            <h5 class="card-title feature-content-head">Affordable Security:</h5>
                            <p class="card-text"><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> A comprehensive solution without the high costs of physical guards.</p>

                        </div>
                    </div>

                    <div class="col-md-6">
                        <img src={Image2} class="img-fluid" alt="..." />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Feature;