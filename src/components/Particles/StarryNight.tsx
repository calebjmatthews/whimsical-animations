import range from "#/utils/range";
import styles from "./StarryNight.module.css";

const StarryNight = () => {
  const starryClick = () => {
    const background = document.getElementById('background-twilight');
    if (!background) throw Error('background element missing');
    if (!background.classList.contains('reveal')) {
      background.classList.add('reveal');
    };

    range(10).forEach(() => {
      const star = document.createElement('span');
      star.innerText = `⭐`;
      star.classList.add(styles.star);
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;

      const starContainer = document.getElementById('star-container');
      starContainer?.appendChild(star);
      return star;
    });
  };

  return (
    <>
      <button role="button" onClick={starryClick}>
        Add stars
      </button>
      <div id="star-container" />
    </>
    
  )
};

export default StarryNight;