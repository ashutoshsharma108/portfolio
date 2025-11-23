import React, { useRef, useState, useEffect } from "react";
import emailjs from "emailjs-com";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState("");

    // SEO Meta update
    useEffect(() => {
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute(
                "content",
                "Contact Ashutosh Sharma - Full Stack Web Developer. Hire for web development, React, Node.js, UI/UX design, digital marketing, and SEO optimization."
            );
        }

        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.setAttribute(
                "content",
                "Ashutosh Sharma, Contact, Web Developer, React, Node.js, UI/UX Design, Digital Marketing, SEO, Hire Developer"
            );
        }
    }, []);

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("Sending...");

        emailjs
            .sendForm(
                "service_90834qo",   // Your EmailJS Service ID
                "template_w4q3669",  // Your Template ID
                form.current,
                "hiGiDz2S3rt_IeEaZ" // Your Public Key
            )
            .then(
                (result) => {
                    console.log(result.text);
                    setStatus("✅ Message sent successfully!");
                    form.current.reset();
                },
                (error) => {
                    console.log(error.text);
                    setStatus("❌ Failed to send message. Try again later.");
                }
            );
    };

    return (
        <section
            id="contact"
            className="py-5 position-relative"
            style={{
                background: "linear-gradient(135deg, #e3f2fd, #e8f5e9)",
                overflow: "hidden",
            }}
            data-aos="fade-up"
        >
            <div className="container position-relative">
                {/* Section Header */}
                <h2 className="text-center mb-4 fw-bold text-primary">
                    <i className="bi bi-envelope-paper-heart me-2"></i>Contact Me
                </h2>
                <p className="text-center text-muted mb-5 fs-5">
                    Have a project, idea, or collaboration in mind? Let's build it together! I specialize in **web development, React, Node.js, UI/UX, digital marketing, and SEO optimization**.
                </p>

                {/* Contact Form */}
                <div
                    className="mx-auto p-4 rounded-4 shadow-lg bg-white bg-opacity-75 backdrop-blur"
                    style={{ maxWidth: "650px", border: "1px solid rgba(0,0,0,0.05)" }}
                >
                    <form ref={form} onSubmit={sendEmail}>
                        <div className="mb-4">
                            <label className="form-label fw-semibold text-dark">
                                <i className="bi bi-person-circle me-2 text-primary"></i>Full Name
                            </label>
                            <input
                                type="text"
                                name="user_name"
                                className="form-control form-control-lg rounded-pill shadow-sm"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold text-dark">
                                <i className="bi bi-envelope-open me-2 text-primary"></i>Email Address
                            </label>
                            <input
                                type="email"
                                name="user_email"
                                className="form-control form-control-lg rounded-pill shadow-sm"
                                placeholder="Enter your email address"
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold text-dark">
                                <i className="bi bi-chat-dots me-2 text-primary"></i>Your Message
                            </label>
                            <textarea
                                name="message"
                                rows="4"
                                className="form-control shadow-sm rounded-4"
                                placeholder="Write your message..."
                                required
                            ></textarea>
                        </div>

                        <div className="d-grid">
                            <button
                                type="submit"
                                className="btn btn-primary btn-lg rounded-pill shadow-sm fw-semibold"
                                style={{
                                    background: "linear-gradient(90deg, #0d6efd, #6610f2)",
                                    border: "none",
                                }}
                            >
                                <i className="bi bi-send-fill me-2"></i>Send Message
                            </button>
                        </div>
                    </form>

                    {status && (
                        <div className="alert alert-info text-center mt-4 fw-semibold" role="alert">
                            {status}
                        </div>
                    )}
                </div>
            </div>

            {/* Floating Background Icons */}
            <i
                className="bi bi-chat-heart-fill position-absolute text-primary opacity-10"
                style={{ fontSize: "6rem", top: "10%", left: "5%", transform: "rotate(-15deg)" }}
            ></i>
            <i
                className="bi bi-envelope-fill position-absolute text-success opacity-10"
                style={{ fontSize: "5rem", bottom: "10%", right: "8%", transform: "rotate(10deg)" }}
            ></i>
        </section>
    );
};

export default Contact;
