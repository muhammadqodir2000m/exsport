import React, { useState } from 'react';
import { useTranslation } from 'react-i18next'; // Lokalizatsiya uchun import
import './Wrap.css';

// Telegram Bot ma'lumotlari statik qoladi
const TELEGRAM_BOT_TOKEN = '8479349989:AAG3n8J8TPkyi1Aw8t3aaTg5Gj-gI6lcTRg';
const TELEGRAM_CHAT_ID = '5526790802';

const Wrap = () => {
    // useTranslation hook'ini ishga tushirish
    const { t } = useTranslation();
    
    // Forma maydonlari holatini boshqarish
    const [formData, setFormData] = useState({
        routeFrom: '',
        routeTo: '',
        cargoName: '',
        phone: ''
    });

    const [status, setStatus] = useState(''); // 'success', 'error', 'sending'

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
       
        if (Object.values(formData).some(value => value.trim() === '')) {
            // 'alertRequired' kalitidan foydalanamiz
            alert(t('alertRequired')); 
            return;
        }

        setStatus('sending');

        // Telegramga yuboriladigan xabarni shakllantirish. 
        // Boshqa tilda bo'lganida ham, xabar sarlavhasi (masalan, "Yangi Buyurtma") statik bo'lib qolishi mumkin.
        // Agar xabarning ichidagi matnni ham tarjima qilish kerak bo'lsa, t() dan foydalanish mumkin.
        const message = `
            <b>${t('newOrderHeader')}</b> 
            \n---------------------------------
            \n<b>${t('labelRoute')} (${t('placeholderFrom')}):</b> ${formData.routeFrom}
            \n<b>${t('labelRoute')} (${t('placeholderTo')}):</b> ${formData.routeTo}
            \n<b>${t('labelCargoName')}:</b> ${formData.cargoName}
            \n<b>${t('labelPhone')}:</b> ${formData.phone}
            \n---------------------------------
        `;

        const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'HTML'
                })
            });

            const result = await response.json();

            if (response.ok && result.ok) {
                setStatus('success');
                setFormData({ routeFrom: '', routeTo: '', cargoName: '', phone: '' }); 
            } else {
                setStatus('error');
                console.error("Telegram xatosi:", result);
            }
        } catch (error) {
            setStatus('error');
            console.error("Tarmoq xatosi:", error);
        }
        
        setTimeout(() => setStatus(''), 3000);
    };

    // Yuborish tugmasi matnini lokalizatsiya qilish
    const getButtonText = () => {
        if (status === 'sending') return t('sending'); 
        // alertSuccess dan muvaffaqiyatli qismini olish (masalan, "Message sent!" yoki "Muvaffaqiyatli!")
        if (status === 'success') return t('alertSuccess').split(/[.!] /)[0] + '!'; 
        if (status === 'error') return t('alertError').split(':')[0]; 
        return t('btnSubmit');
    };

    return (
        <div className="wrap-section">
            <div className="background-overlay"></div> 
            
            <div className="form-container">
                <form className="blur-modal" onSubmit={handleSubmit}>
                    {/* Sarlavhani lokalizatsiya qilish */}
                    <h2 className="modal-title">{t('heroTitle')}</h2> 
                    
                    <input 
                        type="text" 
                        name="routeFrom" 
                        // Qayerdan uchun placeholder
                        placeholder={t('placeholderFrom')} 
                        value={formData.routeFrom}
                        onChange={handleChange}
                        required
                    />
                    
                    <input 
                        type="text" 
                        name="routeTo" 
                        // Qayerga uchun placeholder
                        placeholder={t('placeholderTo')} 
                        value={formData.routeTo}
                        onChange={handleChange}
                        required
                    />
                    
                    <input 
                        type="text" 
                        name="cargoName" 
                        // Yuk nomi uchun placeholder
                        placeholder={t('labelCargoName')} 
                        value={formData.cargoName}
                        onChange={handleChange}
                        required
                    />
                    
                    <input 
                        type="tel" 
                        name="phone" 
                        // Telefon uchun placeholder
                        placeholder={t('labelPhone')} 
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                    
                    <button type="submit" className={`submit-btn ${status}`} disabled={status === 'sending'}>
                        {getButtonText()}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Wrap;