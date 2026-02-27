import { useEffect, useRef, useState } from 'react'
import './Contact.css'
import portfolioPhoto from '../assets/portfolio.jpeg'

const socials = [
    {
        name: 'GitHub',
        icon: '🐙',
        handle: '@darpanhh',
        link: 'https://github.com/darpanhh',
        desc: '32+ repositories',
    },
    {
        name: 'LinkedIn',
        icon: '💼',
        handle: 'Darpan Giri',
        link: 'https://www.linkedin.com/in/darpan-giri-3a1696302/',
        desc: 'Connect professionally',
    },
]

export default function Contact() {
    const ref = useRef(null)
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState({ loading: false, sent: false, error: null })

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
            { threshold: 0.1 }
        )
        ref.current?.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [])

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus({ loading: true, sent: false, error: null })

        try {
            const response = await fetch('https://formspree.io/f/mqedjaaq', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            })

            if (response.ok) {
                setStatus({ loading: false, sent: true, error: null })
                setForm({ name: '', email: '', message: '' })
                setTimeout(() => setStatus(s => ({ ...s, sent: false })), 5000)
            } else {
                throw new Error('Oops! Something went wrong.')
            }
        } catch (err) {
            setStatus({ loading: false, sent: false, error: err.message })
        }
    }

    return (
        <section id="contact" className="contact" ref={ref}>
            <div className="container">
                <div className="section-line fade-up" />
                <h2 className="section-title fade-up">Let's Connect</h2>
                <p className="section-subtitle fade-up">
                    Have a project idea, collaboration opportunity, or just want to say hi? I'd love to hear from you.
                </p>

                <div className="contact-grid">
                    {/* Left: info + socials */}
                    <div className="contact-info fade-up delay-1">
                        <div className="contact-intro">
                            <div className="contact-avatar"><img src={portfolioPhoto} alt="Darpan Giri" className="avatar-photo" /></div>
                            <div>
                                <h3>Darpan Giri</h3>
                                <p>CS Student · AI/ML · Full Stack</p>
                                <span className="available-tag">
                                    <span className="avail-dot" /> Open to opportunities
                                </span>
                            </div>
                        </div>

                        <p className="contact-blurb">
                            I'm passionate about building things that matter. Whether it's a data science
                            collaboration, an open-source project, or a full-stack application — I'm in!
                        </p>

                        <div className="socials-list">
                            {socials.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-card"
                                >
                                    <div className="social-icon">{s.icon}</div>
                                    <div className="social-info">
                                        <div className="social-name">{s.name}</div>
                                        <div className="social-handle">{s.handle}</div>
                                        <div className="social-desc">{s.desc}</div>
                                    </div>
                                    <svg className="social-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right: form */}
                    <div className="contact-form-wrap fade-up delay-2">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <h3 className="form-title">Send a Message</h3>

                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    id="name" name="name" type="text"
                                    placeholder="John Doe"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    id="email" name="email" type="email"
                                    placeholder="john@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message" name="message"
                                    placeholder="Tell me about your project or idea..."
                                    rows={5}
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary form-btn"
                                disabled={status.loading}
                            >
                                {status.loading ? 'Sending...' : status.sent ? '✅ Message Sent!' : 'Send Message →'}
                            </button>
                            {status.error && <p className="form-error">{status.error}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
