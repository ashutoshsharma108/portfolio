import React, { useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Header = () => {
    // Optional: Dynamic SEO for Header links
    useEffect(() => {
        // You can update meta keywords dynamically if needed
        const keywordsMeta = document.querySelector('meta[name="keywords"]');
        if (keywordsMeta) {
            keywordsMeta.setAttribute(
                "content",
                "Ashutosh Sharma, Full Stack Developer, React, Node.js, Portfolio, Web Developer, UI/UX"
            );
        }
    }, []);

    return (
        <header className="fixed-top bg-dark shadow-sm" style={{ zIndex: 1030 }}>
            <nav
                className="navbar navbar-expand-lg navbar-dark container py-3"
                role="navigation"
                aria-label="Main navigation"
            >
                <Link
                    className="navbar-brand fw-bold fs-4 text-uppercase"
                    to="/"
                    title="Ashutosh Sharma - Full Stack Developer Portfolio"
                >
                    <i className="bi bi-person-circle me-2"></i> Ashutosh
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        {[
                            { to: "/", label: "Home", title: "Go to Home section" },
                            { to: "/about", label: "About", title: "About Ashutosh Sharma" },
                            { to: "/services", label: "Services", title: "See my services" },
                            { to: "/contact", label: "Contact", title: "Contact me" },
                        ].map((item) => (
                            <li className="nav-item" key={item.to}>
                                <NavLink
                                    to={item.to}
                                    title={item.title}
                                    className={({ isActive }) =>
                                        `nav-link mx-2 ${isActive ? "active fw-semibold text-primary" : ""
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;
