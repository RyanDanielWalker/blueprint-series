import styles from './Introduction.module.css';

export default function Introduction({ title, description }) {
  return (
    < section className ={ styles.introduction}>
      < div className ={ styles.container}>
        < h3 className ={ styles.label}>{ title}</ h3 >
        < p className ={ styles.description}>{ description}</ p >
      </ div >
    </ section >
  );
}