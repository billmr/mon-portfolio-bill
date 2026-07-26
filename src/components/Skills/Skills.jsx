// ============================
// Import des styles du composant Skills
// ============================
import "./Skills.css";

// ============================
// Import des icônes de technologies (déjà installé avec react-icons)
// ============================
import { SiJavascript, SiReact, SiNodedotjs, SiNextdotjs, SiGit, SiTypescript, SiTailwindcss, SiMongodb } from "react-icons/si";
import { TbBrandCss3, TbBrandHtml5 } from "react-icons/tb";

// ============================
// Composant Skills ("Compétences")
// ============================
function Skills() {
  return (
    <section id="competences" className="skills-section">

      <p className="skills-eyebrow">MES COMPÉTENCES</p>

      <div className="skills-grid">

        {/* Colonne 1 */}
        <div className="skills-column">

          <div className="skill-item">
            <div className="skill-item-header">
              <span className="skill-item-name">
                <TbBrandHtml5 className="skill-icon" color="#E34F26" />
                HTML / CSS
              </span>
              <span>95%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "95%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span className="skill-item-name">
                <SiJavascript className="skill-icon" color="#F7DF1E" />
                JavaScript (ES6+)
              </span>
              <span>90%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "90%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span className="skill-item-name">
                <SiTypescript className="skill-icon" color="#3178C6" />
                TypeScript
              </span>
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
              <span className="skill-item-name">
                <SiReact className="skill-icon" color="#61DAFB" />
                React.js
              </span>
              <span>85%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span className="skill-item-name">
                <SiNextdotjs className="skill-icon" color="#ffffff" />
                Next.js
              </span>
              <span>80%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span className="skill-item-name">
                <SiTailwindcss className="skill-icon" color="#38BDF8" />
                Tailwind CSS
              </span>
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
              <span className="skill-item-name">
                <SiNodedotjs className="skill-icon" color="#339933" />
                Node.js
              </span>
              <span>80%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span className="skill-item-name">
                <SiGit className="skill-icon" color="#F05032" />
                Git
              </span>
              <span>85%</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill-item">
            <div className="skill-item-header">
              <span className="skill-item-name">
                <SiMongodb className="skill-icon" color="#47A248" />
                MongoDB
              </span>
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