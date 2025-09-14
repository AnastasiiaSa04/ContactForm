import snapchatLogo from '../../assets/Boo.svg';
import facebookLogo from '../../assets/Fb.svg';
import xLogo from '../../assets/X_blue.png';
import styles from './styles.module.css';

const Contacts = () => {  
  return (
    <section className={styles.contactsSection}>
      <div className={styles.contactInfo}>
        <h1>Контакты</h1>
        <ul>
          <li>Телефон: +7 123 456 78 90</li>
          <li>Email: example@mail.com</li>
        </ul>
        <form className={styles.contactForm}>
          <input type="email" placeholder="Ваш Email" required />
          <input type="text" placeholder="Ваше имя" required />
          <input type="text" placeholder="Сообщение" required />
          <button type="submit">Отправить</button>
        </form>
      </div>
      <div className={styles.socialLinks}>
        <p>Найдите нас на:</p>
        <a href="#"><img src={snapchatLogo} alt="Snapchat" /></a>
        <a href="#"><img src={facebookLogo} alt="Facebook" /></a>
        <a href="#"><img src={xLogo} alt="X" /></a>
      </div>
    </section>
  );
};

export default Contacts;
