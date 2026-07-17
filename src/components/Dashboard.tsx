import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  Activity,
  Package,
  BrainCircuit,
  Navigation,
  ShieldAlert,
  PlusCircle,
  X,
  Building2,
  Tag,
  MapPin
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', actual: 400, predicted: 450 },
  { name: 'Tue', actual: 450, predicted: 480 },
  { name: 'Wed', actual: 420, predicted: 430 },
  { name: 'Thu', actual: 580, predicted: 620 },
  { name: 'Fri', actual: 0, predicted: 520 },
  { name: 'Sat', actual: 0, predicted: 480 },
  { name: 'Sun', actual: 0, predicted: 440 },
];

export default function Dashboard({ state }: { state: any }) {
  const [showSupplierForm, setShowSupplierForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', category: '', location: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegisterSupplier = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/suppliers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setShowSupplierForm(false);
        setFormData({ name: '', category: '', location: '' });
        // The parent App.tsx fetches state every 5s, so it will update eventually.
      }
    } catch (err) {
      console.error('Failed to register supplier:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Global Logistics Health */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-primary text-on-primary p-8 rounded-xl relative overflow-hidden group shadow-sm">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <TrendingUp size={120} />
          </div>
          <div className="flex justify-between items-start mb-8">
            <h2 className="font-headline text-3xl font-extrabold tracking-tighter">Global Logistics Health</h2>
            <button 
              onClick={() => setShowSupplierForm(true)}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all"
            >
              <PlusCircle size={16} /> Register Supplier
            </button>
          </div>
          <div className="grid grid-cols-3 gap-12">
            <div>
              <p className="text-on-primary/70 text-[0.8rem] font-headline uppercase tracking-widest mb-1">Total Stock Value</p>
              <p className="text-4xl font-black font-headline">$42.8M</p>
              <span className="text-tertiary text-sm flex items-center gap-1 mt-1 font-medium">
                <TrendingUp size={14} /> +12.4%
              </span>
            </div>
            <div>
              <p className="text-on-primary/70 text-[0.8rem] font-headline uppercase tracking-widest mb-1">Active Alerts</p>
              <p className="text-4xl font-black font-headline">{state.alerts.length}</p>
              <span className="text-error text-sm flex items-center gap-1 mt-1 font-medium">
                <AlertTriangle size={14} /> Critical focus
              </span>
            </div>
            <div>
              <p className="text-on-primary/70 text-[0.8rem] font-headline uppercase tracking-widest mb-1">Agent Efficiency</p>
              <p className="text-4xl font-black font-headline">98.2%</p>
              <span className="text-tertiary text-sm flex items-center gap-1 mt-1 font-medium">
                <CheckCircle2 size={14} /> Optimized
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-surface-container p-6 rounded-xl border border-outline flex flex-col justify-between">
          <div>
            <h3 className="font-headline font-bold text-on-surface mb-2">Live Demand Prediction</h3>
            <p className="text-on-surface-variant text-sm">Real-time inference via Demand Agent</p>
          </div>
          <div className="h-32 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.slice(0, 4)}>
                <defs>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#225414" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#225414" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="predicted" stroke="#225414" fillOpacity={1} fill="url(#colorPredicted)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <button className="text-tertiary text-xs font-bold uppercase tracking-widest flex items-center gap-2 mt-4">
            View Detailed Forecast <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* Supplier Registration Modal */}
      <AnimatePresence>
        {showSupplierForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-outline"
            >
              <div className="p-6 bg-primary text-white flex justify-between items-center">
                <h3 className="text-xl font-bold font-headline">Register New Supplier</h3>
                <button onClick={() => setShowSupplierForm(false)} className="hover:bg-white/10 p-1 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleRegisterSupplier} className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                      <Building2 size={12} /> Supplier Name
                    </label>
                    <input 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Global Matrix Inc."
                      className="w-full bg-surface-container border border-outline rounded-lg py-2 px-4 focus:ring-primary focus:border-primary text-on-surface text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                      <Tag size={12} /> Category
                    </label>
                    <select 
                      required
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-surface-container border border-outline rounded-lg py-2 px-4 focus:ring-primary focus:border-primary text-on-surface text-sm"
                    >
                      <option value="">Select Category</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Energy">Energy</option>
                      <option value="Dairy">Dairy</option>
                      <option value="Bakery">Bakery</option>
                      <option value="Produce">Produce</option>
                      <option value="Beverages">Beverages</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                      <MapPin size={12} /> Location
                    </label>
                    <input 
                      required
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                      placeholder="e.g. San Jose, CA"
                      className="w-full bg-surface-container border border-outline rounded-lg py-2 px-4 focus:ring-primary focus:border-primary text-on-surface text-sm"
                    />
                  </div>
                </div>
                <div className="bg-surface-container p-4 rounded-xl border border-outline">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Auto-Generated Code Preview</p>
                  <p className="text-sm font-mono font-bold text-primary">
                    {formData.name ? `SUP-${formData.name.substring(0, 3).toUpperCase()}-XXX` : 'SUP-XXX-000'}
                  </p>
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-all text-sm uppercase tracking-widest disabled:opacity-50"
                >
                  {isSubmitting ? 'Registering...' : 'Generate Unique Code & Register'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Agentic Operations Hub */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl font-bold">Agentic Operations Hub</h2>
            <span className="badge">
              {state.agents.length} Agents Online
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {state.agents.map((agent: any) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>

          </div>

        {/* Critical Alerts Feed */}
        <div className="bg-surface-container p-6 rounded-xl flex flex-col h-full border border-outline">
          <h3 className="font-headline font-bold mb-6 flex items-center gap-2">
            <AlertTriangle className="text-error" size={18} />
            Critical Alerts
          </h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {state.alerts.map((alert: any) => (
              <div key={alert.id} className={`p-4 rounded-lg border border-outline ${
                alert.severity === 'critical' ? 'bg-error-container' : 'bg-surface-container-high'
              }`}>
                <p className={`text-[10px] font-bold uppercase mb-1 ${alert.severity === 'critical' ? 'alert-message' : 'text-amber-600'}`}>
                  {alert.type.replace('_', ' ')}
                </p>
                <p className="text-xs font-semibold text-on-surface">{alert.item || 'System'}</p>
                <p className={`text-[10px] mt-1 ${alert.severity === 'critical' ? 'alert-message' : 'text-on-surface-variant'}`}>
                  {alert.message}
                </p>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:opacity-90 transition-colors">
            View All Alerts
          </button>
        </div>
      </section>

      {/* Recent AI Actions */}
      <section className="bg-surface-container p-6 rounded-xl border border-outline">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline text-lg font-bold">Recent AI Actions</h2>
          <span className="text-[10px] text-on-surface-variant font-medium">Last synced: Just now</span>
        </div>
        <div className="space-y-0.5">
          {state.agents.map((agent: any) => (
            <div key={agent.id} className="grid grid-cols-12 items-center py-3 px-4 hover:bg-surface-container-high transition-colors rounded-lg group">
              <div className="col-span-2 text-[10px] text-on-surface-variant font-mono">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-tertiary"></div>
                <span className="text-xs font-bold text-on-surface font-headline">{agent.name}</span>
              </div>
              <div className="col-span-6 text-xs text-on-surface-variant">{agent.activity}</div>
              <div className="col-span-2 text-right">
                <span className="badge">Executed</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AgentCard({ agent }: any) {
  const Icon = {
    demand: TrendingUp,
    inventory: Package,
    planning: BrainCircuit,
    context: Navigation,
    risk: ShieldAlert
  }[agent.type as 'demand' | 'inventory' | 'planning' | 'context' | 'risk'] || Activity;

  return (
    <div className="bg-surface-container p-4 rounded-xl border border-transparent hover:border-primary-container transition-all group">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 relative">
          <Icon className="text-primary" size={24} />
          <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-surface shadow-sm ${
            agent.status === 'active' ? 'bg-tertiary shadow-tertiary' : 'bg-error shadow-error'
          }`}></div>
        </div>
        <h4 className="font-bold text-sm">{agent.name}</h4>
        <p className="text-[10px] text-on-surface-variant mt-2 leading-tight">{agent.activity}</p>
      </div>
    </div>
  );
}
