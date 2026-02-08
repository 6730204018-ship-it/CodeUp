'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from '../course.module.css';
import CodeViewer from '../../components/CodeViewer';

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <button onClick={() => setCount(count + 1)} style={{ padding: '0.5rem 1rem', cursor: 'pointer', background: '#0070f3', color: 'white', border: 'none', borderRadius: '4px' }}>
            Count: {count}
        </button>
    );
}

function Toggle() {
    const [isOn, setIsOn] = useState(false);
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
                width: '40px', height: '40px',
                borderRadius: '50%',
                background: isOn ? '#4ade80' : '#f87171',
                boxShadow: isOn ? '0 0 10px #4ade80' : 'none',
                transition: 'all 0.3s'
            }} />
            <button onClick={() => setIsOn(!isOn)} style={{ padding: '0.5rem', cursor: 'pointer' }}>
                Switch {isOn ? 'OFF' : 'ON'}
            </button>
        </div>
    );
}

export default function ReactCoursePage() {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.navGroup}>
                    <span className={styles.navGroupTitle}>React Ecosystem</span>
                    <Link href="#components" className={styles.navItem}>Components & JSX</Link>
                    <Link href="#state" className={styles.navItem}>State (Hooks)</Link>
                    <Link href="#effects" className={styles.navItem}>Side Effects</Link>
                    <Link href="#lists" className={styles.navItem}>Lists & Keys</Link>
                    <Link href="#forms" className={styles.navItem}>Forms</Link>
                    <Link href="#nextjs" className={styles.navItem}>Next.js Features</Link>
                </div>
            </aside>

            <main className={styles.content}>
                <header className={styles.header}>
                    <h1 className={styles.title}>React & Next.js</h1>
                    <p className={styles.description}>
                        ไลบรารีอันดับ 1 ของโลกสำหรับสร้าง User Interface เรียนรู้ Component-based Architecture
                    </p>
                </header>

                <section id="components" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1. Components</h2>
                    <p className={styles.text}>
                        React สร้างจากชิ้นส่วนเล็กๆ ที่นำมาประกอบกันเป็นหน้าเว็บ
                    </p>
                    <CodeViewer
                        language="jsx"
                        code={`function Welcome({ name }) {
  return <h1 style={{ color: '#0070f3' }}>Hello, {name}</h1>;
}

// Usage
<Welcome name="Developer" />`}
                        preview={
                            <div style={{ padding: '1rem', border: '1px solid #eee' }}>
                                <h1 style={{ color: '#0070f3', fontSize: '1.5rem', margin: 0 }}>Hello, Developer</h1>
                            </div>
                        }
                    />
                </section>

                <section id="state" className={styles.section}>
                    <h2 className={styles.sectionTitle}>2. State Management (useState)</h2>
                    <p className={styles.text}>
                        การจัดการข้อมูลที่เปลี่ยนแปลงได้ภายใน Component โดยไม่ต้อง Refresh หน้า
                    </p>
                    <CodeViewer
                        language="jsx"
                        code={`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`}
                        preview={<Counter />}
                    />
                    <br />
                    <p className={styles.text}>ตัวอย่าง Boolean State (Toggle)</p>
                    <CodeViewer
                        language="jsx"
                        code={`function Toggle() {
    const [isOn, setIsOn] = useState(false);
    return (
        <div>
            <div className={isOn ? 'light-on' : 'light-off'} />
            <button onClick={() => setIsOn(!isOn)}>Switch</button>
        </div>
    );
}`}
                        preview={<Toggle />}
                    />
                </section>

                <section id="effects" className={styles.section}>
                    <h2 className={styles.sectionTitle}>3. Side Effects (useEffect)</h2>
                    <p className={styles.text}>
                        การทำงานกับสิ่งที่อยู่นอก React เช่น API Call หรือ Timer
                    </p>
                    <CodeViewer
                        language="jsx"
                        code={`import { useEffect, useState } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => clearInterval(interval); // Cleanup
  }, []);

  return <div>Timer: {seconds}s</div>;
}`}
                        preview={
                            <div style={{ padding: '10px', background: '#f0f0f0', borderRadius: '4px' }}>
                                Timer: (Simulated running...)
                            </div>
                        }
                    />
                </section>

                <section id="lists" className={styles.section}>
                    <h2 className={styles.sectionTitle}>4. Lists & Keys</h2>
                    <p className={styles.text}>
                        การแสดงผลข้อมูลจาก Array โดยใช้ <code>map()</code>
                    </p>
                    <CodeViewer
                        language="jsx"
                        code={`const products = [
  { id: 1, name: 'iPhone' },
  { id: 2, name: 'MacBook' },
  { id: 3, name: 'iPad' }
];

function ProductList() {
  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}`}
                        preview={
                            <ul style={{ listStyle: 'disc', marginLeft: '1.5rem' }}>
                                <li>iPhone</li>
                                <li>MacBook</li>
                                <li>iPad</li>
                            </ul>
                        }
                    />
                </section>

                <section id="forms" className={styles.section}>
                    <h2 className={styles.sectionTitle}>5. Forms</h2>
                    <p className={styles.text}>
                        การจัดการ Input แบบ Controlled Component
                    </p>
                    <CodeViewer
                        language="jsx"
                        code={`function LoginForm() {
  const [email, setEmail] = useState('');

  return (
    <input 
      value={email}
      onChange={e => setEmail(e.target.value)}
      placeholder="Enter email"
    />
  );
}`}
                        preview={
                            <input type="text" placeholder="Enter email" style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }} />
                        }
                    />

                </section>
            </main>
        </div>
    );
}
