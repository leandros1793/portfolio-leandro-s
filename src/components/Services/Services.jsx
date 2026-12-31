import React from "react";
import "./services.css";
import { FiCheck } from "react-icons/fi";
import { useLang } from '../../i18n/LanguageContext';


const Services = () => {
  const { t } = useLang();
  return (
    <section id="services">
      <h5>{t("¿Qué soluciones ofrezco?", "What I offer")}</h5>
      <h2>{t("Mis Servicios", "My Services")}</h2>

      <div className="container services__container">
        
        {/* --- SERVICIO 1: DESARROLLO A MEDIDA --- */}
        <article className="service">
          <div className="service__head">
            <h3>{t("Desarrollo Web & Apps", "Web & App Development")}</h3>
          </div>
          <ul className="service__list">
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Aplicaciones web a medida con <strong>React y Next.js</strong>: paneles de administración, reservas, tiendas y sistemas en tiempo real.</>, <>Custom web apps with <strong>React and Next.js</strong>: admin dashboards, booking systems, stores and real-time apps.</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Backend con <strong>Node.js y Supabase</strong> (auth, base de datos y storage), APIs REST y WebSockets.</>, <>Backend with <strong>Node.js and Supabase</strong> (auth, database and storage), REST APIs and WebSockets.</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t("Diseño de interfaces (UI/UX) modernas, responsivas y centradas en la conversión.", "Modern, responsive UI/UX designed for conversion.")}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Integración de pagos (<strong>Mercado Pago</strong>, Stripe, Wompi) y servicios externos.</>, <>Payment integrations (<strong>Mercado Pago</strong>, Stripe, Wompi) and third-party services.</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t("Mantenimiento mensual y mejoras continuas de sistemas en producción.", "Monthly maintenance and ongoing improvements for production systems.")}</p>
            </li>
          </ul>
        </article>

        {/* --- SERVICIO 2: E-COMMERCE (Tu especialidad) --- */}
        <article className="service">
          <div className="service__head">
            <h3>E-commerce</h3>
          </div>
          <ul className="service__list">
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Creación de tiendas <strong>Shopify</strong> de alto rendimiento (configuración, apps y diseño).</>, <>High-performance <strong>Shopify</strong> stores (setup, apps and design).</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Desarrollo y personalización de temas con <strong>Liquid</strong> y CSS avanzado.</>, <>Custom theme development with <strong>Liquid</strong> and advanced CSS.</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Implementación de tiendas en <strong>WordPress + WooCommerce</strong>.</>, <><strong>WordPress + WooCommerce</strong> store builds.</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t("Configuración de pasarelas de pago, envíos y automatización de correos.", "Payment gateways, shipping setup and email automation.")}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t("Migraciones entre plataformas (por ejemplo, de WooCommerce a Shopify).", "Platform migrations (for example, WooCommerce to Shopify).")}</p>
            </li>
          </ul>
        </article>

        {/* --- SERVICIO 3: INFRAESTRUCTURA (El bombero) --- */}
        <article className="service">
          <div className="service__head">
            <h3>{t("Automatización & Soporte", "Automation & Support")}</h3>
          </div>
          <ul className="service__list">
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Automatizaciones con <strong>n8n</strong> y bots de <strong>WhatsApp Business API</strong> con IA.</>, <>Automations with <strong>n8n</strong> and AI-powered <strong>WhatsApp Business API</strong> bots.</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t(<>Diagnóstico y reparación de errores en servidores <strong>VPS (Linux)</strong> y bases de datos MySQL.</>, <>Troubleshooting and fixing <strong>Linux VPS</strong> servers and MySQL databases.</>)}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t("Mejora de velocidad de carga (Core Web Vitals) y rendimiento del servidor.", "Page speed (Core Web Vitals) and server performance improvements.")}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t("Migración de sitios web y configuración de entornos de producción.", "Website migrations and production environment setup.")}</p>
            </li>
            <li>
              <FiCheck className="service__list-icon" />
              <p>{t("Resolución de pantallas blancas (WSOD) y conflictos de plugins en WordPress.", "Fixing WordPress white screens (WSOD) and plugin conflicts.")}</p>
            </li>
          </ul>
        </article>
      
      </div>
    </section>
  );
};

export default Services;