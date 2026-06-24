"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from "next/legacy/image";
import { gsap } from 'gsap';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const logoRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    // GSAP Animations
    gsap.from(logoRef.current, { 
      duration: 1.2,
      opacity: 0, 
      x: -80, 
      ease: 'power3.out',
      delay: 0.2
    });
    gsap.from(navRef.current, { 
      duration: 1,
      opacity: 0, 
      y: -50, 
      ease: 'power3.out' 
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav ref={navRef} className={`${styles.nav} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.brand}>
          <div ref={logoRef}>
            <Image src="/california-pipelining-logo.png" alt="California Pipelining Logo" width={220} height={55} priority />
          </div>
        </Link>
        <div className={styles.phoneNumber}>
          <a href="tel:1234567890">(123) 456-7890</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
