import styles from './Agenda.module.css';

export default function Agenda({ items }) {
  return (
    <section className={styles.agenda}>
      <div className={styles.container}>
        <h2 className={styles.title}>Agenda</h2>
        <div className={styles.timeline}>
          {items.map((item, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.timeWrapper}>
                <div className={styles.time}>{item.time}</div>
                <div className={styles.connector}></div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
                <div className={styles.location}>{item.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}