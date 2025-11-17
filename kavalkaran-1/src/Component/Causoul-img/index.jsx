import React from "react";
import "./index.css";
import Image1 from '../../Assets/Images/cctv-01.webp'
import Image2 from '../../Assets/Images/cctv-02.webp'
import Image3 from '../../Assets/Images/cctv-03.webp'

function Carousel() {

  return (
    <>
      <div id="carouselExampleSlidesOnly" class="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={Image1} className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={Image2} className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={Image3} className="d-block w-100" alt="..." />
          </div>
        </div>
      </div>

    </>
  )
}

export default Carousel;
