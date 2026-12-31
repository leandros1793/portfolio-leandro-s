import React from 'react';
import { RiWhatsappLine } from 'react-icons/ri';
import { useLang } from '../../i18n/LanguageContext';
import './whatsapp.css';

const WhatsAppButton = () => {
  const { t } = useLang();
  const text = encodeURIComponent(
    t('Hola Leandro, vi tu portfolio y quiero consultarte por un proyecto.',
      "Hi Leandro, I saw your portfolio and I'd like to ask about a project.")
  );

  return (
    <a
      href={`https://wa.me/5493512295662?text=${text}`}
      className="whatsapp-float"
      target="_blank"
      rel="noreferrer"
      aria-label={t('Escribime por WhatsApp', 'Message me on WhatsApp')}
    >
      <RiWhatsappLine className="whatsapp-float__icon" />
      <span className="whatsapp-float__label">{t('¿Hablamos?', "Let's talk")}</span>
    </a>
  );
};

export default WhatsAppButton;
