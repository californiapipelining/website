import Hero from '@/app/components/Hero/Hero';
import Services from '@/app/components/Services';
import CallToAction from '@/app/components/CallToAction/CallToAction';
import Faq from '@/app/components/Faq';
import MediaCollage from '@/app/components/MediaCollage';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Faq />
      <MediaCollage />
      <CallToAction />
    </>
  );
}
