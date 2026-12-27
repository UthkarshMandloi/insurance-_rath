import React, { useEffect, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

interface PointsCounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export const PointsCounter: React.FC<PointsCounterProps> = ({
  value,
  suffix = '',
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    const controls = animate(displayValue, value, {
      duration: 0.65,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, prefersReduced]);

  return (
    <span className={className}>
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
};
