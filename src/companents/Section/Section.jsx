import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next'; // i18n hookini qo'shamiz
import './Section.css';

const Section = () => {
  const { t } = useTranslation(); // t() funksiyasini yuklaymiz

  // Animatsiya o'zgaruvchilari (o'zgarmasdan qoldiramiz)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <motion.div
      className="section-container"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="content-wrapper">
        <div className="image-block">
          <img src="https://www.wtlogistic.uz/assets/About-left-bg-D-sG5c5Z.png" alt={t('secHeader')} className="truck-image" />
        </div>
        <div className="text-block">
          {/* 1. Umumiy sarlavha */}
          <h2 className="section-title">{t('secHeader')}</h2>
          
          {/* 2. Birinchi xizmat bloki */}
          <div className="service-item">
            <h3 className="service-subtitle">{t('secService1Title')}</h3>
            <p>{t('secService1Desc')}</p>
            <motion.ul className="service-list" variants={itemVariants}>
              <motion.li variants={itemVariants}>{t('secService1ListItem1')}</motion.li>
              <motion.li variants={itemVariants}>{t('secService1ListItem2')}</motion.li>
            </motion.ul>
          </div>
          
          {/* 3. Ikkinchi xizmat bloki */}
          <div className="service-item">
            <h3 className="service-subtitle">{t('secService2Title')}</h3>
            <p>{t('secService2Desc')}</p>
            <motion.ul className="service-list" variants={itemVariants}>
              <motion.li variants={itemVariants}>{t('secService2ListItem1')}</motion.li>
              <motion.li variants={itemVariants}>{t('secService2ListItem2')}</motion.li>
            </motion.ul>
          </div>
        </div>
      </div>
      
      {/* 4. Pastki qismdagi keng matn */}
      <div className="bottom-text">
        <p>{t('secBottomText')}</p>
      </div>
    </motion.div>
  );
};

export default Section;