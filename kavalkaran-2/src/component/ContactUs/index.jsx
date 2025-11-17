import React from "react";
import './index.css';

function GetInTouch() {

    return (
        <>
            <div class="container form-container mt-4 mb-4">
                <div className="card p-5 border-0 form-card">
                    <p className="aboutus-header">GET IN TOUCH</p>

                    <form action="#" >
                        <div class="form-row">
                            <div class="input-data">
                                <input type="text" required />
                                <div class="underline"></div>
                                <label for="" >Name</label>
                            </div>
                            <div class="input-data">
                                <input type="text" required />
                                <div class="underline"></div>
                                <label for="">E-Mail</label>
                            </div>
                            <div class="input-data">
                                <input type="text" required />
                                <div class="underline"></div>
                                <label for="">Phone</label>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="input-data input-data1" aria-placeholder="Message"> 
                                <textarea required placeholder="Message"></textarea>
                                <div class="underline"></div>
                                {/* <label for="">Message</label> */}
                            </div>
                        </div>


                        <button className="form-btn-page mt-4">Submit</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default GetInTouch;
