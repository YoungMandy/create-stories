import styles from './Brand.module.css'

export function Brand() {
  return (
    <a className={styles.brand} href="#" aria-label="Create Stories 首页">
      <img src="/logo.png" alt="" width="48" height="48" />
      <span>Create Stories<small>让故事，自然生长</small></span>
    </a>
  )
}
