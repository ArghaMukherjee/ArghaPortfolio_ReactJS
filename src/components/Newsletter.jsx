import { useState } from 'react';
import { useScrollReveal } from '../hooks/useAnimations';
import AnimatedSection from './AnimatedSection';

function Newsletter() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(''); // 'success', 'error', ''
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim()) return;

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setEmail('');
            setIsSubmitting(false);

            // Reset status after 5 seconds
            setTimeout(() => setStatus(''), 5000);
        }, 1000);
    };

    return (
        <section className="newsletter section" id="newsletter">
            <div className="container">
                <div className="newsletter-wrapper">
                    <AnimatedSection animation="reveal-left" className="newsletter-content">
                        <span className="section-tag">Stay Updated</span>
                        <h2 className="newsletter-title">Subscribe to My Newsletter</h2>
                        <p className="newsletter-desc">
                            Get the latest insights on AI/ML, Data Science trends, and exclusive content
                            delivered straight to your inbox. No spam, unsubscribe anytime.
                        </p>
                        <div className="newsletter-features">
                            <div className="feature-item">
                                <span className="feature-icon">📚</span>
                                <span>Weekly AI insights</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">🚀</span>
                                <span>Latest research updates</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">💡</span>
                                <span>Exclusive tips & tricks</span>
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection animation="reveal-right" className="newsletter-form-container">
                        <form onSubmit={handleSubmit} className="newsletter-form">
                            <div className="form-group">
                                <div className="input-wrapper">
                                    <span className="input-icon">✉️</span>
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className={`subscribe-btn ${isSubmitting ? 'loading' : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <span className="loading-spinner"></span>
                                    ) : (
                                        <>
                                            <span>Subscribe</span>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </div>

                            {status === 'success' && (
                                <div className="form-message success">
                                    <span>🎉</span> Thanks for subscribing! Check your inbox for confirmation.
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="form-message error">
                                    <span>⚠️</span> Something went wrong. Please try again.
                                </div>
                            )}
                        </form>

                        <p className="privacy-note">
                            🔒 Your email is safe with us. We respect your privacy.
                        </p>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}

export default Newsletter;
