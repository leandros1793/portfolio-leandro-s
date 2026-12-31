import React from 'react';
import './header.css';
import CTA from './CTA';
import HeaderSocials from './HeaderSocials';
import { useLang } from '../../i18n/LanguageContext';

const Header = () => {
  const { t } = useLang();
  return (
    <header id="home">
      <div className="container header__container">
        <h5 className="welcome-tag">{t("Hola, soy", "Hi, I'm")}</h5>
        <h1 className="main-name">Leandro Santiago</h1>
        <h2 className="role-typing">
          <span>Full Stack Developer</span>
          <span className="role-sep">·</span>
          <span>Shopify & Web Apps</span>
        </h2>
        <p className="header__tagline">
          {t(
            "Construyo tiendas online y aplicaciones web a medida que venden: Shopify, WooCommerce, React, Next.js y automatizaciones con IA y WhatsApp. Trabajo en remoto con clientes de Latinoamérica, Europa y Estados Unidos.",
            "I build online stores and custom web apps that sell: Shopify, WooCommerce, React, Next.js, plus AI and WhatsApp automations. I work remotely with clients across Latin America, Europe and the United States."
          )}
        </p>
        <CTA />
        <HeaderSocials />
        <a href="#contact" className="scroll__down">
          {t("Bajar", "Scroll Down")}
        </a>
      </div>
    </header>
  );
};

export default Header;
