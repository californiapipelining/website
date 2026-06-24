'use client';

import Link from 'next/link';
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
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Revolutionizing Pipelining</h1>
        <p className={styles.heroSubtitle}>Advanced trenchless solutions for a seamless future. We are California&apos;s premier pipelining specialists.</p>
        <Link href="/quote" className={styles.ctaButton}>
          Get a Free Estimate
        </Link>
      </div>
    </section>
  );
};

export default Hero;
