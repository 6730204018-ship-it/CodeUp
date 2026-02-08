import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.nav}>
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logo}>
                    NextGen Code
                </Link>
                <div className={styles.links}>
                    <div className={styles.dropdown}>
                        <span className={styles.link} style={{ cursor: 'pointer' }}>เรียนรู้ ▾</span>
                        <div className={styles.dropdownContent}>
                            <div className={styles.dropdownGroup}>
                                <span className={styles.groupTitle}>Web Development</span>
                                <Link href="/courses/html" className={styles.dropdownItem}>HTML5 Structure</Link>
                                <Link href="/courses/css" className={styles.dropdownItem}>CSS3 Styling</Link>
                                <Link href="/courses/javascript" className={styles.dropdownItem}>JavaScript (ES6+)</Link>
                                <Link href="/courses/react" className={styles.dropdownItem}>React & Next.js</Link>
                            </div>
                            <div className={styles.dropdownGroup}>
                                <span className={styles.groupTitle}>AI & Data</span>
                                <Link href="/courses/python" className={styles.dropdownItem}>Python for AI</Link>
                                <Link href="/ai-learning#ml" className={styles.dropdownItem}>Machine Learning</Link>
                                <Link href="/ai-learning#genai" className={styles.dropdownItem}>Generative AI</Link>

                            </div>
                            <div className={styles.dropdownGroup}>
                                <span className={styles.groupTitle}>Projects</span>
                                <Link href="/projects" className={styles.dropdownItem}>Real World Apps</Link>
                            </div>
                        </div>
                    </div>

                    <div className={styles.dropdown}>
                        <span className={styles.link} style={{ cursor: 'pointer' }}>เครื่องมือ ▾</span>
                        <div className={styles.dropdownContent}>
                            <div className={styles.dropdownGroup}>
                                <Link href="/tools/layout" className={styles.dropdownItem}>ตัวสร้าง Layout</Link>
                                <Link href="/tools/button" className={styles.dropdownItem}>ตัวสร้างปุ่ม (Buttons)</Link>
                            </div>
                        </div>
                    </div>

                    <Link href="/ready-made" className={styles.link}>
                        โปรแกรมสำเร็จรูป
                    </Link>
                </div>
                <Link href="/setup">
                    <button className="btn btn-primary">เริ่มต้นใช้งาน</button>
                </Link>
            </div>
        </nav>
    );
}
