"use client";

import { useState, useEffect } from 'react';
import styles from './Nav.module.css';

const Nav = () => {
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > lastScrollY) { // if scroll down hide the navbar
        setShowNav(false);
      } else { // if scroll up show the navbar
        setShowNav(true);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);

      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);

  return (
    <nav className={`${styles.nav} ${showNav ? styles.visible : styles.hidden}`}>
      <div className={styles.brand}>
        <span className={styles.brandName}>SD Piping</span>
      </div>
      <div className={styles.phoneNumber}>
        <span>(123) 456-7890</span>
      </div>
    </nav>
  );
};

export default Nav;
