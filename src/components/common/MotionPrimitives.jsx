import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_TIMING } from '../../config/theme';

export function Reveal({ children, delay = 0, y = 22, className = '' }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...MOTION_TIMING.reveal, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Tilt3DCard({ children, className = '', maxTilt = 5 }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (x * maxTilt * 2).toFixed(2);
    const rotateX = (-y * maxTilt * 2).toFixed(2);
    setTransform(`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleMouseLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div className="perspective-1000 h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: reduceMotion ? 'none' : transform,
          transition: 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease',
        }}
        className={`h-full will-change-transform ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function PageTransition({ children }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={MOTION_TIMING.pageFade}
    >
      {children}
    </motion.div>
  );
}
