import styles from './Speakers.module.css';

export default function Speakers({ speakers }) {
  return (
    <section className={styles.speakers}>
      <div className={styles.container}>
        <h2 className={styles.title}>Speakers</h2>
        <div className={styles.grid}>
          {speakers.map((speaker, index) => (
            <div key={index} className={styles.speaker}>
              <div className={styles.imageWrapper}>
                <div className={styles.image}></div>
              </div>
              <h3 className={styles.name}>{speaker.name}</h3>
              <p className={styles.speakerTitle}>{speaker.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}