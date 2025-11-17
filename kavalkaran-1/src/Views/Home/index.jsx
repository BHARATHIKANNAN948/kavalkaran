import React from "react";
import Navbar from "../../Component/Navbar";
import Title from "../../Component/Title";
import ImageCarousel from "../../Component/Causoul-img";
import Home_Card from "../../Component/Home-Content";
import Home_Features from "../../Component/Home-Features";
import About_us from "../../Component/About-Us";
import './index.css';
import Footer from "../../Component/Footer";
import Get_in_touch from "../../Component/Get-in-touch";
import Contact_us from "../../Component/Contact-Us";
import Home_Services from "../../Component/Services";
import Home_Products from "../../Component/Products";

function Home() {

    return (
        <>
            <Title title="HOME | Kavalan-CCTV">

                <Navbar />

                <ImageCarousel />

                <About_us />

                <div className="container">
                    <Home_Card />

                    <Home_Features />

                    <Home_Services />

                    <Home_Products />

                </div>

                <Get_in_touch />

                <div className="container">

                    <Contact_us />

                </div>

                <Footer />

            </Title>
        </>
    )
}

export default Home;