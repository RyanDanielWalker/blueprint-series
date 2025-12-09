import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.home}>
      <div className={styles.container}>
        <h1 className={styles.title}>BluePrint Series</h1>
        <p className={styles.subtitle}>Inspiring conversations with creative leaders</p>
        
        <div className={styles.events}>
          <h2 className={styles.sectionTitle}>Available Events</h2>
          
          <div className={styles.grid}>
            <Link href="/events/rich-tu" className={styles.card}>
              <div className={styles.cardImage}></div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>A Fireside Chat with Rich Tu</h3>
                <p className={styles.cardDate}>March 15, 2024</p>
                <p className={styles.cardLocation}>New York City</p>
              </div>
            </Link>
            
            <Link href="/events/design-thinking" className={styles.card}>
              <div className={styles.cardImage}></div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>Design Thinking Workshop</h3>
                <p className={styles.cardDate}>April 22, 2024</p>
                <p className={styles.cardLocation}>San Francisco</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}