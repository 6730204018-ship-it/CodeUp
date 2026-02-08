'use client';
import { useState } from 'react';
import styles from './layout.module.css';
import CodeViewer from '../../components/CodeViewer';

const LAYOUTS = [
    {
        id: 'sidebar',
        name: 'Sidebar Navigation',
        description: 'เลย์เอาต์ Dashboard ยอดนิยม มีเมนู Sidebar ด้านซ้ายและเนื้อหาหลักด้านขวา',
        code: {
            html: `<div class="container">
  <aside class="sidebar">
    <nav>
      <a href="#">หน้าแรก</a>
      <a href="#">ข้อมูลส่วนตัว</a>
      <a href="#">ตั้งค่า</a>
    </nav>
  </aside>
  <main class="content">
    <h1>เนื้อหาหลัก</h1>
    <p>ใส่เนื้อหาที่เลื่อนได้ที่นี่...</p>
  </main>
</div>`,
            css: `.container {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 250px;
  background: #333;
  color: white;
  padding: 20px;
}
.sidebar a {
  display: block;
  color: white;
  padding: 10px 0;
  text-decoration: none;
}
.content {
  flex: 1;
  padding: 40px;
  background: #f4f4f5;
}`
        },
        preview: (
            <div style={{ display: 'flex', height: '300px', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
                <aside style={{ width: '100px', background: '#333', color: 'white', padding: '10px' }}>
                    <div style={{ padding: '5px 0', borderBottom: '1px solid #555' }}>เมนู</div>
                    <div style={{ padding: '5px 0', borderBottom: '1px solid #555' }}>ตั้งค่า</div>
                </aside>
                <main style={{ flex: 1, padding: '20px', background: '#f4f4f5', color: '#333' }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>เนื้อหาหลัก</h3>
                    <p>พื้นที่นี้จะขยายเต็มส่วนที่เหลือ</p>
                </main>
            </div>
        )
    },
    {
        id: 'grid',
        name: 'Responsive Grid Cards',
        description: 'เลย์เอาต์แบบตารางที่ปรับขนาดอัตโนมัติ เหมาะสำหรับแกลเลอรีหรือรายการสินค้า',
        code: {
            html: `<div class="grid-container">
  <div class="card">สินค้ารายการที่ 1</div>
  <div class="card">สินค้ารายการที่ 2</div>
  <div class="card">สินค้ารายการที่ 3</div>
  <div class="card">สินค้ารายการที่ 4</div>
</div>`,
            css: `.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  padding: 20px;
}
.card {
  background: white;
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}`
        },
        preview: (
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '10px',
                padding: '10px',
                background: '#eee',
                borderRadius: '8px'
            }}>
                {[1, 2, 3].map(i => (
                    <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '4px', textAlign: 'center', border: '1px solid #ddd', color: '#333' }}>
                        สินค้า {i}
                    </div>
                ))}
            </div>
        )
    },
    {
        id: 'holygrail',
        name: 'Holy Grail Layout',
        description: 'โครงสร้างคลาสสิก: ส่วนหัว, ส่วนท้าย, และเนื้อหา 3 คอลัมน์ (เมนู, เนื้อหาหลัก, โฆษณา)',
        code: {
            html: `<div class="container">
  <header>ส่วนหัว</header>
  <div class="body">
    <nav>เมนู</nav>
    <main>เนื้อหาหลัก</main>
    <aside>โฆษณา</aside>
  </div>
  <footer>ส่วนท้าย</footer>
</div>`,
            css: `.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
header, footer {
  background: #444;
  color: white;
  padding: 20px;
}
.body {
  display: flex;
  flex: 1;
}
main {
  flex: 1;
  padding: 20px;
}
nav, aside {
  width: 150px;
  background: #eee;
  padding: 20px;
}`
        },
        preview: (
            <div style={{ display: 'flex', flexDirection: 'column', height: '300px', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', color: '#333' }}>
                <header style={{ background: '#444', color: 'white', padding: '10px', textAlign: 'center' }}>ส่วนหัว</header>
                <div style={{ display: 'flex', flex: 1 }}>
                    <nav style={{ width: '80px', background: '#eee', padding: '10px', borderRight: '1px solid #ddd' }}>เมนู</nav>
                    <main style={{ flex: 1, padding: '10px', background: 'white' }}>เนื้อหาหลัก</main>
                    <aside style={{ width: '80px', background: '#eee', padding: '10px', borderLeft: '1px solid #ddd' }}>โฆษณา</aside>
                </div>
                <footer style={{ background: '#444', color: 'white', padding: '10px', textAlign: 'center' }}>ส่วนท้าย</footer>
            </div>
        )
    }
];

import LayoutBuilder from './LayoutBuilder';

export default function LayoutToolsPage() {
    const [activeLayoutId, setActiveLayoutId] = useState('sidebar');
    const [customCode, setCustomCode] = useState({ html: '', css: '' });

    const activeLayout = LAYOUTS.find(l => l.id === activeLayoutId);
    const isCustom = activeLayoutId === 'custom';

    const renderPreview = () => {
        if (isCustom) {
            return (
                <LayoutBuilder onCodeUpdate={setCustomCode} />
            );
        }
        return activeLayout.preview;
    };

    const getCode = () => {
        if (isCustom) {
            return customCode;
        }
        return activeLayout.code;
    };

    const currentCode = getCode();

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.header}>
                    <h1 className={styles.title}>ตัวสร้าง Layout</h1>
                    <p className={styles.description}>
                        สร้างโครงสร้างเว็บไซต์พร้อมโค้ด HTML/CSS ที่พร้อมใช้งาน
                    </p>
                </div>
                <div className={styles.layoutList}>
                    {LAYOUTS.map(layout => (
                        <button
                            key={layout.id}
                            className={`${styles.layoutBtn} ${activeLayoutId === layout.id ? styles.activeLayoutBtn : ''}`}
                            onClick={() => setActiveLayoutId(layout.id)}
                        >
                            {layout.name}
                        </button>
                    ))}
                    <button
                        className={`${styles.layoutBtn} ${activeLayoutId === 'custom' ? styles.activeLayoutBtn : ''}`}
                        onClick={() => setActiveLayoutId('custom')}
                    >
                        Custom Builder (Drag & Drop)
                    </button>
                </div>
            </aside>

            <main className={styles.content}>
                <div className={styles.header}>
                    <h2 className={styles.title}>{isCustom ? 'Custom Layout Builder' : activeLayout.name}</h2>
                    <p className={styles.description}>
                        {isCustom ? 'ลากและวางส่วนประกอบที่ต้องการเพื่อสร้างหน้าเว็บของคุณเอง' : activeLayout.description}
                    </p>
                </div>

                <div className={styles.layoutPreviewContainer}>
                    {!isCustom && <h3 className={styles.sectionTitle}>ตัวอย่าง (Preview)</h3>}
                    <div style={{ marginBottom: '2rem' }}>
                        {renderPreview()}
                    </div>

                    <h3 className={styles.sectionTitle}>รับโค้ด (Get Code)</h3>
                    <CodeViewer
                        language="html"
                        code={`${currentCode.html}\n\n<style>\n${currentCode.css}\n</style>`}
                        preview={null}
                    />
                </div>
            </main>
        </div>
    );
}
