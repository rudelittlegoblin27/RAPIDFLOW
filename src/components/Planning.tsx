import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Clock, 
  CloudRain, 
  Navigation, 
  TrafficCone, 
  CheckCircle2, 
  XCircle,
  RefreshCw
} from 'lucide-react';

export default function Planning({ state, onRefresh }: { state: any, onRefresh: () => void }) {
  const [approving, setApproving] = useState(false);

  const handleApprove = async (recId: string) => {
    setApproving(true);
    try {
      await fetch('/api/approve-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recId })
      });
      onRefresh();
    } catch (err) {
      console.error('Failed to approve order:', err);
    } finally {
      setApproving(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2 font-headline">AI Planning Hub</h2>
          <p className="text-on-surface-variant">Autonomous supply chain reordering powered by real-time environmental context.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg border border-outline">
            <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></div>
            <span className="text-xs font-bold text-on-surface uppercase tracking-widest">Live Inference</span>
          </div>
          <button className="p-2 bg-surface-container hover:bg-surface-container-high rounded-lg border border-outline transition-colors">
            <RefreshCw size={20} className="text-on-surface-variant" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Recommendations List */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold font-headline flex items-center gap-2">
            <BrainCircuit className="text-primary" size={22} />
            Active Recommendations
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {state.recommendations.map((rec: any) => (
              <div 
                key={rec.id} 
                className="p-6 rounded-xl border bg-surface-container border-outline hover:border-on-surface-variant transition-all group flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface">{rec.title}</h4>
                      {rec.supplierCode && (
                        <p className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">{rec.supplierCode}</p>
                      )}
                      <p className="text-xs text-on-surface-variant">{rec.item}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant mb-1">Window Closes</p>
                    <p className="text-sm font-bold text-primary">{rec.expiresIn}</p>
                  </div>
                </div>

                {/* Reasoning Panel */}
                <div className="bg-surface-container-high rounded-xl p-4 mb-6 border border-outline flex-1">
                  <h4 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4 flex items-center gap-2">
                    <BrainCircuit size={14} />
                    Contextual Reasoning Engine
                  </h4>
                  <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                    {rec.reasoning}
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-start gap-2">
                      <div className="p-1.5 bg-error-container text-error rounded-md">
                        <CloudRain size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-on-surface">{rec.context.weather}</p>
                        <p className="text-[10px] text-on-surface-variant">Weather</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="p-1.5 bg-primary/10 text-primary rounded-md">
                        <TrafficCone size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-on-surface">{rec.context.traffic}</p>
                        <p className="text-[10px] text-on-surface-variant">Traffic</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="p-1.5 bg-tertiary/10 text-tertiary rounded-md">
                        <Navigation size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-on-surface">{rec.context.distance}</p>
                        <p className="text-[10px] text-on-surface-variant">Route</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                  <button 
                    onClick={() => handleApprove(rec.id)}
                    disabled={approving}
                    className="flex-1 bg-primary text-on-primary py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 text-sm"
                  >
                    <CheckCircle2 size={18} />
                    {approving ? 'Approving...' : 'Approve'}
                  </button>
                  <button className="flex-1 bg-white border border-outline text-on-surface py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-surface-container-high transition-all text-sm">
                    <XCircle size={18} />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
