// ============================
// Import de React (useState pour gérer les champs du formulaire)
// ============================
import { useState } from "react";

// Import des styles du composant Contact
import "./Contact.css";

// ============================
// Composant Contact
// ============================
// Affiche un vrai formulaire de contact (nom, email, message).
// Pour l'instant, il n'envoie nulle part (pas de backend/API connecté) :
// à la soumission, on affiche juste un message de confirmation à l'écran.
function Contact() {

  // "état" du formulaire : un objet qui garde en mémoire ce que l'utilisateur tape
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    message: "",
  });

  // "état" qui indique si le formulaire vient d'être envoyé (pour afficher un message de succès)
  const [envoye, setEnvoye] = useState(false);

  // Fonction appelée à chaque fois qu'on tape dans un champ du formulaire.
  // Elle met à jour uniquement le champ concerné, sans toucher aux autres.
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,   // on garde les autres champs tels quels
      [name]: value,  // on met à jour uniquement celui qui a changé
    }));
  }

  // Fonction appelée quand on clique sur "Envoyer"
  function handleSubmit(event) {
    event.preventDefault();  // empêche le rechargement de la page (comportement par défaut d'un formulaire)

    // Ici, plus tard, on pourra envoyer formData vers un vrai service d'email
    // (ex: EmailJS, Formspree, ou une API personnelle). Pour l'instant, on
    // se contente d'afficher un message de confirmation.
    console.log("Formulaire envoyé :", formData);
    setEnvoye(true);

    // On réinitialise les champs après l'envoi
    setFormData({ nom: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="contact-section">

      <p className="contact-eyebrow">CONTACT</p>
      <h2 className="contact-title">Envoyez-moi un message</h2>
      <p className="contact-text">
        Une question, un projet, une opportunité ? Remplissez le formulaire
        ci-dessous, je vous répondrai rapidement.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>

        <div className="contact-field">
          <label htmlFor="nom" className="contact-label">Nom</label>
          <input
            type="text"
            id="nom"
            name="nom"
            className="contact-input"
            placeholder="Votre nom"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="email" className="contact-label">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="contact-input"
            placeholder="votre@email.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="message" className="contact-label">Message</label>
          <textarea
            id="message"
            name="message"
            className="contact-textarea"
            placeholder="Votre message..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit" className="contact-submit">
          Envoyer le message →
        </button>

        {/* Message affiché uniquement après l'envoi (envoye === true) */}
        {envoye && (
          <p className="contact-success">
            ✓ Merci ! Votre message a bien été pris en compte.
          </p>
        )}

      </form>

    </section>
  );
}

export default Contact;