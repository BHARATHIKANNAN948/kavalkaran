import React from "react";
import './index.css';
import getinimage from "../../Asset/images/get-in-touch.jpg"
function Get_in_touch() {

    return (
        <>
             <div >
                <div className="container about-us-header" id="contact">
                    <h4 className="card_second_head text-start"><span className="card_content_name">Get In Touch</span></h4>
                </div>

                <div className="bg-img mt-4 mb-4">
                    <form action="/action_page.php" className="container">
                        {/* <h2 className="form-header text-white">Contact Us</h2> */}
                        <div className="row">
                            <div className="col-md-4 col-12">
                                <input type="text" className="form-control custom-input" placeholder="Name" required />
                            </div>
                            <div className="col-md-4 col-12">
                                <input type="email" className="form-control custom-input" placeholder="Email" required />
                            </div>
                            <div className="col-md-4 col-12">
                                <input type="tel" className="form-control custom-input" placeholder="Phone" required />
                            </div>
                        </div>


                        <div className="form-row mt-4">
                            <textarea className="form-control message-box custom-input" placeholder="Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="submit-button mt-4">SUBMIT</button>

                    </form>
                </div>
            </div>

        </>
    )
}

export default Get_in_touch;