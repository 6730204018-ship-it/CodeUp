'use client';
import { useState, useEffect } from 'react';
import { DndContext, closestCenter, DragOverlay } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import styles from './builder.module.css';

// Component Definitions
const COMPONENTS = [
    { id: 'nav-basic', type: 'nav', name: 'Navbar (Basic)', html: `<nav class="navbar">\n  <div class="logo">Logo</div>\n  <div class="links">\n    <a href="#">Home</a>\n    <a href="#">About</a>\n  </div>\n</nav>`, css: `.navbar { display: flex; justify-content: space-between; padding: 1rem 2rem; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }\n.navbar a { margin-left: 1rem; color: #333; text-decoration: none; }` },
    { id: 'header-dark', type: 'header', name: 'Header (Dark)', html: `<header class="header-dark">\n  <h1>Welcome to Our Site</h1>\n  <p>Best place to learn code</p>\n</header>`, css: `.header-dark { background: #1a1a1a; color: white; padding: 4rem 2rem; text-align: center; }` },
    { id: 'hero-light', type: 'hero', name: 'Hero (Light)', html: `<section class="hero-light">\n  <h2>Start Your Journey</h2>\n  <button>Get Started</button>\n</section>`, css: `.hero-light { background: #f4f4f5; padding: 5rem 2rem; text-align: center; }\n.hero-light button { background: #000; color: white; padding: 10px 20px; border: none; border-radius: 4px; margin-top: 1rem; }` },
    { id: 'grid-2', type: 'grid', name: '2 Column Grid', html: `<div class="grid-2">\n  <div class="card">Item 1</div>\n  <div class="card">Item 2</div>\n</div>`, css: `.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; padding: 2rem; }\n.card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }` },
    { id: 'grid-3', type: 'grid', name: '3 Column Grid', html: `<div class="grid-3">\n  <div class="card">Item 1</div>\n  <div class="card">Item 2</div>\n  <div class="card">Item 3</div>\n</div>`, css: `.grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2rem; padding: 2rem; }\n.card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }` },
    { id: 'text-block', type: 'content', name: 'Text Block', html: `<div class="text-block">\n  <h3>About Us</h3>\n  <p>Lorem ipsum dolor sit amet...</p>\n</div>`, css: `.text-block { max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; }` },
    { id: 'footer-simple', type: 'footer', name: 'Footer (Simple)', html: `<footer class="footer">\n  <p>© 2024 My Company</p>\n</footer>`, css: `.footer { background: #111; color: #888; text-align: center; padding: 2rem; margin-top: auto; }` },
];

// Helper: Improved Sortable Item with stronger event stopping for Delete
function SortableItem({ id, component, onRemove }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const renderPreview = () => {
        // ... existing logic ...
        switch (component.type) {
            case 'nav': return <div className={styles.previewNav}><span>Logo</span><span>Links</span></div>;
            case 'header': return <div className={styles.previewHeader}>{component.name}</div>;
            case 'hero': return <div className={styles.previewHero}>{component.name}</div>;
            case 'grid': return component.id === 'grid-3' ?
                <div className={styles.previewGrid3}><div className={styles.previewBox} /><div className={styles.previewBox} /><div className={styles.previewBox} /></div> :
                <div className={styles.previewGrid2}><div className={styles.previewBox} /><div className={styles.previewBox} /></div>;
            case 'footer': return <div className={styles.previewFooter}>{component.name}</div>;
            default: return <div className={styles.previewBox}>{component.name}</div>;
        }
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners} className={styles.sortableItem}>
            {renderPreview()}
            <div className={styles.itemControls}>
                <button
                    className={styles.controlBtn}
                    // Fix: Use onPointerDown to stop drag initiation immediately
                    onPointerDown={(e) => { e.stopPropagation(); }}
                    onClick={(e) => { e.stopPropagation(); onRemove(id); }}
                    title="ลบ (Delete)"
                    style={{ pointerEvents: 'auto' }}
                >
                    🗑️
                </button>
            </div>
        </div>
    );
}

// ... inside LayoutBuilder


export default function LayoutBuilder({ onCodeUpdate }) {
    const [canvasItems, setCanvasItems] = useState([]); // Array of { uniqueId, componentId }

    // Auto-generate code whenever canvas items change
    useEffect(() => {
        generateCode(canvasItems);
    }, [canvasItems]); // Dependencies: canvasItems

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over) return;

        if (active.id !== over.id) {
            setCanvasItems((items) => {
                const oldIndex = items.findIndex((i) => i.uniqueId === active.id);
                const newIndex = items.findIndex((i) => i.uniqueId === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const addItem = (componentId) => {
        const component = COMPONENTS.find(c => c.id === componentId);
        const newItem = {
            uniqueId: `${componentId}-${Date.now()}`,
            componentId: componentId,
            component: component
        };
        setCanvasItems([...canvasItems, newItem]);
    };

    const removeItem = (uniqueId) => {
        setCanvasItems(canvasItems.filter(i => i.uniqueId !== uniqueId));
    };

    const clearCanvas = () => {
        if (confirm('ต้องการลบทั้งหมดใช่หรือไม่?')) {
            setCanvasItems([]);
        }
    };

    const generateCode = (items) => {
        let fullHtml = `<div class="main-container">\n`;
        // Fix: Add box-sizing: border-box to prevent padding from causing overflow
        let fullCss = `/* Global Reset for this Layout */
.main-container, .main-container * { box-sizing: border-box; }
.main-container { font-family: sans-serif; width: 100%; overflow-x: auto; }\n`;
        let usedCssIds = new Set();

        if (items.length === 0) {
            onCodeUpdate({ html: '', css: '' });
            return;
        }

        items.forEach(item => {
            fullHtml += `  ${item.component.html}\n`;
            if (!usedCssIds.has(item.componentId)) {
                fullCss += `${item.component.css}\n`;
                usedCssIds.add(item.componentId);
            }
        });
        fullHtml += `</div>`;

        onCodeUpdate({ html: fullHtml, css: fullCss });
    };

    return (
        <div className={styles.builderContainer}>
            <div className={styles.palette}>
                <div className={styles.paletteTitle}>Components</div>
                {COMPONENTS.map(c => (
                    <div key={c.id} className={styles.draggableItem} onClick={() => addItem(c.id)}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>+</span> {c.name}
                    </div>
                ))}
            </div>

            <div className={styles.canvas}>
                <div className={styles.canvasHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', borderBottom: '1px solid #333', marginBottom: '10px' }}>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>Canvas</span>
                    {canvasItems.length > 0 && (
                        <button onClick={clearCanvas} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                            Clear All
                        </button>
                    )}
                </div>

                <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={canvasItems.map(i => i.uniqueId)} strategy={verticalListSortingStrategy}>
                        {canvasItems.length === 0 && (
                            <div className={styles.emptyState}>
                                <p>คลิกที่เมนูซ้ายมือเพื่อเพิ่ม Components</p>
                            </div>
                        )}
                        {canvasItems.map((item) => (
                            <SortableItem
                                key={item.uniqueId}
                                id={item.uniqueId}
                                component={item.component}
                                onRemove={removeItem}
                            />
                        ))}
                    </SortableContext>
                </DndContext>
            </div>
        </div>
    );
}
