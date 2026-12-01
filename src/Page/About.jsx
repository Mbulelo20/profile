
import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import Mbulelo from "../Files/mbulelobg2.png";
import "../Styles/About.css";

function About() {
    return (
        <section className="about-section" id="aboutme">
            <div className="about-container">

                <div className="about-image">
                    <img
                        src={Mbulelo}
                        alt="Mbulelo Pani"
                    />
                </div>

                <div className="about-content">
                    <p className="about-eyebrow">GET TO KNOW ME</p>

                    <h2>About me</h2>

                    
                <p className="about-lead">
                    I'm Mbulelo Pani, a software developer based in
                    Cape Town, South Africa.
                </p>

                <p>
                    I have professional experience building,
                    maintaining and improving web and mobile
                    applications. My work has covered frontend
                    development, backend services, REST APIs, database
                    integration, authentication and third-party
                    integrations.
                </p>

                <p>
                    My primary technologies include C#, ASP.NET,
                    JavaScript, React, Flutter and SQL Server. I've also
                    worked with technologies and services such as Azure,
                    RabbitMQ and MassTransit.
                </p>

                <p>
                    I value collaboration, thoughtful problem-solving
                    and continuous learning. Outside software
                    development, I'm interested in robotics, physics
                    and gaming.
                </p>


                    <div className="about-location">
                        <FaMapMarkerAlt />
                        <span>Cape Town, Western Cape, South Africa</span>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default About;
