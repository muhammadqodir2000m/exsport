import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import './Styles.css'; 

const ContactSection = () => {
    const { t } = useTranslation();

    const contactData = [
        { 
            icon: FaMapMarkerAlt, 
            text: 'Toshkent, Sandiqli koʻchasi, 52',
            label: 'LLC VASMCHIMMTTEL',
        },
        { 
            icon: FaPhone, 
            text: '+998 90 340 18 60',
            label: t('labelPhone') 
        },
        { 
            icon: FaEnvelope, 
            text: 'vasmchimittelcompany@mail.ru',
            label: t('labelEmail') 
        },
        { 
            icon: FaClock, 
            text: t('workHoursTime'), // Tilga qarab o'zgaradi
            label: t('workHoursLabel') // Tilga qarab o'zgaradi
        },
    ];

    const googleMapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1532.74838323631!2d69.24864451717342!3d41.33230897368096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8bd419c8f07f%3A0xc66519159d4c9878!2sSandiqli%20ko%CA%BCchasi%2C%2052%2C%20Tashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1715699900000!5m2!1sen!2s';

    return (
        <div className="contact-section">
            <div className="contact-content">
                
                <div className="contact-info-block">
                    {/* Yangi lokalizatsiya kaliti */}
                    <h2 className="contact-title">{t('needReliableLogistics')}</h2> 
                    {/* Yangi lokalizatsiya kaliti */}
                    <p className="contact-description">
                        {t('contactBlockDescription')}
                    </p>

                    {contactData.map((item, index) => (
                        <div key={index} className="contact-item">
                            <div className="contact-icon">
                                <item.icon />
                            </div>
                            <div>
                                <span className="contact-text-value">{item.text}</span>
                                <span className="contact-text-label">{item.label}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="contact-map-block">
                    <iframe
                        src={googleMapUrl}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Map Location"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default ContactSection;