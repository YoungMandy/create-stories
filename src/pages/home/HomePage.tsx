import { Brand } from '../../components/brand/Brand'
import styles from './HomePage.module.css'

const steps = [
  { number: '01', title: '捕捉一颗灵感', description: '一次遇见、一段回忆，或一个突然冒出来的念头，都是故事的种子。' },
  { number: '02', title: '给文字一点时间', description: '从第一句话开始，慢慢梳理思绪，用自己的节奏把故事写下来。' },
  { number: '03', title: '让故事继续生长', description: '回看、打磨、珍藏，让每一段表达成为成长路上的一片新叶。' },
]

export function HomePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Brand />
        <a className={styles.navLink} href="#journey">探索创作旅程 <span aria-hidden="true">↗</span></a>
      </header>
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.intro}>
            <p className={styles.eyebrow}>A LITTLE SEED. A NEW STORY.</p>
            <h1 id="hero-title">每一个故事，<br />都值得<span>生根发芽。</span></h1>
            <p className={styles.description}>给灵感一片土壤，给表达一点空间。<br />在这里，记录生活的细微光亮，让文字陪你慢慢成长。</p>
            <a className={styles.primary} href="#journey">发现故事的起点 <span aria-hidden="true">→</span></a>
            <p className={styles.note}>从一个念头开始，写出属于自己的故事。</p>
          </div>
          <figure className={styles.artwork}>
            <img src="/logo.png" alt="书页上生长的嫩芽，环绕着象征循环与成长的箭头" width="1576" height="1578" />
            <figcaption>ROOTED IN WORDS, GROWING WITH YOU.</figcaption>
          </figure>
        </section>
        <section className={styles.journey} id="journey" aria-labelledby="journey-title">
          <div className={styles.sectionHeading}><p className={styles.eyebrow}>THE CREATIVE JOURNEY</p><h2 id="journey-title">让创作，像生长一样自然。</h2></div>
          <div className={styles.steps}>{steps.map((step) => (
            <article className={styles.step} key={step.number}><span className={styles.number}>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>
          ))}</div>
        </section>
      </main>
      <footer className={styles.footer}><span>Create Stories</span><span>记录 · 表达 · 生长</span></footer>
    </div>
  )
}
