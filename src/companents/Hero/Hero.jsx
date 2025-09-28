import React from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css'; 
import moshin from '../Hero/images/moshin.jpg'; 

const Hero = () => {
  const { t } = useTranslation(); 

  return (
    <div className="hero-section">
      <div className="hero-overlay"></div>
      <img src={moshin} alt="Yuk mashinalari yo'lda" className="hero-image" />
      <div className="hero-content">
        <div className="hero-text-block">
          <h1 className="hero-title">
            {t('heroTitle')}
          </h1>
          <p className="hero-description">
            {t('heroDescription')}
          </p>
          <button className="hero-btn">{t('heroBtn')}</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;