// ============================
// Import des styles du composant Projects
// ============================
import "./Projects.css";

// ============================
// Composant Projects ("Projets")
// ============================
// Affiche 3 cartes de projets, écrites une par une (pas de .map()).
// Chaque carte a un numéro, une image placeholder colorée, un titre,
// une description et un lien "Voir le projet".
function Projects() {
  return (
    <section id="projets" className="projects-section">

      <p className="projects-eyebrow">MES RÉALISATIONS</p>
      <h2 className="projects-title">Quelques-uns de mes projets récents</h2>

      <div className="projects-grid">

        {/* Carte 1 */}
        <div className="project-card">
          <div className="project-image project-image--purple">
            <span className="project-number">01</span>
          </div>
          <h3 className="project-name">Plateforme E-commerce</h3>
          <p className="project-description">
            Solution e-commerce complète avec une interface moderne
          </p>
          <a href="#" className="project-link">Voir le projet →</a>
        </div>

        {/* Carte 2 */}
        <div className="project-card">
          <div className="project-image project-image--light">
            <span className="project-number">02</span>
          </div>
          <h3 className="project-name">Application de gestion de tâches</h3>
          <p className="project-description">
            Application collaborative pour la gestion de tâches et de projets
          </p>
          <a href="#" className="project-link">Voir le projet →</a>
        </div>

        {/* Carte 3 */}
        <div className="project-card">
          <div className="project-image project-image--dark">
            <span className="project-number">03</span>
          </div>
          <h3 className="project-name">Tableau de bord crypto</h3>
          <p className="project-description">
            Tableau de bord en temps réel pour le suivi des cryptomonnaies
          </p>
          <a href="#" className="project-link">Voir le projet →</a>
        </div>

      </div>

    </section>
  );
}

export default Projects;