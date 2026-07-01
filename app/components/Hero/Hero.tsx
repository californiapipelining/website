'use client';

import Image from 'next/image';
import styles from './Hero.module.css';

const Hero = () => {

  return (
    <section className={styles.hero}>
      <div className={styles.backgroundImageContainer}>
        <Image
          src="/p-trap-replacement-old-pipe.JPG"
          alt="Old, corroded p-trap pipe before replacement"
          fill
          style={{ objectFit: 'cover' }}
          quality={85}
          priority
        />
      </div>
      {/* The overlay is now handled by a ::before pseudo-element in the CSS */}
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Revolutionizing Pipelining</h1>
        <p className={styles.heroSubtitle}>Advanced trenchless solutions for a seamless future. We are California&apos;s premier pipelining specialists.</p>
        <a href="tel:1234567890" className={styles.ctaButton}>
          Get a Free Estimate
        </a>
      </div>
    </section>
  );
};

export default Hero;
