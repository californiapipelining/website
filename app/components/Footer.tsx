import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}>California Pipelining</div>
        <ul className={styles.footerNav}>
          <li><Link href="/" className={styles.footerLink}>Home</Link></li>
          <li><Link href="/services/cipp" className={styles.footerLink}>CIPP</Link></li>
          <li><Link href="/services/pipe-bursting" className={styles.footerLink}>Pipe Bursting</Link></li>
          <li><Link href="/services/robotic-cutting" className={styles.footerLink}>Robotic Cutting</Link></li>
        </ul>
      </div>
      <div className={styles.footerCopy}>
        &copy; {new Date().getFullYear()} California Pipelining. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
