'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';
import logo from '@/public/california-pipelining-logo.png';

const Navbar = () => {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const navbarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const navbarHeight = navbarRef.current?.clientHeight || 80;

      if (currentScrollY > lastScrollY.current && currentScrollY > navbarHeight) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header ref={navbarRef} className={`${styles.header} ${isHidden ? styles.hidden : ''}`}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.brand}>
          <div className={styles.logoWrapper}>
            <Image
              src={logo}
              alt="California Pipelining Logo"
              fill
              sizes="(max-width: 768px) 180px, 220px"
              priority
            />
          </div>
        </Link>
        <div className={styles.phoneNumber}>
          <a href="tel:16192132397">(619) 213-2397</a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
