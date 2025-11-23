import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Bottom from "./pages/Bottom";
//import Footer from "./components/Footer"; // ✅ Make sure Footer.jsx exists and is exported correctly

const FrontPage = () => {
    const [showScrollTop, setShowScrollTop] = useState(false);

    // Detect scroll to show/hide scroll-to-top button
    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 200);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Smooth scroll to top
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
        <div className="d-flex flex-column min-vh-100 bg-light">
            {/* === Header === */}
            <Header />

            {/* === Main Content === */}
            <main className="flex-grow-1" style={{ marginTop: "73px" }}>
                <Outlet />
            </main>

            {/* === Footer === */}
                {/*<Footer />*/}
                <Bottom />

            {/* === Scroll-to-Top Button === */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="scroll-to-top-btn"
                    aria-label="Scroll to top"
                >
                    <i className="bi bi-arrow-up-short"></i>
                </button>
            )}

            {/* === Custom Styles === */}
            <style>
                {`
                    .scroll-to-top-btn {
                        position: fixed;
                        bottom: 30px;
                        right: 30px;
                        background: linear-gradient(135deg, #0d6efd, #6610f2);
                        color: white;
                        border: none;
                        border-radius: 50%;
                        width: 48px;
                        height: 48px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 1.5rem;
                        cursor: pointer;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                        transition: all 0.3s ease;
                        z-index: 1050;
                        animation: fadeIn 0.4s ease;
                    }

                    .scroll-to-top-btn:hover {
                        transform: translateY(-3px) scale(1.05);
                        box-shadow: 0 6px 15px rgba(13,110,253,0.5);
                    }

                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `}
            </style>
            </div>
        </>
    );
};

export default FrontPage;
