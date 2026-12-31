import React from 'react';
import './packages.css';
import { FiCheck } from 'react-icons/fi';
import { RiWhatsappLine } from 'react-icons/ri';
import { useLang } from '../../i18n/LanguageContext';

// ============================================================
// CONFIGURACIÓN: cambiá precios, descuento y contenido acá.
// ============================================================
const LAUNCH = {
  active: true,   // poné false para apagar el descuento
  percent: 20,    // % de descuento
  slots: 5,       // cupos (los controlás vos a mano)
};

const WHATSAPP = '5493512295662';

const packages = [
  {
    id: 'landing',
    price: 150,
    name: { es: 'Landing Page', en: 'Landing Page' },
    desc: { es: 'Una página que presenta tu negocio y convierte visitas en consultas.', en: 'A single page that presents your business and turns visitors into leads.' },
    features: {
      es: ['Diseño a medida y responsive', 'Hasta 5 secciones', 'Botón de WhatsApp y formulario', 'SEO básico y velocidad optimizada', 'Entrega en 7 días · 2 revisiones'],
      en: ['Custom, responsive design', 'Up to 5 sections', 'WhatsApp button and contact form', 'Basic SEO and fast loading', 'Delivered in 7 days · 2 revisions'],
    },
  },
  {
    id: 'shopify',
    price: 299,
    featured: true,
    name: { es: 'Tienda Shopify', en: 'Shopify Store' },
    desc: { es: 'Tu tienda online lista para vender, con tu marca y tus productos.', en: 'Your online store ready to sell, with your brand and products.' },
    features: {
      es: ['Configuración completa de Shopify', 'Tema personalizado con tu marca', 'Carga de hasta 20 productos', 'Pagos y envíos configurados', 'Entrega en 14 días · 3 revisiones'],
      en: ['Complete Shopify setup', 'Theme customized to your brand', 'Up to 20 products uploaded', 'Payments and shipping configured', 'Delivered in 14 days · 3 revisions'],
    },
  },
  {
    id: 'bot',
    price: 200,
    name: { es: 'Bot de WhatsApp con IA', en: 'AI WhatsApp Bot' },
    desc: { es: 'Responde consultas las 24 horas y te pasa los clientes listos para cerrar.', en: 'Answers questions 24/7 and hands you customers ready to buy.' },
    features: {
      es: ['Respuestas automáticas con IA', 'Preguntas frecuentes de tu negocio', 'Derivación a una persona', 'Conexión con WhatsApp Business API', 'Entrega en 10 días'],
      en: ['AI-powered automatic replies', 'Trained on your business FAQs', 'Hand-off to a human', 'WhatsApp Business API connection', 'Delivered in 10 days'],
    },
    note: { es: 'Los costos de mensajes de Meta van aparte.', en: "Meta's messaging fees are billed separately." },
  },
  {
    id: 'webapp',
    price: 600,
    from: true,
    name: { es: 'Web App a Medida (MVP)', en: 'Custom Web App (MVP)' },
    desc: { es: 'Un sistema propio para tu negocio: reservas, paneles, gestión, lo que necesites.', en: 'Your own system: bookings, dashboards, management, whatever you need.' },
    features: {
      es: ['React / Next.js + Supabase', 'Login de usuarios y panel de administración', 'Base de datos y deploy incluidos', 'Precio final según alcance', 'Entrega estimada: 3 a 5 semanas'],
      en: ['React / Next.js + Supabase', 'User login and admin dashboard', 'Database and deployment included', 'Final price depends on scope', 'Estimated delivery: 3 to 5 weeks'],
    },
  },
];

const plans = [
  {
    id: 'basic',
    price: 30,
    name: { es: 'Mantenimiento Básico', en: 'Basic Maintenance' },
    features: {
      es: ['Backups y actualizaciones', 'Monitoreo de que el sitio esté online', '1 hora de cambios por mes', 'Soporte por WhatsApp'],
      en: ['Backups and updates', 'Uptime monitoring', '1 hour of changes per month', 'WhatsApp support'],
    },
  },
  {
    id: 'pro',
    price: 60,
    name: { es: 'Mantenimiento Pro', en: 'Pro Maintenance' },
    features: {
      es: ['Todo lo del plan Básico', '3 horas de cambios por mes', 'Respuesta prioritaria', 'Reporte mensual de velocidad'],
      en: ['Everything in Basic', '3 hours of changes per month', 'Priority response', 'Monthly speed report'],
    },
  },
];

const discounted = (price) => Math.round((price * (100 - LAUNCH.percent)) / 100);

const Packages = () => {
  const { t, lang } = useLang();

  const waLink = (name, price, monthly) => {
    const p = monthly ? `USD ${price}/${t('mes', 'month')}` : `USD ${price}`;
    const msg = t(
      `Hola Leandro, me interesa el paquete "${name}" (${p}). ¿Lo charlamos?`,
      `Hi Leandro, I'm interested in the "${name}" package (${p}). Can we talk?`
    );
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="packages">
      <h5>{t('Precios claros, sin sorpresas', 'Clear pricing, no surprises')}</h5>
      <h2>{t('Paquetes', 'Packages')}</h2>

      {LAUNCH.active && (
        <div className="packages__launch">
          🚀 {t(
            `Precio de lanzamiento: ${LAUNCH.percent}% OFF para mis primeros ${LAUNCH.slots} clientes desde la web.`,
            `Launch pricing: ${LAUNCH.percent}% OFF for my first ${LAUNCH.slots} clients from this website.`
          )}
        </div>
      )}

      <div className="container packages__container">
        {packages.map((p) => {
          const final = LAUNCH.active ? discounted(p.price) : p.price;
          return (
            <article key={p.id} className={`package ${p.featured ? 'package--featured' : ''}`}>
              {p.featured && <span className="package__badge">{t('Más pedido', 'Most popular')}</span>}
              <h3>{p.name[lang]}</h3>
              <p className="package__desc">{p.desc[lang]}</p>
              <div className="package__price">
                {LAUNCH.active && <span className="package__old">USD {p.price}</span>}
                <span className="package__new-wrap">
                  {p.from && <small>{t('desde', 'from')} </small>}
                  <span className="package__new">USD {final}</span>
                </span>
              </div>
              <ul className="package__list">
                {p.features[lang].map((f, i) => (
                  <li key={i}><FiCheck className="package__check" /> {f}</li>
                ))}
              </ul>
              {p.note && <small className="package__note">{p.note[lang]}</small>}
              <a className="btn btn-primary package__cta" href={waLink(p.name[lang], final)} target="_blank" rel="noreferrer">
                <RiWhatsappLine /> {t('Lo quiero', 'I want it')}
              </a>
            </article>
          );
        })}
      </div>

      <h3 className="packages__subtitle">{t('Planes de mantenimiento mensual', 'Monthly maintenance plans')}</h3>
      <div className="container plans__container">
        {plans.map((p) => (
          <article key={p.id} className="package plan">
            <h3>{p.name[lang]}</h3>
            <div className="package__price">
              <span className="package__new">USD {p.price}</span>
              <small>/{t('mes', 'month')}</small>
            </div>
            <ul className="package__list">
              {p.features[lang].map((f, i) => (
                <li key={i}><FiCheck className="package__check" /> {f}</li>
              ))}
            </ul>
            <a className="btn package__cta" href={waLink(p.name[lang], p.price, true)} target="_blank" rel="noreferrer">
              <RiWhatsappLine /> {t('Consultar', 'Ask about it')}
            </a>
          </article>
        ))}
      </div>

      <p className="packages__footnote">
        {t(
          '¿Necesitás algo distinto? Escribime y te armo un presupuesto a medida sin cargo.',
          'Need something different? Message me for a free custom quote.'
        )}
      </p>
    </section>
  );
};

export default Packages;
