import styles from './background.module.css';

const Background = () => {
  return (
    <>
      <div
        id="background-default"
        className={`${styles.background}
        ${styles['background-default']}`}
      />
      <div
        id="background-twilight"
        className={`${styles.background} ${styles['background-twilight']}`}
      />
    </>
  );
};

export default Background;