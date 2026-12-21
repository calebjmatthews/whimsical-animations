import { useEffect, useState } from 'react';

import LikeButton from '../LikeButton/LikeButton';
import range from '#/utils/range';
import './ParticleDispersion.module.css';
const FADE_DURATION = 750;

const ParticleDispersion = () => {
  const [state, setState] = useState('clean');

  useEffect(() => {
    if (state === 'clean') {
      setState('init');
    }
    else if (state === 'init') {
      const btn = document.querySelector('#particleButton');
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
          particle.classList.add('particle', 'dispersed');

          const r = 50;
          particle.style.setProperty('--p-destination-x', `${r - (Math.random() * r * 2)}px`);
          particle.style.setProperty('--p-destination-y', `${r - (Math.random() * r * 2)}px`);

          // particle.style.top = `${Math.random() * 100}%`;
          // particle.style.left = `${Math.random() * 100}%`;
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

  return <LikeButton />;
};

export default ParticleDispersion;