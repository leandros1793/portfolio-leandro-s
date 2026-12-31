import React, { useRef } from 'react';
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { BsLinkedin } from 'react-icons/bs';
import { RiWhatsappLine } from 'react-icons/ri';
import emailjs from 'emailjs-com';
import { useLang } from '../../i18n/LanguageContext';

const Contact = () => {
  const { t } = useLang();
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    // Asegúrate de tener estas variables en tu archivo .env
    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS configuration is missing.');
      alert(t('Error de configuración. Contacta por WhatsApp mientras lo soluciono.', 'Configuration error. Please reach me on WhatsApp while I fix it.'));
      return;
    }

    emailjs.sendForm(serviceId, templateId, form.current, publicKey)
      .then(() => {
        alert(t('¡Mensaje enviado! Te respondo a la brevedad.', 'Message sent! I will get back to you shortly.'));
        e.target.reset();
      })
      .catch((error) => {
        console.error('Error sending email:', error);
        alert(t('Hubo un error. Por favor, contáctame por WhatsApp.', 'Something went wrong. Please contact me on WhatsApp.'));
      });
  };

  return (
    <section id="contact">
      <h5>{t("¿Listo para escalar tu negocio?", "Ready to grow your business?")}</h5>
      <h2>{t("Hablemos de tu Proyecto", "Let's talk about your project")}</h2>

      <div className="container contact__container">
        {/* --- OPCIONES DE CONTACTO --- */}
        <div className="contact__options">
          <article className="contact__option">
            <MdOutlineEmail className="contact__option-icon" />
            <h4>Email</h4>
            <h5>leandro.s.cba@gmail.com</h5>
            <a href="mailto:leandro.s.cba@gmail.com" target="_blank" rel="noreferrer">
              {t("Enviar correo", "Send an email")}
            </a>
          </article>

          <article className="contact__option">
            <RiWhatsappLine className="contact__option-icon" />
            <h4>WhatsApp</h4>
            <h5>+54 351 229 5662</h5>
            <a href="https://wa.me/5493512295662" target="_blank" rel="noreferrer">
              {t("Enviar mensaje rápido", "Send a quick message")}
            </a>
          </article>

          <article className="contact__option">
            <BsLinkedin className="contact__option-icon" />
            <h4>LinkedIn</h4>
            <h5>leandro-santiago-dev</h5>
            <a href="https://www.linkedin.com/in/leandro-santiago-dev/" target="_blank" rel="noreferrer">
              {t("Ver perfil", "View profile")}
            </a>
          </article>
        </div>

        {/* --- FORMULARIO --- */}
        <form ref={form} onSubmit={sendEmail}>
          <input 
            type="text" 
            name='Nombre' 
            placeholder={t("Tu Nombre Completo o Empresa", "Your full name or company")} 
            required 
          />
          <input 
            type="email" 
            name="Email" 
            placeholder={t("Tu Correo Electrónico", "Your email")} 
            required 
          />
          <textarea 
            name="Mensaje" 
            rows="7" 
            placeholder={t("Cuéntame sobre tu proyecto (Web, E-commerce, Automatización...)", "Tell me about your project (website, e-commerce, automation...)")} 
            required
          ></textarea>
          <button type="submit" className="btn btn-primary">
            {t("Enviar mensaje", "Send message")}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;