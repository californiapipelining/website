'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from "next/legacy/image"; // Import the Image component
import { gsap } from 'gsap';
import styles from './Hero.module.css';

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(titleRef.current, { opacity: 0, y: 50, duration: 1, delay: 0.5 })
      .from(subtitleRef.current, { opacity: 0, y: 50, duration: 0.8 }, "-=0.6")
      .from(ctaRef.current, { opacity: 0, y: 50, duration: 0.6 }, "-=0.4");
  }, []);

  return (
    <section className={styles.hero}>
      {/* Replace video with Image component */}
      <Image
        src="/p-trap-replacement-old-pipe.JPG"
        alt="Old, corroded p-trap pipe before replacement"
        layout="fill"
        quality={85}
        className={styles.backgroundImage}
        priority // Prioritize loading of this critical image
      />
      <div className={styles.overlay}></div>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle} ref={titleRef}>Revolutionizing Pipelining</h1>
        <p className={styles.heroSubtitle} ref={subtitleRef}>Advanced trenchless solutions for a seamless future. We are California&apos;s premier pipelining specialists.</p>
        <Link href="/quote" className={styles.ctaButton} ref={ctaRef}>
          Get a Free Estimate
        </Link>
      </div>
    </section>
  );
};

export default Hero;
