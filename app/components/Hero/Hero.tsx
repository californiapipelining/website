'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const heroElement = heroRef.current;
    const titleElement = titleRef.current;
    const subtitleElement = subtitleRef.current;
    const buttonElement = buttonRef.current;
    const imageElement = imageRef.current;

    gsap.fromTo(
      imageElement,
      { scale: 1.2 },
      {
        scale: 1,
        scrollTrigger: {
          trigger: heroElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      }
    );

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroElement,
        start: 'top center',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      [titleElement, subtitleElement, buttonElement],
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      }
    );
  }, []);

  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.backgroundImageContainer} ref={imageRef}>
        <Image
          src="/p-trap-replacement-old-pipe.JPG"
          alt="Old, corroded p-trap pipe before replacement"
          fill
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
        <a href="tel:1234567890" className={styles.ctaButton} ref={buttonRef}>
          <span>Get a Free Estimate</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
