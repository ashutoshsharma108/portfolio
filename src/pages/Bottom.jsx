import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Bottom = () => {
    // Update meta tags for SEO
    useEffect(() => {
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute(
                "content",
                "Ashutosh Sharma - Full Stack Developer. Modern, responsive, SEO-friendly web solutions with React, Node.js, UI/UX, and digital marketing."
            );
        }

        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.setAttribute(
                "content",
                "Ashutosh Sharma, Full Stack Developer, React, Node.js, UI/UX, Digital Marketing, SEO, Portfolio"
            );
        }
    }, []);

    return (
        <div
            className="text-white pt-5 pb-3"
            style={{ background: "linear-gradient(135deg, #0d6efd, #6610f2)" }}
        >
            <div className="container">
                <div className="row gy-4">
                    {/* About Section */}
                    <div className="col-md-4">
                        <h4 className="fw-bold">
                            <i className="bi bi-person-circle me-2"></i> Ashutosh
                        </h4>
                        <p className="text-white-50">
                            Full Stack Developer creating modern, responsive, SEO-friendly web solutions with React, Node.js, UI/UX, and digital marketing expertise.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4">
                        <h5 className="fw-semibold">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/" className="text-white-50 text-decoration-none">Home</a></li>
                            <li><a href="/about" className="text-white-50 text-decoration-none">About</a></li>
                            <li><a href="/services" className="text-white-50 text-decoration-none">Services</a></li>
                            <li><a href="/contact" className="text-white-50 text-decoration-none">Contact</a></li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div className="col-md-4">
                        <h5 className="fw-semibold">Follow Me</h5>
                        <div className="d-flex gap-3">
                            <a href="https://www.linkedin.com/in/ashutosh-sharma-77b882229/" className="text-white fs-4" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                <i className="bi bi-linkedin"></i>
                            </a>
                            <a href="https://github.com/ashutoshsharma108" className="text-white fs-4" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                <i className="bi bi-github"></i>
                            </a>
                            <a href="https://www.instagram.com/sharmaji13556/" className="text-white fs-4" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <i className="bi bi-instagram"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <hr className="mt-4 border-light" />
                <p className="text-center text-white-50 mb-0">
                    © {new Date().getFullYear()} Ashutosh Sharma. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default Bottom;
