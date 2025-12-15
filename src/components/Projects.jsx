import { useScrollReveal } from '../hooks/useAnimations';
import AnimatedSection from './AnimatedSection';

function Projects() {
    const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

    const projects = [
        {
            icon: '🚗',
            title: 'Autonomous Vehicle Detection',
            description: 'Developed a real-time object detection system for autonomous vehicles using YOLOv5 and custom-trained models, achieving 95% accuracy.',
            tags: ['Computer Vision', 'YOLO', 'PyTorch', 'Real-time'],
            featured: true,
        },
        {
            icon: '🏥',
            title: 'Healthcare NLP Platform',
            description: 'Built an NLP platform for medical document processing, extracting key information from clinical notes with 92% precision.',
            tags: ['NLP', 'Healthcare', 'BERT', 'Transformers'],
        },
        {
            icon: '📊',
            title: 'Predictive Analytics Dashboard',
            description: 'Created an end-to-end analytics platform with ML-powered forecasting, reducing prediction errors by 40%.',
            tags: ['ML', 'Analytics', 'Dashboard', 'Forecasting'],
        },
        {
            icon: '🤖',
            title: 'Conversational AI Assistant',
            description: 'Designed and deployed a multi-domain chatbot using advanced NLP techniques, handling 10K+ daily conversations.',
            tags: ['Chatbot', 'NLP', 'Dialog Systems', 'Production'],
        },
    ];

    return (
        <section className="projects section" id="projects">
            <div className="container">
                <AnimatedSection className="section-header">
                    <span className="section-tag">Portfolio</span>
                    <h2 className="section-title shimmer-text">Featured Projects</h2>
                </AnimatedSection>
                <div
                    ref={gridRef}
                    className={`projects-grid stagger-children ${gridVisible ? 'visible' : ''}`}
                >
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`project-card glass-card glow-effect ${project.featured ? 'featured' : ''}`}
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="project-visual">
                                <div className="project-icon float">{project.icon}</div>
                                <div className="project-glow"></div>
                            </div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
