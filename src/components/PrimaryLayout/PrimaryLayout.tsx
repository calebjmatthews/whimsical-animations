import Background from '../Background/Background';
import styles from './primaryLayout.module.css';

const PrimaryLayout = (props: {
  children?: React.ReactNode
}) => {
  const { children } = props;

  return (
    <article className={styles.primaryLayout}>
      <Background />
      <div className={styles.navbar}>
        <a href="/">{`Whimsically Animated`}</a>
        <a href="https://github.com/calebjmatthews/whimsical-animations">{`GitHub Repo`}</a>
      </div>
      {children}
      <div className={styles.footerSpacer} />
    </article>
  );
};

export default PrimaryLayout;