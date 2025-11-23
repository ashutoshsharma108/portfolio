import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const projects = [
    {
        title: "E-Commerce Website",
        description: "Built with React, Node.js, and MongoDB.",
        image: "https://via.placeholder.com/600x400",
        link: "#",
    },
    {
        title: "Portfolio Website",
        description: "Personal portfolio showcasing projects.",
        image: "https://via.placeholder.com/600x400",
        link: "#",
    },
    {
        title: "Blog Platform",
        description: "React + Firebase blog platform.",
        image: "https://via.placeholder.com/600x400",
        link: "#",
    },
    // Add more projects as needed
];

const Portfolio = () => {
    return (
        <div className="container py-5">
            <h2 className="text-center mb-4 fw-bold">Portfolio</h2>
            <div
                id="portfolioCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
            >
                <div className="carousel-inner">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`carousel-item ${index === 0 ? "active" : ""}`}
                        >
                            <div className="d-flex flex-column align-items-center">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="d-block mb-3 rounded shadow-sm"
                                    style={{ width: "100%", maxWidth: "600px", height: "auto" }}
                                />
                                <h5 className="fw-semibold">{project.title}</h5>
                                <p className="text-muted">{project.description}</p>
                                {project.link && (
                                    <a
                                        href={project.link}
                                        className="btn btn-primary btn-sm mt-2"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View Project
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#portfolioCarousel"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#portfolioCarousel"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>
        </div>
    );
};

export default Portfolio;
