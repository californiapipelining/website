import Hero from '@/app/components/Hero/Hero';
import Services from '@/app/components/Services';
import CallToAction from '@/app/components/CallToAction';
import Faq from '@/app/components/Faq';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Faq />
      <CallToAction />
    </>
  );
}
