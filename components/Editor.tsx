
import React, { useState, useEffect } from 'react';
import { Prompt, PromptVersion } from '../types';
import { Save, RotateCcw, AlertCircle } from 'lucide-react';

interface EditorProps {
  prompt: Prompt;
  selectedVersion: PromptVersion;
  onSave: (content: string, message: string) => void;
  onRollback: (versionId: string) => void;
}

const Editor: React.FC<EditorProps> = ({ prompt, selectedVersion, onSave, onRollback }) => {
  const [content, setContent] = useState(selectedVersion.content);
  const [message, setMessage] = useState('');
  const [isModified, setIsModified] = useState(false);

  useEffect(() => {
    setContent(selectedVersion.content);
    setIsModified(false);
  }, [selectedVersion]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setContent(val);
    setIsModified(val !== selectedVersion.content);
  };

  const handleSave = () => {
    if (!content.trim()) return;
    onSave(content, message || `Update to v${prompt.versions.length + 1}`);
    setMessage('');
  };

  const isActive = prompt.activeVersionId === selectedVersion.id;

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50/50">
        <div className="flex flex-col">
          <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
            {prompt.name}
            <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold">
              v{selectedVersion.versionNumber}
            </span>
            {isActive && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wide">
                Active
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Last modified {new Date(selectedVersion.createdAt).toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!isActive && (
            <button
              onClick={() => onRollback(selectedVersion.id)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md text-slate-600 hover:bg-slate-200 transition-colors text-xs font-medium border border-slate-200"
            >
              <RotateCcw className="w-4 h-4" />
              Make Active
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={!isModified}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-white transition-all text-xs font-semibold shadow-sm ${
              isModified 
                ? 'bg-indigo-600 hover:bg-indigo-700' 
                : 'bg-slate-300 cursor-not-allowed opacity-60'
            }`}
          >
            <Save className="w-4 h-4" />
            Commit Changes
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col gap-4">
        <div className="flex-1 border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all shadow-sm">
          <textarea
            value={content}
            onChange={handleContentChange}
            className="w-full h-full p-6 mono text-sm resize-none focus:outline-none bg-slate-50/30"
            placeholder="Enter your system prompt here..."
          />
        </div>

        <div className="h-20">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
            Commit Message
          </label>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What did you change?"
            className="w-full px-4 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {isModified && (
        <div className="px-6 py-3 bg-amber-50 border-t border-amber-100 flex items-center gap-3 text-xs text-amber-800 animate-pulse">
          <AlertCircle className="w-4 h-4" />
          You have unsaved changes. Committing will create a new version.
        </div>
      )}
    </div>
  );
};

export default Editor;
