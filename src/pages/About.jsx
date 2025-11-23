import React, { useEffect } from "react";

const About = () => {

    useEffect(() => {
        // Dynamically update meta description and keywords for SEO
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute(
                "content",
                "Ashutosh Sharma - Full Stack Developer, React, Node.js, UI/UX Designer, Digital Marketing. Professional portfolio showcasing web development skills."
            );
        }

        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.setAttribute(
                "content",
                "Ashutosh Sharma, Full Stack Developer, React Developer, Node.js, Web Development, UI/UX, Digital Marketing, Portfolio, Professional Resume"
            );
        }
    }, []);

    return (
        <section
            id="about"
            className="py-5 bg-light"
            data-aos="fade-up"
            data-aos-duration="1000"
        >
            <div className="container">
                {/* ==== Title ==== */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold text-uppercase">About Me</h2>
                    <div
                        className="mx-auto mb-3"
                        style={{
                            width: "80px",
                            height: "4px",
                            backgroundColor: "#0d6efd",
                            borderRadius: "2px",
                        }}
                    ></div>
                    <p className="text-muted">
                        Hi! I'm Ashutosh Sharma, a passionate Full-Stack Developer and Digital Marketing Enthusiast, building professional websites and applications.
                    </p>
                </div>

                {/* ==== Content Row ==== */}
                <div className="row align-items-center justify-content-center">
                    {/* ==== Profile Image ==== */}
                    <div
                        className="col-md-5 text-center mb-4 mb-md-0"
                        data-aos="zoom-in"
                        data-aos-duration="1200"
                    >
                        <div className="position-relative d-inline-block">
                            <img
                                src="FrontTemplate/assets/img/Ashutosh.png"
                                alt="Ashutosh Sharma - Full Stack Developer"
                                className="img-fluid rounded-circle shadow-lg border border-4 border-primary"
                                style={{ width: "250px", height: "250px", objectFit: "cover" }}
                            />
                            <span
                                className="position-absolute bottom-0 end-0 translate-middle p-2 bg-primary border border-light rounded-circle"
                                style={{ width: "20px", height: "20px" }}
                            ></span>
                        </div>
                    </div>

                    {/* ==== About Text ==== */}
                    <div
                        className="col-md-7"
                        data-aos="fade-left"
                        data-aos-duration="1200"
                    >
                        <h3 className="fw-bold mb-3 text-primary">
                            Hi, I'm <span className="text-dark">Ashutosh Sharma</span> 👋
                        </h3>
                        <p className="lead text-secondary mb-3">
                            A creative and detail-oriented <strong>Full-Stack Developer</strong> and Digital Marketing Enthusiast, who transforms ideas into elegant digital solutions.
                        </p>
                        <p className="text-muted">
                            I specialize in creating high-performance, responsive web applications using <strong>React, Node.js, and Bootstrap</strong>. I combine <strong>UI/UX design</strong> with <strong>SEO-friendly, marketing-optimized websites</strong> to help businesses grow online.
                        </p>

                        <ul className="list-unstyled mt-4">
                            <li className="mb-2">
                                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                                <strong>Experience:</strong> 2+ Years in Frontend & Backend Development
                            </li>
                            <li className="mb-2">
                                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                                <strong>Skills:</strong> React, Node.js, Bootstrap, MySQL, MongoDB, SEO, Digital Marketing
                            </li>
                            <li className="mb-2">
                                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                                <strong>Location:</strong> India 🇮🇳
                            </li>
                        </ul>

                        {/* ==== Buttons ==== */}
                        <div className="d-flex flex-wrap gap-3 mt-4">
                            <a
                                href="#contact"
                                className="btn btn-primary btn-lg px-4 rounded-pill shadow-sm"
                                title="Contact Ashutosh Sharma"
                            >
                                <i className="bi bi-envelope-fill me-2"></i> Get in Touch
                            </a>

                            <a
                                href="https://asportfolio.bsite.net/FrontTemplate/files/Resume.pdf"
                                download="Ashutosh_Sharma_Resume.pdf"
                                className="btn btn-outline-primary btn-lg px-4 rounded-pill shadow-sm"
                                title="Download Ashutosh Sharma Resume"
                            >
                                <i className="bi bi-download me-2"></i> Download Resume
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
