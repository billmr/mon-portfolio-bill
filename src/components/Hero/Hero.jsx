// Import de la photo de profil (fichier local dans src/assets/images/)
import profileImg from "../../assets/images/profile.jpg";

// ============================
// Import des styles du composant Hero
// ============================
import "./Hero.css";

// ============================
// Import des icônes de technologies (depuis react-icons)
// ============================
// "Si" = icônes de la famille "Simple Icons" (logos de marques/technos)
import { SiHtml5, SiJavascript, SiReact, SiNodedotjs, SiGit } from "react-icons/si";
import { TbBrandCss3 } from "react-icons/tb";

// ============================
// Composant Hero
// ============================
function Hero() {
  return (
    <section id="accueil" className="hero-section">

      <div className="hero-left">

        <span className="hero-badge">DÉVELOPPEUR WEB</span>

        <h1 className="hero-title">
          Bonjour, je suis <span className="hero-highlight">Bill</span>
        </h1>

        <p className="hero-subtitle">
          Je crée des expériences web{" "}
          <span className="hero-highlight">rapides</span>,{" "}
          <span className="hero-highlight">accessibles</span> et{" "}
          <span className="hero-highlight">élégantes</span>.
        </p>

        <p className="hero-description">
          Développeur web passionné, je conçois des applications web modernes
          et performantes avec un code propre et une attention particulière
          à l'expérience utilisateur.
        </p>

        <div className="hero-buttons">
          <a href="#projets" className="hero-btn hero-btn--primary">
            Voir mes projets →
          </a>
          <a href="#" className="hero-btn hero-btn--secondary">
            Télécharger mon CV ↓
          </a>
        </div>

        {/* Liste des technologies : chaque icône a sa propre couleur de marque,
            passée directement en style pour rester simple (pas de .map()) */}
        <p className="hero-tech-label">TECHNOLOGIES QUE J'UTILISE</p>
        <div className="hero-tech-list">
          <span className="hero-tech-icon"><SiHtml5 color="#E34F26" /></span>
          <span className="hero-tech-icon"><TbBrandCss3 color="#1572B6" /></span>
          <span className="hero-tech-icon"><SiJavascript color="#F7DF1E" /></span>
          <span className="hero-tech-icon"><SiReact color="#61DAFB" /></span>
          <span className="hero-tech-icon"><SiNodedotjs color="#339933" /></span>
          <span className="hero-tech-icon"><SiGit color="#F05032" /></span>
        </div>
      </div>

      <div className="hero-right">

        <img
          src={profileImg}
          alt="Photo de Bill, développeur web"
          className="hero-photo"
        />

        <div className="hero-code-card">
          <p className="hero-code-line">const developpeur = {"{"}</p>
          <p className="hero-code-line">&nbsp;&nbsp;nom: 'Bill',</p>
          <p className="hero-code-line">&nbsp;&nbsp;skills: ['React', 'Node.js'],</p>
          <p className="hero-code-line">&nbsp;&nbsp;passion: 'Créer des solutions utiles',</p>
          <p className="hero-code-line">{"}"};</p>
        </div>
      </div>

    </section>
  );
}

export default Hero;