import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.content}`}>
                <h1 className={styles.title}>
                    เป็นเซียนแห่งอนาคตด้วย <br />
                    <span className={styles.highlight}>โค้ด & AI</span>
                </h1>
                <p className={styles.subtitle}>
                    NextGen Code คือประตูสู่ความเชี่ยวชาญด้านการเขียนโปรแกรมและปัญญาประดิษฐ์ขั้นสูง
                    มาร่วมปฏิวัติวงการไปกับเรา
                </p>
                <div className={styles.actions}>
                    <button className="btn btn-primary">เริ่มเรียนเลย</button>
                    <button className="btn">ดูคอร์สเรียน</button>
                </div>
            </div>
            <div className={styles.background}>
                <div className={styles.grid}></div>
            </div>
        </section>
    );
}
