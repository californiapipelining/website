'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './MediaCollage.module.css';
import { FaPlay, FaImage, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const media = [
  "/VID_20260616_195121.mp4",
  "/IMG_20260616_195542 (1).jpg",
  "/VID_20260616_195542 (1).mp4",
  "/IMG_20260616_195542 (2).jpg",
  "/VID_20260616_195542 (2).mp4",
  "/IMG_20260616_195542 (3).jpg",
  "/VID_20260616_195542.mp4",
  "/IMG_20260616_195542 (4).jpg",
  "/IMG_20260616_195542 (5).jpg",
  "/IMG_20260616_195542 (6).jpg",
  "/IMG_20260616_195542 (7).jpg",
  "/IMG_20260616_195542 (8).jpg",
  "/IMG_20260616_195542 (9).jpg",
  "/IMG_20260616_195542 (10).jpg",
  "/IMG_20260616_195542 (11).jpg",
  "/IMG_20260616_195542 (12).jpg",
  "/IMG_20260616_195542.jpg",
];

const MediaCollage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the section title and subtitle
      gsap.from([`.${styles.sectionTitle}`, `.${styles.sectionSubtitle}`], {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });

      // Animate the gallery items
      gsap.from(`.${styles.galleryItem}`, {
        scrollTrigger: {
          trigger: `.${styles.galleryContainer}`,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 50,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (modalOpen) {
      gsap.fromTo(modalRef.current, 
        { opacity: 0, scale: 0.9 }, 
        { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' }
      );
      if (videoRef.current) {
        videoRef.current.play().catch(error => {
          console.error("Video autoplay failed:", error);
        });
      }
    } else {
      // Optional: Animate out
      gsap.to(modalRef.current, { 
        opacity: 0, 
        scale: 0.9, 
        duration: 0.3, 
        ease: 'power3.in' 
      });
    }
  }, [modalOpen, currentMediaIndex]);

  const openModal = (index: number) => {
    setCurrentMediaIndex(index);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };
  
  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentMediaIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : media.length - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentMediaIndex((prevIndex) => (prevIndex < media.length - 1 ? prevIndex + 1 : 0));
  };

  return (
    <>
      <section className={styles.collageSection} ref={sectionRef}>
        <div className={styles.sectionTitleContainer}>
          <h2 className={styles.sectionTitle}>Our Work in Action</h2>
          <p className={styles.sectionSubtitle}>
            Explore the precision and innovation behind our trenchless solutions. Each image and video tells a story of minimal disruption and lasting results.
          </p>
        </div>
        <div className={styles.galleryContainer}>
          {media.map((item, index) => (
            <div key={item} className={styles.galleryItem} onClick={() => openModal(index)}>
              <div className={styles.itemWrapper}>
                {item.endsWith('.mp4') ? (
                  <video muted loop playsInline src={item} className={styles.mediaElement} />
                ) : (
                  <Image 
                    src={item} 
                    alt={`Work example ${index + 1}`} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 350px"
                    className={styles.mediaElement} 
                  />
                )}
                <div className={styles.overlay}>
                  <span className={styles.mediaTypeIcon}>
                    {item.endsWith('.mp4') ? <FaPlay /> : <FaImage />}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {modalOpen && (
        <div className={styles.modal} onClick={closeModal} ref={modalRef}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            {media[currentMediaIndex].endsWith('.mp4') ? (
              <video 
                ref={videoRef} 
                src={media[currentMediaIndex]} 
                controls 
                autoPlay 
                loop 
                muted 
                playsInline 
                className={styles.modalMedia} 
              />
            ) : (
              <Image 
                src={media[currentMediaIndex]} 
                alt="Enlarged media" 
                fill 
                objectFit="contain" 
                className={styles.modalMedia} 
                sizes="90vw"
              />
            )}
            <button className={`${styles.navButton} ${styles.closeButton}`} onClick={closeModal}><FaTimes /></button>
            <button className={`${styles.navButton} ${styles.prevButton}`} onClick={goToPrevious}><FaChevronLeft /></button>
            <button className={`${styles.navButton} ${styles.nextButton}`} onClick={goToNext}><FaChevronRight /></button>
          </div>
        </div>
      )}
    </>
  );
};

export default MediaCollage;
