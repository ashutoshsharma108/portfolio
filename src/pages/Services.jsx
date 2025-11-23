import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Services = () => {
    const serviceData = [
        {
            title: "Web Development",
            icon: "bi bi-code-slash",
            desc: "Building fast, modern, and SEO-friendly web applications using React, Node.js, and modern frameworks.",
            color: "#0d6efd",
        },
        {
            title: "UI/UX Design",
            icon: "bi bi-brush",
            desc: "Designing visually appealing, user-centric interfaces for a smooth and engaging user experience.",
            color: "#20c997",
        },
        {
            title: "App Integration",
            icon: "bi bi-phone",
            desc: "Connecting APIs, databases, and third-party platforms for powerful and seamless functionality.",
            color: "#ffc107",
        },
        {
            title: "Performance Optimization",
            icon: "bi bi-speedometer2",
            desc: "Improving load times, responsiveness, and overall web performance for better SEO and user satisfaction.",
            color: "#dc3545",
        },
        {
            title: "E-Commerce Solutions",
            icon: "bi bi-bag-check-fill",
            desc: "Creating secure, scalable online stores with advanced checkout, analytics, and SEO-friendly architecture.",
            color: "#ff6f00",
        },
        {
            title: "Maintenance & Support",
            icon: "bi bi-tools",
            desc: "Providing long-term support, regular updates, and performance tuning for continuous growth.",
            color: "#198754",
        },
        {
            title: "Digital Marketing & SEO",
            icon: "bi bi-graph-up",
            desc: "Boosting website visibility on search engines with SEO, content marketing, and digital strategies.",
            color: "#6610f2",
        },
    ];

    useEffect(() => {
        // SEO-friendly meta tags
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute(
                "content",
                "Ashutosh Sharma Services: Full Stack Web Development, UI/UX Design, App Integration, E-Commerce Solutions, Digital Marketing, SEO optimization."
            );
        }

        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.setAttribute(
                "content",
                "Ashutosh Sharma, Web Development, React Developer, Node.js, UI/UX, Digital Marketing, SEO, E-Commerce, Full Stack Developer"
            );
        }
    }, []);

    return (
        <section
            className="py-5 bg-light"
            id="services"
            data-aos="fade-up"
            data-aos-duration="1000"
        >
            <div className="container">
                {/* Section Header */}
                <div className="text-center mb-5">
                    <h2
                        className="fw-bold text-uppercase"
                        style={{
                            background: "linear-gradient(90deg, #0d6efd, #6610f2, #20c997)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            animation: "shine 3s linear infinite",
                        }}
                    >
                        My Services
                    </h2>
                    <div
                        className="mx-auto mb-3"
                        style={{
                            width: "90px",
                            height: "4px",
                            background: "linear-gradient(90deg, #0d6efd, #6610f2, #20c997)",
                            borderRadius: "2px",
                        }}
                    ></div>
                    <p className="text-muted">
                        Here’s what I can help you with to bring your ideas to life 💡. I focus on **web development, digital marketing, and SEO optimization** to boost your online presence.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="row g-4">
                    {serviceData.map((s, i) => (
                        <div
                            key={i}
                            className="col-md-6 col-lg-4"
                            data-aos="zoom-in"
                            data-aos-delay={i * 100}
                        >
                            <div
                                className="card text-center h-100 border-0 shadow-sm p-4 position-relative service-card"
                                style={{
                                    background: "white",
                                    borderRadius: "15px",
                                    transition: "all 0.4s ease",
                                }}
                            >
                                <div
                                    className="icon-wrapper mx-auto mb-3"
                                    style={{
                                        width: "80px",
                                        height: "80px",
                                        borderRadius: "50%",
                                        backgroundColor: s.color,
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        color: "white",
                                        fontSize: "2rem",
                                        boxShadow: `0 0 15px ${s.color}80`,
                                        transition: "transform 0.4s ease",
                                    }}
                                >
                                    <i className={s.icon} aria-hidden="true"></i>
                                </div>

                                <h5
                                    className="fw-bold mt-3 service-title"
                                    style={{
                                        color: s.color,
                                        transition: "color 0.3s ease",
                                    }}
                                >
                                    {s.title}
                                </h5>
                                <p className="text-muted mt-2">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Custom Animations */}
            <style>
                {`
          @keyframes shine {
            0% { background-position: 0% 50%; }
            100% { background-position: 100% 50%; }
          }

          .service-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          }

          .service-card:hover .icon-wrapper {
            transform: scale(1.15);
          }

          .service-card:hover .service-title {
            color: #000;
            text-shadow: 0 0 5px currentColor;
          }
        `}
            </style>
        </section>
    );
};

export default Services;
