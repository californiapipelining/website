'use client';
import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Services.module.css';
import ServiceCard from './ServiceCard';

// Import custom icons
import { CippIcon, PipeBurstingIcon, RoboticCuttingIcon, ResidentialIcon, CommercialIcon, EmergencyIcon, HydroJettingIcon, TrenchlessIcon } from '@/app/components/icons';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Cured-In-Place Pipelining (CIPP)',
    description: 'Our flagship service, CIPP is a trenchless technology that creates a new, structural pipe inside the existing one.',
    icon: <CippIcon />,
    link: '/services/cipp-pipelining',
  },
  {
    title: 'Pipe Bursting',
    description: 'When a pipe is too damaged for lining, pipe bursting is the ideal trenchless solution to replace severely damaged pipes.',
    icon: <PipeBurstingIcon />,
    link: '/services/pipe-bursting',
  },
  {
    title: 'Robotic Cutting',
    description: 'For precision and accuracy, our robotic cutting service uses advanced cutters to remove any obstructions from your pipes.',
    icon: <RoboticCuttingIcon />,
    link: '/services/robotic-cutting',
  },
  {
    title: 'Residential Pipelining',
    description: 'We offer a range of residential pipelining services to restore your home’s plumbing to optimal condition.',
    icon: <ResidentialIcon />,
    link: '/services/residential-pipelining',
  },
  {
    title: 'Commercial Pipelining',
    description: 'Our commercial pipelining services are designed to minimize disruption to your business operations.',
    icon: <CommercialIcon />,
    link: '/services/commercial-pipelining',
  },
  {
    title: 'Emergency Pipe Services',
    description: 'We offer 24/7 emergency pipe services to address your urgent needs and prevent further damage to your property.',
    icon: <EmergencyIcon />,
    link: '/services/emergency-pipe-services',
  },
  {
    title: 'Hydro Jetting',
    description: 'Our hydro jetting service uses high-pressure water to clear your pipes of any blockages, ensuring optimal flow.',
    icon: <HydroJettingIcon />,
    link: '/services/hydro-jetting',
  },
  {
    title: 'Trenchless Technology',
    description: 'We specialize in trenchless technology, a non-invasive method of repairing and replacing pipes without excavation.',
    icon: <TrenchlessIcon />,
    link: '/services/trenchless-technology',
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    // Animate the title
    gsap.fromTo(
      section.querySelector('.section-title-container'),
      { autoAlpha: 0, y: 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      }
    );

    // Animate the service cards
    const serviceCards = section.querySelectorAll('.swiper-slide');
    gsap.fromTo(serviceCards, 
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: swiperRef.current,
                start: 'top 80%', // Start animation when the top of the swiper is 80% from the top of the viewport
                toggleActions: 'play none none none'
            }
        }
    );
  }, []);

  return (
    <section className={styles.servicesSection} ref={sectionRef}>
      <div className={`${styles.sectionTitleContainer} section-title-container`}>
        <h2 className={styles.sectionTitle}>Our Trenchless Solutions</h2>
        <p className={styles.sectionSubtitle}>
          We provide a comprehensive suite of modern, minimally invasive services to restore your pipes with maximum efficiency and minimal disruption.
        </p>
      </div>
      <div className={styles.carouselContainer}>
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1400: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
          }}
          className={styles.servicesSwiper}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <ServiceCard {...service} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Services;
