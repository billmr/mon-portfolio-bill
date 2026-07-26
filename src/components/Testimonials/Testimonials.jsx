// ============================
// Import des styles du composant Testimonials
// ============================
import "./Testimonials.css";

// ============================
// Import des icônes des réseaux sociaux (depuis react-icons)
// ============================
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram } from "react-icons/fi";

// ============================
// Composant Testimonials ("Témoignages" + bloc contact/réseaux)
// ============================
function Testimonials() {
  return (
    <section id="temoignages" className="testimonials-section">

      {/* Colonne de gauche : invitation à travailler ensemble */}
      <div className="testimonials-left">
        <span className="testimonials-badge">TRAVAILLONS ENSEMBLE</span>
        <h2 className="testimonials-title">Un projet en tête ?</h2>
        <p className="testimonials-text">
          Je suis toujours ouvert à discuter de nouveaux projets et
          opportunités. Créons quelque chose d'incroyable ensemble !
        </p>
        <a href="#contact" className="testimonials-btn">Me contacter →</a>
      </div>

      {/* Colonne du milieu : citation d'un client */}
      <div className="testimonial-card">
        <p className="testimonial-quote">
          « Bill est un développeur exceptionnel qui livre un travail de
          haute qualité dans les délais. Son sens du détail et ses
          compétences en résolution de problèmes sont remarquables. »
        </p>
        <div className="testimonial-author">
          <div className="testimonial-avatar"></div>
          <div>
            <p className="testimonial-name">Client satisfait</p>
            <p className="testimonial-role">Entrepreneur</p>
          </div>
        </div>
      </div>

      {/* Colonne de droite : réseaux sociaux */}
      <div className="testimonials-right">
        <p className="testimonials-follow-label">ME SUIVRE</p>
        <div className="testimonials-socials">
          <a href="#" className="social-icon"><FiGithub /></a>
          <a href="#" className="social-icon"><FiLinkedin /></a>
          <a href="#" className="social-icon"><FiTwitter /></a>
          <a href="#" className="social-icon"><FiInstagram /></a>
        </div>
      </div>

    </section>
  );
}

export default Testimonials;