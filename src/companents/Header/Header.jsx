import React, { useState } from "react";
import { useTranslation } from 'react-i18next'; 
import "./Header.css";


const TELEGRAM_BOT_TOKEN = "8479349989:AAG3n8J8TPkyi1Aw8t3aaTg5Gj-gI6lcTRg"; 
const CHAT_ID = "5526790802";

export default function Header() {
  const { t, i18n } = useTranslation(); 
  const [modalOpen, setModalOpen] = useState(false);
  const currentLanguage = i18n.language; 
  
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", route: "", 
  });
  const [sending, setSending] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  // Tilni o'zgartirish funksiyasi
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.email || !formData.route) {
      alert(t('alertRequired'));
      return;
    }

    const cleanPhone = formData.phone.replace(/[\s\-\(\)]/g, ''); 

  
    const messageText = `Yangi so‘rov (${currentLanguage}):\n`
                      + `${t('labelName')}: ${formData.name}\n`
                      + `${t('labelPhone')}: ${cleanPhone}\n`
                      + `${t('labelEmail')}: ${formData.email}\n`
                      + `${t('labelRoute')}: ${formData.route}`;
                      
    const message = encodeURIComponent(messageText);
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${message}`;

    setSending(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setSending(false);
        if (data.ok) {
          alert(t('alertSuccess'));
          setModalOpen(false);
          setFormData({ name: "", phone: "", email: "", route: "" }); 
        } else {
          alert(`${t('alertError')} ${data.description || t('alertNetwork')}`);
        }
      })
      .catch((error) => {
        setSending(false);
        console.error("Fetch Error:", error);
        alert(t('alertNetwork'));
      });
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-inner">
            <div className="logo-box">
              <span className="company-name">{t('companyName')}</span>
            </div>

            <nav className="nav">
              <a href="#home">{t('navHome')}</a>
              <a href="#about">{t('navAbout')}</a>
              <a href="#services">{t('navServices')}</a>
              <a href="#shipments">{t('navShipments')}</a>
              <a href="#benefits">{t('navBenefits')}</a>
              <a href="#contact">{t('navContact')}</a>
            </nav>

            <div className="actions">
              
              <button className="btn-primary" onClick={openModal}>
                {t('btnContact')}
              </button>

              <div className="flags">
              
                <img
                  src="https://www.wtlogistic.uz/assets/flag-uzb-CHvUW7cG.jpg"
                  alt="O'zbek"
                  onClick={() => changeLanguage('uz')}
                  className={currentLanguage === 'uz' ? 'active-flag' : ''} 
                />
                <img
                  src="https://i.pinimg.com/736x/1d/91/bb/1d91bb08615863ba06d0ce2ef270ead8.jpg"
                  alt="Русский"
                  onClick={() => changeLanguage('ru')}
                  className={currentLanguage === 'ru' ? 'active-flag' : ''}
                />
                <img
                  src="https://www.wtlogistic.uz/assets/flag-usa-BS9dwa41.jpeg"
                  alt="English"
                  onClick={() => changeLanguage('en')}
                  className={currentLanguage === 'en' ? 'active-flag' : ''}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

     
      {modalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal modal-new" onClick={e => e.stopPropagation()}>
            <h2 className="modal-title">{t('modalTitle')}</h2>
            <span className="close-btn" onClick={closeModal}>&times;</span>

            <form onSubmit={handleSubmit}>
              <label className="input-group">
                {t('labelName')}
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </label>

              <label className="input-group">
                {t('labelPhone')}
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required pattern="^[\d\s\-\(\)\+]{7,20}$" />
              </label>
              
              <label className="input-group">
                {t('labelEmail')}
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </label>
              
              <label className="input-group">
                {t('labelRoute')}
                <input type="text" name="route" value={formData.route} onChange={handleChange} required />
              </label>

              <div className="modal-actions-single">
                <button type="submit" disabled={sending} className="btn-primary full-width">
                  {sending ? t('sending') : t('btnSubmit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

