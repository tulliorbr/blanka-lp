import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Layout } from '@/layout/Layout';
import { About, Education, FinalCta, Hero, HowItWorks, Pains, Signs } from '@/sections';
import { Scene3DProvider } from '@/three/Scene3DProvider';

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Scene3DProvider>
          <Layout>
            <Hero />
            <About />
            <Pains />
            <HowItWorks />
            <Education />
            <Signs />
            <FinalCta />
          </Layout>
        </Scene3DProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
