import { useEffect, useState } from 'react';

import ParticleButton from '../ParticleButton/ParticleButton';
import range from '#/utils/range';
const FADE_DURATION = 1200;

const ParticleCleanup = () => {
  const [state, setState] = useState('clean');

  useEffect(() => {
    if (state === 'clean') {
      setState('init');
    }
    else if (state === 'init') {
      const btn = document.querySelector('#particleButton');
      console.log(`btn`, btn);
      if (!btn) return;

      btn.addEventListener('click', () => {
        btn.classList.toggle('liked');

        const isLiked = btn.classList.contains('liked');

        // Bail out early if the user is *undoing* their like.
        // No particles in this case.
        if (!isLiked) {
          return;
        }

        // PARTICLE MAGIC HERE ✨
        const particles = range(5).map(() => {
          const particle = document.createElement('span');
          particle.classList.add('particle');

          particle.style.top = `${Math.random() * 100}%`;
          particle.style.left = `${Math.random() * 100}%`;
          particle.style.animationDuration = `${FADE_DURATION}ms`;

          btn.appendChild(particle);
          return particle;
        });
        window.setTimeout(() => {
          particles.forEach((particle) => particle.remove());
        }, (FADE_DURATION + 200));
      });
    }
  }, [state]);

  return <ParticleButton />;
};

export default ParticleCleanup;