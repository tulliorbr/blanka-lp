import type { Preview } from '@storybook/react-vite';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import '@fontsource-variable/fraunces/soft.css';
import '@fontsource-variable/plus-jakarta-sans';
import '../src/styles/globals.css';

const preview: Preview = {
  decorators: [
    (Story) => (
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Story />
        </MotionConfig>
      </LazyMotion>
    ),
  ],
  parameters: {
    layout: 'padded',
    backgrounds: {
      options: {
        cream: { name: 'cream', value: '#fff7ee' },
        ink: { name: 'ink', value: '#2a1e3f' },
      },
    },
    viewport: { defaultViewport: 'mobile1' },
    a11y: { test: 'error' },
  },
  initialGlobals: { backgrounds: { value: 'cream' } },
};

export default preview;
