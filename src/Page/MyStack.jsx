
import React from "react";
import "../Styles/MyStack.css";

const skillGroups = [
    {
        title: "Frontend Development",
        description: "Building user interfaces and responsive web applications.",
        skills: [
            "JavaScript",
            "React",
            "HTML5",
            "CSS3",
            "Vue.js",
            "Bootstrap",
            "Tailwind CSS"
        ]
    },
    {
        title: "Backend Development",
        description: "Developing APIs, application logic and integrations.",
        skills: [
            "C#",
            "ASP.NET Core",
            "Node.js",
            "Express.js",
            "Python",
            "REST APIs"
        ]
    },
    {
        title: "Databases & Messaging",
        description: "Working with data storage and application communication.",
        skills: [
            "SQL Server",
            "Azure SQL",
            "MongoDB",
            "RabbitMQ",
            "MassTransit"
        ]
    },
    {
        title: "Mobile, Cloud & Tools",
        description: "Developing mobile applications and working with development platforms.",
        skills: [
            "Flutter",
            "Azure App Services",
            "Auth0",
            "Keycloak",
            "Git",
            "Azure DevOps",
            "Cypress"
        ]
    }
];

function MyStack() {
    return (
        <section className="stack-section" id="stack">
            <div className="stack-container">

                <div className="stack-heading">
                    <p className="stack-eyebrow">WHAT I WORK WITH</p>
                    <h2>Skills & Technologies</h2>
                    <p>
                        Technologies and tools I've worked with across
                        frontend, backend, mobile and application development.
                    </p>
                </div>

                <div className="stack-grid">
                    {skillGroups.map((group, index) => (
                        <div className="stack-card" key={group.title}>
                            <span className="stack-number">
                                0{index + 1}
                            </span>

                            <h3>{group.title}</h3>

                            <p className="stack-card-description">
                                {group.description}
                            </p>

                            <div className="stack-tags">
                                {group.skills.map(skill => (
                                    <span className="stack-tag" key={skill}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default MyStack;
