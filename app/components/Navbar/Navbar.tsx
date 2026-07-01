'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    if (window.scrollY > lastScrollY) {
      // Scrolling down
      setIsVisible(false);
    } else {
      // Scrolling up
      setIsVisible(true);
    }
    setLastScrollY(window.scrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <nav className={`${styles.nav} ${isVisible ? styles.visible : styles.hidden}`}>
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
    </nav>
  );
};

export default Navbar;
