import React from "react";
import Navbar from "../../component/navbar/navbar";
import Banner from "../../component/banner/banner";
import Aboutus from "../../component/about/about";
import Facility from "../../component/facilities-card/facility";
import Services from "../../component/Services/services";
import Products from "../../component/products/product";
import Get_in_touch from "../../component/Get-in-touch/Get-in-touch";
import Contact_us from "../../component/Contact-us/contact";
import Footer from "../../component/footer/footer";
import Feature from "../../component/Feature/feature";


function Home() {

    return (
        <>
            <Navbar />
            <Banner />
            <Aboutus />

            <Facility />
            <div className="container">
                <Services />
            </div>
            <Feature />
            {/* <div className="container"> <Products /></div> */}

            <Get_in_touch />

            <Contact_us />

            <Footer />
        </>

    )
}

export default Home;