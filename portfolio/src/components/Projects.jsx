import { useEffect, useRef } from 'react'
import './Projects.css'

const projects = [
    {
        title: 'Krishi Sahayogi',
        emoji: '🌾',
        desc: 'AI-powered agricultural platform empowering farmers with intelligent insights, crop disease detection, marketplace, weather forecasting, and drone services.',
        tags: ['Python', 'AI/ML', 'Deep Learning', 'Full Stack'],
        link: 'https://github.com/darpanhh',
        featured: true,
    },
    {
        title: 'Customer Churn Prediction',
        emoji: '🧠',
        desc: 'ANN model to predict customer churn using TensorFlow/Keras with data preprocessing, feature engineering, and a deployment-ready pipeline.',
        tags: ['TensorFlow', 'Keras', 'ANN', 'Python'],
        link: 'https://github.com/darpanhh/ANN',
        featured: true,
    },
    {
        title: 'Google Play Store Analytics',
        emoji: '📊',
        desc: 'Comprehensive EDA on 10,000+ apps using Python, Pandas, Matplotlib & Seaborn — uncovering insights about ratings, categories, and market trends.',
        tags: ['Pandas', 'Seaborn', 'EDA', 'Matplotlib'],
        link: 'https://github.com/darpanhh/eda',
        featured: false,
    },
    {
        title: 'Price Prediction Model',
        emoji: '💰',
        desc: 'Machine learning model for price prediction using regression techniques with feature engineering, cross-validation, and accuracy optimization.',
        tags: ['scikit-learn', 'Python', 'Regression', 'ML'],
        link: 'https://github.com/darpanhh/Price-Prediction',
        featured: false,
    },
    {
        title: 'Customer Segmentation',
        emoji: '🎯',
        desc: 'Machine learning project using K-Means clustering to segment customers based on behavior and demographics — enabling targeted marketing strategies.',
        tags: ['K-Means', 'scikit-learn', 'Python', 'EDA'],
        link: 'https://github.com/darpanhh/Customer-Segmentation',
        featured: false,
    },
    {
        title: 'EDA on IMDB',
        emoji: '🎬',
        desc: 'Comprehensive exploratory data analysis on the IMDB dataset — uncovering trends in movie ratings, genres, revenue, and top-performing directors.',
        tags: ['Pandas', 'Seaborn', 'Matplotlib', 'EDA'],
        link: 'https://github.com/darpanhh/eda',
        featured: false,
    },
]

export default function Projects() {
    const ref = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) e.target.classList.add('visible')
                })
            },
            { threshold: 0.1 }
        )
        ref.current?.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [])

    return (
        <section id="projects" className="projects" ref={ref}>
            <div className="container">
                <div className="section-line fade-up" />
                <h2 className="section-title fade-up">Featured Projects</h2>
                <p className="section-subtitle fade-up">
                    A selection of my work spanning ML, Data Science, and Full Stack development
                </p>

                <div className="projects-grid">
                    {projects.map((p, i) => (
                        <a
                            key={p.title}
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`project-card fade-up delay-${(i % 5) + 1} ${p.featured ? 'featured' : ''}`}
                        >
                            {p.featured && <div className="featured-badge">⭐ Featured</div>}
                            <div className="card-header">
                                <span className="project-emoji">{p.emoji}</span>
                                <svg className="card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                                </svg>
                            </div>
                            <h3 className="card-title">{p.title}</h3>
                            <p className="card-desc">{p.desc}</p>
                            <div className="card-tags">
                                {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
