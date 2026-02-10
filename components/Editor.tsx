'use client';

import { useState, useEffect } from 'react';
import { useNoteStore } from '@/lib/store';
import { Download, Code } from 'lucide-react';
import JsonEditor from './JsonEditor';
import { Button } from './ui/button';

export default function Editor() {
  const { activeNoteId, getActiveNote, updateNote } = useNoteStore();
  const activeNote = getActiveNote();
  const [localContent, setLocalContent] = useState('');
  const [localTitle, setLocalTitle] = useState('');

  useEffect(() => {
    if (activeNote) {
      setLocalContent(activeNote.content);
      setLocalTitle(activeNote.title);
    } else {
      setLocalContent('');
      setLocalTitle('');
    }
  }, [activeNote]);

  const handleContentChange = (content: string) => {
    setLocalContent(content);
    if (activeNote) {
      updateNote(activeNote.id, { content });
    }
  };

  const handleTitleChange = (title: string) => {
    setLocalTitle(title);
    if (activeNote) {
      updateNote(activeNote.id, { title });
    }
  };

  const formatJSON = () => {
    if (activeNote && activeNote.type === 'json') {
      try {
        const parsed = JSON.parse(localContent);
        const formatted = JSON.stringify(parsed, null, 2);
        handleContentChange(formatted);
      } catch (error) {
        // Invalid JSON, do nothing
      }
    }
  };

  const downloadNote = () => {
    if (!activeNote) return;

    const blob = new Blob([activeNote.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeNote.title}.${activeNote.type === 'json' ? 'json' : 'txt'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!activeNote) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📝</div>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '6px' }}>Select a note to start editing</h2>
          <p style={{ fontSize: '0.75rem' }}>Choose a note from the sidebar or create a new one</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--background)',
      overflow: 'hidden',
      height: '100%'
    }}>
      {/* Editor Header */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        background: 'var(--card)',
        flexShrink: 0
      }}>
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <input
              type="text"
              value={localTitle}
              onChange={(e) => handleTitleChange(e.target.value)}
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                flex: 1,
                fontFamily: 'inherit'
              }}
              placeholder="Note title..."
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {activeNote.type === 'json' && (
                <Button
                  onClick={formatJSON}
                  size="sm"
                  style={{
                    background: 'var(--accent)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Code style={{ width: '14px', height: '14px' }} />
                  Format
                </Button>
              )}
              <Button
                onClick={downloadNote}
                variant="ghost"
                size="icon"
                title="Download note"
                style={{ padding: '6px' }}
              >
                <Download style={{ width: '16px', height: '16px' }} />
              </Button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <select
              value={activeNote.type}
              onChange={(e) => updateNote(activeNote.id, { type: e.target.value as 'text' | 'json' })}
              style={{
                fontSize: '0.75rem',
                background: 'var(--card-hover)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                padding: '6px 12px',
                color: 'var(--text-primary)',
                fontWeight: 500,
                cursor: 'pointer'
              }}
            >
              <option value="text">Plain Text</option>
              <option value="json">JSON</option>
            </select>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div style={{
        flex: 1,
        padding: '16px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0
      }}>
        {activeNote.type === 'json' ? (
          <div style={{
            flex: 1,
            height: '100%',
            borderRadius: '6px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            minHeight: 0
          }}>
            <JsonEditor
              value={localContent}
              onChange={handleContentChange}
            />
          </div>
        ) : (
          <textarea
            value={localContent}
            onChange={(e) => handleContentChange(e.target.value)}
            style={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              resize: 'none',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '16px',
              fontSize: '0.875rem',
              background: 'var(--card)',
              color: 'var(--text-primary)',
              outline: 'none',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              lineHeight: '1.6',
              fontFamily: 'inherit'
            }}
            onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px var(--primary)'}
            onBlur={(e) => e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)'}
            placeholder="Start writing..."
          />
        )}
      </div>
    </div>
  );
}
