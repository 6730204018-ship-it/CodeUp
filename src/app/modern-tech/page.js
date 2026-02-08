'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from './modern-tech.module.css';
import CodeViewer from '../components/CodeViewer';

function CounterDemo() {
  const [count, setCount] = useState(0);
  return (
    <button
      onClick={() => setCount(count + 1)}
      style={{
        padding: '0.5rem 1rem',
        fontSize: '1rem',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '0.375rem',
        cursor: 'pointer'
      }}
    >
      จำนวนคลิก: {count}
    </button>
  );
}

export default function ModernTechPage() {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <nav>
          <Link href="#html" className={styles.navItem}>HTML5 (โครงสร้าง)</Link>
          <Link href="#css" className={styles.navItem}>CSS3 (สไตล์)</Link>
          <Link href="#js" className={styles.navItem}>JavaScript (ลอจิก)</Link>
          <Link href="#react" className={styles.navItem}>React (คอมโพเนนต์)</Link>
          <Link href="#nextjs" className={styles.navItem}>Next.js (เฟรมเวิร์ก)</Link>
          <Link href="#ts" className={styles.navItem}>TypeScript (Type Safety)</Link>
        </nav>
      </aside>

      <main className={styles.content}>
        <section id="html" className={styles.section}>
          <h2 className={styles.sectionTitle}>HTML5 - โครงสร้างพื้นฐาน</h2>
          <p className={styles.text}>
            HTML5 เป็นรากฐานของเว็บสมัยใหม่ ใช้สำหรับกำหนดโครงสร้างและเนื้อหาของเว็บไซต์
            ในยุคใหม่เราเน้น Semantic HTML เพื่อการเข้าถึง (Accessibility) และ SEO ที่ดียิ่งขึ้น
          </p>
          <CodeViewer
            language="html"
            code={`<!-- ตัวอย่าง Semantic HTML -->
<article>
  <header>
    <h1>หัวข้อบทความ</h1>
    <p>เผยแพร่เมื่อ: <time datetime="2025-01-01">1 มกราคม 2025</time></p>
  </header>
  <p>เนื้อหาบทความ...</p>
  <footer>
    <p>ผู้เขียน: Admin</p>
  </footer>
</article>`}
            preview={
              <article style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '4px', maxWidth: '300px' }}>
                <header style={{ borderBottom: '1px solid #eee', marginBottom: '0.5rem' }}>
                  <h1 style={{ fontSize: '1.2rem', margin: '0 0 0.5rem' }}>หัวข้อบทความ</h1>
                  <p style={{ fontSize: '0.8rem', color: '#666' }}>เผยแพร่เมื่อ: 1 มกราคม 2025</p>
                </header>
                <p>เนื้อหาบทความ...</p>
                <footer style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
                  <p>ผู้เขียน: Admin</p>
                </footer>
              </article>
            }
          />
        </section>

        <section id="css" className={styles.section}>
          <h2 className={styles.sectionTitle}>CSS3 - การจัดรูปแบบที่ทรงพลัง</h2>
          <p className={styles.text}>
            CSS3 ช่วยให้เราสร้างเลย์เอาต์ที่ซับซ้อนและแอนิเมชั่นที่สวยงามได้โดยไม่ต้องพึ่ง JavaScript มากเกินไป
            ฟีเจอร์อย่าง Flexbox และ Grid ช่วยให้การจัดหน้าเว็บเป็นเรื่องง่าย
          </p>
          <CodeViewer
            language="css"
            code={`/* ตัวอย่าง Flexbox & Grid */
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-5px);
}`}
            preview={
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '1rem' }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{
                    border: '1px solid #ddd',
                    padding: '1rem',
                    borderRadius: '4px',
                    backgroundColor: '#f9f9f9',
                    textAlign: 'center',
                    transition: 'transform 0.2s',
                    cursor: 'pointer'
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    Card {i}
                  </div>
                ))}
              </div>
            }
          />
        </section>

        <section id="js" className={styles.section}>
          <h2 className={styles.sectionTitle}>Modern JavaScript (ES6+)</h2>
          <p className={styles.text}>
            JavaScript สมัยใหม่ (ES6+) มาพร้อมฟีเจอร์ที่ช่วยให้เขียนโค้ดได้สั้นและอ่านง่ายขึ้น
            เช่น Arrow Functions, Destructuring, และ Modules
          </p>
          <CodeViewer
            language="javascript"
            code={`// ตัวอย่าง Modern JavaScript
const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 }
];

// การใช้ Arrow Function และ Map
const userNames = users.map(user => user.name);
console.log(userNames);

// Destructuring
const { name, age } = users[0];
console.log(\`User: \${name}, Age: \${age}\`);`}
            output={`['Alice', 'Bob']
User: Alice, Age: 25`}
          />
        </section>

        <section id="react" className={styles.section}>
          <h2 className={styles.sectionTitle}>React - การสร้าง UI แบบคอมโพเนนต์</h2>
          <p className={styles.text}>
            React เปลี่ยนวิธีที่เราคิดเกี่ยวกับการสร้าง UI โดยการแบ่งหน้าเว็บออกเป็นชิ้นส่วนเล็กๆ ที่เรียกว่า "Components"
            ที่สามารถนำกลับมาใช้ใหม่ได้และจัดการ State ได้อย่างมีประสิทธิภาพ
          </p>
          <CodeViewer
            language="jsx"
            code={`// ตัวอย่าง React Component
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      จำนวนคลิก: {count}
    </button>
  );
}`}
            preview={<CounterDemo />}
          />
        </section>

        <section id="nextjs" className={styles.section}>
          <h2 className={styles.sectionTitle}>Next.js - เฟรมเวิร์กสำหรับ Production</h2>
          <p className={styles.text}>
            Next.js ต่อยอดจาก React ด้วยฟีเจอร์ระดับองค์กร เช่น Server-Side Rendering (SSR),
            Static Site Generation (SSG), และ Routing ในตัว ทำให้เว็บเร็วและรองรับ SEO
          </p>
          <CodeViewer
            language="jsx"
            code={`// ตัวอย่าง Next.js Page (App Router)
import Link from 'next/link';

// Server Component (Default)
export default async function Page() {
  const data = await getData(); // Fetch ข้อมูลบน Server

  return (
    <main>
      <h1>{data.title}</h1>
      <Link href="/about">เกี่ยวกับเรา</Link>
    </main>
  );
}`}
            preview={
              <main style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '4px' }}>
                <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>NextGen Code</h1>
                <a href="/about" style={{ color: '#0070f3', textDecoration: 'underline' }}>เกี่ยวกับเรา</a>
              </main>
            }
          />
        </section>

        <section id="ts" className={styles.section}>
          <h2 className={styles.sectionTitle}>TypeScript - JavaScript ที่ดีกว่า</h2>
          <p className={styles.text}>
            TypeScript เพิ่ม Static Typing ให้กับ JavaScript ช่วยลดข้อผิดพลาด (Bugs) ตั้งแต่ตอนเขียนโค้ด
            และทำให้ Code Editor ช่วยเหลือเราได้ดีขึ้น (IntelliSense)
          </p>
          <CodeViewer
            language="typescript"
            code={`// ตัวอย่าง TypeScript Interface
interface User {
  id: number;
  name: string;
  role: 'admin' | 'user';
}

function getUserInfo(user: User): string {
  return \`User \${user.name} uses \${user.role} role\`;
}

const newUser: User = {
  id: 1,
  name: "John",
  role: "admin"
};
console.log(getUserInfo(newUser));`}
            output={`User John uses admin role`}
          />
        </section>
      </main>
    </div >
  );
}
