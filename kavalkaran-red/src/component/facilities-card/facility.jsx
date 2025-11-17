import React from "react";
import './index.css';
import Image1 from "../../Asset/images/call-center.png";
import Image2 from "../../Asset/images/report.png";
import Image3 from "../../Asset/images/cost.png";
import Image4 from "../../Asset/images/security.png";
import Image5 from "../../Asset/images/update1.png";


function Facility() {

    return (
        <>

            <div className="card_home_container mt-4">

                <div className="mt-4">
                    <div className="container about-us-header" id="contact">
                        <h4 className="card_second_head text-start"><span className="card_content_name">Our Facilities</span></h4>
                    </div>
                    {/* {/ <h4 className="card_second_head text-start"><span className="card_content_name">Our Facilities </span></h4> /} */}
                    <div className="bg-img1 mt-4 mb-4 p-4">
                        <div className="container py-5">
                            <div className="row g-3 d-flex justify-content-center">
                                <div className="col-md-4">
                                    <div className="custom-card card-blue">
                                        <img src={Image1} alt="bk" width={'200px'} />
                                        <h5 className="text-start">24x7 Surveillance</h5>

                                        <hr className="w-25" />

                                        <p className="text-start">Leveraging cutting-edge technology to monitor and safeguard your assets.</p>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="custom-card card-blue">
                                        <img src={Image2} alt="bk" width={'200px'} />
                                        <h5 className="text-start">Anomaly Reporting</h5>

                                        <hr className="w-25" />

                                        <p className="text-start"> In addition to the automated system, our expert online monitoring teams ensure human oversight. </p>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="custom-card card-blue">
                                        <img src={Image3} alt="bk" width={'175px'} />
                                        <h5 className="text-start">Cost-Effective Security</h5>

                                        <hr className="w-25" />

                                        <p className="text-start">Replace costly full-time guards with our digital solution, saving you a few 1,000s of rupees per month.</p>

                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="custom-card card-blue">
                                        <img src={Image4} alt="bk" width={'200px'} />

                                        <h5 className="text-start"> Connected to Authorities</h5>

                                        <hr className="w-25" />

                                        <p className="text-start">Our system directly alerts the nearest police station in case of emergencies, providing an added layer of safety.</p>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="custom-card card-blue">
                                        <img src={Image5} alt="bk" width={'200px'} />
                                        <h5 className="text-start">Stakeholder Updates</h5>

                                        <hr className="w-25" />

                                        <p className="text-start">Real-time notifications to property owners and stakeholders ensure you’re always in control.
                                            Technology That Powers Confidence.</p>

                                    </div>
                                </div>


                            </div>

                        </div></div>

                </div>
                </div>

        </>
    )
}

export default Facility;