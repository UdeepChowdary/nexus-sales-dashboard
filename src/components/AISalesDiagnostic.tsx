import { Sparkles, RefreshCw, AlertTriangle, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface AISalesDiagnosticProps {
  aiLoading: boolean;
  aiError: string;
  aiReport: string;
  generateAiReport: () => Promise<void>;
}

export default function AISalesDiagnostic({
  aiLoading,
  aiError,
  aiReport,
  generateAiReport,
}: AISalesDiagnosticProps) {
  return (
    <div className="p-8 bg-[#141414] text-white flex flex-col justify-between min-h-[400px]">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/20 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50 mono">AI_SALES_DIAGNOSTIC</span>
          </div>
          <button
            onClick={generateAiReport}
            disabled={aiLoading}
            className="flex items-center gap-1 px-2.5 py-1 border border-white/20 text-[9px] font-mono tracking-widest uppercase hover:bg-white hover:text-[#141414] transition-colors cursor-pointer disabled:opacity-40"
            title="Generate fresh insights"
          >
            <RefreshCw className={cn("w-2.5 h-2.5", aiLoading && "animate-spin")} />
            {aiLoading ? "RUNNING..." : "RE-RUN INTEL"}
          </button>
        </div>

        <div className="min-h-[160px] flex flex-col justify-center">
          {aiLoading ? (
            <div className="space-y-3 font-mono text-center py-6">
              <Loader2 className="w-6 h-6 mx-auto animate-spin opacity-50" />
              <div className="text-[10px] opacity-40 uppercase tracking-widest animate-pulse">Running sales diagnostic report...</div>
            </div>
          ) : aiError ? (
            <div className="space-y-3 p-4 border border-rose-500/30 bg-rose-950/20 text-rose-300 font-mono text-[11px]">
              <div className="flex items-center gap-2 font-bold text-rose-400 uppercase">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                System Alert
              </div>
              <p className="opacity-80">{aiError}</p>
              <button
                onClick={generateAiReport}
                className="px-2 py-1 bg-rose-500/20 border border-rose-500 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer font-bold uppercase text-[9px]"
              >
                Retry Diagnostic
              </button>
            </div>
          ) : aiReport ? (
            <div className="space-y-2">
              <p className="serif italic text-[15px] leading-relaxed text-slate-100 opacity-90 first-letter:text-3xl first-letter:font-bold first-letter:float-left first-letter:mr-2">
                {aiReport}
              </p>
            </div>
          ) : (
            <div className="text-center py-8 font-mono text-[10px] opacity-40 uppercase tracking-widest">
              No telemetry insights loaded.
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mt-6">
        <div>
          <div className="text-[9px] font-mono opacity-40 uppercase tracking-tight">Cache Performance</div>
          <div className="text-lg font-bold font-mono tracking-tighter text-slate-200">99.98% OPTIMAL</div>
        </div>
        <div>
          <div className="text-[9px] font-mono opacity-40 uppercase tracking-tight">AI Telemetry Model</div>
          <div className="text-lg font-bold font-mono tracking-tighter text-slate-200">GEMINI-3-FLASH</div>
        </div>
      </div>
    </div>
  );
}
