
import React from 'react';
import { PromptVersion } from '../types';
import { computeDiff } from '../utils/diffHelper';
import { ArrowLeftRight, MinusCircle, PlusCircle } from 'lucide-react';

interface DiffViewProps {
  versionA: PromptVersion;
  versionB: PromptVersion;
}

const DiffView: React.FC<DiffViewProps> = ({ versionA, versionB }) => {
  const diffs = computeDiff(versionA.content, versionB.content);

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            <span className="text-xs font-semibold text-slate-600">v{versionA.versionNumber}</span>
          </div>
          <ArrowLeftRight className="w-4 h-4 text-slate-300" />
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-semibold text-slate-600">v{versionB.versionNumber}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
          <div className="flex items-center gap-1.5">
            <MinusCircle className="w-3.5 h-3.5 text-rose-500" />
            <span>Removals</span>
          </div>
          <div className="flex items-center gap-1.5">
            <PlusCircle className="w-3.5 h-3.5 text-emerald-500" />
            <span>Additions</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8 bg-slate-900">
        <div className="max-w-4xl mx-auto rounded-xl border border-slate-800 bg-slate-900 shadow-2xl p-8 mono text-sm leading-relaxed whitespace-pre-wrap">
          {diffs.map((part, idx) => {
            if (part.type === 'added') {
              return (
                <span key={idx} className="bg-emerald-900/50 text-emerald-200 ring-1 ring-emerald-800 px-0.5 rounded mx-0.5">
                  {part.value}
                </span>
              );
            }
            if (part.type === 'removed') {
              return (
                <span key={idx} className="bg-rose-900/50 text-rose-200 ring-1 ring-rose-800 line-through px-0.5 rounded mx-0.5">
                  {part.value}
                </span>
              );
            }
            return <span key={idx} className="text-slate-400">{part.value}</span>;
          })}
        </div>
      </div>
    </div>
  );
};

export default DiffView;
