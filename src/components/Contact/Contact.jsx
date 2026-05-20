import styles from './Contact.module.scss';
import footer from '../../assets/footer.svg';
import { sendToTelegram } from '../telegram/sendToTelegram';
import React, { useState } from 'react';

function Contact() {
  const [loginData, setLoginData] = useState({
    name: '',
    email: '',
    comment: '' 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = `Yangi xabar : \nName: ${loginData.name} \nEmail/Phone: ${loginData.email} \nComment: ${loginData.comment}`;
    
    try {
      await sendToTelegram(message); 
      alert('Message sent');
    } catch (error) {
      console.error("Xatolik yuz berdi:", error);
    }

    console.log("Login ma'lumotlari:", loginData);
    
    setLoginData({ name: '', email: '', comment: '' });
  };

  return (
    <div>
      <h1 className={styles.about}>
        Need some consultation or want to <br />
        collaboration with us? Let’s connect!
      </h1>

      <div className={styles.box}>
        <div className={styles.imgBox}>
          <img src={footer} alt="Contact" />
        </div>

        <div className={styles.formBox}>
          <h2>Let's talk about anything you need</h2>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <input 
                type="text"
                name="name"
                placeholder="Your name/company name"
                required
                value={loginData.name}
                onChange={handleChange}
              />

              <input 
                type="text" 
                name="email"
                placeholder="Phone/E-mail"
                required 
                value={loginData.email}
                onChange={handleChange}
              />
            </div>

            <textarea 
              name="comment"
              placeholder="Message" 
              rows="5" 
              required
              value={loginData.comment}
              onChange={handleChange}
            ></textarea>

            <button type="submit" className={styles.btn}>Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;