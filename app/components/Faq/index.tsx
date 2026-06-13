import styles from './Faq.module.css';

const faqs = [
  {
    question: 'What is trenchless pipelining?',
    answer: 'Trenchless pipelining is a method of repairing and restoring pipes without the need for extensive excavation. It involves creating a new pipe within the old one, which is faster, less disruptive, and more cost-effective than traditional pipe replacement.',
  },
  {
    question: 'How long does the pipelining process take?',
    answer: 'Most residential pipelining projects can be completed in just one day, minimizing disruption to your home and routine. Commercial projects may vary depending on the scope and complexity.',
  },
  {
    question: 'Is trenchless pipelining safe for my property?',
    answer: 'Yes, it is a very safe and non-invasive process. Since there is minimal digging involved, your landscaping, driveway, and other property features remain undisturbed.',
  },
  {
    question: 'How durable is a lined pipe?',
    answer: 'A CIPP-lined pipe is extremely durable, with a life expectancy of over 50 years. The seamless and corrosion-resistant nature of the new pipe makes it a long-term solution.',
  },
  {
    question: 'Can you repair any type of pipe?',
    answer: 'Trenchless pipelining is a versatile solution that can be used to repair a wide variety of pipe materials, including clay, cast iron, PVC, and concrete, in various diameters.',
  },
];

export default function Faq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className={styles.faqSection}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h2 className={styles.title}>Frequently Asked Questions</h2>
      <div className={styles.faqContainer}>
        {faqs.map((faq, index) => (
          <div key={index} className={styles.faqItem}>
            <h3 className={styles.question}>{faq.question}</h3>
            <p className={styles.answer}>{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
