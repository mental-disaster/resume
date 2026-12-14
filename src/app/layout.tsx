import type { Metadata } from 'next';
import './globals.css';

import { MotionConfig } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import FloatingButton from '@/components/common/FloatingButton';
import { heroData } from '@/data/hero';

export const metadata: Metadata = {
  title: `${heroData.name} | ${heroData.title} 이력서`,
  description: heroData.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased print:!static">
        <MotionConfig reducedMotion="user">
          <ReactLenis root>{children}</ReactLenis>
          <FloatingButton />
        </MotionConfig>
      </body>
    </html>
  );
}
