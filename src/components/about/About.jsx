import React from "react";
import "./about.css";
import Yo from "../../assets/Yo.jpg";
import { BiAward, BiSupport, BiCodeBlock } from "react-icons/bi";
import { useLang } from '../../i18n/LanguageContext';

const About = () => {
  const { t } = useLang();
  return (
    <section id="about">
      <h5>{t("Conoce mi perfil", "Get to know me")}</h5>
      <h2>{t("Sobre Mí", "About Me")}</h2>

      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img 
              src={Yo} 
              alt="Leandro Santiago - Técnico en Desarrollo Web" 
              className="rounded-full"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <BiAward className="about__icon" />
              <h5>{t("Experiencia", "Experience")}</h5>
              <small>{t("Freelance desde 2024 · Workana & Upwork", "Freelancing since 2024 · Workana & Upwork")}</small>
            </article>

            <article className="about__card">
              <BiCodeBlock className="about__icon" />
              <h5>{t("Stack Técnico", "Tech Stack")}</h5>
                            <small>Shopify / React / Next.js / Node.js</small>
            </article>

            <article className="about__card">
              <BiSupport className="about__icon" />
              <h5>{t("Soluciones", "Solutions")}</h5>
              <small>{t("E-commerce, Web Apps & Automatización", "E-commerce, Web Apps & Automation")}</small>
            </article>
          </div>

          <p>
            {t(<>Llevo más de 15 años trabajando en ventas en retail, y desde 2024 desarrollo como freelance
            para clientes de distintos países. Esa doble experiencia es mi diferencial: sé cómo compra
            un cliente, y diseño cada tienda y cada sistema para que <strong>venda y sea fácil de usar</strong>.</>,
            <>I've spent 15+ years working in retail sales, and since 2024 I've been developing as a freelancer
            for clients in several countries. That mix is what sets me apart: I know how customers buy, so I build
            every store and system to <strong>sell and be easy to use</strong>.</>)}
          </p>
          <p>
            {t(<>Soy <strong>Técnico en Desarrollo Web y Aplicaciones Digitales</strong> (ISPC). Hoy trabajo con
            <strong> Shopify, WooCommerce, React, Next.js, Node.js y Supabase</strong>, integro pasarelas de pago
            como Mercado Pago y automatizo procesos con <strong>n8n, WhatsApp Business API e IA</strong>.
            Mi proyecto más reciente es una plataforma de subastas en vivo con pujas en tiempo real y transmisión por streaming.</>,
            <>I hold a technical degree in <strong>Web & Digital Application Development</strong> (ISPC). I work with
            <strong> Shopify, WooCommerce, React, Next.js, Node.js and Supabase</strong>, integrate payment gateways
            like Mercado Pago, and automate processes with <strong>n8n, the WhatsApp Business API and AI</strong>.
            My latest project is a live auction platform with real-time bidding and live streaming.</>)}
          </p>

          <a href="#contact" className="btn btn-primary">
            {t("Hablemos de tu Proyecto", "Let's talk about your project")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;