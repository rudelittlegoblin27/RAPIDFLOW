import React from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  Droplets, 
  Milk, 
  Beef, 
  Clock,
  AlertCircle,
  Activity
} from 'lucide-react';
import { 
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

const forecastData = [
  { name: 'Mon', actual: 400, predicted: 450 },
  { name: 'Tue', actual: 450, predicted: 480 },
  { name: 'Wed', actual: 420, predicted: 430 },
  { name: 'Thu', actual: 580, predicted: 620 },
  { name: 'Fri', actual: null, predicted: 520 },
  { name: 'Sat', actual: null, predicted: 480 },
  { name: 'Sun', actual: null, predicted: 440 },
];

export default function Inventory({ state }: { state: any }) {
  return (
    <div className="space-y-10">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2 font-headline">Inventory Hub</h2>
          <p className="text-on-surface-variant max-w-md">Real-time depletion tracking and demand forecasting across your logistical network.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-surface-container-high rounded-lg p-1 border border-outline">
            <button className="px-4 py-2 text-xs font-bold rounded-md bg-white text-primary shadow-sm">Dark Store 1</button>
            <button className="px-4 py-2 text-xs font-bold rounded-md text-on-surface-variant hover:text-on-surface">Dark Store 2</button>
          </div>
          <button className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
            <Filter size={16} />
            Category
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Depletion Insights */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container p-6 rounded-xl relative overflow-hidden border border-outline">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-error-container flex items-center justify-center border border-error">
                  <AlertCircle className="text-error" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-on-surface">Critical Risk: Milk</h4>
                  <p className="text-xs text-on-surface-variant">Predicted Stockout: Friday, 14:00</p>
                </div>
              </div>
              <span className="badge bg-error-container text-error">High Probability</span>
            </div>
            <p className="text-sm leading-relaxed text-on-surface-variant">Demand spike detected (+22%) due to local community event. Dark Store 1 replenishment delayed by 4 hours.</p>
          </div>

          <div className="bg-surface-container p-6 rounded-xl border border-outline">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg tracking-tight font-headline">AI Strategies</h3>
              <div className="text-tertiary">
                <Activity size={20} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-surface-container-high rounded-lg border-l-[3px] border-tertiary">
                <p className="text-xs font-bold text-tertiary mb-1 uppercase tracking-widest">Strategy Alpha</p>
                <p className="text-sm text-on-surface">Reroute 500 units of Bottled Water from Dark Store 2 to 1.</p>
              </div>
              <div className="p-4 bg-surface-container-high rounded-lg border-l-[3px] border-primary">
                <p className="text-xs font-bold text-on-surface mb-1 uppercase tracking-widest">Strategy Beta</p>
                <p className="text-sm text-on-surface">Auto-trigger early restock for Eggs to avoid Sunday gap.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Demand Forecast Chart */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-surface-container p-8 rounded-xl h-full flex flex-col border border-outline">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="font-bold text-xl tracking-tight font-headline">Demand Forecast (7-Day)</h3>
                <p className="text-sm text-on-surface-variant">Predicted volume vs Actual sales</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="text-xs text-on-surface-variant">Actual</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-tertiary"></div>
                  <span className="text-xs text-on-surface-variant">Predicted</span>
                </div>
              </div>
            </div>
            <div className="flex-1 min-h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#225414" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#225414" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#225414" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#225414" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                  <XAxis dataKey="name" stroke="#666666" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#666666" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="actual" stroke="#225414" fillOpacity={1} fill="url(#colorActual)" />
                  <Area type="monotone" dataKey="predicted" stroke="#225414" fillOpacity={1} fill="url(#colorPredicted)" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Stock Monitoring Table */}
        <div className="col-span-12">
          <div className="bg-white rounded-xl overflow-hidden border border-outline shadow-sm">
            <div className="px-8 py-6 flex justify-between items-center bg-surface-container-high border-b border-outline">
              <h3 className="font-bold text-lg tracking-tight font-headline">Active Stock Monitor</h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-surface-container-highest rounded-lg text-on-surface-variant"><Download size={18} /></button>
                <button className="p-2 hover:bg-surface-container-highest rounded-lg text-on-surface-variant"><MoreVertical size={18} /></button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-high text-on-surface-variant text-[0.8rem] uppercase tracking-widest font-bold">
                    <th className="px-8 py-4">Product Unit</th>
                    <th className="px-8 py-4">Network Node</th>
                    <th className="px-8 py-4">Inventory Level</th>
                    <th className="px-8 py-4">Threshold</th>
                    <th className="px-8 py-4">Time to Stockout</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  {state.inventory.map((item: any) => (
                    <tr key={item.id} className="hover:bg-surface-container transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center border border-outline">
                            {item.name === 'Milk' ? <Milk className="text-on-surface" /> : item.name === 'Bottled Water' ? <Droplets className="text-on-surface" /> : <Beef className="text-on-surface" />}
                          </div>
                          <div>
                            <div className="font-bold text-on-surface">{item.name}</div>
                            <div className="text-xs text-on-surface-variant">{item.unit}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-on-surface-variant">{item.store}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${item.stock < item.threshold * 0.2 ? 'bg-error' : 'bg-tertiary'}`} 
                              style={{ width: `${Math.min(100, (item.stock / item.threshold) * 100)}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm font-bold ${item.stock < item.threshold * 0.2 ? 'text-error' : 'text-tertiary'}`}>
                            {item.stock} units
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm text-on-surface-variant">{item.threshold} units</td>
                      <td className="px-8 py-5">
                        <div className={`flex items-center gap-2 ${item.stock < item.threshold * 0.2 ? 'text-error' : 'text-on-surface-variant'}`}>
                          <Clock size={14} />
                          <span className="text-sm font-bold">{item.stock < item.threshold * 0.2 ? '4 hours' : '5.2 days'}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className={`px-4 py-2 rounded text-xs font-bold transition-all ${
                          item.stock < item.threshold * 0.2 
                            ? 'bg-primary text-on-primary' 
                            : 'bg-white border border-outline hover:bg-surface-container-high text-on-surface'
                        }`}>
                          {item.stock < item.threshold * 0.2 ? 'Emergency Shunt' : 'Replenish'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
