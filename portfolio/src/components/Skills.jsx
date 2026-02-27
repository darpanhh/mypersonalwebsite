import { useEffect, useRef } from 'react'
import './Skills.css'

const skillGroups = [
    {
        category: 'Programming Languages',
        icon: '💻',
        skills: [
            { name: 'Python', icon: 'devicon-python-plain colored' },
            { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
            { name: 'SQL', icon: 'devicon-mysql-plain colored brightness-high' },
            { name: 'C/C++', icon: 'devicon-cplusplus-plain colored' },
        ],
    },
    {
        category: 'Data Science & ML',
        icon: '🧠',
        skills: [
            { name: 'TensorFlow', icon: 'devicon-tensorflow-original colored' },
            { name: 'scikit-learn', icon: 'devicon-python-plain colored' },
            { name: 'Pandas', icon: 'devicon-pandas-plain colored brightness-high' },
            { name: 'NumPy', icon: 'devicon-numpy-plain colored' },
            { name: 'Matplotlib', icon: 'devicon-matplotlib-plain colored' },
            { name: 'Seaborn', icon: 'devicon-python-plain colored' },
            { name: 'BeautifulSoup', icon: 'devicon-python-plain colored' },
            { name: 'Plotly', icon: 'devicon-plotly-plain colored' },
        ],
    },
    {
        category: 'Web & Backend',
        icon: '🌐',
        skills: [
            { name: 'React.js', icon: 'devicon-react-original colored' },
            { name: 'Django', icon: 'devicon-django-plain brightness-high' },
            { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
            { name: 'Express.js', icon: 'devicon-express-original brightness-high' },
        ],
    },
    {
        category: 'Tools & Platforms',
        icon: '🛠️',
        skills: [
            { name: 'Git & GitHub', icon: 'devicon-github-original brightness-high' },
            { name: 'Docker', icon: 'devicon-docker-plain colored' },
            { name: 'Jupyter', icon: 'devicon-jupyter-plain colored' },
            { name: 'VS Code', icon: 'devicon-vscode-plain colored' },
        ],
    },
]

export default function Skills() {
    const ref = useRef(null)

    useEffect(() => {
        const timeout = setTimeout(() => {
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
        }, 100)
        return () => clearTimeout(timeout)
    }, [])

    return (
        <section id="skills" className="skills" ref={ref}>
            <div className="container">
                <div className="section-line fade-up" />
                <h2 className="section-title fade-up">Skills & Technologies</h2>
                <p className="section-subtitle fade-up">A growing toolkit shaped by hands-on projects and relentless curiosity</p>

                <div className="skills-grid">
                    {skillGroups.map((group, gi) => (
                        <div className={`skill-group fade-up delay-${gi + 1}`} key={group.category}>
                            <div className="skill-group-header">
                                <span className="group-icon">{group.icon}</span>
                                <h3 className="group-title">{group.category}</h3>
                            </div>
                            <div className="skills-list">
                                {group.skills.map((skill) => (
                                    <div className="skill-tag" key={skill.name}>
                                        <i className={skill.icon}></i>
                                        <span className="skill-name">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
