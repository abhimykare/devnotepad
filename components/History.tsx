'use client';

import { useNoteStore } from '@/lib/store';
import { Clock, FileText, Trash2 } from 'lucide-react';

export default function History() {
    const { notes, setActiveNote, activeNoteId, deleteNote } = useNoteStore();

    const sortedNotes = notes
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice(0, 20);

    return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '12px', borderBottom: '1px solid var(--sidebar-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)' }}>
                    <Clock style={{ width: '16px', height: '16px' }} />
                    <h2 style={{ fontWeight: 600, fontSize: '0.875rem' }}>Recent</h2>
                </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }} className="scrollbar-thin">
                {sortedNotes.length === 0 ? (
                    <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem', paddingTop: '24px', paddingBottom: '24px' }}>
                        <FileText style={{ width: '24px', height: '24px', margin: '0 auto 6px', opacity: 0.5 }} />
                        <p>No notes yet</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {sortedNotes.map((note) => (
                            <div
                                key={note.id}
                                onClick={() => setActiveNote(note.id)}
                                style={{
                                    padding: '8px',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    background: activeNoteId === note.id ? 'var(--primary)' : 'var(--card)',
                                    border: activeNoteId === note.id ? 'none' : '1px solid var(--border)',
                                    position: 'relative'
                                }}
                                onMouseEnter={(e) => {
                                    if (activeNoteId !== note.id) {
                                        e.currentTarget.style.background = 'var(--card-hover)';
                                    }
                                    const deleteBtn = e.currentTarget.querySelector('.delete-btn') as HTMLElement;
                                    if (deleteBtn) deleteBtn.style.opacity = '1';
                                }}
                                onMouseLeave={(e) => {
                                    if (activeNoteId !== note.id) {
                                        e.currentTarget.style.background = 'var(--card)';
                                    }
                                    const deleteBtn = e.currentTarget.querySelector('.delete-btn') as HTMLElement;
                                    if (deleteBtn) deleteBtn.style.opacity = '0';
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                    <span style={{ fontSize: '0.625rem' }}>
                                        {note.canvasData ? '🎨' : '📝'}
                                    </span>
                                    <h3
                                        style={{
                                            fontWeight: 500,
                                            fontSize: '0.75rem',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                            color: activeNoteId === note.id ? 'white' : 'var(--text-primary)',
                                            flex: 1
                                        }}
                                    >
                                        {note.title}
                                    </h3>
                                    <button
                                        className="delete-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            deleteNote(note.id);
                                        }}
                                        style={{
                                            padding: '4px',
                                            borderRadius: '4px',
                                            border: 'none',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            opacity: 0,
                                            transition: 'opacity 0.2s, color 0.2s',
                                            color: activeNoteId === note.id ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.color = activeNoteId === note.id ? 'white' : '#ef4444';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.color = activeNoteId === note.id ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)';
                                        }}
                                    >
                                        <Trash2 style={{ width: '12px', height: '12px' }} />
                                    </button>
                                </div>
                                <p
                                    style={{
                                        fontSize: '0.625rem',
                                        color: activeNoteId === note.id ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)'
                                    }}
                                >
                                    {new Date(note.updatedAt).toLocaleDateString()}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
