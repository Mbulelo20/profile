
import React from "react";
import MyCV from "../Files/mbulelo_pani_cv.pdf";
import "../Styles/Home.css";

function Home() {
    return (
        <header className="home" id="home">
            <div className="home-content">
                <p className="home-intro">
                    SOFTWARE DEVELOPER <span>·</span> CAPE TOWN, SOUTH AFRICA
                </p>

                <h1>
                    Hello, I'm <span>Mbulelo Pani.</span>
                </h1>

                <h2>
                    I build practical software
                    <br />
                    to solve real problems.
                </h2>

                <p className="home-description">
                    A software developer with experience in web, mobile
                    and backend development. I enjoy solving problems,
                    learning new technologies and building applications
                    that are useful and reliable.
                </p>

                <div className="home-actions">
                    <a href="#aboutme" className="home-button primary">
                        View my profile
                    </a>

                    <a
                        href={MyCV}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="home-button secondary"
                    >
                        View my CV ↗
                    </a>
                </div>

                <div className="home-technologies">
                    C# <span>·</span> ASP.NET <span>·</span> React
                    <span>·</span> Flutter <span>·</span> SQL Server
                </div>
            </div>
        </header>
    );
}

export default Home;
