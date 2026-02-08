'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar'; // Ensure Navbar is used if not in layout

// Mock Data for Ready-Made Projects
const PROJECTS = [
    {
        id: 1,
        title: 'Modern E-Commerce',
        description: 'ระบบร้านค้าออนไลน์ครบวงจร รองรับตะกร้าสินค้าและการชำระเงิน',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['Next.js', 'Stripe', 'Tailwind'],
        github: 'https://github.com/vercel/commerce',
        download: '#'
    },
    {
        id: 2,
        title: 'Admin Dashboard Kit',
        description: 'หน้าแดชบอร์ดสำหรับจัดการข้อมูล พร้อมกราฟและตารางสวยงาม',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['React', 'Recharts', 'Material UI'],
        github: 'https://github.com/mui/material-ui/tree/master/docs/data/material/getting-started/templates/dashboard',
        download: '#'
    },
    {
        id: 3,
        title: 'SaaS Landing Page',
        description: 'หน้า Landing Page สำหรับธุรกิจ SaaS พร้อมส่วน Pricing และ Testimonials',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['HTML/CSS', 'Responsive', 'Animation'],
        github: 'https://github.com/cruip/open-react-template',
        download: '#'
    },
    {
        id: 4,
        title: 'Personal Portfolio',
        description: 'เว็บพอร์ตโฟลิโอส่วนตัว โชว์ผลงานและประวัติการทำงาน',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['Next.js', 'Framer Motion'],
        github: 'https://github.com/vercel/next.js/tree/canary/examples/blog-starter',
        download: '#'
    },
    {
        id: 5,
        title: 'AI Image Classifier',
        description: 'โมเดล AI จำแนกรูปภาพด้วย Python และ TensorFlow พร้อม Web Interface',
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['Python', 'TensorFlow', 'Flask'],
        github: 'https://github.com/tensorflow/models',
        download: '#'
    },
    {
        id: 6,
        title: 'Data Analysis Dashboard',
        description: 'แอปพลิเคชันวิเคราะห์ข้อมูลและสร้างกราฟอัตโนมัติด้วย Streamlit',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['Python', 'Pandas', 'Streamlit'],
        github: 'https://github.com/streamlit/streamlit-example',
        download: '#'
    },
    {
        id: 7,
        title: 'Auto Web Scraper',
        description: 'บอทดูดข้อมูลเว็บอัตโนมัติ (Web Scraping) สำหรับเก็บข้อมูลสินค้าหรือข่าวสาร',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['Python', 'Selenium', 'BeautifulSoup'],
        github: 'https://github.com/scrapy/scrapy',
        download: '#'
    },
    {
        id: 8,
        title: 'Real-time Chat App',
        description: 'แอปแชทแบบเรียลไทม์ รองรับห้องแชทและข้อความส่วนตัว',
        image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['Socket.io', 'Node.js', 'React'],
        github: 'https://github.com/adrianhajdin/project_chat_application',
        download: '#'
    },
    {
        id: 9,
        title: 'Mobile Banking UI',
        description: 'หน้าจอแอปธนาคารบนมือถือ ดีไซน์ทันสมัย พร้อม Animation',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['React Native', 'Expo', 'Reanimated'],
        github: 'https://github.com/wcandillon/can-it-be-done-in-react-native',
        download: '#'
    },
    {
        id: 10,
        title: 'Crypto Exchange Dashboard',
        description: 'หน้าเทรดเหรียญคริปโต พร้อมกราฟราคาและตารางซื้อขาย',
        image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        tags: ['Next.js', 'Tailwind', 'Web3'],
        github: 'https://github.com/pancakeswap/pancake-frontend',
        download: '#'
    }
];

export default function ReadyMadePage() {
    return (
        <div style={{ background: '#000', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container" style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto' }}>

                {/* Header */}
                <header style={{ padding: '4rem 0', textAlign: 'center', color: 'white' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>โปรแกรมสำเร็จรูป</h1>
                    <p style={{ fontSize: '1.2rem', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
                        ดาวน์โหลดโปรเจกต์ต้นแบบคุณภาพสูง นำไปต่อยอดได้ทันที ประหยัดเวลาในการเริ่มต้นโปรเจกต์ของคุณ
                    </p>
                </header>

                {/* Project Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {PROJECTS.map((project) => (
                        <div key={project.id} style={{
                            background: '#111',
                            border: '1px solid #333',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            {/* Image Placeholder */}
                            <div style={{ height: '200px', overflow: 'hidden', background: '#222' }}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>

                            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                                    {project.title}
                                </h3>
                                <p style={{ color: '#aaa', marginBottom: '1.5rem', flex: 1, lineHeight: '1.6' }}>
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                    {project.tags.map(tag => (
                                        <span key={tag} style={{
                                            background: '#222',
                                            color: '#ddd',
                                            padding: '4px 10px',
                                            borderRadius: '20px',
                                            fontSize: '0.8rem',
                                            border: '1px solid #444'
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Actions */}
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            flex: 1,
                                            background: '#fff',
                                            color: 'black',
                                            padding: '10px',
                                            borderRadius: '6px',
                                            textAlign: 'center',
                                            textDecoration: 'none',
                                            fontWeight: 'bold',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px'
                                        }}
                                    >
                                        <svg height="20" width="20" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg>
                                        GitHub
                                    </a>
                                    {/* Optional Download Button (if direct file exists) */}
                                    {/* <button style={{ ... }}>Download</button> */}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
