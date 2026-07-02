'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import styles from './Hero.module.css';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // 1. Animate background image
    tl.fromTo(
      imageRef.current,
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' }
    );

    // 2. Animate text and button with a staggered slide-in
    tl.fromTo(
      [titleRef.current, subtitleRef.current, buttonRef.current],
      { opacity: 0, y: '100%' },
      {
        opacity: 1,
        y: '0%',
        duration: 1.2,
        stagger: 0.3,
        ease: 'power3.out',
      },
      "-=.5" // Overlap with previous animation
    );
    
    // 3. Add a subtle, continuous breathing effect to the background
    gsap.to(imageRef.current, {
        scale: 1.05,
        duration: 8,
        repeat: -1, // Infinite loop
        yoyo: true, // Go back and forth
        ease: "sine.inOut",
      });

  }, []);

  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.backgroundImageContainer} ref={imageRef}>
        <Image
          src="/p-trap-replacement-old-pipe.JPG"
          alt="Old, corroded p-trap pipe before replacement"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover' }}
          quality={90}
          priority
        />
      </div>
      <div className={styles.overlay}></div>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle} ref={titleRef}>
          The Future of Pipelining is Here
        </h1>
        <p className={styles.heroSubtitle} ref={subtitleRef}>
          Experience the pinnacle of trenchless technology. We deliver cutting-edge solutions with unmatched precision and efficiency.
        </p>
        <a href="tel:16192132397" className={styles.ctaButton} ref={buttonRef}>
          <span>Get a Free Estimate</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
