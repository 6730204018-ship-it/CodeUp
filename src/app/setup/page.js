import Link from 'next/link';
import styles from './setup.module.css';
import CodeViewer from '../components/CodeViewer';

export default function SetupPage() {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <nav>
                    <Link href="#vscode" className={styles.navItem}>VS Code</Link>
                    <Link href="#node" className={styles.navItem}>Node.js</Link>
                    <Link href="#git" className={styles.navItem}>Git & GitHub</Link>
                    <Link href="#python" className={styles.navItem}>Python</Link>
                    <Link href="#docker" className={styles.navItem}>Docker</Link>
                </nav>
            </aside>

            <main className={styles.content}>
                <section id="vscode" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1. Visual Studio Code (VS Code)</h2>
                    <p className={styles.text}>
                        เครื่องมือเขียนโค้ดที่ยอดเยี่ยมที่สุด ฟรีและรองรับทุกภาษา ดาวน์โหลดได้ที่ <a href="https://code.visualstudio.com" target="_blank" style={{ textDecoration: 'underline' }}>code.visualstudio.com</a>
                    </p>
                    <div className={styles.text}>
                        <strong>Extensions ที่แนะนำ:</strong>
                        <ul>
                            <li>• ES7+ React/Redux/React-Native snippets</li>
                            <li>• Prettier - Code formatter</li>
                            <li>• Live Server (สำหรับ HTML/CSS พื้นฐาน)</li>
                            <li>• Tailwind CSS IntelliSense</li>
                        </ul>
                    </div>
                </section>

                <section id="node" className={styles.section}>
                    <h2 className={styles.sectionTitle}>2. Node.js (สำหรับ JavaScript/Next.js)</h2>
                    <p className={styles.text}>
                        จำเป็นสำหรับการรัน JavaScript นอกเบราว์เซอร์และการใช้เครื่องมืออย่าง npm ดาวน์โหลดเวอร์ชัน <strong>LTS (Long Term Support)</strong> ที่ <a href="https://nodejs.org" target="_blank" style={{ textDecoration: 'underline' }}>nodejs.org</a>
                    </p>
                    <p className={styles.text}>ตรวจสอบการติดตั้ง:</p>
                    <CodeViewer
                        language="bash"
                        code={`# เปิด Terminal (Command Prompt หรือ PowerShell) แล้วพิมพ์:
node -v
# ควรจะขึ้นเวอร์ชัน เช่น v20.10.0

npm -v
# ควรจะขึ้นเวอร์ชันของ npm`}
                        output={`v20.10.0
10.2.3`}
                    />
                </section>

                <section id="git" className={styles.section}>
                    <h2 className={styles.sectionTitle}>3. Git & GitHub</h2>
                    <p className={styles.text}>
                        ใช้สำหรับจัดการเวอร์ชันของโค้ดและเก็บโปรเจกต์ออนไลน์
                        <br />1. ดาวน์โหลด Git ที่ <a href="https://git-scm.com" target="_blank" style={{ textDecoration: 'underline' }}>git-scm.com</a>
                        <br />2. สร้างบัญชี GitHub ที่ <a href="https://github.com" target="_blank" style={{ textDecoration: 'underline' }}>github.com</a>
                    </p>
                    <p className={styles.text}>ตั้งค่าครั้งแรก:</p>
                    <CodeViewer
                        language="bash"
                        code={`git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"`}
                        output={`(No output returned. Configuration saved.)`}
                    />
                </section>

                <section id="python" className={styles.section}>
                    <h2 className={styles.sectionTitle}>4. Python (สำหรับ AI & Data)</h2>
                    <p className={styles.text}>
                        ดาวน์โหลด Python เวอร์ชันล่าสุดได้ที่ <a href="https://www.python.org" target="_blank" style={{ textDecoration: 'underline' }}>python.org</a>
                        <br /><strong>สำคัญ:</strong> ตอนติดตั้งบน Windows อย่าลืมติ๊กถูกที่ช่อง "Add Python to PATH"
                    </p>
                    <p className={styles.text}>ตรวจสอบการติดตั้ง:</p>
                    <CodeViewer
                        language="bash"
                        code={`python --version
# หรือบางเครื่องอาจต้องใช้
python3 --version`}
                        output={`Python 3.12.0`}
                    />
                </section>
                <section id="docker" className={styles.section}>
                    <h2 className={styles.sectionTitle}>5. Docker (Containerization)</h2>
                    <p className={styles.text}>
                        ช่วยจำลองสภาพแวดล้อม (Environment) ให้เหมือนกันทุกเครื่อง ไม่ว่าจะรันบนเครื่องใคร
                        ดาวน์โหลด Docker Desktop ได้ที่ <a href="https://www.docker.com" target="_blank" style={{ textDecoration: 'underline' }}>docker.com</a>
                    </p>
                    <p className={styles.text}>คำสั่งพื้นฐาน:</p>
                    <CodeViewer
                        language="bash"
                        code={`# ตรวจสอบเวอร์ชัน
docker --version

# รัน Hello World เพื่อทดสอบ
docker run hello-world

# สร้าง Container จาก Image (เช่น MySQL)
docker run --name my-db -e MYSQL_ROOT_PASSWORD=secret -d mysql:latest`}
                        output={`Docker version 24.0.0, build 12345
...
Hello from Docker!
This message shows that your installation appears to be working correctly.
...
(Container ID created)`}
                    />
                </section>
            </main>
        </div>
    );
}
