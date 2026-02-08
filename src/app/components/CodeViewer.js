'use client';
import { useState } from 'react';
import styles from './CodeViewer.module.css';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function CodeViewer({ code, output, preview, language = 'javascript' }) {
    const [isRunning, setIsRunning] = useState(false);
    const [showOutput, setShowOutput] = useState(false);

    const handleRun = () => {
        setIsRunning(true);
        setShowOutput(false);

        // Simulate execution delay
        setTimeout(() => {
            setIsRunning(false);
            setShowOutput(true);
        }, 600);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.language}>{language}</span>
                <button
                    className={styles.runButton}
                    onClick={handleRun}
                    disabled={isRunning}
                >
                    {isRunning ? 'Running...' : '▶ Run Code'}
                </button>
            </div>
            <div className={styles.codeWrapper}>
                <SyntaxHighlighter
                    language={language}
                    style={vscDarkPlus}
                    customStyle={{ margin: 0, padding: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
            {showOutput && (
                <>
                    {preview ? (
                        <div className={styles.previewArea}>
                            <span className={styles.outputLabel}>Preview:</span>
                            {preview}
                        </div>
                    ) : (
                        <div className={styles.outputArea}>
                            <span className={styles.outputLabel}>Terminal Output:</span>
                            <pre className={styles.outputContent}>{output || 'Done. (No output returned)'}</pre>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
