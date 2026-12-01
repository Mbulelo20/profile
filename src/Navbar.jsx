
import React, { useState } from "react";
import "./Styles/NavBar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="main-navbar" id="mainNav">
            <div className="navbar-container">

                <a href="#home" className="navbar-brand">
                    Mbulelo Pani<span>.</span>
                </a>

                <button
                    className="navbar-toggle"
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    aria-controls="navbar-links"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div
                    id="navbar-links"
                    className={`navbar-links ${menuOpen ? "open" : ""}`}
                >                    
                    <a href="#home" onClick={closeMenu}>Home</a>
                    <a href="#aboutme" onClick={closeMenu}>About</a>
                    <a href="#stack" onClick={closeMenu}>Skills</a>
                    <a href="#mywork" onClick={closeMenu}>Projects</a>
                    <a href="#contact" onClick={closeMenu}>Contact</a>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
