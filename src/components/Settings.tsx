import React from 'react';
import { 
  Settings as SettingsIcon, 
  Bot, 
  Shield, 
  Cpu, 
  Cloud, 
  TrafficCone, 
  Zap,
  Plus,
  Edit2,
  Map as MapIcon
} from 'lucide-react';

export default function Settings({ state }: { state: any }) {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2 font-headline">System Configuration</h2>
          <p className="text-on-surface-variant">Configure AI operational boundaries and decision rights.</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Agent Permissions */}
        <section className="col-span-12 lg:col-span-8 bg-white rounded-xl p-6 border border-outline shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-on-surface font-headline">Agent Permissions & Autonomy</h3>
              <p className="text-xs text-on-surface-variant">Configure AI operational boundaries and decision rights.</p>
            </div>
            <Bot className="text-on-surface-variant opacity-20" size={32} />
          </div>
          <div className="space-y-3">
            {state.agents.map((agent: any) => (
              <div key={agent.id} className="flex items-center justify-between p-4 bg-surface-container hover:bg-surface-container-high rounded-lg transition-colors border border-outline">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                    <Zap className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{agent.name}</p>
                    <p className="text-xs text-on-surface-variant">{agent.activity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                    Status: <span className="text-tertiary">Active</span>
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={agent.id !== 'inventory'} />
                    <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary"></div>
                    <span className="ml-3 text-xs font-bold text-on-surface">
                      {agent.id === 'inventory' ? 'Approval Required' : 'Autonomous'}
                    </span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Global Thresholds */}
        <section className="col-span-12 lg:col-span-4 bg-primary text-white rounded-xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-6 bg-white rounded-full"></div>
            <h3 className="text-lg font-bold font-headline">Global Thresholds</h3>
          </div>
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Default Safety Stock (%)</label>
              <input className="w-full bg-white/10 border border-white/10 rounded-lg py-2 px-4 focus:ring-white focus:border-white text-white text-sm" type="number" defaultValue="15" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Reorder Confidence Floor</label>
              <div className="flex items-center gap-4">
                <input className="flex-1 accent-white" type="range" defaultValue="92" />
                <span className="text-sm font-bold text-white">92%</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Daily Dispatch Budget (USD)</label>
              <input className="w-full bg-white/10 border border-white/10 rounded-lg py-2 px-4 focus:ring-white focus:border-white text-white text-sm" type="text" defaultValue="$25,000" />
            </div>
            <button className="w-full bg-white/10 text-white font-bold py-3 rounded-lg mt-4 hover:bg-white/20 transition-all text-xs uppercase tracking-widest" type="button">
              Apply Global Policy
            </button>
          </form>
        </section>

        {/* Warehouse Nodes */}
        <section className="col-span-12 bg-white rounded-xl p-6 border border-outline shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-on-surface font-headline">Warehouse & Dark Store Nodes</h3>
              <p className="text-sm text-on-surface-variant">Active distribution points managed by kinetic agents.</p>
            </div>
            <button className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg hover:opacity-90 transition-all">
              <Plus size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Register New Node</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <NodeCard name="NJ-77 CENTRAL" location="Edison, New Jersey, US" type="Main Hub" utilization={88} color="tertiary" />
            <NodeCard name="NY-BROOKLYN-04" location="Brooklyn, New York, US" type="Dark Store" utilization={42} color="primary" />
            <NodeCard name="CA-LONG-BEACH" location="Long Beach, California, US" type="Dark Store" utilization={94} color="error" />
            <div className="bg-surface-container rounded-xl overflow-hidden relative group cursor-pointer border border-outline">
              <div 
                className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-cover bg-center grayscale" 
                style={{ backgroundImage: 'url(https://picsum.photos/seed/nodes/400/300)' }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
              <div className="relative h-full flex flex-col items-center justify-center p-4">
                <MapIcon className="text-on-surface-variant mb-2" size={32} />
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">View Global Node Map</span>
              </div>
            </div>
          </div>
        </section>

        {/* Integration Status */}
        <section className="col-span-12 lg:col-span-7 bg-surface-container rounded-xl p-8 border border-outline">
          <h3 className="text-lg font-bold text-on-surface mb-8 font-headline">Integration Status</h3>
          <div className="space-y-4">
            <IntegrationItem icon={<Cloud size={20} />} name="NOAA Weather Intelligence" description="Real-time severe weather routing data" status="connected" />
            <IntegrationItem icon={<TrafficCone size={20} />} name="Google Traffic API" description="Last-mile density analytics" status="connected" />
            <IntegrationItem icon={<Shield size={20} />} name="SAP ERP Integration" description="Financial ledger & invoice synchronization" status="disconnected" />
          </div>
        </section>

        {/* AI Insight Panel */}
        <section className="col-span-12 lg:col-span-5 bg-primary text-white rounded-xl p-8 relative overflow-hidden flex flex-col justify-center shadow-xl">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-white opacity-10 blur-[80px]"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="text-white" size={16} fill="currentColor" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">System Insight</span>
            </div>
            <h4 className="text-2xl font-bold text-white mb-4 tracking-tight leading-tight font-headline">Optimization Loop: <br/>+14% Efficiency Potential</h4>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Agent "Risk Mitigation" has detected a persistent delay in NJ-77. Enable <strong>Autonomous Dispatch</strong> to allow AI-led route rebalancing and recover 4.2 hours per delivery cycle.
            </p>
            <button className="bg-white text-primary font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-lg hover:opacity-90 transition-all">
              Enable Autonomous Recovery
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

function NodeCard({ name, location, type, utilization, color }: { name: string, location: string, type: string, utilization: number, color: string }) {
  const colorClass = {
    tertiary: 'bg-tertiary',
    primary: 'bg-primary',
    error: 'bg-error'
  }[color as 'tertiary' | 'primary' | 'error'];

  return (
    <div className="bg-white p-5 rounded-xl border border-outline group hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded text-[10px] font-bold uppercase">{type}</span>
        <button className="text-on-surface-variant hover:text-on-surface transition-colors"><Edit2 size={14} /></button>
      </div>
      <h4 className="font-bold text-on-surface mb-1">{name}</h4>
      <p className="text-xs text-on-surface-variant mb-6">{location}</p>
      <div className="space-y-2">
        <div className="flex justify-between text-[10px] text-on-surface-variant uppercase font-bold">
          <span>Utilization</span>
          <span>{utilization}%</span>
        </div>
        <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
          <div className={`h-full ${colorClass}`} style={{ width: `${utilization}%` }}></div>
        </div>
      </div>
    </div>
  );
}

function IntegrationItem({ icon, name, description, status }: { icon: React.ReactNode, name: string, description: string, status: 'connected' | 'disconnected' }) {
  return (
    <div className={`flex items-center justify-between p-4 bg-white rounded-lg border border-outline ${status === 'disconnected' ? 'opacity-60' : ''}`}>
      <div className="flex items-center gap-4">
        <div className="text-on-surface-variant">{icon}</div>
        <div>
          <p className="text-sm font-bold text-on-surface">{name}</p>
          <p className="text-xs text-on-surface-variant">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-tertiary shadow-[0_0_8px_rgba(0,209,102,0.5)]' : 'bg-error'}`}></div>
        <span className={`text-xs font-bold uppercase tracking-widest ${status === 'connected' ? 'text-tertiary' : 'text-error'}`}>
          {status}
        </span>
      </div>
    </div>
  );
}
