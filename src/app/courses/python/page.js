'use client';
import Link from 'next/link';
import styles from '../course.module.css';
import CodeViewer from '../../components/CodeViewer';

export default function PythonCoursePage() {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.navGroup}>
                    <span className={styles.navGroupTitle}>Python for AI</span>
                    <Link href="#basics" className={styles.navItem}>Python Basics</Link>
                    <Link href="#control" className={styles.navItem}>Control Flow</Link>
                    <Link href="#functions" className={styles.navItem}>Functions</Link>
                    <Link href="#pandas" className={styles.navItem}>Data Science (Pandas)</Link>
                    <Link href="#ml" className={styles.navItem}>Machine Learning</Link>
                </div>
            </aside>

            <main className={styles.content}>
                <header className={styles.header}>
                    <h1 className={styles.title}>Python & AI</h1>
                    <p className={styles.description}>
                        ปูพื้นฐานสู่โลก AI ด้วยภาษา Python ตั้งแต่ Syntax เริ่มต้นไปจนถึงการเทรนโมเดล
                    </p>
                </header>

                <section id="basics" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1. Python Basics</h2>
                    <p className={styles.text}>
                        ภาษาที่เขียนง่ายเหมือนภาษาอังกฤษ เหมาะสำหรับผู้เริ่มต้นที่สุด
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# List Comprehension
numbers = [1, 2, 3, 4, 5]
squared = [x**2 for x in numbers]

print(f"Original: {numbers}")
print(f"Squared: {squared}")`}
                        output={`Original: [1, 2, 3, 4, 5]
Squared: [1, 4, 9, 16, 25]`}
                    />

                </section>

                <section id="control" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1.5 Control Flow</h2>
                    <p className={styles.text}>
                        การตัดสินใจ (if/else) และการทำซ้ำ (Loops)
                    </p>
                    <CodeViewer
                        language="python"
                        code={`# For Loop
fruits = ["apple", "banana", "cherry"]
for x in fruits:
  print(x)

# While Loop
i = 1
while i < 3:
  print(i)
  i += 1`}
                        output={`apple
banana
cherry
1
2`}
                    />
                </section>

                <section id="functions" className={styles.section}>
                    <h2 className={styles.sectionTitle}>1.8 Functions</h2>
                    <p className={styles.text}>
                        การสร้างชุดคำสั่งเพื่อเรียกใช้ซ้ำ
                    </p>
                    <CodeViewer
                        language="python"
                        code={`def greet(name, time="Morning"):
    return f"Good {time}, {name}!"

print(greet("Somchai"))
print(greet("Alice", "Evening"))`}
                        output={`Good Morning, Somchai!
Good Evening, Alice!`}
                    />
                </section>

                <section id="pandas" className={styles.section}>
                    <h2 className={styles.sectionTitle}>2. Pandas for Data Science</h2>
                    <p className={styles.text}>
                        การจัดการข้อมูลแบบตาราง (DataFrame) ที่เร็วและง่ายดาย
                    </p>
                    <CodeViewer
                        language="python"
                        code={`import pandas as pd

data = {
    'Product': ['Apple', 'Banana', 'Cherry'],
    'Price': [10, 5, 20],
    'Stock': [100, 200, 50]
}
df = pd.DataFrame(data)

# หาผลรวมมูลค่าสินค้าทั้งหมด
total_value = (df['Price'] * df['Stock']).sum()
print(df)
print(f"\\nTotal Inventory Value: {total_value} THB")`}
                        output={`  Product  Price  Stock
0   Apple     10    100
1  Banana      5    200
2  Cherry     20     50

Total Inventory Value: 3000 THB`}
                    />
                </section>

                <section id="ml" className={styles.section}>
                    <h2 className={styles.sectionTitle}>3. Machine Learning Concept</h2>
                    <p className={styles.text}>
                        การสอนให้คอมพิวเตอร์เรียนรู้จากข้อมูล (Supervised Learning)
                    </p>
                    <CodeViewer
                        language="python"
                        code={`from sklearn import tree

# Features: [Weight (g), Texture (0=Smooth, 1=Bumpy)]
features = [[140, 1], [130, 1], [150, 0], [170, 0]]
# Labels: ["Orange", "Orange", "Apple", "Apple"]
labels = [0, 0, 1, 1]

clf = tree.DecisionTreeClassifier()
clf = clf.fit(features, labels)

# Predict: 150g, Bumpy?
print(clf.predict([[150, 1]]))`}
                        output={`[0]
(Predicted: "Orange")`}
                    />
                </section>
            </main>
        </div >
    );
}
