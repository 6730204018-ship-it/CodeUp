import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    <h4 className={styles.logo}>NextGen Code</h4>
                    <p className={styles.copyright}>© {new Date().getFullYear()} NextGen Code. สงวนลิขสิทธิ์</p>
                </div>
                <div className={styles.links}>
                    <a href="#" className={styles.link}>Twitter</a>
                    <a href="#" className={styles.link}>GitHub</a>
                    <a href="#" className={styles.link}>Discord</a>
                </div>
            </div>
        </footer>
    );
}
