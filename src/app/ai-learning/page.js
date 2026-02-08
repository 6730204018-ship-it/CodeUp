import Link from 'next/link';
import styles from './ai-learning.module.css';
import CodeViewer from '../components/CodeViewer';

export default function AiLearningPage() {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <nav>
                    <Link href="#python" className={styles.navItem}>Python (พื้นฐาน)</Link>
                    <Link href="#ml" className={styles.navItem}>Machine Learning</Link>
                    <Link href="#deep" className={styles.navItem}>Deep Learning</Link>
                    <Link href="#genai" className={styles.navItem}>Generative AI</Link>
                    <Link href="#tools" className={styles.navItem}>AI Tools</Link>
                    <Link href="#cv" className={styles.navItem}>Computer Vision</Link>
                </nav>
            </aside>

            <main className={styles.content}>
                <section id="python" className={styles.section}>
                    <h2 className={styles.sectionTitle}>Python for AI - ภาษาแห่งอนาคต</h2>
                    <p className={styles.text}>
                        Python เป็นภาษาที่ได้รับความนิยมสูงสุดในงาน AI เนื่องจากความง่ายในการเขียนและมีไลบรารีที่ทรงพลังมากมาย
                        เช่น NumPy, Pandas, และ Scikit-learn
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# ตัวอย่าง Python พื้นฐานสำหรับการจัดการข้อมูล
import pandas as pd

# สร้าง DataFrame
data = {
    'ชื่อ': ['Somchai', 'Somsri', 'Somboon'],
    'คะแนน': [85, 92, 78]
}
df = pd.DataFrame(data)

# กรองข้อมูลคนที่ได้คะแนนมากกว่า 80
top_students = df[df['คะแนน'] > 80]
print(top_students)`}
                        output={`      ชื่อ  คะแนน
0  Somchai     85
1   Somsri     92`}
                    />
                </section>

                <section id="ml" className={styles.section}>
                    <h2 className={styles.sectionTitle}>Machine Learning - ให้คอมพิวเตอร์เรียนรู้</h2>
                    <p className={styles.text}>
                        เรียนรู้วิธีสร้างโมเดลที่สามารถเรียนรู้จากข้อมูลและทำการทำนายได้แม่นยำ
                        โดยไม่ต้องเขียนกฎเกณฑ์ตายตัว
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# ตัวอย่างการสร้างโมเดล Linear Regression
from sklearn.linear_model import LinearRegression
import numpy as np

# ข้อมูลฝึกสอน (X = พื้นที่, y = ราคาบ้าน)
X = np.array([[50], [60], [70], [80], [100]])
y = np.array([2.5, 3.0, 3.5, 4.0, 5.0])

# สร้างและเทรนโมเดล
model = LinearRegression()
model.fit(X, y)

# ทำนายราคาบ้านพื้นที่ 90 ตร.ม.
prediction = model.predict([[90]])
print(f"ราคาที่ทำนายได้: {prediction[0]:.2f} ล้านบาท")`}
                        output={`ราคาที่ทำนายได้: 4.50 ล้านบาท`}
                    />
                </section>

                <section id="deep" className={styles.section}>
                    <h2 className={styles.sectionTitle}>Deep Learning - จำลองสมองมนุษย์</h2>
                    <p className={styles.text}>
                        เจาะลึก Neural Networks ที่ซับซ้อน เพื่อแก้ปัญหาที่ยากขึ้น เช่น การจำแนกภาพ (Image Classification)
                        และการประมวลผลภาษาธรรมชาติ (NLP)
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# ตัวอย่าง Neural Network ด้วย TensorFlow/Keras
import tensorflow as tf

model = tf.keras.models.Sequential([
  tf.keras.layers.Dense(128, activation='relu', input_shape=(784,)),
  tf.keras.layers.Dropout(0.2),
  tf.keras.layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])
              
model.summary()`}
                        output={`Model: "sequential"
_________________________________________________________________
 Layer (type)                Output Shape              Param #   
=================================================================
 dense (Dense)               (None, 128)               100480    
                                                                 
 dropout (Dropout)           (None, 128)               0         
                                                                 
 dense_1 (Dense)             (None, 10)                1290      
                                                                 
=================================================================
Total params: 101,770
Trainable params: 101,770
Non-trainable params: 0`}
                    />
                </section>

                <section id="genai" className={styles.section}>
                    <h2 className={styles.sectionTitle}>Generative AI - สร้างสรรค์สิ่งใหม่</h2>
                    <p className={styles.text}>
                        เรียนรู้วิธีใช้งานและ Fine-tune โมเดล LLM (Large Language Models)
                        เพื่อสร้างแอปพลิเคชัน AI ที่โต้ตอบได้เหมือนมนุษย์
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# ตัวอย่างการเรียกใช้ OpenAI API (สมมติ)
import openai

response = openai.ChatCompletion.create(
  model="gpt-4",
  messages=[
        {"role": "system", "content": "คุณเป็นผู้ช่วย AI ที่เชี่ยวชาญด้านโค้ด"},
        {"role": "user", "content": "อธิบาย Recursion ให้เข้าใจง่ายๆ หน่อย"}
    ]
)

print(response.choices[0].message.content)`}
                        output={`Recursion คือการที่ฟังก์ชันเรียกใช้ตัวเองเพื่อแก้ปัญหาที่ซับซ้อนโดยแบ่งเป็นปัญหาย่อยๆ ที่เล็กลง

เช่น การหา Factorial ของ 5:
5! = 5 * 4!
4! = 4 * 3!
...
จนถึง 1! = 1`}
                    />
                </section>

                <section id="tools" className={styles.section}>
                    <h2 className={styles.sectionTitle}>AI Tools - เครื่องมือที่ควรรู้จัก</h2>
                    <p className={styles.text}>
                        นอกจากเขียนโค้ดแล้ว การใช้เครื่องมือสำเร็จรูปก็ช่วยให้งานเสร็จเร็วขึ้น:
                        <br />• <strong>ChatGPT / Claude:</strong> ผู้ช่วยวิเคราะห์และเขียนโค้ด
                        <br />• <strong>Midjourney / Stable Diffusion:</strong> สร้างรูปภาพประกอบ
                        <br />• <strong>Hugging Face:</strong> ศูนย์รวมโมเดลและ Datasets
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# ตัวอย่างการโหลด Dataset จาก Hugging Face
from datasets import load_dataset

# โหลดข้อมูลตัวอย่าง
dataset = load_dataset("rotten_tomatoes")

# ดูตัวอย่างข้อมูล
print(dataset['train'][0])`}
                        output={`{
  'text': 'the rock is destined to be the 21st century\\'s new " conan " and that he\\'s going to make a splash even greater than arnold schwarzenegger , jean-claud van damme or steven segal .', 
  'label': 1
}`}
                    />
                </section>

                <section id="cv" className={styles.section}>
                    <h2 className={styles.sectionTitle}>Computer Vision - ให้คอมพิวเตอร์มองเห็น</h2>
                    <p className={styles.text}>
                        ศาสตร์แห่งการทำให้คอมพิวเตอร์ "มองเห็น" และ "เข้าใจ" ภาพหรือวิดีโอ
                        โดยใช้เครื่องมืออย่าง OpenCV และ Deep Learning Frameworks
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# ตัวอย่างการอ่านและแปลงภาพเป็นขาวดำด้วย OpenCV
import cv2

# อ่านภาพ
img = cv2.imread('image.jpg')

# แปลงเป็นภาพขาวดำ (Grayscale)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# แสดงผล
cv2.imshow('Grayscale', gray)
cv2.waitKey(0)
cv2.destroyAllWindows()`}
                        output={`(Opens a window showing the grayscale image)
[Window Title: Grayscale]`}
                    />
                </section>
            </main>
        </div >
    );
}
