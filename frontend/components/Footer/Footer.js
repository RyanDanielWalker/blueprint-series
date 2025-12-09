import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <h2 className={styles.title}>The BluePrint Series</h2>
        <p className={styles.copyright}>© 2024 THE BLUEPRINT SERIES. ALL RIGHTS RESERVED</p>
      </div>
    </footer>
  );
}