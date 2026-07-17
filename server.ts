import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Simulation State
interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  threshold: number;
  store: string;
  unit: string;
}

interface Agent {
  id: string;
  name: string;
  status: 'active' | 'idle' | 'warning';
  activity: string;
  type: 'demand' | 'inventory' | 'planning' | 'context' | 'risk';
}

interface Alert {
  id: string;
  type: 'low_stock' | 'delay' | 'price_surge' | 'failure';
  severity: 'critical' | 'warning';
  message: string;
  item?: string;
  timestamp: string;
}

interface Order {
  id: string;
  supplier: string;
  supplierCode: string;
  product: string;
  quantity: number;
  status: 'pending' | 'processing' | 'in_transit' | 'delivered' | 'delayed';
  eta: string;
  timestamp: string;
}

interface Supplier {
  id: string;
  code: string;
  name: string;
  category: string;
  location: string;
}

let inventory: InventoryItem[] = [
  { id: '1', name: 'Milk', category: 'Dairy', stock: 12, threshold: 100, store: 'Downtown', unit: 'Whole (2L)' },
  { id: '2', name: 'Bottled Water', category: 'Beverages', stock: 152, threshold: 250, store: 'Downtown', unit: '500ml (Pack of 12)' },
  { id: '3', name: 'Sourdough Bread', category: 'Bakery', stock: 410, threshold: 150, store: 'Suburbs', unit: 'Artisan 800g' },
  { id: '4', name: 'Fresh Produce', category: 'Produce', stock: 800, threshold: 300, store: 'Industrial Park', unit: 'Mixed Box' },
];

let suppliers: Supplier[] = [
  { id: 's1', code: 'SUP-GMX-01', name: 'Global Matrix Inc.', category: 'Electronics', location: 'San Jose, CA' },
  { id: 's2', code: 'SUP-LCL-02', name: 'Lithium Core Ltd.', category: 'Energy', location: 'Austin, TX' },
  { id: 's3', code: 'SUP-DDF-03', name: 'Dairy Direct Farms', category: 'Dairy', location: 'Madison, WI' },
  { id: 's4', code: 'SUP-WWS-04', name: 'Western Water Solutions', category: 'Beverages', location: 'Phoenix, AZ' },
];

let agents: Agent[] = [
  { id: 'demand', name: 'Demand Agent', status: 'active', activity: 'Analyzing 24h trends', type: 'demand' },
  { id: 'inventory', name: 'Inventory Agent', status: 'active', activity: 'Rebalancing stocks', type: 'inventory' },
  { id: 'planning', name: 'Planning Agent', status: 'active', activity: 'Syncing Q4 roadmap', type: 'planning' },
  { id: 'context', name: 'Context Agent', status: 'active', activity: 'Monitoring weather', type: 'context' },
  { id: 'risk', name: 'Risk Agent', status: 'warning', activity: 'Detecting delays', type: 'risk' },
];

let alerts: Alert[] = [
  { id: 'a1', type: 'low_stock', severity: 'critical', message: 'Milk (Downtown) drops below threshold in 2h', item: 'Milk', timestamp: new Date().toISOString() },
  { id: 'a2', type: 'delay', severity: 'warning', message: 'Dairy Direct Farms Transit: Severe storm predicted in Transit Zone C', timestamp: new Date().toISOString() },
];

let orders: Order[] = [
  { id: 'ORD-9921', supplier: 'Global Matrix Inc.', supplierCode: 'SUP-GMX-01', product: 'Neural Processors v4', quantity: 1200, status: 'in_transit', eta: '14:30 PM', timestamp: new Date().toISOString() },
  { id: 'ORD-9844', supplier: 'Lithium Core Ltd.', supplierCode: 'SUP-LCL-02', product: 'Solid State Cells', quantity: 4500, status: 'processing', eta: 'Tomorrow', timestamp: new Date().toISOString() },
];

let recommendations = [
  {
    id: 'rec1',
    title: 'Order 50 units of Milk from Dairy Direct Farms',
    supplier: 'Dairy Direct Farms',
    supplierCode: 'SUP-DDF-03',
    reasoning: 'Demand spike detected (+22%) due to local community event. Current stock will run out in 4 hours.',
    context: {
      weather: 'Heavy Rain predicted',
      traffic: 'High Congestion on Route 12',
      distance: '15.4 Miles'
    },
    expiresIn: '22:14:05'
  },
  {
    id: 'rec2',
    title: 'Rebalance Bottled Water from Suburbs to Downtown',
    reasoning: 'Downtown node showing 85% utilization while Suburbs has excess stock. Optimization recovers 12% margin.',
    context: {
      weather: 'Clear Skies',
      traffic: 'Moderate on Highway 1',
      distance: '8.2 Miles'
    },
    expiresIn: '04:45:12'
  },
  {
    id: 'rec3',
    title: 'Pre-order 200 units of Fresh Produce from Western Water Solutions',
    supplier: 'Western Water Solutions',
    supplierCode: 'SUP-WWS-04',
    reasoning: 'Upcoming holiday weekend predicted to increase demand by 40%. Secure early pricing now.',
    context: {
      weather: 'Partly Cloudy',
      traffic: 'Low (Early Morning)',
      distance: '22.1 Miles'
    },
    expiresIn: '12:30:00'
  },
  {
    id: 'rec4',
    title: 'Switch to Supplier C for Sourdough Bread',
    reasoning: 'Supplier A reporting 15% delay risk due to labor shortage. Supplier C has immediate availability.',
    context: {
      weather: 'Foggy Conditions',
      traffic: 'Accident on Main St',
      distance: '5.7 Miles'
    },
    expiresIn: '01:15:45'
  }
];

// API Routes
app.get('/api/state', (req, res) => {
  res.json({
    inventory,
    agents,
    alerts,
    orders,
    recommendations,
    suppliers
  });
});

app.post('/api/suppliers', (req, res) => {
  const { name, category, location } = req.body;
  if (!name || !category || !location) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const code = `SUP-${name.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
  const newSupplier: Supplier = {
    id: `s${suppliers.length + 1}`,
    code,
    name,
    category,
    location
  };
  
  suppliers.push(newSupplier);
  res.json({ success: true, supplier: newSupplier });
});

app.post('/api/approve-order', (req, res) => {
  const { recId } = req.body;
  const rec = recommendations.find(r => r.id === recId);
  if (rec) {
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 10000)}`,
      supplier: rec.supplier || 'Unknown Supplier',
      supplierCode: rec.supplierCode || 'SUP-UNK-000',
      product: 'Milk',
      quantity: 50,
      status: 'processing',
      eta: '4 hours',
      timestamp: new Date().toISOString()
    };
    orders.unshift(newOrder);
    recommendations = recommendations.filter(r => r.id !== recId);
    
    // Update inventory simulation
    const milk = inventory.find(i => i.name === 'Milk');
    if (milk) milk.stock += 50;

    res.json({ success: true, order: newOrder });
  } else {
    res.status(404).json({ error: 'Recommendation not found' });
  }
});

// Simulation Loop (Simple)
setInterval(() => {
  // Simulate stock depletion
  inventory.forEach(item => {
    if (item.stock > 0) {
      item.stock -= Math.floor(Math.random() * 2);
    }
  });

  // Randomly update agent activity
  const randomAgent = agents[Math.floor(Math.random() * agents.length)];
  const activities = [
    'Optimizing route for Truck-442',
    'Recalculating demand for Q4',
    'Syncing with Global Matrix Inc.',
    'Analyzing sensor data from WH-04',
    'Scanning for price anomalies'
  ];
  randomAgent.activity = activities[Math.floor(Math.random() * activities.length)];
}, 5000);

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
