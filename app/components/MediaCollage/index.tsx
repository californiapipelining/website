"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './MediaCollage.module.css';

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

const videos = media.filter(m => m.endsWith('.mp4'));
const images = media.filter(m => m.endsWith('.jpg') || m.endsWith('.JPG'));

// shuffle function
const shuffle = (array: string[]) => {
    let currentIndex = array.length,  randomIndex;
  
    // While there remain elements to shuffle.
    while (currentIndex != 0) {
  
      // Pick a remaining element.
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
  
      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
  
    return array;
  }

const MediaCollage = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [shuffledMedia, setShuffledMedia] = useState<string[]>([]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    setShuffledMedia(shuffle([...media]));
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className={styles.mediaSection}>
      <h2 className={styles.sectionTitle}>Our Work in Action</h2>
      {isMobile ? (
        <Swiper
          modules={[Navigation, Pagination, Keyboard]}
          spaceBetween={50}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          keyboard={{ enabled: true }}
        >
          {videos.map((video, index) => (
            <SwiperSlide key={`video-${index}`}>
              <video autoPlay muted loop src={video} className={styles.carouselMedia} />
            </SwiperSlide>
          ))}
          {images.map((image, index) => (
            <SwiperSlide key={`image-${index}`}>
              <Image src={image} alt={`Work example ${index + 1}`} width={500} height={500} className={styles.carouselMedia} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className={styles.collageContainer}>
          {shuffledMedia.map((item, index) => (
            <div key={index} className={styles.collageItem}>
              {item.endsWith('.mp4') ? (
                <video autoPlay muted loop src={item} className={styles.collageMedia} />
              ) : (
                <Image src={item} alt={`Work example ${index + 1}`} width={500} height={500} className={styles.collageMedia} />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MediaCollage;
