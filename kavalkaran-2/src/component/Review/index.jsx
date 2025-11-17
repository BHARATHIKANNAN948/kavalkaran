import React, { useState } from "react";
import "./index.css";
import Image1 from '../../Assets/Images/user4.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft, faQuoteRight} from '@fortawesome/free-solid-svg-icons';


const testimonials = [
  {
    id: 1,
    // logo: "../../Assets/Images/thas.jpg", 
    company: "Ayro UI",
    comment:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has",
    name: "Virat Kholi",
    position: "Back End",
    avatar: Image1 // Replace with user avatar URL
  },
  {
    id: 2,
    // logo: "https://via.placeholder.com/50",
    company: "Tech Corp",
    comment:
     "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has",
    name: "FaF Du Plusis",
    position: "Frond-end developer",
    avatar: Image1
  },
  {
    id: 3,
    // logo: "https://via.placeholder.com/50",
    company: "Design Studio",
    comment:
      "We couldn't be happier with the outcomes. The layout and features are user-friendly and truly a time-saver for any team.",
    name: "Steve Smith",
    position: "Lead Designer - Design Studio",
    avatar: Image1
  }
];

const TestimonialSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="testimonial-container mb-4 mt-4 p-5" id="testmonials">
      <div className="testimonial-card">
        {/* Company Logo */}
        {/* <img
          src={testimonials[activeIndex].logo}
          alt="Company Logo"
          className="company-logo"
        /> */}

        {/* Comment */}
        <p className="testimonial-comment w-50">
        <FontAwesomeIcon icon={faQuoteLeft} color="red" /> {testimonials[activeIndex].comment} <FontAwesomeIcon icon={faQuoteRight} color="red"/>
        </p>

        {/* User Avatar */}
        <img
          src={testimonials[activeIndex].avatar}
          alt={testimonials[activeIndex].name}
          className="user-avatar"
        />

        {/* User Details */}
        <h4 className="testimonial-name">
          {testimonials[activeIndex].name}
        </h4>
        <p className="testimonial-position">
          {testimonials[activeIndex].position}
        </p>
      </div>

      {/* Navigation Dots */}
      <div className="navigation-dots">
        {testimonials.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === activeIndex ? "active" : ""}`}
            onClick={() => handleDotClick(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
