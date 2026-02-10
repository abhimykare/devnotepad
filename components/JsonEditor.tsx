'use client';

import { useEffect, useRef } from 'react';

interface JsonEditorProps {
    value: string;
    onChange: (value: string) => void;
}

export default function JsonEditor({ value, onChange }: JsonEditorProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const highlightRef = useRef<HTMLDivElement>(null);

    const highlightJSON = (json: string) => {
        return json
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"([^"]+)":/g, '<span class="json-key">"$1"</span>:')
            .replace(/: "([^"]*)"/g, ': <span class="json-string">"$1"</span>')
            .replace(/: (-?\d+\.?\d*)/g, ': <span class="json-number">$1</span>')
            .replace(/: (true|false)/g, ': <span class="json-boolean">$1</span>')
            .replace(/: (null)/g, ': <span class="json-null">$1</span>')
            .replace(/([{}[\],])/g, '<span class="json-punctuation">$1</span>');
    };

    useEffect(() => {
        if (highlightRef.current) {
            highlightRef.current.innerHTML = highlightJSON(value);
        }
    }, [value]);

    const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
        if (highlightRef.current) {
            highlightRef.current.scrollTop = e.currentTarget.scrollTop;
            highlightRef.current.scrollLeft = e.currentTarget.scrollLeft;
        }
    };

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div
                ref={highlightRef}
                style={{
                    position: 'absolute',
                    inset: 0,
                    padding: '16px',
                    fontFamily: 'monospace',
                    fontSize: '0.875rem',
                    overflow: 'auto',
                    pointerEvents: 'none',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    background: '#1e1e1e',
                    color: '#d4d4d4',
                    lineHeight: '1.5'
                }}
            />
            <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onScroll={handleScroll}
                style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    resize: 'none',
                    padding: '16px',
                    fontFamily: 'monospace',
                    fontSize: '0.875rem',
                    background: 'transparent',
                    color: 'transparent',
                    caretColor: '#d4d4d4',
                    border: 'none',
                    outline: 'none',
                    lineHeight: '1.5'
                }}
                placeholder="Enter JSON content..."
                spellCheck={false}
            />
        </div>
    );
}
