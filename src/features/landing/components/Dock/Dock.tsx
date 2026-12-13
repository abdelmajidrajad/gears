'use client';

import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
  type SpringOptions,
  AnimatePresence
} from 'motion/react';
import React, { Children, cloneElement, useEffect, useMemo, useRef, useState } from 'react';

export type DockItemData = {
  icon: React.ReactNode;
  label: React.ReactNode;
  onClick: () => void;
  className?: string;
};

export type DockProps = {
  items: DockItemData[];
  className?: string;
  distance?: number;
  panelWidth?: number;
  baseItemSize?: number;
  dockWidth?: number;
  magnification?: number;
  spring?: SpringOptions;
  activeIndex?: number;
};

type DockItemProps = {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  mouseY: MotionValue<number>;
  spring: SpringOptions;
  distance: number;
  baseItemSize: number;
  magnification: number;
  label?: React.ReactNode;
  isActive?: boolean;
};

function DockItem({
  children,
  className = '',
  onClick,
  mouseY,
  spring,
  distance,
  magnification,
  baseItemSize,
  label,
  isActive = false
}: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isHovered = useMotionValue(0);

  // Track active state as a MotionValue so we can combine it with targetSize.
  const isActiveMV = useMotionValue(isActive ? 1 : 0);
  useEffect(() => {
    isActiveMV.set(isActive ? 1 : 0);
  }, [isActive, isActiveMV]);

  const mouseDistance = useTransform(mouseY, val => {
    const rect = ref.current?.getBoundingClientRect() ?? {
      y: 0,
      height: baseItemSize
    };
    return val - rect.y - baseItemSize / 2;
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, magnification, baseItemSize]
  );

  // Combine the active state and hover target into a single MotionValue<number>.
  const combinedSize = useTransform(
    [isActiveMV, targetSize],
    ([active, size]: number[]) => (active ? magnification : size)
  );

  const size = useSpring(combinedSize, spring);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <motion.div
      ref={ref}
      style={{
        width: size,
        height: size
      }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onFocus={() => isHovered.set(1)}
      onBlur={() => isHovered.set(0)}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex items-center justify-center rounded-xl transition-all transform-gpu will-change-transform ${isActive ? 'dock-item-active bg-brand-indigo text-white shadow-lg' : 'border border-white/40 bg-white shadow-sm text-secondary-gray'} ${className}`}
      tabIndex={0}
      role="button"
      aria-haspopup="true"
      aria-label={typeof label === 'string' ? label : undefined}
    >
      {Children.map(children, child =>
        React.isValidElement(child)
          ? cloneElement(child as React.ReactElement<{ isHovered?: MotionValue<number> }>, { isHovered })
          : child
      )}
    </motion.div>
  );
}

type DockLabelProps = {
  className?: string;
  children: React.ReactNode;
  isHovered?: MotionValue<number>;
};

function DockLabel({ children, className = '', isHovered }: DockLabelProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHovered) return;
    const unsubscribe = isHovered.on('change', latest => {
      setIsVisible(latest === 1);
    });
    return () => unsubscribe();
  }, [isHovered]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: 10 }}
          exit={{ opacity: 0, x: 0 }}
          transition={{ duration: 0.2 }}
          className={`${className} absolute end-full me-2 top-1/2 w-fit whitespace-pre rounded-md border border-divider bg-white px-2 py-0.5 md-typescale-label-medium text-secondary-gray -translate-y-1/2`}
          role="tooltip"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type DockIconProps = {
  className?: string;
  children: React.ReactNode;
  isHovered?: MotionValue<number>;
};

function DockIcon({ children, className = '' }: DockIconProps) {
  return <div className={`flex items-center justify-center size-full ${className}`}>{children}</div>;
}

export default function Dock({
  items,
  className = '',
  spring = { mass: 0.05, stiffness: 350, damping: 18 },
  magnification = 60,
  distance = 150,
  panelWidth = 68,
  baseItemSize = 50,
  activeIndex = -1
}: DockProps) {
  const mouseY = useMotionValue(Infinity);
  const isHovered = useMotionValue(0);

  // Vertical-only dynamic sizing. NO width is ever animated.
  // Must stay in sync with the className below: gap-3 (12px) and py-3 (12px top + 12px bottom = 24px).
  const gapSize = 12;
  const verticalPadding = 24;

  // 1. Resting height — derived strictly from items.length so it scales with any count.
  //    Formula: (items * baseItemSize) + ((items - 1) * gapSize) + verticalPadding
  const panelHeight = useMemo(() => {
    return (items.length * baseItemSize) + ((items.length - 1) * gapSize) + verticalPadding;
  }, [items.length, baseItemSize]);

  // 2. Max expanded height — accounts for the largest magnified item overflowing on both ends.
  const maxHeight = useMemo(() => {
    return panelHeight + (magnification - baseItemSize) * 2;
  }, [panelHeight, magnification, baseItemSize]);

  // 3. Animate HEIGHT (never width) between resting and expanded states.
  const heightRange = useTransform(isHovered, [0, 1], [panelHeight, maxHeight]);
  const animatedHeight = useSpring(heightRange, spring);

  return (
    <motion.div
      // Width is fixed (panelWidth); only height is animated.
      style={{ width: panelWidth, height: animatedHeight }}
      onMouseMove={({ pageY }) => {
        isHovered.set(1);
        mouseY.set(pageY);
      }}
      onMouseLeave={() => {
        isHovered.set(0);
        mouseY.set(Infinity);
      }}
      className={`${className} flex flex-col items-center justify-center gap-3 py-3 px-2 transform-gpu will-change-transform`}
      role="toolbar"
      aria-label="Application dock"
    >
      {items.map((item, index) => (
        <DockItem
          key={index}
          onClick={item.onClick}
          className={item.className}
          mouseY={mouseY}
          spring={spring}
          distance={distance}
          magnification={magnification}
          baseItemSize={baseItemSize}
          label={item.label}
          isActive={activeIndex === index}
        >
          <DockIcon>{item.icon}</DockIcon>
          <DockLabel>{item.label}</DockLabel>
        </DockItem>
      ))}
    </motion.div>
  );
}