import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeadset ,faFileExport,faPodcast,faTowerBroadcast,faLayerGroup,faCloudArrowDown} from '@fortawesome/free-solid-svg-icons';
function Facilities() {

    return (
        <>
                {/* <p className="aboutus-header mb-4">FECILITIES</p>    */}

            <div className="row gap-3 justify-content-center" id="about">

                <div className="card col-md-3 fecilty-card-container">
                    <div className="text-start ">
                    <FontAwesomeIcon icon={faHeadset} className="font-icon-ficilitie"/>

                    </div>
                    <h5 className="text-start mt-4">24x7 Surveillance</h5>

                    <hr className="w-25" />

                    <p className="text-start">Leveraging cutting-edge technology to monitor and safeguard your assets.</p>

                </div>

               
                <div className="card col-md-3 fecilty-card-container">
                    <div className="text-start ">
                    <FontAwesomeIcon icon={faFileExport} className="font-icon-ficilitie"/>

                    </div>
                    <h5 className="text-start mt-4">Anomaly Reporting</h5>

                    <hr className="w-25" />

                    <p className="text-start">In addition to the automated system, our expert online monitoring teams ensure human oversight.</p>

                </div>

                
                <div className="card col-md-3 fecilty-card-container">
                    <div className="text-start ">
                    <FontAwesomeIcon icon={faPodcast} className="font-icon-ficilitie"/>

                    </div>
                    <h5 className="text-start mt-4">Cost-Effective Security</h5>

                    <hr className="w-25" />

                    <p className="text-start">Replace costly full-time guards with our digital solution, saving you a few 1,000s of rupees per month.</p>

                </div>

                
                <div className="card col-md-3 fecilty-card-container">
                    <div className="text-start ">
                    <FontAwesomeIcon icon={faTowerBroadcast} className="font-icon-ficilitie"/>

                    </div>
                    <h5 className="text-start mt-4">Connected to Authorities</h5>

                    <hr className="w-25" />

                    <p className="text-start">Our system directly alerts the nearest police station in case of emergencies, providing an added layer of safety.</p>

                </div>

                
                <div className="card col-md-3 fecilty-card-container">
                    <div className="text-start ">
                    <FontAwesomeIcon icon={faLayerGroup} className="font-icon-ficilitie"/>

                    </div>
                    <h5 className="text-start mt-4">Stakeholder Updates</h5>

                    <hr className="w-25" />

                    <p className="text-start">Real-time notifications to property owners and stakeholders ensure you’re always in control. Technology That Powers Confidence.</p>

                </div>

                
                <div className="card col-md-3 fecilty-card-container">
                    <div className="text-start ">
                    <FontAwesomeIcon icon={faCloudArrowDown} className="font-icon-ficilitie"/>

                    </div>
                    <h5 className="text-start mt-4">cloud-Powered</h5>

                    <hr className="w-25" />

                    <p className="text-start">Robust infrastucture with AWS and Google Cloud parnerships.</p>

                </div>

            </div>


        </>
    )
}

export default Facilities;