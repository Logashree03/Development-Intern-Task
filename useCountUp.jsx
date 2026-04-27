import { useEffect, useState } from 'react';
import { animate, useMotionValue } from 'framer-motion';

export default function useCountUp(target, duration = 1.4) {
  const motionValue = useMotionValue(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(motionValue, target, {
      duration,
      ease: 'easeOut',
    });

    const unsubscribe = motionValue.on('change', latest => {
      const isFraction = Number(target) !== Math.floor(target);
      setCount(isFraction ? Number(latest.toFixed(1)) : Math.round(latest));
    });

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [motionValue, target, duration]);

  return count;
}
