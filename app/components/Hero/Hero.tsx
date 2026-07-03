'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from './Hero.module.css';

const videos = [
  '/VID_20260616_195121.mp4',
  '/VID_20260616_195542 (1).mp4',
  '/VID_20260616_195542 (2).mp4',
  '/VID_20260616_195542.mp4',
];

const Hero = () => {
  const videoRef0 = useRef<HTMLVideoElement>(null);
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const player0 = videoRef0.current;
    const player1 = videoRef1.current;
    let currentVideoIndex = 0;

    if (!player0 || !player1 || !titleRef.current || !subtitleRef.current || !buttonRef.current) {
        // If refs aren't loaded yet, do nothing. This effect will re-run when they are.
        return;
    }

    gsap.fromTo(
        [titleRef.current, subtitleRef.current, buttonRef.current],
        { opacity: 0, y: '50%' },
        { opacity: 1, y: '0%', duration: 1, stagger: 0.2, ease: 'power3.out', delay: 1 }
    );

    const playVideo1 = () => {
        currentVideoIndex = (currentVideoIndex + 1) % videos.length;
        gsap.to(player0, { opacity: 0, duration: 1.5, ease: 'power2.inOut' });
        gsap.to(player1, { opacity: 1, duration: 1.5, ease: 'power2.inOut' });
        player1.play().catch(e => console.error("Video playback failed for player 1", e));
        player0.src = videos[(currentVideoIndex + 1) % videos.length];
        player0.load();
        player1.onended = playVideo0;
        player0.onended = null;
    };

    const playVideo0 = () => {
        currentVideoIndex = (currentVideoIndex + 1) % videos.length;
        gsap.to(player1, { opacity: 0, duration: 1.5, ease: 'power2.inOut' });
        gsap.to(player0, { opacity: 1, duration: 1.5, ease: 'power2.inOut' });
        player0.play().catch(e => console.error("Video playback failed for player 0", e));
        player1.src = videos[(currentVideoIndex + 1) % videos.length];
        player1.load();
        player0.onended = playVideo1;
        player1.onended = null;
    };

    // --- INITIALIZATION ---
    player0.src = videos[0];
    player1.src = videos[1];
    player0.load();
    player1.load();

    player0.onloadeddata = () => {
        gsap.set(player0, { opacity: 1 });
        player0.play().catch(e => console.error("Initial play failed", e));
        player0.onended = playVideo1;
    };

    return () => {
        if (player0) player0.onended = null;
        if (player1) player1.onended = null;
    };
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.backgroundImageContainer}>
        <video ref={videoRef0} className={styles.heroVideo} muted playsInline preload="auto" style={{ opacity: 0 }} />
        <video ref={videoRef1} className={styles.heroVideo} muted playsInline preload="auto" style={{ opacity: 0 }} />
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
