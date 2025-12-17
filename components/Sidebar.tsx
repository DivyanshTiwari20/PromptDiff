
import React from 'react';
import { Prompt, PromptVersion } from '../types';
import { Plus, ChevronRight, Hash, Clock, CheckCircle, ArrowRightLeft } from 'lucide-react';

interface SidebarProps {
  prompts: Prompt[];
  selectedPromptId: string | null;
  onSelectPrompt: (id: string) => void;
  onCreatePrompt: () => void;
  onSelectVersion: (version: PromptVersion) => void;
  onSelectBaseVersion: (version: PromptVersion) => void;
  selectedVersionId: string | null;
  baseVersionId: string | null;
}

const Sidebar: React.FC<SidebarProps> = ({
  prompts,
  selectedPromptId,
  onSelectPrompt,
  onCreatePrompt,
  onSelectVersion,
  onSelectBaseVersion,
  selectedVersionId,
  baseVersionId,
}) => {
  return (
    <aside className="w-72 border-r border-slate-200 h-full flex flex-col bg-slate-50">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white">
        <h1 className="font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Hash className="w-5 h-5 text-indigo-600" />
          PromptDiff
        </h1>
        <button
          onClick={onCreatePrompt}
          className="p-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm"
          title="New Prompt"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="py-2">
          {prompts.length === 0 && (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-slate-500">No prompts yet.</p>
            </div>
          )}
          
          {prompts.map((prompt) => (
            <div key={prompt.id} className="mb-1">
              <button
                onClick={() => onSelectPrompt(prompt.id)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium transition-colors ${
                  selectedPromptId === prompt.id
                    ? 'bg-indigo-50 text-indigo-700 border-r-2 border-indigo-600'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ChevronRight className={`w-4 h-4 transition-transform ${selectedPromptId === prompt.id ? 'rotate-90' : ''}`} />
                <span className="truncate">{prompt.name}</span>
              </button>

              {selectedPromptId === prompt.id && (
                <div className="pl-6 pr-2 py-1 space-y-1">
                  <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex justify-between">
                    <span>Versions</span>
                    <span className="flex gap-2">
                      <span title="Comparison Base">Base</span>
                      <span title="Main Selection">Main</span>
                    </span>
                  </div>
                  {prompt.versions
                    .slice()
                    .reverse()
                    .map((v) => {
                      const isMain = selectedVersionId === v.id;
                      const isBase = baseVersionId === v.id;
                      
                      return (
                        <div key={v.id} className="group relative flex items-center">
                           <div className="flex gap-1 mr-2">
                            <button
                              onClick={() => onSelectBaseVersion(v)}
                              className={`w-4 h-4 rounded-sm flex items-center justify-center text-[8px] font-bold border transition-all ${
                                isBase 
                                  ? 'bg-rose-500 border-rose-600 text-white' 
                                  : 'bg-white border-slate-200 text-slate-400 hover:border-rose-300'
                              }`}
                              title="Set as Comparison Base (A)"
                            >
                              A
                            </button>
                            <button
                              onClick={() => onSelectVersion(v)}
                              className={`w-4 h-4 rounded-sm flex items-center justify-center text-[8px] font-bold border transition-all ${
                                isMain 
                                  ? 'bg-indigo-500 border-indigo-600 text-white' 
                                  : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-300'
                              }`}
                              title="Set as Main Selection (B)"
                            >
                              B
                            </button>
                          </div>

                          <button
                            onClick={() => onSelectVersion(v)}
                            className={`flex-1 text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition-all ${
                              isMain
                                ? 'bg-white shadow-sm ring-1 ring-slate-200 text-indigo-600 font-semibold'
                                : 'text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            <div className="flex flex-col overflow-hidden">
                              <span className="flex items-center gap-1.5">
                                v{v.versionNumber}
                                {prompt.activeVersionId === v.id && (
                                  <CheckCircle className="w-3 h-3 text-emerald-500" />
                                )}
                              </span>
                              <span className="text-[10px] opacity-70 truncate w-32">
                                {v.message || 'No message'}
                              </span>
                            </div>
                            <Clock className="w-3 h-3 opacity-0 group-hover:opacity-40" />
                          </button>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-200 bg-slate-100">
        <div className="flex items-center gap-2 text-[10px] font-medium text-slate-500 uppercase tracking-wider">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          Environment: Production
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
