import './App.css';

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">Aishwarya.</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>


      {/* Home Section */}
      <section id="home" className="home">
<div className="home-content">

    <h3>Hello, I'm</h3>
    <h1>Aishwarya</h1>

  </div>
  {/* Your Right Side - Screen Left */}
  <div className="home-right">

    <p>
      I am a MCA student interested in web development.
      I enjoy creating simple and responsive websites
      using HTML, CSS, JavaScript and React.
    </p>

    <a href="#contact" className="btn">
      Contact Me
    </a>

  </div>

  {/* Your Left Side - Screen Right */}
  

</section>

      <section id="about" className="about">

        <h2 className="heading">About Me</h2>

        <p>
          Hello! I am Aishwarya, currently pursuing MCA.
          I am interested in frontend and full stack development.

          I have knowledge of HTML, CSS, Python, C, C++ and SQL.

          I enjoy learning new technologies and building
          web development projects.
        </p>

      </section>
      //Skills Section
      <section id="skills" className="skills">

        <h2 className="heading">My Skills</h2>

        <div className="skill-container">

          <div className="skill-box">HTML</div>
          <div className="skill-box">CSS</div>
          <div className="skill-box">JavaScript</div>
          <div className="skill-box">Python</div>
          <div className="skill-box">C</div>
          <div className="skill-box">SQL</div>
          <div className="skill-box">GitHub</div>

        </div>

      </section>


      {/* Projects Section */}
      <section id="projects" className="projects">

        <h2 className="heading">My Projects</h2>

        <div className="project-container">

          <div className="project-box">

            <h3>E-Commerce Website</h3>

            <p>
              A responsive E-Commerce website with
              product listings and shopping features.
            </p>

            <p><strong>Technologies:</strong> HTML, CSS, JavaScript, Bootstrap</p>

            <a
              href="https://ecommerce-frontend-phi-rust.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>

          </div>
          <div className="project-box">
            <h3>Personal Portfolio</h3>
            <p>
              A personal portfolio website to showcase
              my skills, projects and achievements.
            </p>
            <p><strong>Technologies:</strong> ReactJS, CSS, JavaScript</p>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="contact">

        <h2 className="heading">Contact Me</h2>

        <p>Email: aishwaryapoojary2004@gmail.com</p>

        <p>
          GitHub:
          <a href="https://github.com/Aishwarya554"
             target="_blank"
             rel="noreferrer">
            Aishwarya554
          </a>
        </p>

        <a
          href="mailto:aishwaryapoojary2004@gmail.com"
          className="btn"
        >
          Send Email
        </a>

      </section>


      {/* Footer */}
      <footer>
        <p>© 2026 Aishwarya. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;