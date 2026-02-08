'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from '../course.module.css';
import CodeViewer from '../../components/CodeViewer';

export default function CssCoursePage() {
    const [activeTab, setActiveTab] = useState('flex');

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.navGroup}>
                    <span className={styles.navGroupTitle}>CSS3 Styling</span>
                    <Link href="#boxmodel" className={styles.navItem}>The Box Model</Link>
                    <Link href="#flexbox" className={styles.navItem}>Flexbox Layout</Link>
                    <Link href="#grid" className={styles.navItem}>CSS Grid</Link>
                    <Link href="#position" className={styles.navItem}>Positioning</Link>
                    <Link href="#responsive" className={styles.navItem}>Responsive Design</Link>
                    <Link href="#animation" className={styles.navItem}>Animations</Link>
                </div>
            </aside>

            <main className={styles.content}>
                <header className={styles.header}>
                    <h1 className={styles.title}>CSS3 Styling</h1>
                    <p className={styles.description}>
                        เปลี่ยนเว็บธรรมดาให้สวยงามระดับโลก เรียนรู้การจัดเลย์เอาต์ Animation และการตกแต่งทุกจุดพิกเซล
                    </p>
                </header>

                <section id="boxmodel" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1. The Box Model</h2>
                    <p className={styles.text}>
                        ทุก Element ในเว็บคือสี่เหลี่ยม ประกอบด้วย Content, Padding, Border, และ Margin
                    </p>
                    <CodeViewer
                        language="css"
                        code={`.box {
  width: 200px;
  padding: 20px;       /* พื้นที่ภายใน */
  border: 5px solid #0070f3; /* เส้นขอบ */
  margin: 20px;        /* พื้นที่ภายนอก */
  background-color: #e0f2fe;
}`}
                        preview={
                            <div style={{ padding: '20px', border: '1px dashed #ccc' }}>
                                <div style={{ width: '200px', padding: '20px', border: '5px solid #0070f3', margin: '20px', backgroundColor: '#e0f2fe', textAlign: 'center' }}>
                                    I am a Box!
                                </div>
                            </div>
                        }
                    />
                </section>

                <section id="flexbox" className={styles.section}>
                    <h2 className={styles.sectionTitle}>2. Flexbox Layout</h2>
                    <p className={styles.text}>
                        เครื่องมือจัดเลย์เอาต์แบบ 1 มิติ ที่ขาดไม่ได้สำหรับการทำ Responsive
                    </p>
                    <CodeViewer
                        language="css"
                        code={`.container {
  display: flex;
  justify-content: space-between; /* กระจายแนวนอน */
  align-items: center;    /* จัดกึ่งกลางแนวตั้ง */
  gap: 1rem;
}`}
                        preview={
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
                                <div style={{ width: '50px', height: '50px', background: '#ff0080', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</div>
                                <div style={{ width: '50px', height: '80px', background: '#7928ca', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</div>
                                <div style={{ width: '50px', height: '50px', background: '#0070f3', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</div>
                            </div>
                        }
                    />
                </section>

                <section id="position" className={styles.section}>
                    <h2 className={styles.sectionTitle}>4. Positioning</h2>
                    <p className={styles.text}>
                        ควบคุมตำแหน่งอิสระด้วย <code>relative</code>, <code>absolute</code>, และ <code>fixed</code>
                    </p>
                    <CodeViewer
                        language="css"
                        code={`.parent {
  position: relative;
  height: 100px;
  background: #eee;
}

.child {
  position: absolute;
  top: 10px;
  right: 10px; /* ชิดขวาบน */
  background: red;
  color: white;
  padding: 5px;
}`}
                        preview={
                            <div style={{ position: 'relative', height: '100px', background: '#eee', borderRadius: '4px' }}>
                                <span style={{ padding: '10px', color: '#888' }}>Parent (Relative)</span>
                                <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'red', color: 'white', padding: '5px', borderRadius: '4px' }}>
                                    Absolute Child
                                </div>
                            </div>
                        }
                    />
                </section>

                <section id="responsive" className={styles.section}>
                    <h2 className={styles.sectionTitle}>5. Responsive Design</h2>
                    <p className={styles.text}>
                        ทำให้เว็บสวยบนมือถือด้วย Media Queries
                    </p>
                    <CodeViewer
                        language="css"
                        code={`/* มือถือ (หน้าจอเล็กกว่า 600px) */
@media (max-width: 600px) {
  .box {
    background-color: lightblue;
    font-size: 14px;
  }
}

/* Desktop */
.box {
  background-color: lightgreen;
  font-size: 18px;
}`}
                        preview={
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ padding: '20px', background: 'lightgreen', borderRadius: '8px' }}>
                                    Resize window to see change (Simulated)
                                </div>
                            </div>
                        }
                    />
                </section>

                <section id="animation" className={styles.section}>
                    <h2 className={styles.sectionTitle}>3. Animations</h2>
                    <p className={styles.text}>
                        ระบบตาราง 2 มิติที่ทรงพลังที่สุดสำหรับการแบ่งหน้าเว็บ
                    </p>
                    <CodeViewer
                        language="css"
                        code={`.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 คอลัมน์เท่ากัน */
  gap: 10px;
}

.item {
  background: #fff;
  padding: 20px;
  border: 1px solid #ddd;
}`}
                        preview={
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', padding: '10px', background: '#eee' }}>
                                <div style={{ background: 'white', padding: '20px', textAlign: 'center' }}>1</div>
                                <div style={{ background: 'white', padding: '20px', textAlign: 'center' }}>2</div>
                                <div style={{ background: 'white', padding: '20px', textAlign: 'center' }}>3</div>
                                <div style={{ background: 'white', padding: '20px', textAlign: 'center' }}>4</div>
                                <div style={{ background: 'white', padding: '20px', textAlign: 'center' }}>5</div>
                                <div style={{ background: 'white', padding: '20px', textAlign: 'center' }}>6</div>
                            </div>
                        }
                    />
                </section>
            </main>
        </div>
    );
}
