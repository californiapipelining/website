'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './CallToAction.module.css';

gsap.registerPlugin(ScrollTrigger);

const CallToAction = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(
      section.querySelectorAll('.animate-in'),
      {
        autoAlpha: 0,
        y: 50,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section className={styles.callToAction} ref={sectionRef}>
      <div className={styles.container}>
        <h2 className={`${styles.title} animate-in`}>Ready for a Pipelining Revolution?</h2>
        <p className={`${styles.subtitle} animate-in`}>Contact us today for a free, no-obligation estimate.</p>
        <a href="tel:1234567890" className={`${styles.ctaButton} animate-in`}>
          Get a Free Estimate
        </a>
      </div>
    </section>
  );
};

export default CallToAction;
