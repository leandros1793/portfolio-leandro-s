import React from 'react'
import './footer.css'
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'
import PixarCharacter from './PixarCharacter'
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
        {/* IMPORTANTE: target="_blank" para que no cierren tu web al ver tu insta */}
        <a href="https://www.facebook.com/leandro.s.cba?locale=es_LA" target="_blank" rel="noreferrer">
          <FaFacebook/>
        </a>
        <a href="https://www.instagram.com/leandro.s.cba/" target="_blank" rel="noreferrer">
          <FaInstagram/>
        </a>
        <a href="https://www.linkedin.com/in/leandro-santiago-dev/" target="_blank" rel="noreferrer">
          <FaLinkedin/>
        </a>
        <a href="https://github.com/leandros1793" target="_blank" rel="noreferrer">
          <FaGithub/>
        </a>
      </div>

      <div className='footer__copyright'>
        <small>&copy; {new Date().getFullYear()} Leandro Santiago. {t("Todos los derechos reservados.", "All rights reserved.")}</small>
      </div>

      {/* Personaje animado estilo Pixar caminando por el footer */}
      <PixarCharacter />
    </footer>
  )
}

export default Footer