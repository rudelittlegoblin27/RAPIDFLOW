import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { 
  LayoutDashboard, 
  Package, 
  BrainCircuit, 
  Truck, 
  Settings, 
  Search, 
  Bell, 
  Bot, 
  Activity,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  PlusCircle,
  HelpCircle,
  Cpu,
  CloudRain,
  Navigation,
  Map as MapIcon,
  Maximize2,
  Mail,
  ChevronRight,
  Send,
  X,
  User,
  Sparkles
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Planning from './components/Planning';
import Orders from './components/Orders';
import SettingsView from './components/Settings';
import InfrastructureMap from './components/InfrastructureMap';

export type View = 'dashboard' | 'inventory' | 'planning' | 'orders' | 'settings' | 'infrastructure';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-surface p-8 text-center">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle className="text-error w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-on-surface mb-2 font-headline">Something went wrong</h1>
          <p className="text-on-surface-variant max-w-md mb-8">
            The application encountered an unexpected error. Our autonomous systems are attempting to recover.
          </p>
          <div className="bg-surface-container p-4 rounded-lg border border-outline text-left w-full max-w-2xl overflow-auto">
            <p className="text-xs font-mono text-error font-bold mb-2 uppercase tracking-widest">Error Details</p>
            <pre className="text-xs font-mono text-on-surface whitespace-pre-wrap">
              {this.state.error?.toString()}
            </pre>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-8 bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-primary/90 transition-all"
          >
            Reload Application
          </button>
        </div>
      );
    }

    return (this as any).props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

function AppContent() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [state, setState] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/state');
      const data = await res.json();
      setState(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch state:', err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading || !state) {
    return (
      <div className="h-screen w-screen bg-surface flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Cpu className="text-primary w-12 h-12" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-surface text-on-surface overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[240px] bg-sidebar flex flex-col py-8 border-r border-outline z-50 shadow-sm">
        <div className="px-6 mb-12 flex items-center">
          <div className="w-6 h-6 bg-primary rounded-sm mr-3"></div>
          <h1 className="text-lg font-bold text-on-surface tracking-tight font-headline uppercase">RAPIDFLOW</h1>
        </div>
        
        <nav className="flex-1 space-y-0">
          <SidebarLink 
            icon={<LayoutDashboard size={18} />} 
            label="Dashboard" 
            active={activeView === 'dashboard'} 
            onClick={() => setActiveView('dashboard')} 
          />
          <SidebarLink 
            icon={<Package size={18} />} 
            label="Inventory" 
            active={activeView === 'inventory'} 
            onClick={() => setActiveView('inventory')} 
          />
          <SidebarLink 
            icon={<BrainCircuit size={18} />} 
            label="Planning" 
            active={activeView === 'planning'} 
            onClick={() => setActiveView('planning')} 
          />
          <SidebarLink 
            icon={<Truck size={18} />} 
            label="Orders" 
            active={activeView === 'orders'} 
            onClick={() => setActiveView('orders')} 
          />
          <SidebarLink 
            icon={<MapIcon size={18} />} 
            label="Infrastructure" 
            active={activeView === 'infrastructure'} 
            onClick={() => setActiveView('infrastructure')} 
          />
          <SidebarLink 
            icon={<Settings size={18} />} 
            label="Settings" 
            active={activeView === 'settings'} 
            onClick={() => setActiveView('settings')} 
          />
        </nav>

        <div className="px-6 mt-auto">
          <button className="w-full bg-primary text-white py-3 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-md">
            <PlusCircle size={18} />
            New Strategy
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-8 border-b border-outline-variant/10 z-40">
          <div className="flex items-center bg-surface-container-lowest rounded-full px-4 py-1.5 w-96 border border-outline-variant/10 focus-within:ring-1 focus-within:ring-outline-variant">
            <Search size={16} className="text-on-surface-variant mr-2" />
            <input 
              className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full placeholder:text-on-surface-variant/50" 
              placeholder="Search system signals..." 
              type="text"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-tertiary font-medium text-sm">
              <CheckCircle2 size={16} />
              System Healthy
            </div>
            <div className="flex items-center gap-4">
              <button className="text-on-surface-variant hover:text-on-surface transition-all">
                <Bell size={20} />
              </button>
              <button className="text-on-surface-variant hover:text-on-surface transition-all">
                <Bot size={20} />
              </button>
              <div className="h-8 w-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant/30">
                <img 
                  alt="User" 
                  className="h-full w-full object-cover" 
                  src="https://picsum.photos/seed/user1/100/100" 
                />
              </div>
            </div>
          </div>
        </header>

        {/* View Container */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {activeView === 'dashboard' && <Dashboard state={state} />}
              {activeView === 'inventory' && <Inventory state={state} />}
              {activeView === 'planning' && <Planning state={state} onRefresh={fetchData} />}
              {activeView === 'orders' && <Orders state={state} />}
              {activeView === 'infrastructure' && <InfrastructureMap />}
              {activeView === 'settings' && <SettingsView state={state} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Floating AI Prompt */}
        <div className="fixed bottom-8 right-8 z-50">
          <button 
            onClick={() => setIsChatOpen(true)}
            className="flex items-center gap-3 glass-panel p-4 rounded-full border border-primary/20 shadow-2xl hover:scale-105 transition-transform group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-tertiary flex items-center justify-center">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <div className="pr-4 text-left">
              <p className="text-[10px] font-bold text-primary uppercase tracking-tighter">Ask RAPIDFLOW AI</p>
              <p className="text-xs font-medium text-on-surface">"What's our risk exposure for Q4?"</p>
            </div>
          </button>
        </div>

        <AIChatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </div>
  );
}

function AIChatbot({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string, isError?: boolean }[]>([
    { role: 'ai', content: 'Hello! I am your RAPIDFLOW AI assistant. How can I help you optimize your supply chain today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const apiKey = (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) 
        ? process.env.GEMINI_API_KEY 
        : (import.meta as any).env.VITE_GEMINI_API_KEY;
        
      if (!apiKey) throw new Error('GEMINI_API_KEY is not defined');
      
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "You are RAPIDFLOW AI, a supply chain optimization assistant. You provide insights on logistics, inventory, and infrastructure. Be professional, concise, and helpful. Use dark forest green and blush pink as your brand colors in descriptions if asked."
        }
      });

      setMessages(prev => [...prev, { role: 'ai', content: response.text || "I'm sorry, I couldn't process that request." }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble connecting right now. Please check your system signals.", isError: true }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-24 right-8 w-[400px] h-[600px] glass-panel rounded-2xl shadow-2xl z-[60] flex flex-col overflow-hidden border border-primary/20"
        >
          {/* Header */}
          <div className="p-4 bg-primary text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold font-headline">RAPIDFLOW AI</h3>
                <p className="text-[10px] opacity-80">Always Active</p>
              </div>
            </div>
            <button onClick={onClose} className="hover:bg-white/10 p-1 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-surface-container-lowest">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-surface-container-high text-on-surface rounded-tl-none border border-outline'
                } ${msg.isError ? 'alert-message' : ''}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-surface-container-high p-3 rounded-2xl rounded-tl-none border border-outline">
                  <motion.div 
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex gap-1"
                  >
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  </motion.div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-outline bg-white">
            <div className="flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 bg-surface-container px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping}
                className="bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SidebarLink({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center px-6 py-3 text-[0.9rem] transition-all duration-200 ${
        active 
          ? 'text-primary bg-primary/5 border-l-[3px] border-primary font-bold' 
          : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
      }`}
    >
      <span className="mr-3">{icon}</span>
      {label}
    </button>
  );
}
