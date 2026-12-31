import React from 'react'
import { useLang } from '../../i18n/LanguageContext';
const CTA = () => {
  const { t } = useLang();
  return (
    <div className='cta'>
      <a href="/CV-Leandro-Santiago.pdf" download="CV-Leandro-Santiago.pdf" className='btn' >{t("Descargar CV", "Download CV")}</a>
      <a href="#contact" className='btn btn-primary'  >{t("Contactame", "Contact me")}</a>
    </div>
  )
}

export default CTA
