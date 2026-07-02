'use client';
import Link from 'next/link';
import styles from './Footer.module.css';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;

    gsap.fromTo(
      footer.querySelectorAll('.animate-footer'),
      {
        autoAlpha: 0,
        y: 50,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footer,
          start: 'top 95%',
        },
      }
    );
  }, []);

  return (
    <footer className={styles.footer} ref={footerRef}>
      <div className={styles.footerContent}>
        <div className={`${styles.column1} animate-footer`}>
          <h3 className={styles.logo}>SD PIPING</h3>
          <p className={styles.tagline}>The future of pipe repair is here. Non-invasive, cost-effective, and built to last.</p>
          <div className={styles.socials}>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>

        <div className={`${styles.column2} animate-footer`}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <ul className={styles.footerLinks}>
            <li><Link href="#services">Our Services</Link></li>
            <li><Link href="#faq">FAQs</Link></li>
            <li><Link href="#contact">Contact Us</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>

        <div className={`${styles.column3} animate-footer`}>
          <h4 className={styles.colTitle}>Newsletter</h4>
          <p>Stay updated with our latest technologies and offers.</p>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p className="animate-footer">&copy; {new Date().getFullYear()} SD Piping. All Rights Reserved.</p>
        <div className="animate-footer">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <span className={styles.separator}>|</span>
          <Link href="/terms-of-service">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
