import React, { useEffect, useRef } from "react";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Typed from "typed.js";

const Home = () => {
    const typedRef = useRef(null);

    useEffect(() => {
        const typed = new Typed(typedRef.current, {
            strings: [
                "Full Stack Developer 💻",
                "React Specialist ⚛️",
                "UI/UX Enthusiast 🎨",
                "Problem Solver 🚀",
                "Digital Marketing Expert 📈",
            ],
            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1500,
            loop: true,
        });

        // Add SEO meta tags dynamically (optional)
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute(
                "content",
                "Ashutosh Sharma - Full Stack Developer, React, Node.js, UI/UX, Digital Marketing. Build stunning websites and applications."
            );
        }
        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.setAttribute(
                "content",
                "Ashutosh Sharma, Full Stack Developer, React Developer, Node.js, UI/UX, Digital Marketing, Portfolio, Web Development"
            );
        }

        return () => typed.destroy();
    }, []);

    return (
        <>
            {/* ====== Hero Section ====== */}
            <section
                className="d-flex align-items-center justify-content-center text-center text-white position-relative"
                style={{
                    height: "100vh",
                    backgroundImage:
                        "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('FrontTemplate/assets/img/hero-bgNew.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    overflow: "hidden",
                }}
            >
                {/* Hero Text */}
                <div className="z-1 position-relative px-3" data-aos="zoom-in">
                    <h1
                        className="display-3 fw-bold mb-3"
                        style={{
                            background: "linear-gradient(90deg, #0d6efd, #6610f2, #20c997)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        Hi, I'm Ashutosh Sharma
                    </h1>

                    <h2 className="lead mb-4 fs-3 text-light">
                        <span ref={typedRef} className="text-primary fw-bold"></span>
                    </h2>

                    <div className="d-flex justify-content-center gap-3">
                        <a
                            href="#about"
                            className="btn btn-primary btn-lg px-4 rounded-pill shadow-sm"
                            title="Know more about Ashutosh Sharma"
                        >
                            <i className="bi bi-person-fill me-2"></i> Know More
                        </a>
                        <a
                            href="#contact"
                            className="btn btn-outline-light btn-lg px-4 rounded-pill"
                            title="Hire Ashutosh Sharma for your project"
                        >
                            <i className="bi bi-envelope-fill me-2"></i> Hire Me
                        </a>
                    </div>
                </div>
            </section>

            {/* ====== Other Sections ====== */}
            <main>
                <section id="about">
                    <About />
                </section>
                <section id="services">
                    <Services />
                </section>
                <section id="contact">
                    <Contact />
                </section>
            </main>

            {/* ====== Structured Data for SEO ====== */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    "name": "Ashutosh Sharma",
                    "jobTitle": "Full Stack Developer",
                    "url": "https://asportfolio.bsite.net/",
                    "sameAs": [
                        "https://www.linkedin.com/in/ashutosh-sharma",
                        "https://github.com/ashutosh-sharma"
                    ],
                    "worksFor": {
                        "@type": "Organization",
                        "name": "Freelance"
                    },
                    "description":
                        "Ashutosh Sharma - Full Stack Developer specializing in React, Node.js, UI/UX, and Digital Marketing. Crafting professional web solutions."
                })}
            </script>
        </>
    );
};

export default Home;
