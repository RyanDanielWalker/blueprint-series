import styles from './EventDetails.module.css';

export default function EventDetails({ introTitle, introDescription, pastEventsTitle, pastEventsImages }) {
  return (
    <section className={styles.eventDetails}>
      <div className={styles.container}>
        <h2 className={styles.title}>The Event</h2>
        
        <div className={styles.content}>
          <div className={styles.textContent}>
            <h3 className={styles.label}>{introTitle}</h3>
            <p className={styles.description}>{introDescription}</p>
            
            <div className={styles.pastEvents}>
              <h3 className={styles.label}>{pastEventsTitle}</h3>
            </div>
          </div>
          
          <div className={styles.imageContent}>
            <div className={styles.mainImage}></div>
          </div>
        </div>
        
        <div className={styles.gallery}>
          {pastEventsImages.map((image, index) => (
            <div key={index} className={styles.galleryImage}></div>
          ))}
        </div>
      </div>
    </section>
  );
}