import React from 'react'
import CV from '../../assets/cv.pdf'
import { useLang } from '../../i18n/LanguageContext';
const CTA = () => {
  const { t } = useLang();
  return (
    <div className='cta'>
      <a href={CV} download className='btn' >{t("Descargar CV", "Download CV")}</a>
      <a href="#contact" className='btn btn-primary'  >{t("Contactame", "Contact me")}</a>
    </div>
  )
}

export default CTA
