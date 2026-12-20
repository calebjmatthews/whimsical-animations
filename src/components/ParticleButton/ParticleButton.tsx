import { useEffect, useState } from 'react';
import styles from './particleButton.module.css';
import range from '#/utils/range';

const ParticleButton = () => {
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

  return (
    <button id="particleButton" className={styles.particleButton}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M3.68546 6.43796C8.61936 2.29159 11.8685 8.4309 12.0406 8.4309C12.2126 8.43091 15.4617 2.29159 20.3956 6.43796C26.8941 11.8991 13.5 22.8215 12.0406 22.8215C10.5811 22.8215 -2.81297 11.8991 3.68546 6.43796Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className={styles.visuallyHidden}>Like this post</span>
    </button>
  );
};

export default ParticleButton;