import { useState, useEffect } from 'react'
import './Hero.css'

const roles = ['Data Scientist', 'Full Stack Developer', 'AI/ML Enthusiast']

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [deleting, setDeleting] = useState(false)
    const [charIndex, setCharIndex] = useState(0)

    useEffect(() => {
        const current = roles[roleIndex]
        let timeout

        if (!deleting && charIndex < current.length) {
            timeout = setTimeout(() => {
                setDisplayed(current.slice(0, charIndex + 1))
                setCharIndex(c => c + 1)
            }, 70)
        } else if (!deleting && charIndex === current.length) {
            timeout = setTimeout(() => setDeleting(true), 1800)
        } else if (deleting && charIndex > 0) {
            timeout = setTimeout(() => {
                setDisplayed(current.slice(0, charIndex - 1))
                setCharIndex(c => c - 1)
            }, 40)
        } else if (deleting && charIndex === 0) {
            setDeleting(false)
            setRoleIndex(i => (i + 1) % roles.length)
        }
        return () => clearTimeout(timeout)
    }, [charIndex, deleting, roleIndex])

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="hero" className="hero">
            {/* Animated particles */}
            <div className="particles" aria-hidden="true">
                {Array.from({ length: 20 }).map((_, i) => (
                    <span key={i} className="particle" style={{ '--i': i }} />
                ))}
            </div>

            <div className="hero-grid-bg" aria-hidden="true" />

            <div className="container hero-content">
                <div className="hero-badge fade-up visible">
                    <span className="badge-dot" /> Available for opportunities
                </div>

                <h1 className="hero-title fade-up visible delay-1">
                    Hi, I'm <span className="name-highlight">Darpan Giri</span>
                </h1>

                <div className="hero-role fade-up visible delay-2">
                    <span className="role-prefix">I'm a </span>
                    <span className="role-text">{displayed}<span className="cursor">|</span></span>
                </div>

                <p className="hero-desc fade-up visible delay-3">
                    Passionate CS student from <span className="flag">🇳🇵 Nepal</span> turning complex problems into
                    elegant solutions through <em>code</em> and <em>data-driven insights</em>.
                    27+ repositories & growing every day.
                </p>

                <div className="hero-actions fade-up visible delay-4">
                    <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
                        View Projects →
                    </button>
                    <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
                        Contact Me
                    </button>
                </div>

                
            </div>

            <div className="hero-scroll-hint" onClick={() => scrollTo('about')}>
                <div className="scroll-dot" />
            </div>
        </section>
    )
}
