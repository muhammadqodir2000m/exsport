import React, { useState } from 'react';
import { useTranslation } from 'react-i18next'; // Tilni almashtirish uchun import
import './Content.css';

const Content = () => {
  const { t } = useTranslation(); // 't' funksiyasini ishga tushirish

  // Yuk mashinasi nomlari (kalitlar) o'zgarmas bo'lishi kerak, shuning uchun statik qoldiramiz.
  const [activeTruck, setActiveTruck] = useState('Eurofura'); 

  // JSON faylidagi yuk mashinasi ma'lumotlariga kirish uchun kalitlarni aniqlash
  const truckKeys = {
    Eurofura: 'Eurofura',
    Tonar: 'Tonar',
    // Komponentda 'O'rta hajmli' deb belgilangan, lekin JSONda biz 'Midsize' kalitidan foydalandik
    "O'rta hajmli": 'Midsize' 
  };

  const currentTruckKey = truckKeys[activeTruck];

  // Ma'lumotlarni JSON faylidan t() funksiyasi orqali olish
  // 'returnObjects: true' yordamida obyektlar (specs) va massivlar (volumeOptions)ni qaytarish
  const data = {
    title: t(`trucks.${currentTruckKey}.title`),
    headerSubtitle: t(`trucks.${currentTruckKey}.headerSubtitle`),
    subtitle: t(`trucks.${currentTruckKey}.subtitle`),
    description: t(`trucks.${currentTruckKey}.description`),
    volumeOptions: t(`trucks.${currentTruckKey}.volumeOptions`, { returnObjects: true }), // Array
    image: t(`trucks.${currentTruckKey}.image`),
    specs: t(`trucks.${currentTruckKey}.specs`, { returnObjects: true }), // Object
  };
  
  // Agar ma'lumotlar yuklanayotgan bo'lsa (yoki initial renderda) to'xtab turish
  // data.specs yoki data.volumeOptions bo'sh bo'lsa, xato bermaslik uchun shart qo'yamiz.

  return (
    <div className="truck-section">
      <div className="container">
        <div className="truck-header">
          <h2 className="truck-title">
            {t('trucks.mainTitle')} <span className="highlight-text">{data.title}</span>
          </h2>
          <p className="truck-subtitle">{data.headerSubtitle}</p> 
        </div>

        <div className="truck-nav">
          <button
            className={`nav-btn ${activeTruck === 'Eurofura' ? 'active' : ''}`}
            onClick={() => setActiveTruck('Eurofura')}
          >
            {t('trucks.Eurofura.title')} {/* Nav tugmalari nomi ham lokalizatsiya qilinadi */}
          </button>
          <button
            className={`nav-btn ${activeTruck === 'Tonar' ? 'active' : ''}`}
            onClick={() => setActiveTruck('Tonar')}
          >
            {t('trucks.Tonar.title')}
          </button>
          <button
            className={`nav-btn ${activeTruck === "O'rta hajmli" ? 'active' : ''}`}
            onClick={() => setActiveTruck("O'rta hajmli")}
          >
            {t('trucks.Midsize.title')}
          </button>
        </div>

        <div className="truck-card">
          <div className="truck-card-content">
            <div className="left-side">
              {/* Image alt matni ham lokalizatsiya qilinadi */}
              <img 
                src={data.image} 
                alt={t('trucks.imageAlt', { truck: data.title })} 
                className="truck-image" 
              />
            </div>
            <div className="right-side">
              <h3>{data.title}</h3>
              <p className="sub-description">{data.subtitle}</p>
              <p>{data.description}</p>
              
              <div className="volume-section">
                <h4>{t('trucks.selectVolume')}</h4>
                <div className="volume-options">
                  {/* JSON'dan kelgan massivni render qilish */}
                  {Array.isArray(data.volumeOptions) && data.volumeOptions.map((option, index) => (
                    <span className="volume-pill" key={index}>{option}</span>
                  ))}
                </div>
              </div>

              <div className="specifications">
                {/* JSON'dan kelgan obyektni render qilish */}
                {data.specs && Object.entries(data.specs).map(([labelKey, value]) => (
                  <div className="spec-row" key={labelKey}>
                    {/* Texnik xususiyatlar nomlarini ham lokalizatsiya qilish */}
                    <span className="spec-label">{t(`specs.${labelKey}`)}</span> 
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>

              <button className="order-button">{t('trucks.orderButton')}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;