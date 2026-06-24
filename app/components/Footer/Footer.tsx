'use client';
import Link from 'next/link';
import styles from './Footer.module.css';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {

  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerColumn}>
          <h3 className={styles.footerLogo}>California Pipelining</h3>
          <p className={styles.footerText}>
            Experience the future of pipe restoration with California&apos;s most trusted trenchless specialists. Unmatched quality, minimal disruption.
          </p>
          <div className={styles.socialIcons}>
            <a href="#" className={styles.socialLink}><FaFacebook /></a>
            <a href="#" className={styles.socialLink}><FaTwitter /></a>
            <a href="#" className={styles.socialLink}><FaInstagram /></a>
            <a href="#" className={styles.socialLink}><FaLinkedin /></a>
          </div>
        </div>

        <div className={styles.footerColumn}>
          <h4 className={styles.footerHeading}>Our Services</h4>
          <ul className={styles.footerList}>
            <li className={styles.footerItem}><Link href="/services/cipp" className={styles.footerLink}>CIPP Pipelining</Link></li>
            <li className={styles.footerItem}><Link href="/services/pipe-bursting" className={styles.footerLink}>Pipe Bursting</Link></li>
            <li className={styles.footerItem}><Link href="/services/robotic-cutting" className={styles.footerLink}>Robotic Cutting</Link></li>
          </ul>
        </div>

      </div>
      <div className={styles.footerBottom}>
        &copy; {new Date().getFullYear()} California Pipelining. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
