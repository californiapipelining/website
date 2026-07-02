'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './MediaCollage.module.css';

gsap.registerPlugin(ScrollTrigger);

const media = [
  "/VID_20260616_195121.mp4",
  "/VID_20260616_195542 (1).mp4",
  "/VID_20260616_195542 (2).mp4",
  "/VID_20260616_195542.mp4",
  "/IMG_20260616_195542 (1).jpg",
  "/IMG_20260616_195542 (10).jpg",
  "/IMG_20260616_195542 (11).jpg",
  "/IMG_20260616_195542 (12).jpg",
  "/IMG_20260616_195542 (2).jpg",
  "/IMG_20260616_195542 (3).jpg",
  "/IMG_20260616_195542 (4).jpg",
  "/IMG_20260616_195542 (5).jpg",
  "/IMG_20260616_195542 (6).jpg",
  "/IMG_20260616_195542 (7).jpg",
  "/IMG_20260616_195542 (8).jpg",
  "/IMG_20260616_195542 (9).jpg",
  "/IMG_20260616_195542.jpg",
  "/p-trap-replacement-old-pipe.JPG",
];

const shuffle = (array: string[]) => {
    let currentIndex = array.length,  randomIndex;
    while (currentIndex != 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
    return array;
}

const MediaCollage = () => {
  const sectionRef = useRef(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [shuffledMedia, setShuffledMedia] = useState<string[]>([]);

  useEffect(() => {
    setShuffledMedia(shuffle([...media]));

    const section = sectionRef.current;
    if (section) {
        gsap.fromTo(section, 
          { autoAlpha: 0 }, 
          {
            autoAlpha: 1, 
            duration: 1,
            scrollTrigger: { trigger: section, start: 'top 80%' }
          }
        );
    }


    imageRefs.current.forEach((el) => {
        if (el) {
            gsap.fromTo(el, 
              { y: 50, autoAlpha: 0 }, 
              {
                y: 0, 
                autoAlpha: 1, 
                duration: 1.2, 
                ease: 'power3.out',
                scrollTrigger: { 
                  trigger: el, 
                  start: 'top 90%' 
                } 
              }
            );
        }
    });
  }, []);

  const addImageRef = (el: HTMLDivElement | null) => {
    if (el && !imageRefs.current.includes(el)) {
      imageRefs.current.push(el);
    }
  };

  const renderMedia = (item: string, index: number) => {
    if (item.endsWith('.mp4')) {
      return <video autoPlay muted loop src={item} className={styles.mediaElement} />;
    } else {
      return <Image 
        src={item} 
        alt={`Work example ${index + 1}`} 
        fill 
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        style={{ objectFit: 'cover' }}
        className={styles.mediaElement} />;
    }
  }

  return (
    <section className={styles.collageSection} ref={sectionRef}>
      <div className={styles.sectionTitleContainer}>
        <h2 className={styles.sectionTitle}>Our Work in Action</h2>
        <p className={styles.sectionSubtitle}>
          Explore the precision and innovation behind our trenchless solutions. Each image tells a story of minimal disruption and lasting results.
        </p>
      </div>
      <div className={styles.collageGrid}>
        {shuffledMedia.map((item, index) => (
            <div key={item} className={`${styles.gridItem} ${styles[`item${index + 1}`]}`} ref={addImageRef}>
                {renderMedia(item, index)}
            </div>
        ))}
      </div>
    </section>
  );
};

export default MediaCollage;
