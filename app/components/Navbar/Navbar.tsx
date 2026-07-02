'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';
import { gsap } from 'gsap';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    // GSAP animation for the header
    gsap.to(headerRef.current, { 
      duration: 1, 
      y: 0, 
      ease: 'power3.out' 
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header ref={headerRef} className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.brand}>
          <Image
            src="/california-pipelining-logo.png"
            alt="California Pipelining Logo"
            width={220}
            height={55}
            priority
          />
        </Link>
        <div className={styles.phoneNumber}>
          <a href="tel:1234567890">(123) 456-7890</a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
