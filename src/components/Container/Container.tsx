import styles from './container.module.css';

const Container = (props: {
  children?: React.ReactNode
}) => {
  const { children } = props;

  return (
    <div className={styles.container}>
      {children}
    </div>
  );
};

export default Container;