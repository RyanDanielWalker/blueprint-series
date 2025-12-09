import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.logo}>BluePrint Series</h1>
        <nav className={styles.nav}>
          <a href="#" className={styles.navLink}>EVENTS</a>
          <a href="#" className={styles.navLink}>AGENDA</a>
          <a href="#" className={styles.navLink}>SPEAKERS</a>
          <button className={styles.getTickets}>GET TICKETS</button>
        </nav>
      </div>
    </header>
  );
}