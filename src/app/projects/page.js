'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from './projects.module.css';
import CodeViewer from '../components/CodeViewer';

function CheckoutDemo() {
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);

  const handleCheckout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setComplete(true);
    }, 1500);
  };

  if (complete) {
    return (
      <div style={{ textAlign: 'center', padding: '1rem', color: 'green' }}>
        <h3>✅ Payment Successful!</h3>
        <p>Order ID: cs_test_12345</p>
        <button onClick={() => setComplete(false)} style={{ marginTop: '0.5rem', fontSize: '0.8rem', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}>Reset</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '4px', maxWidth: '300px' }}>
      <h3>Cart Summary</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span>Premium Course</span>
        <span>฿990</span>
      </div>
      <button
        onClick={handleCheckout}
        disabled={loading}
        style={{
          width: '100%',
          padding: '0.5rem',
          backgroundColor: '#635bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.7 : 1
        }}
      >
        {loading ? 'Processing...' : 'Pay ฿990'}
      </button>
    </div>
  );
}

function FeedDemo() {
  const [posts, setPosts] = useState(['Welcome to the community!', 'Just launched my new app 🚀']);

  const addPost = () => {
    const newPosts = [
      'Learning Next.js is fun! 💻',
      'Anyone want to collab on a project?',
      'Check out this cool new feature',
      'CodeUp is awesome!'
    ];
    const randomPost = newPosts[Math.floor(Math.random() * newPosts.length)];
    setPosts([randomPost, ...posts]);
  };

  return (
    <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ddd', borderRadius: '4px', padding: '1rem' }}>
      <button onClick={addPost} style={{ marginBottom: '1rem', padding: '0.25rem 0.5rem', fontSize: '0.8rem', cursor: 'pointer' }}>+ Simulate New Post</button>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {posts.map((post, i) => (
          <div key={i} style={{ padding: '0.5rem', backgroundColor: '#f5f5f5', borderRadius: '4px', animation: 'fadeIn 0.3s' }}>
            {post}
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatbotDemo() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'สวัสดีค่ะ มีอะไรให้ช่วยไหมคะ?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = 'ฉันเป็นบอทตัวอย่าง ยังไม่สามารถตอบคำถามซับซ้อนได้ค่ะ';
      if (userMsg.includes('สวัสดี')) botResponse = 'สวัสดีครับ! ยินดีที่ได้รู้จัก';
      if (userMsg.includes('ราคา')) botResponse = 'คอร์สเรียนของเราเริ่มต้นที่ 990 บาทค่ะ';

      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', maxWidth: '350px' }}>
      <div style={{ height: '200px', overflowY: 'auto', padding: '1rem', backgroundColor: '#f9f9f9', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            backgroundColor: m.role === 'user' ? '#0070f3' : '#e5e5e5',
            color: m.role === 'user' ? 'white' : 'black',
            padding: '0.5rem 0.75rem',
            borderRadius: '16px',
            maxWidth: '80%',
            fontSize: '0.9rem'
          }}>
            {m.text}
          </div>
        ))}
        {isTyping && <div style={{ alignSelf: 'flex-start', color: '#888', fontSize: '0.8rem' }}>Bot is typing...</div>}
      </div>
      <div style={{ padding: '0.5rem', borderTop: '1px solid #ddd', display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="พิมพ์ข้อความ..."
          style={{ flex: 1, padding: '0.25rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button onClick={handleSend} style={{ padding: '0.25rem 0.75rem', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Send</button>
      </div>
    </div>
  );
}

function ProjectCard({ title, desc, link }) {
  return (
    <div className="card" style={{
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      backgroundColor: 'white',
      maxWidth: '300px'
    }}>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ color: '#4b5563', marginBottom: '1rem' }}>{desc}</p>
      <a href={link} style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: '500' }}>
        ดูโปรเจกต์ &rarr;
      </a>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <nav>
          <Link href="#ecommerce" className={styles.navItem}>E-commerce</Link>
          <Link href="#social" className={styles.navItem}>Social App</Link>
          <Link href="#chatbot" className={styles.navItem}>AI Chatbot</Link>
          <Link href="#dashboard" className={styles.navItem}>Admin Dashboard</Link>
          <Link href="#portfolio" className={styles.navItem}>Portfolio Website</Link>
        </nav>
      </aside>

      <main className={styles.content}>
        <section id="ecommerce" className={styles.section}>
          <h2 className={styles.sectionTitle}>Full-Stack E-commerce</h2>
          <p className={styles.text}>
            สร้างแพลตฟอร์มขายของออนไลน์ครบวงจร ด้วย Next.js และ Stripe ตั้งแต่หน้าหน้าร้าน,
            ตะกร้าสินค้า, ไปจนถึงระบบชำระเงินและจัดการคำสั่งซื้อ
          </p>
          <CodeViewer
            language="javascript"
            code={`// ตัวอย่าง API Route สำหรับ Checkout ด้วย Stripe (Next.js)
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  const { items } = await req.json();

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: items.map(item => ({
      price_data: {
        currency: 'thb',
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    })),
    mode: 'payment',
    success_url: \`\${req.headers.get('origin')}/success\`,
    cancel_url: \`\${req.headers.get('origin')}/cancel\`,
  });

  return Response.json({ id: session.id });
}`}
            output={`(API Response)
{ "id": "cs_test_a1b2c3d4e5f6..." }`}
            preview={<CheckoutDemo />}
          />
        </section>

        <section id="social" className={styles.section}>
          <h2 className={styles.sectionTitle}>Social Media App</h2>
          <p className={styles.text}>
            พัฒนาแอปพลิเคชันโซเชียลมีเดียแบบ Real-time ด้วย Supabase และ React
            รองรับการโพสต์, คอมเมนต์, ไลค์ และแจ้งเตือนทันที
          </p>
          <CodeViewer
            language="jsx"
            code={`// ตัวอย่างการ Subscribe ข้อมูลแบบ Real-time (Supabase)
import { createClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

const supabase = createClient('URL', 'ANON_KEY');

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // โหลดโพสต์เริ่มต้น
    fetchPosts();

    // ฟังการเปลี่ยนแปลงในตาราง 'posts'
    const channel = supabase
      .channel('realtime posts')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'posts' }, 
        (payload) => {
          setPosts(current => [payload.new, ...current]);
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  return <div>{/* แสดงผลโพสต์ */}</div>;
}`}
            output={`(Real-time Connection Established)
New Post Recieved: "Hello World!"
New Post Recieved: "Next.js is awesome"`}
            preview={<FeedDemo />}
          />
        </section>

        <section id="chatbot" className={styles.section}>
          <h2 className={styles.sectionTitle}>AI Chatbot for Customer Service</h2>
          <p className={styles.text}>
            สร้างแชทบอทอัจฉริยะที่ตอบคำถามลูกค้าได้ 24 ชั่วโมง โดยใช้ LangChain และ OpenAI API
            เชื่อมต่อกับฐานข้อมูลความรู้ของบริษัท (RAG)
          </p>
          <CodeViewer
            language="javascript"
            code={`// ตัวอย่างการสร้าง Chain ด้วย LangChain
import { ChatOpenAI } from "langchain/chat_models/openai";
import { HumanMessage } from "langchain/schema";

const chat = new ChatOpenAI({
  openAIApiKey: process.env.OPENAI_API_KEY,
  temperature: 0.7,
});

async function getResponse(userInput) {
  const response = await chat.call([
    new HumanMessage(userInput),
  ]);
  return response.content;
}`}
            output={`User: "วิธีรีเซ็ตรหัสผ่านทำยังไง?"
Bot: "คุณสามารถรีเซ็ตรหัสผ่านได้ที่หน้าตั้งค่า > ความปลอดภัย > เปลี่ยนรหัสผ่านค่ะ"`}
            preview={<ChatbotDemo />}
          />
        </section>
        <section id="portfolio" className={styles.section}>
          <h2 className={styles.sectionTitle}>Portfolio Website</h2>
          <p className={styles.text}>
            เว็บไซต์แสดงผลงานส่วนตัวที่สวยงามและดูเป็นมืออาชีพ เพื่อใช้สมัครงานหรือรับงาน Freelance
            รองรับ Responsive Design และ SEO ยอดเยี่ยม
          </p>
          <CodeViewer
            language="jsx"
            code={`// ตัวอย่าง Component Card แสดงผลงาน
export default function ProjectCard({ title, desc, link }) {
  return (
    <div className="card hover:shadow-lg transition">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-gray-600">{desc}</p>
      <a href={link} className="text-blue-500">
        ดูโปรเจกต์ &rarr;
      </a>
    </div>
  );
}`}
            output={`(Renders Card UI)
[ Project Title ]
[ Description text... ]
[ ดูโปรเจกต์ -> ]`}
            preview={
              <ProjectCard
                title="My Personal Website"
                desc="เว็บไซต์แนะนำตัวและรวมผลงานที่ผ่านมา สร้างด้วย Next.js"
                link="#"
              />
            }
          />
        </section>
      </main>
    </div>
  );
}
