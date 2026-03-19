import styles from './SectionHead.module.css'

interface Props {
  tag: string
  title: string
  desc?: string
  dark?: boolean
}

export default function SectionHead({ tag, title, desc, dark }: Props) {
  return (
    <div className={`${styles.wrap} ${dark ? styles.dark : ''}`}>
      <div className={styles.eyebrow}>
        <div className={styles.bar} />
        <span className={styles.tag}>{tag}</span>
      </div>
      <h2 className={styles.h2}>{title}</h2>
      {desc && <p className={styles.p}>{desc}</p>}
    </div>
  )
}
