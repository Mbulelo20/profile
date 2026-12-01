import React, { useEffect } from "react";
import "aos/dist/aos.css";
import Aos from "aos";
import "../Styles/Testimonials.css";

const testimonials = [
    {
        quote: "Mbulelo is a well-behaved student who has shown sound skills in backend and frontend development. He is someone who manages to work within deadline.",
        name: "Godwin Dzvapatsva",
        initials: "GD",
        role: "Lecturer, LifeChoices Academy"
    },
    {
        quote: "Mbulelo is a focused individual, and it's with this how he aproaches his work. One thing I learned from him is that one has to focus on the task at hand to achieve the best results.",
        name: "Siyamthanda Mgoqi",
        initials: "SM",
        role: "Former classmate, LifeChoices Academy"
    },
    {
        quote: "Mbulelo is one of the best and hardest working people I met at the Academy. Working and learning with him has been a valuable experience. I hope to work with him.",
        name: "Lukhanyo Vakele",
        initials: "LV",
        role: "Former classmate, LifeChoices Academy"
    },
    {
        quote: "Mbulelo is a really curious person who invests a lot of his time and energy in getting all of his tasks done. I'd recommend working with him to anyone.",
        name: "Asaph Franks",
        initials: "AF",
        role: "Former classmate, LifeChoices Academy"
    }
];

function Testimonials() {
    useEffect(() => {
        Aos.init({ duration: 1000 });
    }, []);

    return (
        <section className="testimonials-section" id="testimonials">
            <div className="testimonials-container">
                <header className="testimonials-heading">
                    <p className="testimonials-eyebrow">KIND WORDS</p>
                    <h2>Testimonials</h2>
                </header>

                <div className="testimonials-grid" data-aos="zoom-in">
                    {testimonials.map((testimonial) => (
                        <article className="testimonial-card" key={testimonial.name}>
                            <span className="testimonial-quote-mark" aria-hidden="true">
                                “
                            </span>

                            <blockquote className="testimonial-quote">
                                <p>{testimonial.quote}</p>
                            </blockquote>

                            <footer className="testimonial-author">
                                <span className="testimonial-initials" aria-hidden="true">
                                    {testimonial.initials}
                                </span>
                                <div>
                                    <h3>{testimonial.name}</h3>
                                    <p>{testimonial.role}</p>
                                </div>
                            </footer>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
