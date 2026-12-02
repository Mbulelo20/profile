
import React from "react";
import Film from "../Files/film.png";
import Gallery from "../Files/gallery.jpg";
import Weather from "../Files/instareact.png";
import Church from "../Files/zukolwakhe-church.png";
import "../Styles/MyWork.css";

const projects = [
    {
        name: "TrailerPark",
        description:
            "A movie discovery application that allows users to search for movies and explore information, release dates and trending titles.",
        technologies: ["Python", "Django", "API Integration"],
        gitLink: "https://github.com/Mbulelo20/TrailerPark.git",
        link: "https://trailerpark.pythonanywhere.com/",
        image: Film
    },
    {
        name: "Zukolwakhe Church",
        description:
            "A church website highlighting Zukolwakhe Church's mission, ministries, events and contact information.",
        technologies: ["React", "JavaScript", "Bootstrap"],
        link: "https://silver-cobbler-6f7f2d.netlify.app/",
        image: Church
    },
    // {
    //     name: "MyPhotos Gallery",
    //     description:
    //         "A photo gallery application where users can register, log in and save their favourite photos.",
    //     technologies: ["React", "Node.js", "MongoDB"],
    //     gitLink: "https://github.com/Mbulelo20/memoryskeeper.git",
    //     link: "https://mbulelophotos.herokuapp.com/",
    //     image: Gallery
    // },
    {
        name: "Insta React Weather",
        description:
            "A weather application that provides forecasts using location search and geolocation.",
        technologies: ["React", "JavaScript", "API Integration"],
        gitLink: "https://github.com/Mbulelo20/react-weather.git",
        link: "https://instareactweather.netlify.app",
        image: Weather
    },
    
];

function MyWork() {
    return (
        <section className="work-section" id="mywork">
            <div className="work-container">

                <div className="work-heading">
                    <p className="work-eyebrow">SELECTED PROJECTS</p>
                    <h2>My Work</h2>
                    <p>
                        A selection of applications I've built while
                        exploring different technologies and solving
                        practical development problems.
                    </p>
                </div>

                <div className="work-grid">
                    {projects.map((project) => (
                        <article className="project-card" key={project.name}>

                            <div className="project-image">
                                <img
                                    src={project.image}
                                    alt={`${project.name} application screenshot`}
                                />
                            </div>

                            <div className="project-content">
                                <h3>{project.name}</h3>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                <div className="project-technologies">
                                    {project.technologies.map(technology => (
                                        <span key={technology}>
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    {project.gitLink && (
                                        <a
                                            href={project.gitLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            GitHub ↗
                                        </a>
                                    )}

                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Live demo ↗
                                    </a>
                                </div>
                            </div>

                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default MyWork;
