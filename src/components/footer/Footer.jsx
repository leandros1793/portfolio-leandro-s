import React from 'react'
import './footer.css'
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'
import { useLang } from '../../i18n/LanguageContext';

const Footer = () => {
  const { t } = useLang();
  return (
    <footer>
      {/* CORREGIDO: href="#home" en lugar de "#" para evitar error de Vercel */}
      <a href="#home" className='footer__logo'>
        Leandro Santiago
        <span style={{ display: 'block', fontSize: '0.9rem', marginTop: '0.5rem', opacity: '0.8', fontWeight: 'normal' }}>
          {t("Full Stack Developer · Shopify & Web Apps", "Full Stack Developer · Shopify & Web Apps")}
        </span>
      </a>

      <ul className='permalinks'>
        <li><a href="#home">{t("Inicio", "Home")}</a></li>
        <li><a href="#about">{t("Sobre Mí", "About")}</a></li>
        <li><a href="#experience">Stack</a></li>
        <li><a href="#portfolio">{t("Proyectos", "Projects")}</a></li>
        <li><a href="#contact">{t("Contacto", "Contact")}</a></li>
      </ul>

      <div className='footer__socials'>
        <a href="https://www.instagram.com/leandro.s.cba/" aria-label="Instagram" target="_blank" rel="noreferrer">
          <FaInstagram/>
        </a>
        <a href="https://www.linkedin.com/in/leandro-santiago-dev/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
          <FaLinkedin/>
        </a>
        <a href="https://github.com/leandros1793" aria-label="GitHub" target="_blank" rel="noreferrer">
          <FaGithub/>
        </a>
      </div>

      <div className='footer__copyright'>
        <small>&copy; {new Date().getFullYear()} Leandro Santiago. {t("Todos los derechos reservados.", "All rights reserved.")}</small>
      </div>
    </footer>
  )
}

export default Footer