import styles from './Hero.module.css';

export default function Hero({ title, date, location }) {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <div className={styles.pattern}></div>
      </div>
      <div className={styles.content}>
        <div className={styles.tag}>FIFA WORLD</div>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.meta}>
          <span>{date}</span>
          <span className={styles.dot}>•</span>
          <span>{location}</span>
        </div>
      </div>
      <div className={styles.sidebar}>
        <div className={styles.speakerCard}>
          <div className={styles.speakerImage}></div>
          <div className={styles.speakerInfo}>
            <div className={styles.speakerName}>Rich Tu</div>
            <div className={styles.speakerTitle}>Designer</div>
          </div>
        </div>
      </div>
    </section>
  );
}