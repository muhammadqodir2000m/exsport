import React from 'react';
import './Footer.css'; 

// Ikonkalarni import qilish
import { FaTelegramPlane, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { IoHomeOutline, IoCallOutline } from 'react-icons/io5';
import { CiMail } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";
import { GrMapLocation } from "react-icons/gr"; 

// ... (FooterLink komponenti o'zgarishsiz) ...
const FooterLink = ({ href, children }) => (
    <a 
        href={href} 
        className="footer-link" 
    >
        {children}
    </a>
);


const Footer = () => {
    // Kontakt ma'lumotlari
    const contactInfo = {
        phone: '+998 95 340 19 50',
        email: 'waschmittelcompany@mail.ru',
        workHours: 'Du-Sha 9:00 dan 18:00 gacha',
        address: 'Toshkent, Sandiqili ko‘chasi, 52'
    };

    return (
        <footer className="main-footer">  
            <div className="footer-content">
                
                <div className="grid-container">
                    
                    {/* Navigatsiya bloki */}
                    <div className="nav-block block-card"> 
                        <h3 className="block-title"> 
                            <IoHomeOutline className="title-icon" /> 
                            Bosh sahifa
                        </h3>
                        <nav className="nav-links"> 
                            <FooterLink href="#about">Biz haqimizda</FooterLink>
                            <FooterLink href="#benefits">Bizning afzalliklarimiz</FooterLink>
                            <FooterLink href="#services">Xizmatlar</FooterLink>
                            <FooterLink href="#shipments">Tashishlar</FooterLink>
                            <FooterLink href="#contact-us">Biz bilan bog'laning</FooterLink>
                        </nav>
                    </div>

                    {/* Kontakt bloki */}
                    <div className="contact-block block-card"> 
                        <h3 className="block-title"> 
                            <IoCallOutline className="title-icon" /> 
                            Kontaktlar
                        </h3>
                        <div className="contact-details"> 
                            {/* ... Boshqa kontakt detallari o'zgarishsiz ... */}
                            <div className="detail-item"> 
                                <FiPhone className="detail-icon" /> 
                                <span className="detail-text">{contactInfo.phone}</span> 
                            </div>
                            {/* ... Qolgan detallar ... */}
                            <div className="detail-item address-item">
                                <GrMapLocation className="detail-icon map-icon" />
                                <span className="detail-text">{contactInfo.address}</span>
                            </div>
                            
                            {/* Ijtimoiy tarmoqlar */}
                            <div className="social-links">
                                {/* TUG'IRLANGAN HAVOLA: Q0ri2004 foydalanuvchisiga o'tadi */}
                                <a 
                                      href="https://t.me/Q0ri2004" 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      aria-label="Telegram" 
                                      className="social-icon"
                                  >
                                      <FaTelegramPlane />
                                  </a>
                                <a href="https://instagram.com/yourinstagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon"><FaInstagram /></a>
                                <a href="https://wa.me/yourwhatsapp" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-icon"><FaWhatsapp /></a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pastki qism: Mualliflik huquqi (Copyright) */}
                <div className="copyright-section">
                    <p className="copyright-text">
                        &copy; 2025 Barcha huquqlar himoyalangan
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;