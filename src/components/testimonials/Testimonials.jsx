import React from 'react';
import './testimonials.css';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { useLang } from '../../i18n/LanguageContext';

// Reseñas reales copiadas de Workana, Fiverr y perfiles verificados.
// "lang" indica el idioma original de la reseña; "translation" se muestra solo en el otro idioma.
const reviews = [
  {
    id: 1,
    quote: 'I hired Leandro to solve a complex API integration issue with my WooCommerce store, and the result was excellent. He demonstrated deep technical knowledge, was highly efficient, and resolved the error in record time.',
    translation: 'Contraté a Leandro para resolver un problema complejo de integración de API en mi tienda WooCommerce y el resultado fue excelente. Demostró un conocimiento técnico profundo, fue muy eficiente y resolvió el error en tiempo récord.',
    lang: 'en',
    author: 'Melisa G.',
    role: { es: 'Analista de Soporte Integraciones · Testimonio verificado', en: 'Integrations Support Analyst · Verified testimonial' },
  },
  {
    id: 2,
    quote: 'Una persona muy agradable, sencilla y también rápida para trabajar. Es honesto y espero volver a trabajar con él.',
    translation: 'A very pleasant, down-to-earth person who works fast. He is honest and I hope to work with him again.',
    lang: 'es',
    author: 'Fernando',
    role: { es: 'Alma Obrador · Workana', en: 'Alma Obrador · Workana' },
  },
  {
    id: 3,
    quote: 'Una persona que tiene mucho conocimiento en iniciar un sistema de 0…',
    translation: 'Someone with a lot of knowledge when it comes to building a system from scratch…',
    lang: 'es',
    author: 'José Andrés V.',
    role: { es: 'Book Assurance Agency (Puerto Rico) · Workana', en: 'Book Assurance Agency (Puerto Rico) · Workana' },
  },
  {
    id: 4,
    quote: 'Excelente profesional. Volveremos a trabajar juntos sin dudas.',
    translation: 'Excellent professional. We will definitely work together again.',
    lang: 'es',
    author: 'luquimbo',
    role: { es: 'Cliente de Fiverr', en: 'Fiverr client' },
  },
];

const rated = [
  { es: 'Web app de recargas de juegos con panel admin (2 proyectos)', en: 'Game top-up web app with admin panel (2 projects)', who: 'Juan M.' },
  { es: 'Tienda Shopify para marca de camisetas (MVP)', en: 'Shopify store for a t-shirt brand (MVP)', who: 'Carlos P.' },
  { es: 'Tienda Shopify con diseño personalizado', en: 'Shopify store with custom design', who: 'Ricardo F.' },
  { es: 'Ajustes de landing en Framer', en: 'Framer landing page updates', who: 'Something Inc' },
  { es: 'Creación de landing page', en: 'Landing page build', who: 'Germán' },
];

const Stars = () => (
  <div className="testimonial__stars" aria-label="5 de 5 estrellas">
    {[...Array(5)].map((_, i) => <FaStar key={i} />)}
  </div>
);

const Testimonials = () => {
  const { t, lang } = useLang();

  return (
    <section id="testimonials">
      <h5>{t('Lo que dicen mis clientes', 'What my clients say')}</h5>
      <h2>{t('Reseñas Reales', 'Real Reviews')}</h2>

      <div className="container testimonials__container">
        {reviews.map((r) => {
          const showTranslation = r.lang !== lang;
          return (
            <article key={r.id} className="testimonial">
              <FaQuoteLeft className="testimonial__quote-icon" />
              <Stars />
              <p className="testimonial__text">
                "{showTranslation ? r.translation : r.quote}"
              </p>
              {showTranslation && (
                <small className="testimonial__translated">
                  {t('(Traducido del inglés)', '(Translated from Spanish)')}
                </small>
              )}
              <div className="testimonial__author">
                <h5>{r.author}</h5>
                <small>{r.role[lang]}</small>
              </div>
            </article>
          );
        })}
      </div>

      <div className="container testimonials__rated">
        <h4>{t('Otros proyectos calificados con 5.0 ★', 'Other projects rated 5.0 ★')}</h4>
        <ul>
          {rated.map((p, i) => (
            <li key={i}>
              <FaStar className="testimonials__rated-star" />
              <span>{p[lang]}</span>
              <small> · {p.who}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
