
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import DiffView from './components/DiffView';
import TestPanel from './components/TestPanel';
import { Prompt, PromptVersion, ViewState } from './types';
// Fixed: Added ArrowRightLeft to imports and removed API key related icons.
import { Code, GitCompare, Microscope, MessageSquare, AlertTriangle, ArrowRightLeft } from 'lucide-react';

const STORAGE_KEY = 'promptdiff_data_v1';

const App: React.FC = () => {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null);
  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(null);
  const [baseVersionId, setBaseVersionId] = useState<string | null>(null);
  const [view, setView] = useState<ViewState>('editor');

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPrompts(parsed);
        if (parsed.length > 0) {
          const firstPrompt = parsed[0];
          setSelectedPromptId(firstPrompt.id);
          setSelectedVersionId(firstPrompt.activeVersionId);
          // Set base as the previous version if available
          const activeIdx = firstPrompt.versions.findIndex((v: any) => v.id === firstPrompt.activeVersionId);
          if (activeIdx > 0) {
            setBaseVersionId(firstPrompt.versions[activeIdx - 1].id);
          } else {
            setBaseVersionId(firstPrompt.versions[0].id);
          }
        }
      } catch (e) {
        console.error("Failed to load state", e);
      }
    } else {
      const initialPrompt: Prompt = {
        id: '1',
        name: 'Customer Service Agent',
        activeVersionId: 'v1',
        versions: [
          {
            id: 'v1',
            versionNumber: 1,
            content: 'You are a helpful customer service agent. Be polite and professional.',
            createdAt: Date.now(),
            message: 'Initial prompt creation'
          }
        ]
      };
      setPrompts([initialPrompt]);
      setSelectedPromptId('1');
      setSelectedVersionId('v1');
      setBaseVersionId('v1');
    }
  }, []);

  // Save data
  useEffect(() => {
    if (prompts.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
    }
  }, [prompts]);

  const activePrompt = useMemo(() => 
    prompts.find(p => p.id === selectedPromptId) || null,
  [prompts, selectedPromptId]);

  const activeVersion = useMemo(() => 
    activePrompt?.versions.find(v => v.id === selectedVersionId) || null,
  [activePrompt, selectedVersionId]);

  const baseVersion = useMemo(() => 
    activePrompt?.versions.find(v => v.id === baseVersionId) || null,
  [activePrompt, baseVersionId]);

  const handleCreatePrompt = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newPrompt: Prompt = {
      id: newId,
      name: `Untitled Prompt ${prompts.length + 1}`,
      activeVersionId: 'v1',
      versions: [
        {
          id: 'v1',
          versionNumber: 1,
          content: '',
          createdAt: Date.now(),
          message: 'Initialize prompt'
        }
      ]
    };
    setPrompts([...prompts, newPrompt]);
    setSelectedPromptId(newId);
    setSelectedVersionId('v1');
    setBaseVersionId('v1');
    setView('editor');
  };

  const handleSavePrompt = (content: string, message: string) => {
    if (!activePrompt) return;

    const newVersionId = `v${activePrompt.versions.length + 1}_${Math.random().toString(36).substr(2, 5)}`;
    const newVersion: PromptVersion = {
      id: newVersionId,
      versionNumber: activePrompt.versions.length + 1,
      content,
      createdAt: Date.now(),
      message
    };

    const updatedPrompts = prompts.map(p => {
      if (p.id === selectedPromptId) {
        return {
          ...p,
          activeVersionId: newVersionId,
          versions: [...p.versions, newVersion]
        };
      }
      return p;
    });

    setPrompts(updatedPrompts);
    setBaseVersionId(selectedVersionId); // Old main becomes new base
    setSelectedVersionId(newVersionId);  // New version becomes new main
  };

  const handleRollback = (versionId: string) => {
    setPrompts(prompts.map(p => {
      if (p.id === selectedPromptId) {
        return { ...p, activeVersionId: versionId };
      }
      return p;
    }));
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans">
      <Sidebar 
        prompts={prompts}
        selectedPromptId={selectedPromptId}
        onSelectPrompt={(id) => {
          setSelectedPromptId(id);
          const p = prompts.find(pr => pr.id === id);
          if (p) {
            setSelectedVersionId(p.activeVersionId);
            setBaseVersionId(p.versions[0].id);
          }
          setView('editor');
        }}
        onCreatePrompt={handleCreatePrompt}
        onSelectVersion={(v) => setSelectedVersionId(v.id)}
        onSelectBaseVersion={(v) => setBaseVersionId(v.id)}
        selectedVersionId={selectedVersionId}
        baseVersionId={baseVersionId}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
             {activePrompt && (
               <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                 <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-700">A: v{baseVersion?.versionNumber}</span>
                 <ArrowRightLeft className="w-3 h-3 text-slate-300" />
                 <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">B: v{activeVersion?.versionNumber}</span>
               </div>
             )}
          </div>

          <div className="flex items-center gap-3">
            {/* Fixed: Removed API key override input UI as per instructions. */}
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
              Gemini-3-Pro
            </div>
          </div>
        </header>

        {!activePrompt ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8">
            <MessageSquare className="w-16 h-16 mb-4 opacity-10" />
            <h2 className="text-xl font-medium text-slate-500">Welcome to PromptDiff</h2>
            <p className="max-w-md text-center mt-2">
              Select a prompt from the sidebar or create a new one to start versioning your LLM workflows.
            </p>
          </div>
        ) : (
          <>
            <nav className="flex items-center px-4 bg-white border-b border-slate-200 shrink-0">
              <div className="flex -mb-px">
                <button
                  onClick={() => setView('editor')}
                  className={`flex items-center gap-2 px-6 py-4 text-xs font-semibold border-b-2 transition-all ${
                    view === 'editor' 
                      ? 'border-indigo-600 text-indigo-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Code className="w-4 h-4" />
                  Code Editor
                </button>
                <button
                  onClick={() => setView('diff')}
                  disabled={activePrompt.versions.length < 2}
                  className={`flex items-center gap-2 px-6 py-4 text-xs font-semibold border-b-2 transition-all ${
                    view === 'diff' 
                      ? 'border-indigo-600 text-indigo-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  } ${activePrompt.versions.length < 2 ? 'opacity-30 cursor-not-allowed' : ''}`}
                >
                  <GitCompare className="w-4 h-4" />
                  Diff Viewer
                </button>
                <button
                  onClick={() => setView('test')}
                  disabled={activePrompt.versions.length < 2}
                  className={`flex items-center gap-2 px-6 py-4 text-xs font-semibold border-b-2 transition-all ${
                    view === 'test' 
                      ? 'border-indigo-600 text-indigo-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  } ${activePrompt.versions.length < 2 ? 'opacity-30 cursor-not-allowed' : ''}`}
                >
                  <Microscope className="w-4 h-4" />
                  Side-by-Side Test
                </button>
              </div>

              {activePrompt.versions.length < 2 && (view === 'diff' || view === 'test') && (
                <div className="ml-auto flex items-center gap-2 text-[10px] text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                   <AlertTriangle className="w-3 h-3" />
                   Create at least 2 versions to use this feature
                </div>
              )}
            </nav>

            <div className="flex-1 relative overflow-hidden">
              {view === 'editor' && activeVersion && (
                <Editor 
                  prompt={activePrompt}
                  selectedVersion={activeVersion}
                  onSave={handleSavePrompt}
                  onRollback={handleRollback}
                />
              )}
              {view === 'diff' && baseVersion && activeVersion && (
                <DiffView versionA={baseVersion} versionB={activeVersion} />
              )}
              {view === 'test' && baseVersion && activeVersion && (
                <TestPanel 
                  versionA={baseVersion} 
                  versionB={activeVersion}
                />
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default App;
