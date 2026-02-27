import { useEffect, useRef } from 'react'
import './About.css'
import portfolioPhoto from '../assets/portfolio.jpeg'

const facts = [
    { icon: '🎓', label: 'CS Student', value: 'Currently Studying' },
    { icon: '🌍', label: 'Location', value: 'Nepal 🇳🇵' },
    { icon: '💼', label: 'Focus', value: 'AI/ML & Full Stack' },
    { icon: '🔭', label: 'Working on', value: 'AI/ML + Backend' },
]

export default function About() {
    const ref = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) e.target.classList.add('visible')
                })
            },
            { threshold: 0.15 }
        )
        ref.current?.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [])

    return (
        <section id="about" className="about" ref={ref}>
            <div className="container">
                <div className="section-line fade-up" />
                <h2 className="section-title fade-up">About Me</h2>
                <p className="section-subtitle fade-up">Turning curiosity into code and data into insight</p>

                <div className="about-grid">
                    {/* Avatar card */}
                    <div className="about-avatar-wrap fade-up delay-1">
                        <div className="avatar-bg-ring" />
                        <div className="avatar-card">
                            <img src={portfolioPhoto} alt="Darpan Giri" className="avatar-photo" />
                            <div className="avatar-glow" />
                        </div>
                        <div className="avatar-tag">
                            <span>Open to Work</span>
                        </div>
                    </div>

                    {/* Text content */}
                    <div className="about-text">
                        <h3 className="about-greeting fade-up delay-1">
                            Hello! I'm <span>Darpan Giri</span>
                        </h3>

                        <p className="about-bio fade-up delay-2">
                            I am a passionate technology enthusiast specializing in <strong>AI/ML, Data Science,
                                and Full Stack Development</strong>. I thrive on turning complex problems into elegant
                            solutions through code and data-driven insights.
                        </p>

                        <p className="about-bio fade-up delay-3">
                            Whether I'm building scalable backend systems or training deep learning models, my goal
                            is always to create <strong>meaningful impact through technology</strong>. I believe in
                            <em> "Learning by Doing"</em> and am constantly pushing the boundaries of what I can build.
                        </p>

                        <div className="facts-grid fade-up delay-4">
                            {facts.map((f) => (
                                <div className="fact-item" key={f.label}>
                                    <span className="fact-icon">{f.icon}</span>
                                    <div>
                                        <div className="fact-label">{f.label}</div>
                                        <div className="fact-value">{f.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="about-actions fade-up delay-5">
                            <a
                                href="https://github.com/darpanhh"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                GitHub Profile →
                            </a>
                            <a
                                href="mailto:darpangiri5@gmail.com"
                                className="btn btn-outline"
                            >
                                Email Me
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
