
import React, { useState } from 'react';
import { PromptVersion, ComparisonResults } from '../types';
import { testPrompt } from '../services/gemini';
import { Play, Loader2, Send, Cpu, Terminal, AlertCircle, Coins } from 'lucide-react';

interface TestPanelProps {
  versionA: PromptVersion;
  versionB: PromptVersion;
}

const TestPanel: React.FC<TestPanelProps> = ({ versionA, versionB }) => {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<ComparisonResults>({
    outputA: '',
    tokensA: 0,
    outputB: '',
    tokensB: 0,
    loading: false
  });

  const handleRunTest = async () => {
    if (!input.trim() || results.loading) return;

    setResults(prev => ({ ...prev, loading: true, error: undefined }));

    try {
      // Fixed: Removed passing sessionApiKey to testPrompt as per guidelines.
      const [resA, resB] = await Promise.all([
        testPrompt(versionA.content, input),
        testPrompt(versionB.content, input)
      ]);

      setResults({
        outputA: resA.text,
        tokensA: resA.tokens,
        outputB: resB.text,
        tokensB: resB.tokens,
        loading: false
      });
    } catch (err: any) {
      setResults(prev => ({
        ...prev,
        loading: false,
        error: err.message || "Failed to fetch results."
      }));
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-4 bg-white border-b border-slate-200 flex flex-col gap-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Playground Comparison</h2>
          </div>
          <button
            onClick={handleRunTest}
            disabled={!input.trim() || results.loading}
            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 font-medium"
          >
            {results.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Run Comparison
          </button>
        </div>

        <div className="relative group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-32 p-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none shadow-inner"
            placeholder="Type some input to test your prompts with..."
          />
          <div className="absolute bottom-3 right-3 opacity-30 group-focus-within:opacity-100 transition-opacity">
            <Send className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 grid grid-cols-2 gap-4 overflow-hidden">
        {/* Output A */}
        <div className="flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-rose-500" />
              <span className="text-xs font-bold text-slate-600">Model v{versionA.versionNumber}</span>
            </div>
            {results.tokensA > 0 && (
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-rose-50 text-rose-600 text-[10px] font-bold">
                <Coins className="w-3 h-3" />
                {results.tokensA} tokens
              </div>
            )}
          </div>
          <div className="flex-1 p-6 overflow-y-auto bg-slate-50/20 text-sm leading-relaxed prose prose-slate">
            {results.loading ? (
              <div className="flex items-center justify-center h-full text-slate-400 gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Thinking...</span>
              </div>
            ) : (
              <div className="whitespace-pre-wrap">{results.outputA || <span className="text-slate-300 italic">Output will appear here...</span>}</div>
            )}
          </div>
        </div>

        {/* Output B */}
        <div className="flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold text-slate-600">Model v{versionB.versionNumber}</span>
            </div>
            {results.tokensB > 0 && (
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[10px] font-bold">
                <Coins className="w-3 h-3" />
                {results.tokensB} tokens
              </div>
            )}
          </div>
          <div className="flex-1 p-6 overflow-y-auto bg-slate-50/20 text-sm leading-relaxed prose prose-slate">
            {results.loading ? (
              <div className="flex items-center justify-center h-full text-slate-400 gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Thinking...</span>
              </div>
            ) : (
              <div className="whitespace-pre-wrap">{results.outputB || <span className="text-slate-300 italic">Output will appear here...</span>}</div>
            )}
          </div>
        </div>
      </div>

      {results.error && (
        <div className="m-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {results.error}
        </div>
      )}
    </div>
  );
};

export default TestPanel;
