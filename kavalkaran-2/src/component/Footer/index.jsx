import React from "react";
import './index.css';
// import logo from "../../Assets/Images/Klogo-removebg-preview.png";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <>
            <div className="mt-4">
                <footer className="footer-container p-2">
                        <div className="container d-flex justify-content-between">
                            <div className="">
                                {/* <img src={logo} alt="bk" height={'100px'} /> */}
                                <h3 className="footer-logo m-0">KAVALKARAN</h3>
                                <h6 className="footer-log1 m-0">[SURVEILLANCE APP]</h6>
                                <p className="footer-log2">You Trusted Digital Security Solution</p>
                            </div>
                            <div className="footer-copy">
                                <p>Copyright © {currentYear}, powered by <strong>HERMON SOLUTION ,</strong> All rights reserved-Kavalkaran [Surveillance App].</p>
                            </div>
                        </div>
                    
                </footer>
            </div>
        </>
    )
}
export default Footer;