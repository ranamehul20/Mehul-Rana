import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const getExperienceYears = () => {
    const startDate = new Date('2019-05-01');
    const currentDate = new Date();
    const diffTime = Math.abs(currentDate - startDate);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365.25));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
      let current = '';
      
      sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop;
          if (window.scrollY >= (sectionTop - 200)) {
            current = sectionId;
          }
        }
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Reveal Animation Effect
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <nav className={isScrolled ? 'scrolled' : ''}>
        <div className="logo">MR<span>.</span></div>
        <div className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className="fas fa-bars"></i>
        </div>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Home</a></li>
          <li><a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>About</a></li>
          <li><a href="#experience" className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Experience</a></li>
          <li><a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Skills</a></li>
          <li><a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Projects</a></li>
          <li><a href="#education" className={`nav-link ${activeSection === 'education' ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Education</a></li>
          <li><a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      <section id="home">
        <div className="hero-content">
          <h1>Hi, I'm <span style={{ color: 'var(--accent-color)' }}>Mehul Rana</span></h1>
          <h3>System Engineer & Full-Stack Developer</h3>
          <p style={{ maxWidth: '600px', margin: '0 auto 1.5rem', color: 'var(--text-secondary)' }}>
            I build robust, scalable applications and solve complex problems with modern technologies. 
            Passionate about delivering high-quality software solutions.
          </p>
          
          <div className="social-links" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
            <a href="https://github.com/ranamehul20" target="_blank" rel="noreferrer" style={{ fontSize: '1.8rem', color: '#fff', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--accent-color)'} onMouseOut={e => e.target.style.color = '#fff'}><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/ranamehulj?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noreferrer" style={{ fontSize: '1.8rem', color: '#fff', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--accent-color)'} onMouseOut={e => e.target.style.color = '#fff'}><i className="fab fa-linkedin"></i></a>
            <a href="mailto:ranamehulj@gmail.com" style={{ fontSize: '1.8rem', color: '#fff', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--accent-color)'} onMouseOut={e => e.target.style.color = '#fff'}><i className="fas fa-envelope"></i></a>
          </div>

          <div className="btn-group">
            <a href="#contact" className="btn btn-primary">Get in Touch</a>
            <a href={`${import.meta.env.BASE_URL}Mehul_Rana_CV.pdf`} download="Mehul_Rana_CV.pdf" className="btn btn-secondary">Download Resume</a>
          </div>
        </div>
      </section>

      <section id="about">
        <h2 className="reveal">About Me</h2>
        <div className="about-content reveal">
          <p>
            <strong>Objective:</strong> Seeking opportunities to continuously grow my skills while contributing effectively to organizational goals and technological advancements.
          </p>
          <br />
          <p>
            I am a dedicated software engineering professional with over <strong>{getExperienceYears()}+ years of experience</strong> working across diverse product and enterprise environments. My expertise spans both frontend and backend development, database architecture, and building seamless integrations. I thrive in dynamic teams and am constantly learning new ways to optimize performance, enhance user experience, and deliver scalable enterprise-grade applications.
          </p>
        </div>
      </section>

      <section id="experience">
        <h2 className="reveal">Experience</h2>
        <div className="timeline">
          <div className="timeline-item left reveal">
            <div className="timeline-content">
              <span className="timeline-date">July 2023 – Present</span>
              <h3>System Engineer</h3>
              <h4>Tata Consultancy Services, Gandhinagar</h4>
              <p style={{ marginTop: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Contributing to large-scale enterprise projects including Field Force and Tataplay Fiber, utilizing technologies like Java Spring Boot, Node JS, and React JS to build robust architectures.
              </p>
            </div>
          </div>
          <div className="timeline-item right reveal">
            <div className="timeline-content">
              <span className="timeline-date">April 2021 – June 2023</span>
              <h3>Senior Software Engineer</h3>
              <h4>InnovateMR Pvt Ltd, Ahmedabad</h4>
              <p style={{ marginTop: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Spearheaded the development of Edge, Vision Surveys, and Pointclub platforms. Led technical implementations using Angular JS and Node JS to deliver scalable survey and market research solutions.
              </p>
            </div>
          </div>
          <div className="timeline-item left reveal">
            <div className="timeline-content">
              <span className="timeline-date">May 2019 – March 2021</span>
              <h3>Associate Software Engineer</h3>
              <h4>Iconflux Technologies Pvt Ltd, Ahmedabad</h4>
              <p style={{ marginTop: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Developed and maintained multiple applications such as Figpin, Genuine, DigiAgri, and SKH Emerge. Worked extensively with PHP (Yii2), Node JS, and React JS across diverse domains.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 className="reveal">Technical Skills</h2>
        <div className="skills-grid">
          <div className="skill-category reveal">
            <i className="fas fa-code"></i>
            <h3>Web Technologies</h3>
            <div className="skill-tags">
              <span className="tag">JavaScript</span>
              <span className="tag">HTML5</span>
              <span className="tag">CSS</span>
              <span className="tag">React JS</span>
              <span className="tag">Angular JS</span>
              <span className="tag">Node JS</span>
              <span className="tag">Java (Spring Boot)</span>
              <span className="tag">PHP</span>
            </div>
          </div>
          <div className="skill-category reveal">
            <i className="fas fa-database"></i>
            <h3>Databases</h3>
            <div className="skill-tags">
              <span className="tag">MySQL</span>
              <span className="tag">Oracle</span>
              <span className="tag">SQL Server</span>
              <span className="tag">MongoDB</span>
            </div>
          </div>
          <div className="skill-category reveal">
            <i className="fas fa-tools"></i>
            <h3>Tools & IDEs</h3>
            <div className="skill-tags">
              <span className="tag">Visual Studio</span>
              <span className="tag">Android Studio</span>
              <span className="tag">NetBeans</span>
              <span className="tag">Code Blocks</span>
              <span className="tag">Turbo C</span>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <h2 className="reveal">Projects</h2>
        <div className="projects-grid">
          <div className="project-card reveal">
            <div className="project-content">
              <h3 className="project-title">Field Force</h3>
              <p className="project-desc">Enterprise solution developed during tenure at TCS to streamline field operations and workforce management.</p>
              <div className="project-tech">
                <span className="tag">Java Spring Boot</span>
                <span className="tag">Node JS</span>
                <span className="tag">React JS</span>
              </div>
            </div>
          </div>
          
          <div className="project-card reveal">
            <div className="project-content">
              <h3 className="project-title">Tataplay Fiber</h3>
              <p className="project-desc">Backend systems and services for broadband operations management and customer service provisioning (TCS).</p>
              <div className="project-tech">
                <span className="tag">Java Spring Boot</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-content">
              <h3 className="project-title">Edge, Vision Surveys, Pointclub</h3>
              <p className="project-desc">Suite of market research and survey distribution platforms built at InnovateMR to handle high-volume panel data.</p>
              <div className="project-tech">
                <span className="tag">Angular JS</span>
                <span className="tag">Node JS</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-content">
              <h3 className="project-title">DigiAgri</h3>
              <p className="project-desc">Sustainable agriculture platform connecting farmers with government bodies, NGOs, and AgTech resources (Iconflux).</p>
              <div className="project-tech">
                <span className="tag">PHP</span>
                <span className="tag">Yii2</span>
              </div>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-content">
              <h3 className="project-title">SKH Emerge</h3>
              <p className="project-desc">Comprehensive enterprise management platform tailored for a metal-forming manufacturing company (Iconflux).</p>
              <div className="project-tech">
                <span className="tag">PHP</span>
                <span className="tag">Yii2</span>
              </div>
            </div>
          </div>
          
          <div className="project-card reveal">
            <div className="project-content">
              <h3 className="project-title">Figpin & Genuine</h3>
              <p className="project-desc">Consumer-facing web applications focusing on digital collectibles and product authenticity tracking (Iconflux).</p>
              <div className="project-tech">
                <span className="tag">React JS</span>
                <span className="tag">Node JS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education">
        <h2 className="reveal">Education & Achievements</h2>
        <div className="edu-achieve-container">
          <div className="reveal">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}>Education</h3>
            <div className="card">
              <div className="card-date">2016 – 2019</div>
              <h3>Master of Computer Applications (MCA)</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '5px' }}>Nirma University, Ahmedabad</p>
            </div>
            <div className="card">
              <div className="card-date">2013 – 2016</div>
              <h3>Bachelor of Computer Applications (BCA)</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '5px' }}>Som-Lalit Institution of Computer Application, Ahmedabad</p>
            </div>
          </div>
          
          <div className="reveal">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}>Achievements</h3>
            <ul className="achievement-list">
              <li>
                <i className="fas fa-award"></i>
                <strong>NPTEL C++ Elite Certificate</strong><br />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Demonstrated advanced proficiency in C++ programming concepts.</span>
              </li>
              <li>
                <i className="fas fa-certificate"></i>
                <strong>Python Summer Training</strong><br />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Completed intensive training on Python development and scripting.</span>
              </li>
              <li>
                <i className="fas fa-trophy"></i>
                <strong>D'coding Event</strong><br />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Participated/Excelled at LA COMPASS 2015 technical fest.</span>
              </li>
              <li>
                <i className="fas fa-users"></i>
                <strong>Secretary of AMS Club</strong><br />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Led student initiatives and managed club activities/events.</span>
              </li>
              <li>
                <i className="fas fa-star"></i>
                <strong>Core Committee Member</strong><br />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Organized and executed NUTECH-18 technical festival.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact">
        <h2 className="reveal">Get In Touch</h2>
        <div className="contact-grid">
          <div className="contact-card reveal">
            <i className="fas fa-envelope"></i>
            <h3>Email</h3>
            <a href="mailto:ranamehulj@gmail.com" style={{ color: 'var(--text-secondary)' }}>ranamehulj@gmail.com</a>
          </div>
          <div className="contact-card reveal" style={{ transitionDelay: '0.1s' }}>
            <i className="fas fa-phone"></i>
            <h3>Phone</h3>
            <a href="tel:+918460127322" style={{ color: 'var(--text-secondary)' }}>+91 8460127322</a>
          </div>
          <div className="contact-card reveal" style={{ transitionDelay: '0.2s' }}>
            <i className="fas fa-map-marker-alt"></i>
            <h3>Location</h3>
            <span style={{ color: 'var(--text-secondary)' }}>Ahmedabad, Gujarat, India</span>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2026 Mehul Rana. All rights reserved.</p>
        <div style={{ marginTop: '1rem' }}>
          <a href="https://github.com/ranamehul20" target="_blank" rel="noreferrer" style={{ margin: '0 10px', color: 'var(--text-secondary)' }}><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/ranamehulj?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noreferrer" style={{ margin: '0 10px', color: 'var(--text-secondary)' }}><i className="fab fa-linkedin"></i></a>
        </div>
      </footer>
    </>
  );
}

export default App;
