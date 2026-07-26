// ============================
// Imports
// ============================
import { useState, useEffect } from "react";
import "./Navbar.css";

// ============================
// Composant Navbar
// ============================
function Navbar() {

  // Mémorise l'id de la section actuellement visible à l'écran
  const [activeSection, setActiveSection] = useState("accueil");

  // Ce bloc s'exécute une fois que le composant est affiché à l'écran,
  // et surveille en permanence quelle section est visible.
  useEffect(() => {
    const sectionIds = ["accueil", "a-propos", "competences", "projets", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="navbar">

      <div className="navbar__logo">
        BILL <span className="navbar__logo-tag">{"</>"}</span>
      </div>

      {/* Liens écrits un par un, sur une seule ligne chacun (pas de .map()) */}
      <ul className="navbar__links">
        <li><a href="#accueil" className={activeSection === "accueil" ? "navbar__link navbar__link--active" : "navbar__link"}>Accueil</a></li>
        <li><a href="#a-propos" className={activeSection === "a-propos" ? "navbar__link navbar__link--active" : "navbar__link"}>À propos</a></li>
        <li><a href="#competences" className={activeSection === "competences" ? "navbar__link navbar__link--active" : "navbar__link"}>Compétences</a></li>
        <li><a href="#projets" className={activeSection === "projets" ? "navbar__link navbar__link--active" : "navbar__link"}>Projets</a></li>
        <li><a href="#contact" className={activeSection === "contact" ? "navbar__link navbar__link--active" : "navbar__link"}>Contact</a></li>
      </ul>

      <a href="#contact" className="navbar__cta">
        Me contacter ↗
      </a>

    </nav>
  );
}

export default Navbar;