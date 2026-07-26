// ============================
// Import des styles du composant About
// ============================
import "./About.css";

// ============================
// Import des icônes utilisées dans les 4 cartes chiffrées
// ============================
import { SiCalendly } from "react-icons/si";
import { FiCode, FiSmile, FiAward } from "react-icons/fi";

// ============================
// Composant About ("À propos")
// ============================
function About() {
  return (
    <section id="a-propos" className="about-section">

      {/* Colonne de gauche : texte de présentation */}
      <div className="about-left">
        <p className="about-eyebrow">À PROPOS DE MOI</p>
        <h2 className="about-title">
          Je suis passionné par la création de solutions digitales.
        </h2>
        <p className="about-text">
          Avec plus de 4 ans d'expérience en développement web, j'aide
          les entreprises et les particuliers à transformer leurs idées en
          solutions digitales propres, efficaces et centrées sur l'utilisateur.
        </p>
        <a href="#" className="about-btn">En savoir plus sur moi →</a>
      </div>

      {/* Colonne de droite : 4 cartes chiffrées, écrites une par une */}
      <div className="about-stats">

        <div className="about-stat-card">
          <span className="about-stat-icon"><FiCode /></span>
          <p className="about-stat-number">4+</p>
          <p className="about-stat-label">Années d'expérience</p>
        </div>

        <div className="about-stat-card">
          <span className="about-stat-icon"><SiCalendly /></span>
          <p className="about-stat-number">50+</p>
          <p className="about-stat-label">Projets réalisés</p>
        </div>

        <div className="about-stat-card">
          <span className="about-stat-icon"><FiSmile /></span>
          <p className="about-stat-number">30+</p>
          <p className="about-stat-label">Clients satisfaits</p>
        </div>

        <div className="about-stat-card">
          <span className="about-stat-icon"><FiAward /></span>
          <p className="about-stat-number">100%</p>
          <p className="about-stat-label">Satisfaction garantie</p>
        </div>

      </div>

    </section>
  );
}

export default About;