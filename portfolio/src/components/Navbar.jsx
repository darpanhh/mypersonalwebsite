import { useState, useEffect } from 'react'
import './Navbar.css'
import portfolioPhoto from '../assets/portfolio.jpeg'

const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [active, setActive] = useState('#hero')

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 50)

            const sections = navLinks.map((l) => l.href.substring(1))
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i])
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActive(`#${sections[i]}`)
                    break
                }
            }
        }
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleLinkClick = (href) => {
        setActive(href)
        setMenuOpen(false)
        const target = document.getElementById(href.substring(1))
        if (target) target.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-inner">
                <button
                    className={`hamburger ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>

                <a href="#hero" className="nav-logo" onClick={() => handleLinkClick('#hero')}>
                    <img src={portfolioPhoto} alt="Darpan Giri" className="nav-logo-photo" />
                </a>

                <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
                    {navLinks.map((link) => (
                        <button
                            key={link.href}
                            className={`nav-link ${active === link.href ? 'active' : ''}`}
                            onClick={() => handleLinkClick(link.href)}
                        >
                            {link.label}
                        </button>
                    ))}
                    <a
                        href="https://github.com/darpanhh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary nav-cta"
                    >
                        GitHub →
                    </a>
                </nav>
            </div>
        </header>
    )
}
