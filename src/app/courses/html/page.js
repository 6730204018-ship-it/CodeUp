'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from '../course.module.css';
import CodeViewer from '../../components/CodeViewer';

export default function HtmlCoursePage() {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.navGroup}>
                    <span className={styles.navGroupTitle}>HTML5 Fundamentals</span>
                    <Link href="#intro" className={styles.navItem}>Introduction</Link>
                    <Link href="#structure" className={styles.navItem}>Document Structure</Link>
                    <Link href="#text" className={styles.navItem}>Text Formatting</Link>
                    <Link href="#forms" className={styles.navItem}>Interactive Forms</Link>
                    <Link href="#lists" className={styles.navItem}>Lists & Tables</Link>
                    <Link href="#media" className={styles.navItem}>Multimedia</Link>
                    <Link href="#seo" className={styles.navItem}>Semantic & SEO</Link>
                </div>
            </aside>

            <main className={styles.content}>
                <header className={styles.header}>
                    <h1 className={styles.title}>HTML5 Mastery</h1>
                    <p className={styles.description}>
                        เรียนรู้โครงสร้างพื้นฐานของเว็บไซต์ ตั้งแต่ Tag ง่ายๆ ไปจนถึง Semantic HTML ขั้นสูง
                        เพื่อสร้างเว็บที่เข้าถึงง่ายและติดอันดับ SEO
                    </p>
                </header>

                <section id="intro" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1. Introduction to HTML</h2>
                    <p className={styles.text}>
                        HTML (HyperText Markup Language) คือภาษาที่ใช้กำหนดโครงสร้างและเนื้อหาของเว็บเพจ
                        เปรียบเสมือน "กระดูก" ของร่างกายมนุษย์
                    </p>
                    <CodeViewer
                        language="html"
                        code={`<!-- องค์ประกอบพื้นฐาน -->
<button>Click Me</button>
<input type="text" placeholder="Enter name" />
<img src="logo.png" alt="Logo" />`}
                        preview={
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '1px solid #eee' }}>
                                <button style={{ padding: '0.5rem 1rem' }}>Click Me</button>
                                <input type="text" placeholder="Enter name" style={{ padding: '0.5rem' }} />
                                <span>[Image Placeholder]</span>
                            </div>
                        }
                    />
                </section>

                <section id="structure" className={styles.section}>
                    <h2 className={styles.sectionTitle}>2. Document Structure</h2>
                    <p className={styles.text}>
                        โครงสร้างมาตรฐานที่ทุกหน้าเว็บต้องมีในยุค HTML5
                    </p>
                    <CodeViewer
                        language="html"
                        code={`<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <title>My First Page</title>
</head>
<body>
    <header>Logo & Nav</header>
    <main>Content Here</main>
    <footer>Copyright 2025</footer>
</body>
</html>`}
                        output={`(Browser Title: My First Page)
[Header: Logo & Nav]
[Main: Content Here]
[Footer: Copyright 2025]`}
                    />
                </section>

                <section id="forms" className={styles.section}>
                    <h2 className={styles.sectionTitle}>3. Interactive Forms</h2>
                    <p className={styles.text}>
                        การรับข้อมูลจากผู้ใช้ด้วย Form Elements ใหม่ๆ ใน HTML5
                    </p>
                    <CodeViewer
                        language="html"
                        code={`<form style="display: flex; flex-direction: column; gap: 1rem; max-width: 300px;">
  <label>
    อีเมล: <input type="email" placeholder="name@example.com" required style="width: 100%; padding: 8px;" />
  </label>
  <label>
    รหัสผ่าน: <input type="password" required style="width: 100%; padding: 8px;" />
  </label>
  <label>
    วันเกิด: <input type="date" style="width: 100%; padding: 8px;" />
  </label>
  <button type="submit" style="background: #0070f3; color: white; border: none; padding: 10px; border-radius: 4px;">สมัครสมาชิก</button>
</form>`}
                        preview={
                            <form onSubmit={(e) => { e.preventDefault(); alert('Form Submitted! (Mock)'); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
                                <label style={{ fontSize: '0.9rem', color: '#333' }}>
                                    อีเมล: <input type="email" placeholder="name@example.com" required style={{ width: '100%', padding: '8px', marginTop: '4px', border: '1px solid #ccc', borderRadius: '4px' }} />
                                </label>
                                <label style={{ fontSize: '0.9rem', color: '#333' }}>
                                    รหัสผ่าน: <input type="password" required style={{ width: '100%', padding: '8px', marginTop: '4px', border: '1px solid #ccc', borderRadius: '4px' }} />
                                </label>
                                <label style={{ fontSize: '0.9rem', color: '#333' }}>
                                    วันเกิด: <input type="date" style={{ width: '100%', padding: '8px', marginTop: '4px', border: '1px solid #ccc', borderRadius: '4px' }} />
                                </label>
                                <button type="submit" style={{ background: '#0070f3', color: 'white', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>สมัครสมาชิก</button>
                            </form>
                        }
                    />
                </section>

                <section id="lists" className={styles.section}>
                    <h2 className={styles.sectionTitle}>4. Lists & Tables</h2>
                    <p className={styles.text}>
                        การจัดลำดับข้อมูลด้วยรายการและตาราง
                    </p>
                    <CodeViewer
                        language="html"
                        code={`<!-- Unordered List -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>

<!-- Ordered List -->
<ol>
  <li>Step 1</li>
  <li>Step 2</li>
</ol>

<!-- Table -->
<table border="1">
  <tr>
    <th>Name</th>
    <th>Role</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>Admin</td>
  </tr>
</table>`}
                        preview={
                            <div style={{ display: 'flex', gap: '2rem', padding: '1rem', border: '1px solid #eee' }}>
                                <div>
                                    <ul style={{ listStyle: 'disc', marginLeft: '1.5rem' }}>
                                        <li>HTML</li>
                                        <li>CSS</li>
                                    </ul>
                                </div>
                                <div>
                                    <ol style={{ listStyle: 'decimal', marginLeft: '1.5rem' }}>
                                        <li>Step 1</li>
                                        <li>Step 2</li>
                                    </ol>
                                </div>
                                <div>
                                    <table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid #ddd' }}>
                                        <thead>
                                            <tr style={{ background: '#f5f5f5' }}>
                                                <th style={{ border: '1px solid #ddd', padding: '4px' }}>Name</th>
                                                <th style={{ border: '1px solid #ddd', padding: '4px' }}>Role</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td style={{ border: '1px solid #ddd', padding: '4px' }}>Alice</td>
                                                <td style={{ border: '1px solid #ddd', padding: '4px' }}>Admin</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        }
                    />
                </section>

                <section id="media" className={styles.section}>
                    <h2 className={styles.sectionTitle}>5. Multimedia</h2>
                    <p className={styles.text}>
                        การแทรกไฟล์เสียง วิดีโอ และ YouTube (iframe)
                    </p>
                    <CodeViewer
                        language="html"
                        code={`<!-- Image -->
<img src="https://via.placeholder.com/150" alt="Placeholder" />

<!-- Video (Mock) -->
<video controls width="250">
  <source src="/media/cc0-videos/flower.mp4" type="video/mp4">
  Sorry, your browser doesn't support embedded videos.
</video>

<!-- YouTube Embed -->
<iframe width="100%" height="200" src="https://www.youtube.com/embed/dQw4w9WgXcQ"></iframe>`}
                        preview={
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
                                <img src="https://via.placeholder.com/150" alt="Placeholder" style={{ borderRadius: '8px' }} />
                                <div style={{ width: '250px', height: '140px', background: '#000', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    [Video Player Placeholder]
                                </div>
                            </div>
                        }
                    />
                </section>

                <section id="seo" className={styles.section}>
                    <h2 className={styles.sectionTitle}>6. Semantic & SEO</h2>
                    <p className={styles.text}>
                        การใช้ Tag สื่อความหมายช่วยให้ Google เข้าใจเว็บเราได้ดีขึ้น
                    </p>
                    <ul className={styles.list}>
                        <li className={styles.listItem}><code>&lt;article&gt;</code> สำหรับเนื้อหาหลัก เช่น บทความข่าว</li>
                        <li className={styles.listItem}><code>&lt;nav&gt;</code> สำหรับเมนูนำทาง</li>
                        <li className={styles.listItem}><code>&lt;aside&gt;</code> สำหรับเนื้อหารอง หรือ Sidebar</li>
                    </ul>
                </section>
            </main>
        </div>
    );
}
