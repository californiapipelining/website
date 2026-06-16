"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const controlNavbar = useCallback(() => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > lastScrollY && window.scrollY > 100) { // Only hide after scrolling down 100px
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      setLastScrollY(window.scrollY);
    }
  }, [lastScrollY]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);

      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [controlNavbar]);

  return (
    <nav className={`${styles.nav} ${showNav ? styles.visible : styles.hidden}`}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.brand}>
          <Image src="/california-pipelining-logo.png" alt="California Pipelining Logo" width={220} height={55} priority />
        </Link>
        <div className={styles.phoneNumber}>
          <a href="tel:1234567890">(123) 456-7890</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
