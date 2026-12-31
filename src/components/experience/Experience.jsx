import React from 'react'
import './experience.css'
import { BsFillPatchCheckFill } from "react-icons/bs"
import { useLang } from '../../i18n/LanguageContext';

const Experience = () => {
  const { t } = useLang();
  return (
    <section id='experience'>
      <h5>{t("¿Qué tecnologías domino?", "Technologies I work with")}</h5>
      <h2>{t("Mi Stack Técnico", "My Tech Stack")}</h2>

      <div className='container experience__container'>
        
        {/* --- FRONTEND --- */}
        <div className='experience__frontend'>
          <h3>{t("Desarrollo Frontend", "Frontend Development")}</h3>
          <div className='experience__content'>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>React.js</h4>
                <small className='text-light'>{t("Avanzado", "Advanced")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>Next.js</h4>
                <small className='text-light'>{t("Avanzado", "Advanced")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>JavaScript (ES6+)</h4>
                <small className='text-light'>{t("Avanzado", "Advanced")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>Tailwind CSS</h4>
                <small className='text-light'>{t("Experiencia", "Experienced")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>HTML5 / CSS3</h4>
                <small className='text-light'>{t("Avanzado", "Advanced")}</small>
              </div>
            </article>
          </div>
        </div>

        {/* --- BACKEND (.NET & NODE) --- */}
        <div className='experience__backend'>
          <h3>{t("Backend & Arquitectura", "Backend & Architecture")}</h3>
          <div className='experience__content'>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>Supabase / PostgreSQL</h4>
                <small className='text-light'>{t("Auth, RLS y Storage", "Auth, RLS & Storage")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>Node.js / Express</h4>
                <small className='text-light'>{t("APIs REST y Socket.io", "REST APIs & Socket.io")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>n8n / WhatsApp API / IA</h4>
                <small className='text-light'>{t("Automatizaciones", "Automations")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>Linux / VPS</h4>
                <small className='text-light'>{t("Gestión de Servidores", "Server Management")}</small>
              </div>
            </article>
          </div>
        </div>

        {/* --- E-COMMERCE & CMS (ESTO VENDE) --- */}
        <div className='experience__backend'>
          <h3>E-commerce & CMS</h3>
          <div className='experience__content'>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>Shopify (Liquid)</h4>
                <small className='text-light'>{t("Desarrollo de Themes", "Theme Development")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>WordPress</h4>
                <small className='text-light'>{t("Personalización Avanzada", "Advanced Customization")}</small>
              </div>
            </article>
            <article className='experience__details'>
              <BsFillPatchCheckFill className="experience__details-icon" />
              <div>
                <h4>WooCommerce</h4>
                <small className='text-light'>{t("Tiendas Online", "Online Stores")}</small>
              </div>
            </article>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Experience