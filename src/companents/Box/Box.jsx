import React from 'react';
import { useTranslation } from 'react-i18next'; // Tilni o'zgartirish uchun
import './box.css';

// Rasmlar o'zgarmaydi, shuning uchun ularning URL manzillari komponent ichida qoladi.

const FeaturesSection = () => {
  const { t } = useTranslation();

  // Afzalliklar. Faqat rasm va kalitlar ishlatiladi.
  const advantages = [
    {
      image: 'https://www.wtlogistic.uz/assets/advantage1-Bmm08B2z.png',
      titleKey: 'advTitle1',      // JSON kaliti
      descriptionKey: 'advDesc1'   // JSON kaliti
    },
    {
      image: 'https://www.wtlogistic.uz/assets/advantage2-CoUeTPih.png',
      titleKey: 'advTitle2',
      descriptionKey: 'advDesc2'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/advantage3-C6M_vSwc.png',
      titleKey: 'advTitle3',
      descriptionKey: 'advDesc3'
    }
  ];

  // Xizmatlar. Faqat rasm va kalitlar ishlatiladi.
  const services = [
    {
      image: 'https://www.wtlogistic.uz/assets/uslug1-uPCUvYpj.svg',
      titleKey: 'servTitle1',
      descriptionKey: 'servDesc1'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug2-BAjZgUcU.svg',
      titleKey: 'servTitle2',
      descriptionKey: 'servDesc2'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug3-DZ8f4Bw7.svg',
      titleKey: 'servTitle3',
      descriptionKey: 'servDesc3'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug4-DeQp_9La.svg',
      titleKey: 'servTitle4',
      descriptionKey: 'servDesc4'
    },
    {
      image: 'https://www.wtlogistic.uz/assets/uslug5-BOhojed_.svg',
      titleKey: 'servTitle5',
      descriptionKey: 'servDesc5'
    }
  ];

  return (
    <div className="features-section">
      <div className="container">
        {/* Yuqori qism: Afzalliklar */}
        <div className="section-header">
          {/* Sarlavha (ikki qismga bo'lingan) */}
          <h2>
            {t('featuresHeader')} <span className="highlight">{t('featuresHeaderHighlight')}</span>
          </h2>
          {/* Quyi sarlavha */}
          <p className="subtitle">{t('featuresSubtitle')}</p>
        </div>
        
        <div className="advantages-grid">
          {advantages.map((item, index) => (
            <div key={index} className="advantage-card">
              <div className="card-image-wrapper">
                <img 
                  src={item.image} 
                  alt={t(item.titleKey)} // Alt matn ham tarjima qilinadi
                  className="advantage-image" 
                />
              </div>
              {/* Matnlar kalit orqali chaqiriladi */}
              <h4>{t(item.titleKey)}</h4>
              <p>{t(item.descriptionKey)}</p>
            </div>
          ))}
        </div>

        {/* Pastki qism: Xizmatlar */}
        <div className="section-header services-header">
          <h2>{t('servicesHeader')}</h2>
        </div>
        
        <div className="services-grid">
          {services.map((item, index) => (
            <div key={index} className="service-card">
              <div className="service-image-wrapper">
                <img 
                  src={item.image} 
                  alt={t(item.titleKey)} // Alt matn ham tarjima qilinadi
                  className="service-image" 
                />
              </div>
              {/* Matnlar kalit orqali chaqiriladi */}
              <h5>{t(item.titleKey)}</h5>
              <p>{t(item.descriptionKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;