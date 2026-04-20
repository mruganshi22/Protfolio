import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, FileText, Leaf, Mic, Car, Gamepad2, GraduationCap, Briefcase as BriefcaseIcon, Trophy, Brain, Code, Globe, Cpu, Mail, Phone, MapPin, Send } from 'lucide-react';
import config from './config';

// --------------------- DYNAMIC BACKGROUND ---------------------
const DynamicBackground = () => {
  // Generate random particles
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1, background: 'var(--bg)' }}>
      {/* Large animated glowing blobs */}
      <motion.div
        animate={{ x: [0, 100, -50, 0], y: [0, 50, -100, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', top: '10%', left: '10%', width: '50vw', height: '50vw',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, transparent 60%)',
          borderRadius: '50%', filter: 'blur(80px)', transform: 'translate(-50%, -50%)'
        }}
      />
      <motion.div
        animate={{ x: [0, -100, 50, 0], y: [0, -50, 100, 0], scale: [1, 1.3, 0.8, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', bottom: '-10%', right: '-10%', width: '60vw', height: '60vw',
          background: 'radial-gradient(circle, rgba(112, 0, 255, 0.1) 0%, transparent 60%)',
          borderRadius: '50%', filter: 'blur(80px)', transform: 'translate(50%, 50%)'
        }}
      />
      <motion.div
        animate={{ x: [0, 60, -120, 0], y: [0, 120, 60, 0], scale: [0.9, 1.2, 1, 0.9] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', top: '50%', left: '50%', width: '40vw', height: '40vw',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.08) 0%, transparent 60%)',
          borderRadius: '50%', filter: 'blur(80px)', transform: 'translate(-50%, -50%)'
        }}
      />

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          animate={{
            y: ['0vh', '-100vh'],
            x: [`${particle.x}vw`, `${particle.x + (Math.random() * 20 - 10)}vw`],
            opacity: [0, 0.8, 0]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'linear'
          }}
          style={{
            position: 'absolute',
            bottom: '-10%',
            left: `${particle.x}vw`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: Math.random() > 0.5 ? '#00f0ff' : '#7000ff',
            borderRadius: '50%',
            boxShadow: `0 0 ${particle.size * 2}px ${Math.random() > 0.5 ? '#00f0ff' : '#7000ff'}`
          }}
        />
      ))}
    </div>
  );
};

// --------------------- CURSOR COMPONENT ---------------------
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e) => setPosition({ x: e.clientX, y: e.clientY });
    
    const handleMouseOver = (e) => {
      if (['A', 'BUTTON', 'INPUT', 'TEXTAREA'].includes(e.target.tagName) || e.target.closest('button') || e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div 
        style={{
          position: 'fixed', top: 0, left: 0, width: '8px', height: '8px',
          backgroundColor: '#00f0ff', borderRadius: '50%', pointerEvents: 'none',
          zIndex: 9999, boxShadow: '0 0 10px #00f0ff'
        }}
        animate={{ x: position.x - 4, y: position.y - 4 }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      />
      <motion.div 
        style={{
          position: 'fixed', top: 0, left: 0, borderRadius: '50%', pointerEvents: 'none',
          zIndex: 9998, border: isHovering ? 'none' : '1px solid rgba(0, 240, 255, 0.5)',
          backgroundColor: isHovering ? 'rgba(0, 240, 255, 0.1)' : 'transparent'
        }}
        animate={{
          x: position.x - (isHovering ? 30 : 20),
          y: position.y - (isHovering ? 30 : 20),
          width: isHovering ? 60 : 40,
          height: isHovering ? 60 : 40,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
      />
    </>
  );
};

// --------------------- NAVBAR COMPONENT ---------------------
const Navbar = ({ activeSection }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar glass-panel">
      <div className="logo cursor-pointer" onClick={() => scrollToSection('home')}>
        Mruganshi Nikhare
      </div>
      <ul className="nav-links">
        {navItems.map(item => (
          <li key={item.id}>
            <button 
              onClick={() => scrollToSection(item.id)}
              className={`nav-btn ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div layoutId="nav-indicator" className="nav-indicator" />
              )}
            </button>
          </li>
        ))}
      </ul>
      {/* Removed Login Portal button as requested */}
    </nav>
  );
};

// --------------------- HERO SECTION ---------------------
const HeroSection = () => {
  return (
    <section id="home" className="container hero-section">
      <motion.div 
        initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.8 }}
        className="hero-badge"
      >
        <Code size={16} /> CSE (Data Science) Undergraduate
      </motion.div>
      
      <motion.h1 
        initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.8 }}
        className="hero-title"
      >
        Hi, I'm <br/>
        <span className="gradient-text">Mruganshi Rajendra Nikhare</span>
      </motion.h1>

      <motion.p 
        initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.8 }}
        className="hero-subtitle"
      >
        A motivated computer science student combining Data Science, IoT solutions, and Web Development to create impactful automation and solve real-world problems.
      </motion.p>

      <motion.div initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.8 }}>
        <button onClick={() => document.getElementById('about').scrollIntoView({behavior: 'smooth'})} className="btn-primary">
          View My Work
        </button>
      </motion.div>
    </section>
  );
};

// --------------------- ABOUT SECTION ---------------------
const AboutSection = () => {
  const skills = [
    { icon: <Brain size={20}/>, title: "Data Science & ML", tags: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib", "SQL", "Machine Learning"] },
    { icon: <Code size={20}/>, title: "Programming", tags: ["C", "C++", "Python", "JavaScript"] },
    { icon: <Globe size={20}/>, title: "Web Development", tags: ["HTML5", "CSS3", "JavaScript", "React"] },
    { icon: <Cpu size={20}/>, title: "IoT & Hardware", tags: ["Arduino", "Sensors", "Actuators", "IoT Systems"] }
  ];

  const projects = [
    { icon: <Leaf size={24}/>, title: "Smart Agriculture System", desc: "Monitors environmental levels using IoT sensors and reports to a cloud monitoring system." },
    { icon: <Mic size={24}/>, title: "Voice-Controlled Home", desc: "Home automation system fully controllable using Alexa and WebSocket integrations." },
    { icon: <Car size={24}/>, title: "Smart Road Divider", desc: "An innovative project pushing for sustainable urban greenery integrated with IoT." },
    { icon: <Lightbulb size={24}/>, title: "Innovators & Investors Web", desc: "A web platform fostering collaboration between upcoming innovators and eager investors." },
    { icon: <FileText size={24}/>, title: "Virtual TC System", desc: "Built a digitalized Virtual Transfer Certificate generation platform to simplify processes." },
    { icon: <Gamepad2 size={24}/>, title: "Gamified Learning Platform", desc: "An interactive educational environment established to significantly reduce student dropout rates." }
  ];

  return (
    <section id="about" className="container about-section">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="section-title">Professional <span>Summary</span></motion.h2>
      
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="glass-panel summary-panel">
        <p className="summary-text">
          Motivated Computer Science and Engineering (Data Science) undergraduate with hands-on experience in web
          development and IoT-based solutions. Strong problem-solving skills, hackathon exposure, and a consistent
          record of academic and technical growth.
        </p>
      </motion.div>

      <div className="grid-2">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="glass-panel summary-panel" style={{marginBottom: 0}}>
          <h3 className="card-title"><GraduationCap /> Education</h3>
          <div className="timeline-item">
            <h4>B.Tech – CSE (Data Science)</h4>
            <p className="timeline-date">Suryodaya College of Engineering and Technology (2024 – 2028)</p>
            <p className="timeline-desc"><strong>CGPA:</strong> 9.01 (First Year)</p>
          </div>
        </motion.div>
        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ delay: 0.1 }} className="glass-panel summary-panel" style={{marginBottom: 0}}>
            <h3 className="card-title"><BriefcaseIcon /> Experience</h3>
            <div className="timeline-item">
              <h4>Technical Intern (Web & IoT)</h4>
              <p className="timeline-date">Academic / Project-Based</p>
              <ul className="bullet-list">
                <li>Assisted in development and testing of web & IoT applications.</li>
                <li>Worked with microcontrollers, sensors, and frontend stack.</li>
              </ul>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ delay: 0.2 }} className="glass-panel summary-panel" style={{marginBottom: 0}}>
            <h3 className="card-title"><Trophy /> Achievements</h3>
            <ul className="bullet-list">
              <li><strong>2nd Prize</strong> – Hack-On Hackathon (GCOE Nagpur)</li>
              <li><strong>2nd Prize</strong> – PPT Presentation (TechPro-25)</li>
            </ul>
          </motion.div>
        </div>
      </div>

      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="section-title pt-8">Technical <span>Skills</span></motion.h2>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="glass-panel skills-grid">
        {skills.map((skill, i) => (
          <div key={i} className="skill-category">
            <h4>{skill.icon} {skill.title}</h4>
            <div className="tags-container">
              {skill.tags.map((tag, j) => (
                <span key={j} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="section-title pt-8">Featured <span>Projects</span></motion.h2>
      <div className="projects-grid">
        {projects.map((project, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: i * 0.1 }}
            className="glass-panel project-card"
          >
            <div className="project-icon">{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// --------------------- CONTACT SECTION ---------------------
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const backendUrl = config.endpoints ? config.BACKEND_API_URL + config.endpoints.contact : 'http://localhost:5000/api/contact/submit';
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="container contact-section">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-title" style={{textAlign: 'center'}}>Get in <span>Touch</span></motion.h2>
      
      <div className="contact-grid">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-panel contact-panel">
          <h3 className="contact-title">Contact Information</h3>
          <p className="contact-desc">Located in Nagpur, Maharashtra, India. Let's discuss internships, projects, and innovative solutions!</p>
          
          <div className="contact-list">
            <a href="mailto:mruganshinikhare@gmail.com" className="contact-item">
              <div className="contact-icon-wrapper"><Mail size={20} /></div>
              <div className="contact-info">
                <div className="label">Email</div>
                <div className="value">mruganshinikhare@gmail.com</div>
              </div>
            </a>
            <div className="contact-item">
              <div className="contact-icon-wrapper"><Phone size={20} /></div>
              <div className="contact-info">
                <div className="label">Phone</div>
                <div className="value">+91 7058255391</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-wrapper"><MapPin size={20} /></div>
              <div className="contact-info">
                <div className="label">Address</div>
                <div className="value">Nagpur, Maharashtra, India</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-panel contact-panel">
          <h3 className="contact-title">Send a Message</h3>
          
          {status === 'success' && (
            <div style={{ padding: '1rem', background: 'rgba(0, 240, 255, 0.1)', border: '1px solid #00f0ff', borderRadius: '8px', marginBottom: '1rem', color: '#00f0ff' }}>
              Message sent successfully! I will get back to you soon.
            </div>
          )}
          {status === 'error' && (
            <div style={{ padding: '1rem', background: 'rgba(255, 0, 0, 0.1)', border: '1px solid #ff4444', borderRadius: '8px', marginBottom: '1rem', color: '#ff4444' }}>
              Failed to send message. Please ensure the backend is running and try again.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-input" placeholder="John Doe" required disabled={status === 'loading'} />
            </div>
            <div className="form-group">
              <label className="form-label">Your Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="john@example.com" required disabled={status === 'loading'} />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea rows={4} name="message" value={formData.message} onChange={handleChange} className="form-input" placeholder="How can I help you?" required disabled={status === 'loading'}></textarea>
            </div>
            <button type="submit" className="btn-primary btn-submit" disabled={status === 'loading'} style={{ opacity: status === 'loading' ? 0.7 : 1 }}>
              <Send size={18} /> {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

// --------------------- MAIN APP ---------------------
export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Set up intersection observer to highlight the correct nav link natively while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    const sections = document.querySelectorAll('section');
    sections.forEach(section => observer.observe(section));

    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  return (
    <div>
      <DynamicBackground />
      <CustomCursor />
      
      <Navbar activeSection={activeSection} />
      
      <main>
        {/* All sections are now laid out in a single continuous scroll */}
        <HeroSection />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  );
}
