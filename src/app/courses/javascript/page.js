'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from '../course.module.css';
import CodeViewer from '../../components/CodeViewer';

export default function JsCoursePage() {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.navGroup}>
                    <span className={styles.navGroupTitle}>JavaScript Core</span>
                    <Link href="#vars" className={styles.navItem}>Variables & Data Types</Link>
                    <Link href="#functions" className={styles.navItem}>Functions</Link>
                    <Link href="#arrays" className={styles.navItem}>Arrays & Methods</Link>
                    <Link href="#error" className={styles.navItem}>Error Handling</Link>
                    <Link href="#dom" className={styles.navItem}>DOM Manipulation</Link>
                    <Link href="#async" className={styles.navItem}>Async & API</Link>
                </div>
            </aside>

            <main className={styles.content}>
                <header className={styles.header}>
                    <h1 className={styles.title}>JavaScript Programming</h1>
                    <p className={styles.description}>
                        ภาษาหลักของเว็บแอพพลิเคชัน เรียนรู้ Logic, การจัดการข้อมูล และการสร้าง Interactive Features
                    </p>
                </header>

                <section id="vars" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1. Variables (ES6+)</h2>
                    <p className={styles.text}>
                        เลิกใช้ <code>var</code> หันมาใช้ <code>let</code> และ <code>const</code> เพื่อ Scope ที่ปลอดภัยกว่า
                    </p>
                    <CodeViewer
                        language="javascript"
                        code={`const appName = "CodeUp"; // แก้ไขไม่ได้
let users = 100;          // แก้ไขได้

users = 101;
console.log(\`Welcome to \${appName}, Users: \${users}\`);`}
                        output={`Welcome to CodeUp, Users: 101`}
                    />
                </section>
                <section id="arrays" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1.5 Array Methods</h2>
                    <p className={styles.text}>
                        การจัดการข้อมูลใน Array แบบ Modern JavaScript (Map, Filter)
                    </p>
                    <CodeViewer
                        language="javascript"
                        code={`const prices = [100, 200, 300, 50];

// Filter: เลือกเฉพาะราคาที่มากกว่า 100
const expensive = prices.filter(p => p > 100);

// Map: ลดราคา 10%
const discounted = prices.map(p => p * 0.9);

console.log(expensive);
console.log(discounted);`}
                        output={`[200, 300]
[90, 180, 270, 45]`}
                    />
                </section>

                <section id="error" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1.8 Error Handling</h2>
                    <p className={styles.text}>
                        จัดการข้อผิดพลาดเพื่อไม่ให้โปรแกรมพังด้วย <code>try...catch</code>
                    </p>
                    <CodeViewer
                        language="javascript"
                        code={`try {
  // จำลอง Error
  const user = null;
  console.log(user.name); // จะเกิด Error เพราะ user เป็น null
} catch (error) {
  console.log("เกิดข้อผิดพลาด: " + error.message);
} finally {
  console.log("จบการทำงาน");
}`}
                        output={`เกิดข้อผิดพลาด: Cannot read properties of null (reading 'name')
จบการทำงาน`}
                    />
                </section>

                <section id="dom" className={styles.section}>
                    <h2 className={styles.sectionTitle}>2. Interactive DOM</h2>
                    <p className={styles.text}>
                        การเขียน JS เพื่อตอบสนองต่อการกระทำของผู้ใช้ (Event Listeners)
                    </p>
                    <CodeViewer
                        language="javascript"
                        code={`// ฟังก์ชันเปลี่ยนสีพื้นหลัง
function changeColor() {
  const box = document.getElementById('myBox');
  const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
  box.style.backgroundColor = randomColor;
}`}
                        preview={
                            <div style={{ textAlign: 'center', padding: '1rem' }}>
                                <div id="myBox" style={{ width: '100px', height: '100px', background: '#ccc', margin: '0 auto 10px', transition: 'background 0.3s' }}></div>
                                <button onClick={(e) => {
                                    // Simulate direct DOM manipulation in React for demo purposes
                                    const box = e.currentTarget.previousSibling;
                                    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
                                    box.style.backgroundColor = randomColor;
                                }} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>Change Color</button>
                            </div>
                        }
                    />
                </section>

                <section id="async" className={styles.section}>
                    <h2 className={styles.sectionTitle}>3. Async / Await</h2>
                    <p className={styles.text}>
                        การดึงข้อมูลจาก Server โดยไม่ทำให้หน้าเว็บค้าง
                    </p>
                    <CodeViewer
                        language="javascript"
                        code={`async function fetchUser() {
  console.log("Loading...");
  
  // จำลอง Network Request
  await new Promise(r => setTimeout(r, 1000));
  
  const user = { name: "Somchai", role: "Dev" };
  console.log("Got user:", user);
  return user;
}

fetchUser();`}
                        output={`Loading...
(Wait 1s)
Got user: { name: "Somchai", role: "Dev" }`}
                    />
                </section>
            </main>
        </div>
    );
}
