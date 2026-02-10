'use client';

import { useState } from 'react';
import Editor from '@/components/Editor';
import Canvas from '@/components/Canvas';
import History from '@/components/History';
import { useNoteStore } from '@/lib/store';
import { FileText, Palette, Plus } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Home() {
  const { activeNoteId, getActiveNote, addNote } = useNoteStore();
  const activeNote = getActiveNote();
  const [viewMode, setViewMode] = useState<'editor' | 'canvas'>('editor');

  const createNewNote = () => {
    addNote({
      title: "New Note",
      content: "",
      type: "text",
    });
  };

  const createNewDrawing = () => {
    addNote({
      title: "New Drawing",
      content: "",
      type: "text",
      canvasData: "",
    });
  };

  return (
    <>
      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "DevNotepad",
            "url": "https://devnotepad.vercel.app",
            "description": "Free online notepad and drawing canvas for text editing, JSON editing, and sketching",
            "applicationCategory": "ProductivityApplication",
            "operatingSystem": "Any",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "featureList": [
              "Text note taking",
              "JSON editor with syntax highlighting",
              "Drawing canvas with shapes and tools",
              "Free pen drawing",
              "Text on canvas",
              "Object selection and movement",
              "Export notes and drawings",
              "No signup required"
            ],
            "browserRequirements": "Requires JavaScript. Requires HTML5.",
            "softwareVersion": "1.0",
            "author": {
              "@type": "Organization",
              "name": "DevNotepad Team"
            }
          })
        }}
      />

      <div style={{ display: 'flex', height: '100vh', background: 'var(--background)' }}>
        {/* Left Panel - Logo and History */}
        <div style={{
          width: '240px',
          background: 'var(--sidebar-bg)',
          borderRight: '1px solid var(--sidebar-border)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Logo and New Button */}
          <div style={{ padding: '16px', borderBottom: '1px solid var(--sidebar-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Image
                src="/logo.png"
                alt="DevNotepad Logo - Free Online Notepad"
                width={32}
                height={32}
                style={{ borderRadius: '6px' }}
                priority
              />
              <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>DevNotepad</h1>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="primary"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                  aria-label="Create new note or drawing"
                >
                  <Plus style={{ width: '16px', height: '16px' }} />
                  <span>New</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" style={{ width: '200px' }}>
                <DropdownMenuItem
                  onClick={createNewNote}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--card-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <FileText style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                  <span>Text Note</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={createNewDrawing}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--card-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <Palette style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                  <span>Drawing Canvas</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* History */}
          <History />
        </div>

        {activeNote ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* View Toggle */}
            <nav style={{ background: 'var(--card)', borderBottom: '1px solid var(--border)', flexShrink: 0 }} aria-label="View mode selection">
              <div style={{ display: 'flex', padding: '10px', gap: '6px' }}>
                <Button
                  variant={viewMode === 'editor' ? 'primary' : 'ghost'}
                  onClick={() => setViewMode('editor')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                  aria-label="Switch to text editor"
                  aria-pressed={viewMode === 'editor'}
                >
                  <FileText style={{ width: '16px', height: '16px' }} />
                  Editor
                </Button>
                <Button
                  variant={viewMode === 'canvas' ? 'primary' : 'ghost'}
                  onClick={() => setViewMode('canvas')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                  aria-label="Switch to drawing canvas"
                  aria-pressed={viewMode === 'canvas'}
                >
                  <Palette style={{ width: '16px', height: '16px' }} />
                  Canvas
                </Button>
              </div>
            </nav>

            {/* Content */}
            <main style={{ flex: 1, overflow: 'hidden', minHeight: 0 }}>
              {viewMode === 'editor' ? <Editor /> : <Canvas />}
            </main>
          </div>
        ) : (
          <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }} role="img" aria-label="Notepad icon">📝</div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '6px' }}>Welcome to DevNotepad</h2>
              <p style={{ fontSize: '0.875rem', marginBottom: '12px' }}>Create your first note to get started</p>
              <p style={{ fontSize: '0.75rem' }}>Click the "New" button to create a note or canvas</p>
            </div>
          </main>
        )}
      </div>
    </>
  );
}
