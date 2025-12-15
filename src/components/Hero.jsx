import { useEffect, useRef } from 'react';
import profilePhoto from '../assets/profile-photo.png';

function Hero() {
    const subtitleRef = useRef(null);
    const titles = ['AI/ML Leader', 'Data Science Expert', 'Deep Learning Specialist', 'NLP Engineer'];

    useEffect(() => {
        let titleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const type = () => {
            const currentTitle = titles[titleIndex];

            if (subtitleRef.current) {
                if (isDeleting) {
                    subtitleRef.current.textContent = currentTitle.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    subtitleRef.current.textContent = currentTitle.substring(0, charIndex + 1);
                    charIndex++;
                }

                if (!isDeleting && charIndex === currentTitle.length) {
                    setTimeout(() => { isDeleting = true; }, 2000);
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    titleIndex = (titleIndex + 1) % titles.length;
                }
            }

            setTimeout(type, isDeleting ? 50 : 100);
        };

        const timer = setTimeout(type, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="hero" id="hero">
            <div className="hero-bg">
                <div className="hero-orb orb-1"></div>
                <div className="hero-orb orb-2"></div>
                <div className="hero-orb orb-3"></div>
                <div className="grid-overlay"></div>
            </div>
            <div className="hero-content">
                <div className="hero-text">
                    <div className="hero-badge">
                        <span className="badge-dot"></span>
                        <span>Available for opportunities</span>
                    </div>
                    <h1 className="hero-title">
                        <span className="title-line">Hi, I'm</span>
                        <span className="title-name">Argha Mukherjee</span>
                    </h1>
                    <p className="hero-subtitle">
                        <span ref={subtitleRef}>AI/ML Leader</span>
                        <span className="cursor">|</span>
                    </p>
                    <p className="hero-description">
                        Transforming businesses through cutting-edge Machine Learning, Deep Learning, and Natural Language
                        Processing solutions.
                        Currently leading AI initiatives at <strong>IKS Health</strong>.
                    </p>
                    <div className="hero-cta">
                        <a href="#contact" className="btn btn-primary">
                            <span>Get in Touch</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <a href="#projects" className="btn btn-secondary">View Projects</a>
                    </div>
                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">8+</span>
                            <span className="stat-label">Years Experience</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">15+</span>
                            <span className="stat-label">Certifications</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">50+</span>
                            <span className="stat-label">Projects</span>
                        </div>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="profile-card">
                        <div className="profile-image">
                            <img src={profilePhoto} alt="Argha Mukherjee" className="profile-photo" />
                            <div className="profile-ring"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="scroll-indicator">
                <span>Scroll to explore</span>
                <div className="scroll-line"></div>
            </div>
        </section>
    );
}

export default Hero;
