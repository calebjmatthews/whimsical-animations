import { useEffect, useState } from 'react';

import ParticleButton from '../ParticleButton/ParticleButton';
import range from '#/utils/range';

const ParticleGeneration = () => {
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
        range(5).forEach(() => {
          const particle = document.createElement('span');
          particle.classList.add('particle');

          particle.style.top = `${Math.random() * 100}%`;
          particle.style.left = `${Math.random() * 100}%`;

          btn.appendChild(particle);
        });
      });
    }
  }, [state]);

  return <ParticleButton />;
};

export default ParticleGeneration;