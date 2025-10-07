import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
function App() {
  return (
    <>
      {/* Barre de navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#accueil">
            Mon Portfolio
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#accueil">Accueil</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#competences">Compétences</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projets">Projets</a>
              </li>              
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Accueil */}
      <section id="accueil" className="py-5 bg-light text-center">
        <div className="container">
          <h1 className="fw-bold">Salut, je suis Youssef Belhairi 👋</h1>
          <p className="lead mt-3">
            Développeur web passionné par la création d’applications modernes et intuitives.
          </p>
          <a href="#contact" className="btn btn-primary mt-3">Me Contacter</a>
        </div>
      </section>

      {/* Compétences */}
      <section id="competences" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4 fw-bold">Mes Compétences</h2>
          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm p-3">
                <h5>HTML / CSS</h5>
                <p>Structure et mise en page de sites web.</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm p-3">
                <h5>JavaScript / React</h5>
                <p>Création d’interfaces dynamiques et réactives.</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm p-3">
                <h5>Bootstrap</h5>
                <p>Conception rapide et responsive.</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm p-3">
                <h5>Git / GitHub</h5>
                <p>Gestion de version et hébergement de projets.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className="py-5 ">
        <div className="container">
          <h2 className="text-center mb-4 fw-bold">Mes Projets</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <a
                href="https://github.com/tonprofil/projet1"  
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                <div className="card shadow-sm h-100">
                  
                  <div className="card-body">
                    <h5 className="card-title">Projet 1</h5>
                    <p className="card-text">Site e-commerce réalisé avec React et Bootstrap.</p>
                  </div>
                </div>
              </a>
            </div>


            <div className="col-md-4 mb-4">
              <a
                href="https://github.com/tonprofil/projet2"  
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                <div className="card shadow-sm h-100">
                  
                  <div className="card-body">
                    <h5 className="card-title">Projet 2</h5>
                    <p className="card-text">Application CRUD avec JavaScript , HTML , CSS .</p>
                  </div>
                </div>
              </a>
            </div>


            <div className="col-md-4 mb-4">
              <a
                href="https://youssef7444.github.io/Hello-word/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                <div className="card shadow-sm h-100">
                  
                  <div className="card-body">
                    <h5 className="card-title">Projet 3</h5>
                    <p className="card-text">Site Hello-World réalisé avec HTML5 , CSS3 et Bootstrap.</p>
                  </div>
                </div>
              </a>
            </div>

          </div>
        </div>
      </section>

      

      {/* Contact */}
<section id="contact" className="py-5 bg-dark text-light text-center">
  <div className="container">
    <h2 className="fw-bold mb-4">Contact</h2>

    <div className="d-flex justify-content-center gap-4">
      {/* Gmail */}
<a
  href="https://mail.google.com/mail/?view=cm&to=youssefbelhairi@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="text-light fs-3"
>
  <i className="bi bi-envelope-fill"></i>
</a>


      {/* GitHub */}
      <a href="https://github.com/Youssef7444" target="_blank" rel="noopener noreferrer" className="text-light fs-3">
        <i className="bi bi-github"></i>
      </a>

      {/* LinkedIn */}
      <a href="https://www.linkedin.com/in/youssef-belhairi-4530a3351?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-light fs-3">
        <i className="bi bi-linkedin"></i>
      </a>
    </div>

    <p className="mt-4 mb-0 text-secondary">
      © 2025 Mon Portfolio - Tous droits réservés.
    </p>
  </div>
</section>


    </>
  );
}

export default App;
