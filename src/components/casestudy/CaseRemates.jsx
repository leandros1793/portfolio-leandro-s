import React, { useEffect } from 'react';
import './casestudy.css';
import { FiCheck, FiArrowLeft, FiExternalLink } from 'react-icons/fi';
import { RiWhatsappLine } from 'react-icons/ri';
import { useLang } from '../../i18n/LanguageContext';
import IMG1 from '../../assets/case-remates-1.webp';
import IMG2 from '../../assets/case-remates-2.webp';
import IMG3 from '../../assets/case-remates-3.webp';

const CaseRemates = () => {
  const { t, lang } = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = {
    es: [
      ['Pujas en tiempo real', 'Las ofertas se actualizan al instante para todos los compradores conectados, con Socket.io.'],
      ['Remates en vivo con transmisión', 'El rematador transmite por YouTube y Facebook Live, y los compradores ven el video dentro de la plataforma con Agora.'],
      ['Panel del rematador', 'Maneja lotes en cascada (online) y en vivo: adjudicación, retiro, historial de ofertas y finanzas.'],
      ['Roles y seguridad', 'Tres roles (administrador, rematador y comprador) con autenticación JWT vía Supabase Auth.'],
      ['Gestión de lotes', 'Importación de lotes desde Excel, PDF de lotes generado en el servidor e imágenes con quitado de fondo automático.'],
      ['Compartir por WhatsApp', 'Cada remate y lote genera su vista previa para compartir en WhatsApp y redes.'],
    ],
    en: [
      ['Real-time bidding', 'Bids update instantly for every connected buyer, powered by Socket.io.'],
      ['Live auctions with streaming', 'The auctioneer streams on YouTube and Facebook Live, and buyers watch the video inside the platform via Agora.'],
      ['Auctioneer dashboard', 'Handles cascade (online) and live lots: awarding, pickup, bid history and financials.'],
      ['Roles and security', 'Three roles (admin, auctioneer and buyer) with JWT authentication via Supabase Auth.'],
      ['Lot management', 'Lot import from Excel, server-generated lot PDFs and images with automatic background removal.'],
      ['WhatsApp sharing', 'Every auction and lot generates a rich preview for sharing on WhatsApp and social media.'],
    ],
  };

  const stack = ['React + Vite', 'Node.js / Express', 'Socket.io', 'Supabase (Postgres, Auth, Storage)', 'YouTube Live API', 'Facebook Live API', 'Agora RTC', 'Photoroom API', 'Vercel', 'Railway'];

  const waMsg = encodeURIComponent(
    t('Hola Leandro, vi el caso de Remates del Uruguay y quiero algo parecido para mi negocio.', 'Hi Leandro, I saw the Remates del Uruguay case study and I want something similar for my business.')
  );

  return (
    <section className="case-page">
      <div className="container case-container">
        <a href="/#portfolio" className="case-back">
          <FiArrowLeft /> {t('Volver a proyectos', 'Back to projects')}
        </a>

        <header className="case-hero">
          <h5>{t('Caso de estudio', 'Case study')}</h5>
          <h1>Remates del Uruguay</h1>
          <p className="case-lead">
            {t(
              'Una plataforma de subastas en vivo para Uruguay: los rematadores transmiten en directo y los compradores ofertan desde el celular en tiempo real.',
              'A live auction platform for Uruguay: auctioneers stream live and buyers bid from their phones in real time.'
            )}
          </p>
          <div className="case-meta">
            <div><small>{t('Cliente', 'Client')}</small><strong>Remates del Uruguay</strong></div>
            <div><small>{t('Mi rol', 'My role')}</small><strong>{t('Desarrollo full stack de punta a punta', 'End-to-end full stack development')}</strong></div>
            <div><small>{t('Inicio', 'Started')}</small><strong>{t('Julio 2026 · en producción', 'July 2026 · in production')}</strong></div>
          </div>
          <a className="btn case-visit" href="https://remates.rematesdeluruguay.com.uy/" target="_blank" rel="noreferrer">
            {t('Ver la plataforma', 'Visit the platform')} <FiExternalLink />
          </a>
        </header>

        <img className="case-img case-img--main" src={IMG1} alt={t('Inicio de la plataforma de remates', 'Auction platform home page')} loading="lazy" />

        <div className="case-block">
          <h2>{t('El desafío', 'The challenge')}</h2>
          <p>
            {t(
              'Los remates tradicionales dependen de que el comprador esté en la sala. El cliente necesitaba llevar sus remates a internet sin perder la emoción del vivo: que cualquiera pudiera ver la transmisión, ofertar al instante y que el rematador manejara todo desde un solo panel.',
              'Traditional auctions depend on buyers being in the room. The client needed to take their auctions online without losing the thrill of a live event: anyone should be able to watch the stream, bid instantly, and the auctioneer should run everything from a single dashboard.'
            )}
          </p>
        </div>

        <div className="case-block">
          <h2>{t('La solución', 'The solution')}</h2>
          <div className="case-features">
            {features[lang].map(([title, desc]) => (
              <article key={title} className="case-feature">
                <FiCheck className="case-feature__icon" />
                <div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="case-gallery">
          <figure>
            <img className="case-img" src={IMG2} alt={t('Listado de lotes', 'Lot listing')} loading="lazy" />
            <figcaption>{t('Lotes con ofertas en tiempo real', 'Lots with real-time bids')}</figcaption>
          </figure>
          <figure>
            <img className="case-img" src={IMG3} alt={t('Panel del comprador', 'Buyer dashboard')} loading="lazy" />
            <figcaption>{t('Panel del comprador con remates activos', 'Buyer dashboard with active auctions')}</figcaption>
          </figure>
        </div>

        <div className="case-block">
          <h2>{t('Tecnologías', 'Tech stack')}</h2>
          <div className="case-stack">
            {stack.map((s) => <span key={s}>{s}</span>)}
          </div>
        </div>

        <div className="case-block">
          <h2>{t('Cómo trabajamos', 'How we worked')}</h2>
          <p>
            {t(
              'El proyecto se desarrolló por hitos: cada etapa se entregaba funcionando y se probaba en remates reales antes de pasar a la siguiente. Hoy la plataforma está en producción y sigo a cargo del mantenimiento y las mejoras.',
              'The project was built in milestones: each stage was delivered working and tested in real auctions before moving on. Today the platform is in production and I remain in charge of maintenance and new features.'
            )}
          </p>
        </div>

        <div className="case-cta">
          <h3>{t('¿Necesitás una plataforma a medida para tu negocio?', 'Need a custom platform for your business?')}</h3>
          <a className="btn btn-primary" href={`https://wa.me/5493512295662?text=${waMsg}`} target="_blank" rel="noreferrer">
            <RiWhatsappLine /> {t('Hablemos', "Let's talk")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseRemates;
