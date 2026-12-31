import React, { useState } from "react";
import "./portfolio.css";
import { Link } from "react-router-dom";

import IMG1 from "../../assets/fumarmata.webp";     // Captura de fumarmata.shop
import IMG2 from "../../assets/acadevor.webp";      // Captura de acadevor.com
import IMG3 from "../../assets/impulsa.webp";       // Captura de impulsa-5-estrellas
import IMG4 from "../../assets/hoyoenuno.webp";     // Captura de hoyoenuno.golf
import IMG5 from "../../assets/xclusive.webp";      // Captura de xclusivetravelworld.com
import IMG6 from "../../assets/almaobrador.webp";   // Captura de almaobrador.art
import IMG7 from "../../assets/dataextract.webp";
import IMG8 from "../../assets/dataview.webp";
import IMG9 from "../../assets/dental.webp";
import IMG10 from "../../assets/flowbar.webp";
import IMG11 from "../../assets/mantenipro.webp";
import IMG12 from "../../assets/aileadbot.webp";
import IMG13 from "../../assets/pawpetshop.webp";
import IMG14 from "../../assets/wyra.webp";
import IMG15 from "../../assets/rematesuruguay.webp";
import IMG16 from "../../assets/egamingstore.webp";
import { useLang } from '../../i18n/LanguageContext';

const data = [
  // --- PROYECTOS PRINCIPALES ---
  {
    id: 15,
    image: IMG15,
    titulo: "Remates del Uruguay",
    subtitulo: "Plataforma de subastas en vivo: pujas en tiempo real, panel del rematador y transmisión por YouTube/Facebook",
    subtitulo_en: "Live auction platform: real-time bidding, auctioneer dashboard and YouTube/Facebook streaming",
    tecnologias: "React / Node.js / Socket.io / Supabase / Streaming",
    category: "backend",
    demo: "https://remates.rematesdeluruguay.com.uy/",
    caseStudy: "/casos/remates-del-uruguay",
  },
  {
    id: 4,
    image: IMG4,
    titulo: "Hoyo en Uno Golf",
    subtitulo: "De web de academia a SaaS multi-tenant con suscripciones",
    subtitulo_en: "From a golf academy website to a multi-tenant SaaS with subscriptions",
    tecnologias: "Supabase / RLS / Mercado Pago / Web App",
    category: "backend",
    demo: "https://hoyoenuno.golf/",
  },
  {
    id: 14,
    image: IMG14,
    titulo: "WYRA · Tees Cashflow",
    subtitulo: "Tienda Shopify de ropa con producción bajo demanda (Printful)",
    subtitulo_en: "Shopify apparel store with print-on-demand (Printful)",
    tecnologias: "Shopify / Liquid / Printful",
    category: "ecommerce",
    demo: "https://tees.cashflowmethodology.com/",
  },
  {
    id: 13,
    image: IMG13,
    titulo: "Paw Pet Shop",
    subtitulo: "Migración de WooCommerce a Shopify para una tienda de mascotas",
    subtitulo_en: "WooCommerce to Shopify migration for a pet store",
    tecnologias: "Shopify / WooCommerce / Migración",
    category: "ecommerce",
    demo: "https://pawpetshopcol.myshopify.com/",
  },
  {
    id: 16,
    image: IMG16,
    titulo: "E Gaming Store",
    subtitulo: "Tienda de recargas de juegos con panel admin, login con Google y sistema de puntos y recompensas",
    subtitulo_en: "Game top-up store with admin panel, Google login and a points & rewards system",
    tecnologias: "Next.js / Supabase / Vercel",
    category: "backend",
  },
  {
    id: 6,
    image: IMG6,
    titulo: "Alma Obrador",
    subtitulo: "Web para pastelería en España: diseño y desarrollo completo",
    subtitulo_en: "Website for a pastry shop in Spain: full design and development",
    tecnologias: "React / Diseño UI",
    category: "ecommerce",
    demo: "https://almaobrador.art/",
  },
  {
    id: 1,
    image: IMG1,
    titulo: "FumarMata.shop",
    subtitulo: "E-commerce propio de punta a punta: tienda, producto y ventas",
    subtitulo_en: "My own e-commerce, end to end: store, product and sales",
    tecnologias: "Shopify / Liquid / Estrategia de Ventas",
    category: "ecommerce",
    demo: "https://www.fumarmata.shop/",
  },
  {
    id: 12,
    image: IMG12,
    titulo: "AI LeadBot & CRM",
    subtitulo: "Demo: bot conversacional con IA que califica leads y los envía al CRM",
    subtitulo_en: "Demo: AI chatbot that qualifies leads and sends them to a CRM",
    tecnologias: "JavaScript / IA / Webhooks",
    category: "interactive",
    demo: "https://portfolio-leandro-s.vercel.app/ai-leadbot-crm",
  },
  {
    id: 3,
    image: IMG3,
    titulo: "Impulsa 5 Estrellas",
    subtitulo: "Sistema de automatización & SaaS",
    subtitulo_en: "Automation system & SaaS",
    tecnologias: "React / Next.js / Automatización",
    category: "backend",
    demo: "https://impulsa-5-estrellas.vercel.app/",
  },
  {
    id: 2,
    image: IMG2,
    titulo: "Acadevor",
    subtitulo: "Diagnóstico y solución de errores en el sitio y el servidor",
    subtitulo_en: "Troubleshooting and fixing site and server errors",
    tecnologias: "Linux / MySQL / WordPress",
    category: "backend",
    demo: "https://acadevor.com/",
  },
  {
    id: 5,
    image: IMG5,
    titulo: "Xclusive Travel World",
    subtitulo: "Sitio web corporativo de turismo",
    subtitulo_en: "Corporate travel website",
    tecnologias: "Diseño Web / SEO",
    category: "ecommerce",
    demo: "https://www.xclusivetravelworld.com/",
  },

  // --- DEMOS INTERACTIVAS ---
  {
    id: 7,
    image: IMG7,
    titulo: "DataExtract",
    subtitulo: "Demo: scraping automatizado de Google Maps + Instagram",
    subtitulo_en: "Demo: automated Google Maps + Instagram scraping",
    tecnologias: "JavaScript / Web Scraping / Automatización",
    category: "interactive",
    demo: "https://portfolio-leandro-s.vercel.app/dataextract-demo",
  },
  {
    id: 8,
    image: IMG8,
    titulo: "DataView Dashboard",
    subtitulo: "Demo: de Excel a dashboard interactivo en segundos",
    subtitulo_en: "Demo: from Excel to an interactive dashboard in seconds",
    tecnologias: "JavaScript / Chart.js / Excel",
    category: "interactive",
    demo: "https://portfolio-leandro-s.vercel.app/dataview-excel-dashboard",
  },
  {
    id: 10,
    image: IMG10,
    titulo: "Flow Bar",
    subtitulo: "Demo: pedidos digitales para bares",
    subtitulo_en: "Demo: digital ordering for bars",
    tecnologias: "JavaScript / UX / Tiempo Real",
    category: "interactive",
    demo: "https://portfolio-leandro-s.vercel.app/flowbar-demo",
  },
  {
    id: 11,
    image: IMG11,
    titulo: "ManteniPro",
    subtitulo: "Demo: gestión de mantenimiento",
    subtitulo_en: "Demo: maintenance management",
    tecnologias: "JavaScript / Dashboard",
    category: "interactive",
    demo: "https://portfolio-leandro-s.vercel.app/mantenipro-demo",
  },
  {
    id: 9,
    image: IMG9,
    titulo: "Sonríe Dental",
    subtitulo: "Demo: landing page para clínica dental",
    subtitulo_en: "Demo: landing page for a dental clinic",
    tecnologias: "HTML / CSS / Diseño UI",
    category: "interactive",
    demo: "https://portfolio-leandro-s.vercel.app/dental-landing-demo",
  },
];


const Portfolio = () => {
  const { t } = useLang();
  const [filter, setFilter] = useState("all");

  const filteredData = filter === "all" 
    ? data 
    : data.filter(item => item.category === filter);

  return (
    <section id="portfolio">
      <h5>{t("Portafolio Real", "Portfolio")}</h5>
      <h2>{t("Proyectos para Clientes", "Client Projects")}</h2>

      {/* Selector de Categorías (Filtros) */}
      <div className="portfolio__filters">
        <button 
          onClick={() => setFilter("all")} 
          className={`portfolio__filter-btn ${filter === "all" ? "active" : ""}`}
        >
          {t("Todos", "All")}
        </button>
        <button 
          onClick={() => setFilter("ecommerce")} 
          className={`portfolio__filter-btn ${filter === "ecommerce" ? "active" : ""}`}
        >
          E-commerce & Shopify
        </button>
        <button 
          onClick={() => setFilter("backend")} 
          className={`portfolio__filter-btn ${filter === "backend" ? "active" : ""}`}
        >
          {t("Sistemas & Web Apps", "Systems & Web Apps")}
        </button>
        <button 
          onClick={() => setFilter("interactive")} 
          className={`portfolio__filter-btn ${filter === "interactive" ? "active" : ""}`}
        >
          {t("Demos Interactivas", "Interactive Demos")}
        </button>
      </div>

      <div className="container portfolio__container">
        {filteredData.map(({ id, image, titulo, subtitulo, subtitulo_en, tecnologias, github, demo, category, caseStudy }) => {
          return (
            <article key={id} className="portfolio__item">
              <div className="portfolio__item-image">
                <img 
                  src={image} 
                  alt={titulo} 
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3>{titulo}</h3>
              <h5 style={{marginBottom: '0.8rem', opacity: '0.9', fontSize: '0.95rem', fontWeight: '500'}}>
                {t(subtitulo, subtitulo_en || subtitulo)}
              </h5>
              
              {/* Badges de Tecnologías */}
              <div className="portfolio__item-techs">
                {tecnologias.split(' / ').map((tech, idx) => (
                  <span key={idx} className="portfolio__item-tech">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="portfolio__item-cta">
                {caseStudy && (
                  <Link to={caseStudy} className="btn">
                    {t("Ver caso", "Case study")}
                  </Link>
                )}
                {github && (
                  <a href={github} className="btn" target="_blank" rel="noreferrer">
                    Github
                  </a>
                )}
                {demo ? (
                  <a href={demo} className="btn btn-primary" target="_blank" rel="noreferrer">
                    {category === "interactive" ? t("Ver demo", "View demo") : t("Visitar web", "Visit website")}
                  </a>
                ) : (
                  <span className="btn" style={{ opacity: 0.7, cursor: "default" }}>{t("Proyecto privado", "Private project")}</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Portfolio;