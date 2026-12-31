import React from 'react'
import { BsLinkedin, BsGithub } from 'react-icons/bs'
import { FaInstagram } from "react-icons/fa";

const HeaderSocials = () => {
  return (
    <div className='header__socials'>
      <a href="https://www.linkedin.com/in/leandro-santiago-dev/" aria-label="LinkedIn" target='_blank' rel="noreferrer">
        <BsLinkedin/>
      </a>
      <a href="https://github.com/leandros1793" aria-label="GitHub" target='_blank' rel="noreferrer">
        <BsGithub/>
      </a>
      <a href="https://www.instagram.com/leandro.s.cba/" aria-label="Instagram" target='_blank' rel="noreferrer">
        <FaInstagram/>
      </a>
    </div>
  )
}

export default HeaderSocials