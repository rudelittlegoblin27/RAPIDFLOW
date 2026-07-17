import React from 'react';
import { 
  Truck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Download, 
  Maximize2, 
  Mail,
  Navigation,
  Activity,
  Map as MapIcon
} from 'lucide-react';

export default function Orders({ state }: { state: any }) {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2 font-headline">Active Orders</h2>
          <p className="text-on-surface-variant">Real-time tracking of dispatches and supplier fulfillments.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatusCard label="Pending" value={state.orders.filter((o: any) => o.status === 'pending' || o.status === 'processing').length} icon={<Clock size={18} />} color="pending" />
        <StatusCard label="In Transit" value={state.orders.filter((o: any) => o.status === 'in_transit').length} icon={<Truck size={18} />} color="transit" />
        <StatusCard label="Delivered" value={state.orders.filter((o: any) => o.status === 'delivered').length} icon={<CheckCircle2 size={18} />} color="delivered" />
        <StatusCard label="Delayed" value={state.orders.filter((o: any) => o.status === 'delayed').length} icon={<AlertTriangle size={18} />} color="error" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Order Stream */}
        <div className="lg:col-span-8 bg-white rounded-xl overflow-hidden border border-outline shadow-sm flex flex-col">
          <div className="p-6 flex justify-between items-center border-b border-outline bg-surface-container-high">
            <h3 className="font-headline font-bold text-lg">Real-time Order Stream</h3>
            <div className="flex gap-2">
              <button className="bg-white border border-outline px-3 py-1.5 rounded-md text-xs font-bold hover:bg-surface-container-high transition-colors">Filters</button>
              <button className="bg-white border border-outline px-3 py-1.5 rounded-md text-xs font-bold hover:bg-surface-container-high transition-colors">Export CSV</button>
            </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high text-on-surface-variant text-[0.8rem] uppercase tracking-widest border-b border-outline">
                  <th className="px-6 py-4 font-bold">Order ID</th>
                  <th className="px-6 py-4 font-bold">Supplier</th>
                  <th className="px-6 py-4 font-bold">Product</th>
                  <th className="px-6 py-4 font-bold">Quantity</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold text-right">ETA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline text-sm">
                {state.orders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-surface-container transition-colors group">
                    <td className="px-6 py-4 font-mono text-xs font-bold text-on-surface">#{order.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-on-surface">{order.supplier}</span>
                        <span className="text-[10px] font-mono text-on-surface-variant">{order.supplierCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-on-surface">{order.product}</td>
                    <td className="px-6 py-4 text-on-surface-variant">{order.quantity} units</td>
                    <td className="px-6 py-4">
                      <span className={`badge ${
                        order.status === 'in_transit' ? 'bg-blue-50 text-blue-600' :
                        order.status === 'delivered' ? 'bg-green-50 text-green-600' :
                        order.status === 'delayed' ? 'bg-error-container text-error' :
                        'bg-amber-50 text-amber-600'
                      }`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-right">{order.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Map & Timeline */}
        <div className="lg:col-span-4 space-y-8">
          {/* Map Snippet */}
          <div className="bg-surface-container rounded-xl overflow-hidden relative h-80 border border-outline shadow-sm">
            <div className="absolute inset-0 z-0 bg-primary/10 flex items-center justify-center">
              <div 
                className="absolute inset-0 opacity-20 bg-cover bg-center grayscale" 
                style={{ backgroundImage: 'url(https://picsum.photos/seed/map/800/600)' }}
              ></div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320">
                <path 
                  className="opacity-80" 
                  d="M 50 250 L 150 180 L 250 200 L 350 80" 
                  fill="none" 
                  stroke="#10B981" 
                  strokeDasharray="6 4" 
                  strokeWidth="2" 
                />
                <circle cx="50" cy="250" fill="#10B981" r="4" />
                <circle className="animate-pulse" cx="350" cy="80" fill="#10B981" r="6" />
              </svg>
              <div className="absolute top-4 left-4 bg-primary/20 backdrop-blur-md p-3 rounded-lg border border-primary/20 z-10">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">High Priority Track</p>
                <p className="text-xs font-bold text-on-surface">#ORD-9921 Transit</p>
                <p className="text-[10px] text-primary mt-1 flex items-center gap-1">
                  <Activity size={10} /> 84 km/h
                </p>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-between items-end">
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-md text-[10px] font-mono text-white/70 border border-white/10">
                LAT: 41.8781 | LON: -87.6298
              </div>
              <button className="bg-primary p-2 rounded-full shadow-lg text-on-primary">
                <Maximize2 size={16} />
              </button>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-primary text-white rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Navigation className="text-white" size={20} />
              <h3 className="font-headline font-bold text-lg">Timeline: #ORD-9921</h3>
            </div>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/20">
              <TimelineStep label="Warehouse Dispatch" time="Oct 24, 08:45 AM" status="completed" />
              <TimelineStep label="Customs Clearance" time="Oct 24, 01:20 PM" status="completed" />
              <TimelineStep label="In Transit - Ground Fleet" time="Estimated arrival in 4.2 hours" status="active" />
              <TimelineStep label="Final Destination" time="Expected Oct 25, 10:00 AM" status="pending" />
            </div>
            <button className="w-full mt-8 py-3 bg-white/20 rounded-xl text-xs font-bold hover:bg-white/30 transition-all flex items-center justify-center gap-2">
              <Mail size={14} />
              Contact Fleet Lead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusCard({ label, value, icon, color }: { label: string, value: number, icon: React.ReactNode, color: string }) {
  const colorStyles = {
    pending: 'bg-amber-50 text-amber-600 border-amber-200',
    transit: 'bg-blue-50 text-blue-600 border-blue-200',
    delivered: 'bg-green-50 text-green-600 border-green-200',
    error: 'bg-error-container text-error border-error'
  }[color as 'pending' | 'transit' | 'delivered' | 'error'];

  return (
    <div className={`bg-white rounded-xl p-6 border shadow-sm hover:shadow-md transition-all group ${colorStyles}`}>
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">{label}</span>
        <span className="group-hover:scale-110 transition-transform">{icon}</span>
      </div>
      <div className="text-3xl font-black font-headline text-on-surface">{value.toString().padStart(2, '0')}</div>
    </div>
  );
}

function TimelineStep({ label, time, status }: { label: string, time: string, status: 'completed' | 'active' | 'pending' }) {
  return (
    <div className={`relative pl-8 group ${status === 'pending' ? 'opacity-40' : ''}`}>
      <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center border z-10 ${
        status === 'completed' ? 'bg-tertiary border-tertiary text-sidebar' :
        status === 'active' ? 'bg-sidebar border-tertiary text-tertiary animate-pulse' :
        'bg-sidebar border-white/20 text-white/40'
      }`}>
        {status === 'completed' ? <CheckCircle2 size={14} /> : status === 'active' ? <Truck size={14} /> : <div className="w-2 h-2 rounded-full bg-current" />}
      </div>
      <div>
        <p className={`text-xs font-bold ${status === 'active' ? 'text-tertiary' : 'text-white'}`}>{label}</p>
        <p className="text-[10px] text-white/50">{time}</p>
      </div>
    </div>
  );
}
