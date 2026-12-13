'use client';

import { useState } from 'react';
import { motion } from 'motion/react';

export interface SlideBarProps {
  /** The total number of slides/dots */
  count?: number;
  /** The currently active slide index */
  activeIndex?: number;
  /** Callback when a dot is clicked */
  onChange?: (index: number) => void;
  className?: string;
}

export default function SlideBar({
  count = 4,
  activeIndex = 0,
  onChange,
  className = '',
}: SlideBarProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className={`flex w-full items-center justify-center ${className}`}>
      
      <motion.div
        layout
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex w-fit  items-center gap-2 rounded-[20em] bg-transparent p-2 border border-white/30 shadow-sm backdrop-blur-sm transition-colors hover:bg-white/10"
      >
        {Array.from({ length: count }).map((_, index) => {
          const isActive = index === activeIndex;

          return (
            <motion.button
              key={index}
              onClick={() => onChange?.(index)}
              layout
              // Base width is 8px. Hovered width is 16px (100% more).
              animate={{
                width: isHovered ? 16 : 8,
                backgroundColor: isActive ? 'var(--color-accent-green)' : 'rgba(255, 255, 255, 0.6)',
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
                mass: 0.5,
              }}
              // Fixed height ensures the box height never changes during hover
              className="h-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={isActive ? 'true' : 'false'}
            />
          );
        })}
      </motion.div>
    </div>
  );
}