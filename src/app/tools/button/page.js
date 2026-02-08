'use client';
import { useState } from 'react';
import styles from './button.module.css';
import CodeViewer from '../../components/CodeViewer';

const BUTTONS = [
    {
        id: 'gradient',
        name: 'Gradient Shine',
        description: 'ปุ่มไล่เฉดสีพร้อมเอฟเฟกต์แสงเงาเมื่อเอาเมาส์วาง',
        code: {
            html: `<button class="btn-gradient">Click Me</button>`,
            css: `.btn-gradient {
  background: linear-gradient(45deg, #FF512F 0%, #DD2476 100%);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(221, 36, 118, 0.5);
}`
        }
    },
    {
        id: 'neon',
        name: 'Neon Glow',
        description: 'ปุ่มสไตล์ Cyberpunk พร้อมแสงนีออนเรืองรอง',
        code: {
            html: `<button class="btn-neon">NEON</button>`,
            css: `.btn-neon {
  background: transparent;
  color: #03e9f4;
  padding: 12px 24px;
  border: 2px solid #03e9f4;
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: 0.2s;
}
.btn-neon:hover {
  background: #03e9f4;
  color: #050801;
  box-shadow: 0 0 5px #03e9f4,
              0 0 25px #03e9f4,
              0 0 50px #03e9f4,
              0 0 200px #03e9f4;
}`
        }
    },
    {
        id: '3d',
        name: '3D Push',
        description: 'ปุ่มมิตินูนต่ำที่ยุบลงเมื่อกด ให้ความรู้สึกสมจริง',
        code: {
            html: `<button class="btn-3d">Push Me</button>`,
            css: `.btn-3d {
  background: #3498db;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  border-bottom: 6px solid #2980b9;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.1s;
}
.btn-3d:active {
  transform: translateY(4px);
  border-bottom: 2px solid #2980b9;
}`
        }
    },
    {
        id: 'pulse',
        name: 'Pulse Animation',
        description: 'ปุ่มที่มีจังหวะการเต้น ดึงดูดความสนใจให้กด',
        code: {
            html: `<button class="btn-pulse">Subscribe</button>`,
            css: `.btn-pulse {
  background: #2ecc71;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 50px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 10px rgba(46, 204, 113, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(46, 204, 113, 0);
  }
}`
        }
    },
    {
        id: 'ghost',
        name: 'Ghost Slide',
        description: 'ปุ่มโปร่งใสที่พื้นหลังเลื่อนเข้ามาเมื่อวางเมาส์ สไตล์มินิมอล',
        code: {
            html: `<button class="btn-ghost">Hover Me</button>`,
            css: `.btn-ghost {
  background: transparent;
  color: #333;
  padding: 12px 24px;
  border: 2px solid #333;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: color 0.4s;
  z-index: 1;
}
.btn-ghost::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: #333;
  transition: left 0.4s;
  z-index: -1;
}
.btn-ghost:hover {
  color: white;
}
.btn-ghost:hover::before {
  left: 0;
}`
        }
    },
    {
        id: 'glitch',
        name: 'Glitch Effect',
        description: 'เอฟเฟกต์ภาพกระตุกแบบดิจิทัล เหมาะกับธีมเกมหรือไซไฟ',
        code: {
            html: `<button class="btn-glitch" data-text="Glitch">Glitch</button>`,
            css: `.btn-glitch {
  background: #000;
  color: #fff;
  padding: 12px 24px;
  border: none;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.btn-glitch::before {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  left: 2px;
  text-shadow: -1px 0 red;
  clip-path: inset(0 0 0 0);
  visibility: hidden;
}
.btn-glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  left: -2px;
  text-shadow: 1px 0 blue;
  clip-path: inset(0 0 0 0);
  visibility: hidden;
}
.btn-glitch:hover::before {
  visibility: visible;
  animation: glitch-anim-1 2s infinite linear alternate-reverse;
}
.btn-glitch:hover::after {
  visibility: visible;
  animation: glitch-anim-2 2s infinite linear alternate-reverse;
}
@keyframes glitch-anim-1 {
  0% { clip-path: inset(20% 0 80% 0); }
  20% { clip-path: inset(60% 0 10% 0); }
  40% { clip-path: inset(40% 0 50% 0); }
  60% { clip-path: inset(80% 0 5% 0); }
  80% { clip-path: inset(10% 0 60% 0); }
  100% { clip-path: inset(30% 0 30% 0); }
}
@keyframes glitch-anim-2 {
  0% { clip-path: inset(10% 0 60% 0); }
  20% { clip-path: inset(30% 0 20% 0); }
  40% { clip-path: inset(80% 0 30% 0); }
  60% { clip-path: inset(20% 0 40% 0); }
  80% { clip-path: inset(60% 0 10% 0); }
  100% { clip-path: inset(50% 0 70% 0); }
}`
        }
    },
    {
        id: 'liquid',
        name: 'Liquid Hover',
        description: 'เอฟเฟกต์ของเหลวที่จะเติมเต็มปุ่มเมื่อวางเมาส์',
        code: {
            html: `<button class="btn-liquid"><span>Liquid</span></button>`,
            css: `.btn-liquid {
  position: relative;
  padding: 12px 24px;
  border: none;
  background: white;
  color: black;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  overflow: hidden;
  border-radius: 4px;
  transition: 0.4s;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
}
.btn-liquid:hover {
  background: #4facfe;
  color: white;
  box-shadow: 0 0 20px #4facfe;
}
.btn-liquid::before {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translate(-50%, 0);
  width: 200%;
  height: 200%;
  background: #4facfe;
  border-radius: 40%;
  transition: 0.6s;
  z-index: 0;
}
.btn-liquid:hover::before {
  top: -50%;
}
.btn-liquid span {
  position: relative;
  z-index: 1;
}`
        }
    }
];

export default function ButtonToolsPage() {
    const [activeBtnId, setActiveBtnId] = useState('gradient');

    // Custom Button State
    const [customText, setCustomText] = useState('Custom Button');

    // Background
    const [useGradient, setUseGradient] = useState(false);
    const [bgColor, setBgColor] = useState('#3b82f6');
    const [gradientStart, setGradientStart] = useState('#3b82f6');
    const [gradientEnd, setGradientEnd] = useState('#9333ea');

    // Text
    const [textColor, setTextColor] = useState('#ffffff');
    const [fontSize, setFontSize] = useState(16);
    const [fontWeight, setFontWeight] = useState(700); // Bold
    const [letterSpacing, setLetterSpacing] = useState(0);

    // Box Model
    const [paddingX, setPaddingX] = useState(24);
    const [paddingY, setPaddingY] = useState(12);
    const [borderRadius, setBorderRadius] = useState(8);

    // Border
    const [borderWidth, setBorderWidth] = useState(0);
    const [borderStyle, setBorderStyle] = useState('solid');
    const [borderColor, setBorderColor] = useState('#ffffff');

    // Effects
    const [shadow, setShadow] = useState(true);
    const [shadowColor, setShadowColor] = useState('#000000');
    const [shadowOpacity, setShadowOpacity] = useState(0.2);

    // Hover Effects
    const [hoverEnabled, setHoverEnabled] = useState(true);
    const [hoverType, setHoverType] = useState('scale'); // scale, lift, glow, invert, brightness
    const [hoverScale, setHoverScale] = useState(1.1);
    const [hoverLift, setHoverLift] = useState(4);
    const [hoverBrightness, setHoverBrightness] = useState(1.2);


    const activeBtn = BUTTONS.find(b => b.id === activeBtnId);
    const isCustom = activeBtnId === 'custom';

    const getCustomCode = () => {
        const bgStyle = useGradient
            ? `background: linear-gradient(45deg, ${gradientStart}, ${gradientEnd});`
            : `background-color: ${bgColor};`;

        const borderStyleCss = borderWidth > 0
            ? `border: ${borderWidth}px ${borderStyle} ${borderColor};`
            : `border: none;`;

        const boxShadowCss = shadow
            ? `box-shadow: 0 4px 6px ${shadowColor}${(Math.round(shadowOpacity * 255)).toString(16).split('.')[0].padStart(2, '0')};`
            : '';

        // Base Hover Logic
        let hoverStyles = '';

        if (hoverEnabled) {
            if (hoverType === 'scale') {
                hoverStyles = `transform: scale(${hoverScale});`;
            } else if (hoverType === 'lift') {
                hoverStyles = `transform: translateY(-${hoverLift}px);`;
            } else if (hoverType === 'glow') {
                hoverStyles = `box-shadow: 0 0 15px ${borderWidth > 0 ? borderColor : bgColor};`;
            } else if (hoverType === 'invert') {
                // Basic invert based on text/bg swap if solid, filter if gradient
                if (!useGradient) {
                    hoverStyles = `background-color: ${textColor}; color: ${bgColor};`;
                } else {
                    hoverStyles = `filter: invert(1);`;
                }
            } else if (hoverType === 'brightness') {
                hoverStyles = `filter: brightness(${hoverBrightness});`;
            }

            // Combine with shadow hover if enabled
            if (shadow && hoverType !== 'glow') {
                hoverStyles += `\n  box-shadow: 0 6px 12px ${shadowColor}${(Math.round(shadowOpacity * 255)).toString(16).split('.')[0].padStart(2, '0')};`;
            }
        }


        return {
            html: `<button class="btn-custom">${customText}</button>`,
            css: `.btn-custom {
  ${bgStyle}
  color: ${textColor};
  padding: ${paddingY}px ${paddingX}px;
  ${borderStyleCss}
  border-radius: ${borderRadius}px;
  font-size: ${fontSize}px;
  font-weight: ${fontWeight};
  letter-spacing: ${letterSpacing}px;
  cursor: pointer;
  transition: all 0.3s ease;
  ${boxShadowCss}
}
.btn-custom:hover {
  ${hoverStyles}
}`
        };
    };

    const displayBtn = isCustom ? {
        name: 'Custom Builder',
        description: 'ออกแบบปุ่มตามใจชอบ ปรับแต่งสี ขนาด และรูปทรงได้ทันที',
        code: getCustomCode()
    } : activeBtn;

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.header}>
                    <h1 className={styles.title}>ตัวสร้างปุ่ม</h1>
                    <p className={styles.description}>
                        รวมปุ่มพร้อม Animation สวยๆ แค่ก๊อปไปวางก็ใช้ได้เลย
                    </p>
                </div>
                <div className={styles.layoutList}>
                    {BUTTONS.map(btn => (
                        <button
                            key={btn.id}
                            className={`${styles.btnOption} ${activeBtnId === btn.id ? styles.activeBtnOption : ''}`}
                            onClick={() => setActiveBtnId(btn.id)}
                        >
                            {btn.name}
                        </button>
                    ))}
                    <button
                        className={`${styles.btnOption} ${activeBtnId === 'custom' ? styles.activeBtnOption : ''}`}
                        onClick={() => setActiveBtnId('custom')}
                    >
                        Custom Builder
                    </button>
                </div>
            </aside>

            <main className={styles.content}>
                <div className={styles.header}>
                    <h2 className={styles.title}>{displayBtn.name}</h2>
                    <p className={styles.description}>{displayBtn.description}</p>
                </div>

                {isCustom && (
                    <div className={styles.controlsContainer}>

                        {/* Section 1: General & Layout */}
                        <div className={styles.controlSection}>
                            <div className={styles.sectionHeader}>
                                <h3 className={styles.sectionTitle}>ขนาด & ข้อความ (Layout)</h3>
                            </div>
                            <div className={styles.sectionContent}>
                                <div className={styles.controlGroup} style={{ gridColumn: '1/-1' }}>
                                    <label className={styles.label}>ข้อความปุ่ม (Text)</label>
                                    <input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} className={styles.input} />
                                </div>

                                {/* Grid for Padding & Radius */}
                                <div className={styles.gridRow3}>
                                    <div className={styles.controlGroup}>
                                        <label className={styles.label}>
                                            <span>Padding X</span>
                                            <span className={styles.valueDisplay}>{paddingX}px</span>
                                        </label>
                                        <input type="range" min="10" max="100" value={paddingX} onChange={(e) => setPaddingX(e.target.value)} className={styles.rangeInput} />
                                    </div>
                                    <div className={styles.controlGroup}>
                                        <label className={styles.label}>
                                            <span>Padding Y</span>
                                            <span className={styles.valueDisplay}>{paddingY}px</span>
                                        </label>
                                        <input type="range" min="4" max="40" value={paddingY} onChange={(e) => setPaddingY(e.target.value)} className={styles.rangeInput} />
                                    </div>
                                    <div className={styles.controlGroup}>
                                        <label className={styles.label}>
                                            <span>Radius</span>
                                            <span className={styles.valueDisplay}>{borderRadius}px</span>
                                        </label>
                                        <input type="range" min="0" max="50" value={borderRadius} onChange={(e) => setBorderRadius(e.target.value)} className={styles.rangeInput} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Colors & Style */}
                        <div className={styles.controlSection}>
                            <div className={styles.sectionHeader}>
                                <h3 className={styles.sectionTitle}>สีและสไตล์ (Style)</h3>
                            </div>
                            <div className={styles.sectionContent}>

                                <div className={styles.gridRow2}>
                                    <div className={styles.controlGroup}>
                                        <label className={styles.label}>สีตัวอักษร</label>
                                        <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className={styles.colorInput} />
                                    </div>

                                    <div className={styles.controlGroup}>
                                        <label className={styles.checkboxLabel}>
                                            <input type="checkbox" checked={useGradient} onChange={(e) => setUseGradient(e.target.checked)} className={styles.checkbox} />
                                            <span>ใช้ Gradient Background</span>
                                        </label>
                                        {!useGradient ? (
                                            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className={styles.colorInput} />
                                        ) : (
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <input type="color" value={gradientStart} onChange={(e) => setGradientStart(e.target.value)} className={styles.colorInput} />
                                                <input type="color" value={gradientEnd} onChange={(e) => setGradientEnd(e.target.value)} className={styles.colorInput} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className={styles.effectGroup} style={{ gridColumn: '1/-1' }}>
                                    <div className={styles.effectHeader}>
                                        <span className={styles.effectTitle}>เส้นขอบ (Border)</span>
                                    </div>
                                    <div className={styles.gridRow3}>
                                        <div className={styles.controlGroup}>
                                            <label className={styles.label}>
                                                <span>ความหนา</span>
                                                <span className={styles.valueDisplay}>{borderWidth}px</span>
                                            </label>
                                            <input type="range" min="0" max="10" value={borderWidth} onChange={(e) => setBorderWidth(e.target.value)} className={styles.rangeInput} />
                                        </div>

                                        <div className={styles.controlGroup}>
                                            <label className={styles.label}>สไตล์</label>
                                            <select value={borderStyle} disabled={borderWidth === 0} onChange={(e) => setBorderStyle(e.target.value)} className={styles.select}>
                                                <option value="solid">Solid</option>
                                                <option value="dashed">Dashed</option>
                                                <option value="dotted">Dotted</option>
                                                <option value="double">Double</option>
                                            </select>
                                        </div>
                                        <div className={styles.controlGroup}>
                                            <label className={styles.label}>สี</label>
                                            <div style={{ opacity: borderWidth === 0 ? 0.5 : 1 }}>
                                                <input type="color" disabled={borderWidth === 0} value={borderColor} onChange={(e) => setBorderColor(e.target.value)} className={styles.colorInput} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Typography & Effects */}
                        <div className={styles.controlSection}>
                            <div className={styles.sectionHeader}>
                                <h3 className={styles.sectionTitle}>ฟอนต์ & เอฟเฟกต์ (Effects)</h3>
                            </div>
                            <div className={styles.sectionContent}>
                                {/* Typography Grid */}
                                <div className={styles.gridRow3}>
                                    <div className={styles.controlGroup}>
                                        <label className={styles.label}>
                                            <span>ขนาดฟอนต์</span>
                                            <span className={styles.valueDisplay}>{fontSize}px</span>
                                        </label>
                                        <input type="range" min="12" max="40" value={fontSize} onChange={(e) => setFontSize(e.target.value)} className={styles.rangeInput} />
                                    </div>
                                    <div className={styles.controlGroup}>
                                        <label className={styles.label}>
                                            <span>ความหนา</span>
                                            <span className={styles.valueDisplay}>{fontWeight}</span>
                                        </label>
                                        <input type="range" min="100" max="900" step="100" value={fontWeight} onChange={(e) => setFontWeight(e.target.value)} className={styles.rangeInput} />
                                    </div>
                                    <div className={styles.controlGroup}>
                                        <label className={styles.label}>
                                            <span>Spacing</span>
                                            <span className={styles.valueDisplay}>{letterSpacing}px</span>
                                        </label>
                                        <input type="range" min="0" max="10" step="0.5" value={letterSpacing} onChange={(e) => setLetterSpacing(e.target.value)} className={styles.rangeInput} />
                                    </div>
                                </div>

                                {/* Split Effects Row */}
                                <div className={styles.gridRow2}>
                                    {/* Shadow Card */}
                                    <div className={styles.effectGroup}>
                                        <div className={styles.effectHeader}>
                                            <label className={styles.checkboxLabel} style={{ margin: 0 }}>
                                                <input type="checkbox" checked={shadow} onChange={(e) => setShadow(e.target.checked)} className={styles.checkbox} />
                                                <span className={styles.effectTitle}>เงา (Shadow)</span>
                                            </label>
                                        </div>
                                        {shadow && (
                                            <div className={styles.controlGroup}>
                                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                                    <input type="color" value={shadowColor} onChange={(e) => setShadowColor(e.target.value)} className={styles.colorInput} style={{ width: '60px', height: '32px' }} />
                                                    <div style={{ flex: 1 }}>
                                                        <label className={styles.label} style={{ marginBottom: '4px' }}>Opacity</label>
                                                        <input type="range" min="0" max="1" step="0.1" value={shadowOpacity} onChange={(e) => setShadowOpacity(e.target.value)} className={styles.rangeInput} />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        {!shadow && <div style={{ height: '40px' }}></div> /* Spacer */}
                                    </div>

                                    {/* Hover Card */}
                                    <div className={styles.effectGroup}>
                                        <div className={styles.effectHeader}>
                                            <label className={styles.checkboxLabel} style={{ margin: 0 }}>
                                                <input type="checkbox" checked={hoverEnabled} onChange={(e) => setHoverEnabled(e.target.checked)} className={styles.checkbox} />
                                                <span className={styles.effectTitle}>Hover Effect</span>
                                            </label>
                                        </div>

                                        {hoverEnabled ? (
                                            <>
                                                <div className={styles.controlGroup}>
                                                    <select value={hoverType} onChange={(e) => setHoverType(e.target.value)} className={styles.select} style={{ padding: '4px 8px' }}>
                                                        <option value="scale">Scale</option>
                                                        <option value="lift">Lift</option>
                                                        <option value="glow">Glow</option>
                                                        <option value="invert">Invert</option>
                                                        <option value="brightness">Bright</option>
                                                    </select>
                                                </div>

                                                {hoverType === 'scale' && (
                                                    <div className={styles.controlGroup}>
                                                        <label className={styles.label}>
                                                            <span>Scale: {hoverScale}x</span>
                                                        </label>
                                                        <input type="range" min="0.8" max="1.5" step="0.05" value={hoverScale} onChange={(e) => setHoverScale(e.target.value)} className={styles.rangeInput} />
                                                    </div>
                                                )}

                                                {hoverType === 'lift' && (
                                                    <div className={styles.controlGroup}>
                                                        <label className={styles.label}>
                                                            <span>Lift: {hoverLift}px</span>
                                                        </label>
                                                        <input type="range" min="1" max="20" value={hoverLift} onChange={(e) => setHoverLift(e.target.value)} className={styles.rangeInput} />
                                                    </div>
                                                )}

                                                {hoverType === 'brightness' && (
                                                    <div className={styles.controlGroup}>
                                                        <label className={styles.label}>
                                                            <span>Bright: {hoverBrightness}x</span>
                                                        </label>
                                                        <input type="range" min="0.5" max="2.0" step="0.1" value={hoverBrightness} onChange={(e) => setHoverBrightness(e.target.value)} className={styles.rangeInput} />
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <div style={{ height: '40px' }}></div> /* Spacer */
                                        )}
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                )}

                <div className={styles.previewContainer}>
                    <div dangerouslySetInnerHTML={{ __html: `<style>${displayBtn.code.css}</style>${displayBtn.code.html}` }} />
                </div>

                <h3 className={styles.sectionTitle}>รับโค้ด (Get Code)</h3>
                <CodeViewer
                    language="html"
                    code={`${displayBtn.code.html}\n\n<style>\n${displayBtn.code.css}\n</style>`}
                    preview={null}
                />
            </main>
        </div>
    );
}
