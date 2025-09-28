import React from 'react';
import { useTranslation } from 'react-i18next'; // i18n kutubxonasi to'g'ri import qilingan
import './Pages.css';

const Pages = () => {
  // 1. TILNI ALMASHTIRISH UCHUN T FUNKSIYASINI ISHGA TUSHIRISH
  const { t } = useTranslation(); 

  return (
    <div className="pages-section">
      <div className="container">
        {/* Yuqori qism - Ishonchlilik va xavfsizlik */}
        <div className="section-header-centered">
          <h2 className="section-title">{t('trustSectionTitle')}</h2>
          <p className="section-subtitle">
            {t('trustSectionSubtitle')}
          </p>
        </div>

        <div className="cards-grid top-grid">
          <div className="card top-card">
            <img src='' alt={t('card1Alt')} className="card-icon" />
            <h3>{t('card1Title')}</h3>
            <p>{t('card1Desc')}</p>
          </div>
          <div className="card top-card">
            <img src='' alt={t('card2Alt')} className="card-icon" />
            <h3>{t('card2Title')}</h3>
            <p>{t('card2Desc')}</p>
          </div>
          <div className="card top-card">
            <img src='' alt={t('card3Alt')} className="card-icon" />
            <h3>{t('card3Title')}</h3>
            <p>{t('card3Desc')}</p>
          </div>
          <div className="card top-card">
            <img src='' alt={t('card4Alt')} className="card-icon" />
            <h3>{t('card4Title')}</h3>
            <p>{t('card4Desc')}</p>
          </div>
        </div>

        {/* Pastki qism - Tashish yo'nalishlari */}
        <div className="cards-grid bottom-grid">
          <div className="card bottom-card">
            <img src='https://www.wtlogistic.uz/assets/turkey-truck-BAXxRWCJ.jpg' alt={t('route1Alt')} className="card-image" />
            <div className="card-content">
              <h3>{t('route1Title')}</h3>
              <p>{t('route1Desc')}</p>
              <button className="btn-secondary">{t('btnOrder')}</button>
            </div>
          </div>
          <div className="card bottom-card">
            <img src='https://www.wtlogistic.uz/assets/russia-truck-Dy4GX_At.webp' alt={t('route2Alt')} className="card-image" />
            <div className="card-content">
              <h3>{t('route2Title')}</h3>
              <p>{t('route2Desc')}</p>
              <button className="btn-secondary">{t('btnOrder')}</button>
            </div>
          </div>
          <div className="card bottom-card">
            <img src='https://www.wtlogistic.uz/assets/kazakhstan-truck-DIwjfxVn.jpeg' alt={t('route3Alt')} className="card-image" />
            <div className="card-content">
              <h3>{t('route3Title')}</h3>
              <p>{t('route3Desc')}</p>
              <button className="btn-secondary">{t('btnOrder')}</button>
            </div>
          </div>
          <div className="card bottom-card">
            <img src='https://www.wtlogistic.uz/assets/regional-truck-Ccc1ZLwb.png' alt={t('route4Alt')} className="card-image" />
            <div className="card-content">
              <h3>{t('route4Title')}</h3>
              <p>{t('route4Desc')}</p>
              <button className="btn-secondary">{t('btnOrder')}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pages;