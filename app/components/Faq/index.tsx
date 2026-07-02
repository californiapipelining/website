'use client';
import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Faq.module.css';

gsap.registerPlugin(ScrollTrigger);

const faqData = [
  {
    question: 'What is trenchless pipelining?',
    answer: 'Trenchless pipelining, also known as Cured-In-Place Pipelining (CIPP), is a method of repairing pipes without the need for extensive excavation. A resin-saturated liner is inserted into the damaged pipe and cured to form a new, seamless pipe within the old one.',
  },
  {
    question: 'How long does the pipelining process take?',
    answer: 'Most residential pipelining projects are completed within a single day, minimizing disruption to your home and routine. Commercial projects may vary depending on the scope and complexity.',
  },
  {
    question: 'Is trenchless pipelining a permanent solution?',
    answer: 'Yes, CIPP is a long-term solution. The materials we use are incredibly durable and have a life expectancy of over 50 years, ensuring your pipes remain in excellent condition for decades to come.',
  },
  {
    question: 'Can you repair any type of pipe?',
    answer: 'Our trenchless methods are versatile and can be used to repair a wide variety of pipe materials, including clay, cast iron, PVC, and concrete. We can address issues like cracks, leaks, root intrusion, and corrosion.',
  },
  {
    question: 'What are the main advantages of trenchless technology?',
    answer: 'The primary benefits are minimal disruption to your property, significant cost savings compared to traditional excavation, a much faster repair timeline, and a durable, long-lasting result. It preserves your landscaping, driveway, and other structures.',
  },
];

const FaqItem = ({ faq, isOpen, onClick }) => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(contentRef.current, { height: 'auto', duration: 0.5, ease: 'power3.out' });
    } else {
      gsap.to(contentRef.current, { height: 0, duration: 0.5, ease: 'power3.inOut' });
    }
  }, [isOpen]);

  return (
    <div className={styles.faqItem}>
      <button className={styles.faqQuestion} onClick={onClick}>
        <span>{faq.question}</span>
        <span className={`${styles.faqIcon} ${isOpen ? styles.open : ''}`}>+</span>
      </button>
      <div ref={contentRef} style={{ height: 0, overflow: 'hidden' }}>
        <div className={styles.faqAnswer}>
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(section.querySelector('.section-title-container'), 
      { autoAlpha: 0, y: 50 }, 
      {
        autoAlpha: 1, 
        y: 0, 
        duration: 1, 
        scrollTrigger: { 
          trigger: section, 
          start: 'top 80%' 
        } 
      }
    );

    const faqItems = section.querySelectorAll('.faq-item');
    gsap.fromTo(faqItems, 
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: section.querySelector('.faq-container'),
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        }
    );
  }, []);

  const handleClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection} ref={sectionRef}>
      <div className={`${styles.sectionTitleContainer} section-title-container`}>
        <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        <p className={styles.sectionSubtitle}>
          Quick answers to common questions about our trenchless solutions. For more detailed information, please get in touch.
        </p>
      </div>
      <div className={`${styles.faqContainer} faq-container`}>
        {faqData.map((faq, index) => (
          <div className="faq-item" key={index}>
            <FaqItem
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
