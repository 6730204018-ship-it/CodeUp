import Link from 'next/link';
import styles from './Features.module.css';

export default function Features() {
    return (
        <section className={styles.section} id="learn">
            <div className="container">
                <h2 className={styles.title}>ทำไมต้อง NextGen Code?</h2>
                <div className={styles.grid}>
                    <Link href="/ai-learning" className={styles.cardLink}>
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>สร้าง AI ด้วย Python</h3>
                            <p className={styles.cardText}>
                                เรียนรู้วิธีเขียนโค้ดเพื่อสร้าง AI และ Machine Learning โมเดลของคุณเองด้วยภาษา Python
                            </p>
                        </div>
                    </Link>
                    <Link href="/modern-tech" className={styles.cardLink}>
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>เทคโนโลยีทันสมัย</h3>
                            <p className={styles.cardText}>
                                เรียนรู้เฟรมเวิร์กและเครื่องมือล่าสุด: Next.js, React, Node.js, Python และอื่นๆ
                            </p>
                        </div>
                    </Link>
                    <Link href="/projects" className={styles.cardLink}>
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>สร้างโปรเจกต์จริง</h3>
                            <p className={styles.cardText}>
                                ลืมทฤษฎีที่น่าเบื่อไปได้เลย สร้างแอปพลิเคชันที่ใช้งานได้จริงและสร้างพอร์ตโฟลิโอของคุณ
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}
