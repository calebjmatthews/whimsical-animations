import { useEffect, useState } from 'react';

import styles from './ShimmerParticle.module.css';
const SHIMMER_DURATION = 800;

const ShimmerParticle = () => {
  const [state, setState] = useState('clean');

  useEffect(() => {
    if (state === 'clean') {
      setState('init');
    }
    else if (state === 'init') {
      const btn = document.querySelector('#buy-button');
      if (!btn) return;

      btn.addEventListener('mouseenter', () => {
        const particle = document.createElement('span');
        particle.classList.add('shimmer');
        particle.style.animationDuration = `${SHIMMER_DURATION}px`;

        btn.appendChild(particle);

        window.setTimeout(() => particle.remove(), (SHIMMER_DURATION + 200));
      });
    }
  }, [state]);
  
  return (
    <button id='buy-button' className={styles['buy-button']}>{`Buy now`}</button>
  )
};

export default ShimmerParticle;