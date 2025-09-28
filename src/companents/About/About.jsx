import React from 'react';
import { useTranslation } from 'react-i18next'; // i18n kutubxonasi uchun kerak
import './About.css';

const About = () => {
  const { t } = useTranslation(); // 't' funksiyasi JSON fayllaridan matnni oladi

  return (
    <div className="about-section">
      <div className="container">
        
        {/* Asosiy sarlavha va matn */}
        <h2 className="section-title">{t('aboutTitle')}</h2>
        <p className="section-description">
          {t('aboutDesc')}
        </p>

        {/* Afzalliklar ro'yxati */}
        <div className="benefits-block">
          <h3 className="benefits-title">{t('benefitsTitle')}</h3>
          <ul className="benefits-list">
            <li><span className="bullet-point"></span> {t('benefit1')}</li>
            <li><span className="bullet-point"></span> {t('benefit2')}</li>
            <li><span className="bullet-point"></span> {t('benefit3')}</li>
            <li><span className="bullet-point"></span> {t('benefit4')}</li>
            <li><span className="bullet-point"></span> {t('benefit5')}</li>
            <li><span className="bullet-point"></span> {t('benefit6')}</li>
          </ul>
        </div>

        {/* Keng matnli bloklar */}
        <div className="text-blocks">
          <div className="text-box">
            <p>
              {t('textBlock1a')} {t('textBlock1b')}
            </p>
            <p>
              {t('textBlock2')}
            </p>
            <p>
              {t('textBlock3')}
            </p>
          </div>
          <div className="text-box">
            <p>
              {t('textBlock4')}
            </p>
            <p>
              {t('textBlock5')}
            </p>
            <p>
              {t('textBlock6')}
            </p>
          </div>
        </div>

        {/* So'rov qoldirish bloki (Harakatga Chorlov - CTA) */}
        <div className="contact-box">
          <p>
            {t('contactCta')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;