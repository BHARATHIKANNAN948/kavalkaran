import react from "react";
import Title from "../../component/Title";
import Banner from "../../component/Banner";
import About_us from "../../component/About";
import Facilities from "../../component/Facilities";
import Navbar from "../../component/Navbar";
import Feature from "../../component/Feature";
import About_Count from "../../component/Count";
import TestimonialSlider from "../../component/Review";
import ContactUs from "../../component/ContactUs/contact";
import GetInTouch from "../../component/ContactUs";
import Footer from "../../component/Footer";

function Home() {

    return (
        <>
            <Title title="HOME | Kavalan-CCTV" id="home">

                <Navbar />

                <Banner />

                <div className="container">
                    <About_us />

                    <Facilities />
                </div>
                <br></br>

                <Feature />

                <About_Count />

                <TestimonialSlider />

                <ContactUs />

                <GetInTouch />

                <Footer />

            </Title>

        </>
    )
}

export default Home;