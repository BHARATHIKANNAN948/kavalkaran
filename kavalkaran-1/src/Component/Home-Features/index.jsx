import React from "react";
import './index.css';
import Image1 from '../../Assets/Images/slide-card-1.jpg'
import Image2 from '../../Assets/Images/slide-card-2.jpg'
import Image3 from '../../Assets/Images/slide-card-3.jpg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faCircleRight, faQuoteLeft, faQuoteRight } from '@fortawesome/free-solid-svg-icons';


function Home_Features() {

    return (
        <>
            <div className="mt-4" id="/features">


                <h4 className="card_second_head text-start"><span className="card_content_name">Features</span></h4>

                <div className="row mb-4">

                    <div className="col-md-3 mt-4">

                        <img src={Image1} class="img-thumbnail border-0" alt="..." height={'300px'} width={'250px'} />
                    </div>

                    <div className="col-md-9 mt-4 text-start">

                        <FontAwesomeIcon icon={faQuoteLeft} className="text-primary" size="3x" />

                        <h5 className="feature-content-head">Connected to Authorities</h5>

                        <p><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Our system directly alerts the nearest police station in case of emergencies, providing an added layer of safety.</p>

                        <h5 className="feature-content-head">Stakeholder Updates</h5>
                        <p><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Real-time notifications to property owners and stakeholders ensure you’re always in control.
                            Technology That Powers Confidence.</p>

                        <h5 className="feature-content-head">Web and Mobile Accessibility</h5>

                        <p><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Stay informed with our user-friendly web and mobile apps.
                            Cloud Partnerships: Powered by AWS and Google Cloud for robust, reliable, and secure monitoring.
                            How Kavalkaran Works
                        </p>

                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Set up the monitoring system for your property.</small><br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Our system monitors the premises and flags any irregularities.</small> <br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Human interventions ensure no anomaly goes unnoticed.</small>  <br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Alerts are sent instantly to stakeholders and the nearest police station.</small><br />
                        <div className="feature-content-btn-div" >
                            <p className="feature-content-btn">Get Kavalkaran Today!</p>

                        </div>
                    </div>


                </div>

                <div className="row mb-4">

                    <div className="col-md-9 mt-4 text-start">

                    <FontAwesomeIcon icon={faQuoteLeft} className="text-primary" size="3x" />

                        <p className="mt-4">Protecting your property and other assets with cutting-edge technology and human oversight.</p>

                        <h5 className="feature-content-head">Where Kavalkaran Works Best</h5>

                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Banks</small><br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Jewellery Shops</small> <br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" />  Homes</small>  <br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Factories</small><br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Offices</small><br />
                        <small><FontAwesomeIcon icon={faCircleRight} className="feature-arrow-dot" /> Retail Establishments</small><br />

                        <h5 className="feature-content-head">Technology Meets Human Oversight</h5>

                        <p><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> Automated monitoring supplemented by expert teams.
                        </p>

                        <h5 className="feature-content-head">Rapid Responses: </h5>

                        <p><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" />  Immediate escalation to local authorities.</p>
                        
                        <h5 className="feature-content-head">Affordable Security: </h5>

                        <p><FontAwesomeIcon icon={faAngleRight} className="feature-arrow-right" /> A comprehensive solution without the high costs of physical guards.</p>
                    </div>

                    <div className="col-md-3 mt-4">

                        <img src={Image2} class="img-thumbnail border-0" alt="..." height={'300px'} width={'250px'} />
                    </div>


                </div>

            </div>
        </>
    )
}

export default Home_Features;