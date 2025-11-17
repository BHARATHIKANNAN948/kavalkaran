import React, { useEffect, useState } from 'react';
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faUsers, faUserGear, faAward } from '@fortawesome/free-solid-svg-icons';

const CountTo = ({ from = 0, to, duration = 1500 }) => {
    const [count, setCount] = useState(from);

    useEffect(() => {
        let startTime;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const newValue = Math.floor(progress * (to - from) + from);
            setCount(newValue);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        const animationFrame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(animationFrame);
    }, [from, to, duration]);

    return <span>{count.toLocaleString()}</span>;
};

function About_Count() {
    return (
        <div className="about-count-container p-5" id='service'>
            <h1 className='count-header mt-4'>Trusted by developers from over 80 planets</h1>
            <p>There are many variations of passages of Lorem Ipsum available, but the majority.</p>
            <div className="row text-center justify-content-center">
                <div className="col-md-2">
                    <div className="counter bg-transparent">
                        <h2 className="timer count-title count-number">
                            <CountTo from={0} to={4500} duration={1500} />
                        </h2>
                        <p className="count-text">Satisfaction</p>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="counter bg-transparent">
                        <h2 className="timer count-title count-number">
                            <CountTo from={0} to={5000} duration={1500} />
                        </h2>
                        <p className="count-text">Happy Users</p>
                    </div>
                </div>

                <div className="col-md-2">
                    <div className="counter bg-transparent">
                        <h2 className="timer count-title count-number">
                            <CountTo from={0} to={15900} duration={1500} />
                        </h2>
                        <p className="count-text">Dowloads</p>
                    </div>
                </div>
                {/* <div className="col">
                    <div className="counter bg-transparent">
                        <FontAwesomeIcon icon={faAward} size="3x" />
                        <h2 className="timer count-title count-number">
                            <CountTo from={0} to={157} duration={1500} />
                        </h2>
                        <p className="count-text">Dowloads</p>
                    </div>
                </div> */}
            </div>
        </div>
    );
}

export default About_Count;
