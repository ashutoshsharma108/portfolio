import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const teamMembers = [
    { name: "Ashutosh Sharma", role: "Full Stack Developer", image: "FrontTemplate/assets/img/Ashutosh.png" },
    { name: "John Doe", role: "UI/UX Designer", image: "FrontTemplate/assets/img/Ashutosh.png" },
    { name: "Jane Smith", role: "Frontend Developer", image: "FrontTemplate/assets/img/Ashutosh.png" },
    { name: "Mike Johnson", role: "Backend Developer", image: "FrontTemplate/assets/img/Ashutosh.png" },
    { name: "Emily Clark", role: "Project Manager", image: "FrontTemplate/assets/img/Ashutosh.png" },
    { name: "Sophia Lee", role: "QA Engineer", image: "FrontTemplate/assets/img/Ashutosh.png" },
    { name: "David Kim", role: "DevOps Engineer", image: "FrontTemplate/assets/img/Ashutosh.png" },
];

const chunkArray = (arr, size) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
};

const MyTeam = () => {
    const slides = chunkArray(teamMembers, 4); // 4 per slide

    return (
        <div className="container py-5">
            <h2 className="text-center mb-5 fw-bold">Our Team</h2>

            <div
                id="teamCarousel"
                className="carousel slide carousel-fade"
                data-bs-ride="carousel"
                data-bs-interval="4000"
            >
                <div className="carousel-inner">
                    {slides.map((group, idx) => (
                        <div className={`carousel-item ${idx === 0 ? "active" : ""}`} key={idx}>
                            <div className="row justify-content-center">
                                {group.map((member, index) => (
                                    <div
                                        key={index}
                                        className="col-12 col-md-6 col-lg-3 d-flex justify-content-center mb-4"
                                    >
                                        <div
                                            className="text-center p-3 rounded-4 shadow-sm"
                                            style={{
                                                background: "linear-gradient(135deg, #f0f4ff, #e8f5e9)",
                                                transition: "transform 0.3s, box-shadow 0.3s",
                                            }}
                                        >
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className="rounded-circle mb-3 shadow-sm"
                                                style={{
                                                    width: "150px",
                                                    height: "150px",
                                                    objectFit: "cover",
                                                    transition: "transform 0.3s",
                                                }}
                                            />
                                            <h5 className="fw-semibold">{member.name}</h5>
                                            <p className="text-muted">{member.role}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Carousel Controls */}
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#teamCarousel"
                    data-bs-slide="prev"
                >
                    <span
                        className="carousel-control-prev-icon bg-dark rounded-circle p-3 shadow"
                        aria-hidden="true"
                    ></span>
                </button>
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#teamCarousel"
                    data-bs-slide="next"
                >
                    <span
                        className="carousel-control-next-icon bg-dark rounded-circle p-3 shadow"
                        aria-hidden="true"
                    ></span>
                </button>
            </div>

            {/* Hover effect for cards */}
            <style>
                {`
          .carousel-item .text-center:hover {
            transform: translateY(-5px) scale(1.03);
            box-shadow: 0 10px 20px rgba(0,0,0,0.2);
          }
        `}
            </style>
        </div>
    );
};

export default MyTeam;
