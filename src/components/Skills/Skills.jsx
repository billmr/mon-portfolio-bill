// ============================
// Import des styles du composant Skills
// ============================
import "./Skills.css";

// ============================
// Composant Skills ("Compétences")
// ============================
// Affiche une grille de barres de progression représentant le niveau
// de maîtrise de chaque technologie. Tout est écrit "à plat" (pas de
// .map()), pour rester simple à lire et à modifier sans risque.
function Skills() {
  return (
    <section id="competences" className="skills-section">

      <p className="skills-eyebrow">MES COMPÉTENCES</p>

      {/* Grille de 3 colonnes, chacune avec 3 compétences */}
      <div className="skills-grid">

        {/* Colonne 1 */}
        <div className="skills-column">

          <div className="skill-item">
            <div className="skill-item-header">
              <span>HTML / CSS</span>
              <span>95%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "95%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span>JavaScript (ES6+)</span>
              <span>90%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "90%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span>TypeScript</span>
              <span>85%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "85%" }}></div>
            </div>
          </div>

        </div>

        {/* Colonne 2 */}
        <div className="skills-column">

          <div className="skill-item">
            <div className="skill-item-header">
              <span>React.js</span>
              <span>85%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span>Next.js</span>
              <span>80%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span>Tailwind CSS</span>
              <span>90%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "90%" }}></div>
            </div>
          </div>

        </div>

        {/* Colonne 3 */}
        <div className="skills-column">

          <div className="skill-item">
            <div className="skill-item-header">
              <span>Node.js</span>
              <span>80%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span>Git</span>
              <span>85%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span>MongoDB</span>
              <span>75%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "75%" }}></div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;