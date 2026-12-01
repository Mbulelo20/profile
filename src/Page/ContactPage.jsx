import React, { useEffect } from 'react'
import 'aos/dist/aos.css';
import Aos from 'aos';
import emailjs from 'emailjs-com'
import { FaLinkedin } from 'react-icons/fa';
import { FaWhatsapp } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa';
import "../Styles/Contact.css";

const ContactPage = () => {
    useEffect(() => {
        Aos.init({duration: 1000});
    }, [])

    const sendEmail = (e) => {
        e.preventDefault();
        emailjs.sendForm('service_yp838v9', 'template_f90yrci', e.target, 'user_gliSFWQT1Y7S20Cz3Dug6')
            .then((result) => {
            console.log(result.text);
            e.target.reset();
            }, (error) => {
            console.log(error.text);
        });
    }
    return (
        <section className="contact-section" id="contact">
            <div className="contact-container" data-aos="zoom-in">
                <div className="contact-copy">
                    <p className="contact-eyebrow">LET'S CONNECT</p>
                    <h2>Get in touch.</h2>
                    <p className="contact-description">
                        Have a question or a project in mind? Send me a message
                        or connect with me below.
                    </p>

                    <div className="contact-socials" aria-label="Social profiles">
                        <a
                            href="https://linkedin.com/in/mbulelo-pani-638b4b196"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin aria-hidden="true" />
                        </a>
                        <a
                            href="https://wa.me/+27621738672"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                        >
                            <FaWhatsapp aria-hidden="true" />
                        </a>
                        <a
                            href="https://github.com/mbulelo20"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <FaGithub aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <form className="contact-form" onSubmit={sendEmail}>
                    <div className="contact-form-heading">
                        <p className="contact-form-eyebrow">SEND A MESSAGE</p>
                        <h3>Tell me about it</h3>
                    </div>

                    <div className="contact-fields">
                        <div className="contact-field">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                placeholder="Your name"
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-email">Email address</label>
                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                required
                            />
                        </div>

                        <div className="contact-field contact-field-wide">
                            <label htmlFor="contact-subject">Subject</label>
                            <input
                                id="contact-subject"
                                type="text"
                                name="subject"
                                placeholder="What is this about?"
                            />
                        </div>

                        <div className="contact-field contact-field-wide">
                            <label htmlFor="contact-message">Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows="5"
                                placeholder="Leave a message"
                                required
                            />
                        </div>
                    </div>

                    <button className="contact-submit" type="submit">
                        Send message <span aria-hidden="true">↗</span>
                    </button>
                </form>
            </div>
        </section>
    );
};
export default ContactPage;
