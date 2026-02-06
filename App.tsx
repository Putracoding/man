
import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Code2, 
  Rocket, 
  Cpu, 
  ChevronRight, 
  MessageSquare, 
  X, 
  Send,
  Zap,
  ShieldCheck,
  Globe,
  Menu,
  Smartphone,
  Store,
  Briefcase,
  Palette,
  Utensils,
  Terminal,
  Layers,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Settings,
  ZapOff,
  Search,
  ArrowLeft,
  CreditCard,
  QrCode,
  Wallet,
  Building2,
  Check,
  Phone,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WebsiteTemplate, ChatMessage } from './types';
import { getGeminiResponse } from './services/geminiService';

type Page = 'home' | 'layanan';

interface SelectedPackage {
  name: string;
  price: string;
}

const CS_NUMBER = "6289618527652";
const CS_URL = `https://wa.me/${CS_NUMBER}`;

const templates: WebsiteTemplate[] = [
  {
    id: '1',
    title: 'Nexus Store',
    category: 'E-Commerce',
    price: 2500000,
    icon: <Store className="w-12 h-12" />,
    color: 'from-blue-600/20 to-indigo-600/20',
    description: 'Sistem belanja modern dengan performa maksimal.',
    features: ['Auto-Payment', 'Admin Panel', 'PWA Ready']
  },
  {
    id: '2',
    title: 'Elevate Biz',
    category: 'Corporate',
    price: 1500000,
    icon: <Briefcase className="w-12 h-12" />,
    color: 'from-emerald-600/20 to-teal-600/20',
    description: 'Membangun kepercayaan klien melalui profil yang elegan.',
    features: ['SEO Focus', 'Analytics', 'Fast Loading']
  },
  {
    id: '3',
    title: 'Visionary',
    category: 'Portfolio',
    price: 1200000,
    icon: <Palette className="w-12 h-12" />,
    color: 'from-purple-600/20 to-pink-600/20',
    description: 'Tampilkan karya terbaik Anda dengan gaya artistik.',
    features: ['Animations', 'Dark Mode', 'Responsive']
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoadingChat, setIsLoadingChat] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Payment State
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<SelectedPackage | null>(null);
  const [paymentStep, setPaymentStep] = useState<'selection' | 'success'>('selection');
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isLoadingChat) return;
    const userMessage = chatInput;
    setChatInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoadingChat(true);
    const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
    const responseText = await getGeminiResponse(userMessage, history);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoadingChat(false);
  };

  const handleContactCS = (message?: string) => {
    const text = message ? `?text=${encodeURIComponent(message)}` : "";
    window.open(`${CS_URL}${text}`, '_blank');
  };

  const openPayment = (name: string, price: string) => {
    setSelectedPackage({ name, price });
    setPaymentStep('selection');
    setSelectedMethod(null);
    setIsPaymentOpen(true);
  };

  const handleConfirmPayment = () => {
    if (!selectedMethod) return;
    setPaymentStep('success');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const HomeView = () => (
    <>
      {/* Hero Section */}
      <header className="pt-52 pb-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-10 flex items-center gap-2"
          >
            <Zap className="w-3 h-3" /> DIGITAL EXCELLENCE 2025
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-center mb-10 tracking-tighter leading-[0.9]"
          >
            Seni Membangun <br />
            <span className="gradient-text-aurora">Masa Depan Digital</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl text-center max-w-2xl mb-14 leading-relaxed font-light"
          >
            Mandala Putra Firmansyah menghadirkan solusi web premium melalui kode yang presisi dan estetika yang tak tertandingi.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-5"
          >
            <button onClick={() => {
              const el = document.getElementById('templates');
              el?.scrollIntoView({ behavior: 'smooth' });
            }} className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold flex items-center gap-3 hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all">
              Jelajahi Toko <ShoppingBag className="w-5 h-5" />
            </button>
            <button onClick={() => setCurrentPage('layanan')} className="px-10 py-5 glass-card text-white rounded-2xl font-bold flex items-center gap-3 hover:bg-white/10 transition-all">
              Lihat Layanan <ArrowUpRight className="w-5 h-5" />
            </button>
          </motion.div>

          <div className="mt-32 w-full max-w-5xl relative h-[400px] flex items-center justify-center">
             <div className="absolute w-[80%] h-full bg-emerald-500/5 blur-[120px] rounded-full"></div>
             <motion.div 
               animate={{ rotateY: [0, 10, 0], rotateX: [0, -5, 0] }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="relative w-full h-full glass-card rounded-[3rem] border-white/10 p-10 flex items-center justify-center overflow-hidden"
             >
                <div className="grid grid-cols-3 gap-10 w-full">
                  <div className="col-span-2 space-y-6">
                    <div className="h-14 w-1/2 bg-white/5 rounded-2xl"></div>
                    <div className="h-4 w-full bg-white/5 rounded-full"></div>
                    <div className="h-4 w-3/4 bg-white/5 rounded-full"></div>
                    <div className="grid grid-cols-2 gap-4 pt-10">
                      <div className="h-32 bg-indigo-500/10 rounded-3xl border border-indigo-500/20"></div>
                      <div className="h-32 bg-emerald-500/10 rounded-3xl border border-emerald-500/20"></div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="aspect-square bg-gradient-to-tr from-white/5 to-white/10 rounded-3xl flex items-center justify-center">
                      <Terminal className="w-16 h-16 text-emerald-400 opacity-30" />
                    </div>
                    <div className="h-24 bg-white/5 rounded-3xl"></div>
                  </div>
                </div>
             </motion.div>
          </div>
        </div>
      </header>

      {/* Bento Grid Templates Section */}
      <section id="templates" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-emerald-400 font-bold uppercase tracking-[0.3em] text-sm mb-4">Digital Assets</h2>
            <h3 className="text-5xl font-black text-white">Premium Templates</h3>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <motion.div variants={itemVariants} onClick={() => openPayment('Nexus E-Commerce', '2.500.000')} className="md:col-span-2 md:row-span-2 glass-card rounded-[2.5rem] p-10 flex flex-col justify-between hover:border-indigo-500/40 transition-all cursor-pointer group">
              <div>
                <div className="w-20 h-20 bg-indigo-600/20 rounded-2xl flex items-center justify-center mb-8 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                  <Store className="w-10 h-10 text-indigo-400" />
                </div>
                <h4 className="text-4xl font-black text-white mb-4">Nexus E-Commerce</h4>
                <p className="text-slate-400 text-lg max-w-md">Sistem toko online terlengkap dengan manajemen stok otomatis.</p>
              </div>
              <div className="flex items-center justify-between pt-10">
                <span className="text-2xl font-bold text-white">Rp 2.500k</span>
                <button className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:bg-emerald-400 transition-colors">
                  <ShoppingBag className="w-6 h-6" />
                </button>
              </div>
            </motion.div>

            {templates.slice(1).map(tpl => (
              <motion.div key={tpl.id} variants={itemVariants} onClick={() => openPayment(tpl.title, tpl.price.toString())} className="glass-card rounded-[2.5rem] p-8 hover:border-emerald-500/40 transition-all cursor-pointer group">
                <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:rotate-12 transition-transform">
                  {tpl.icon}
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">{tpl.title}</h4>
                <p className="text-slate-500 text-sm mb-6">{tpl.description}</p>
                <span className="text-lg font-bold text-white">Rp {(tpl.price / 1000).toLocaleString()}k</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );

  const ServicesView = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-40 pb-32 px-6 max-w-7xl mx-auto"
    >
      <div className="mb-24 flex flex-col items-center text-center">
        <button 
          onClick={() => setCurrentPage('home')}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </button>
        <h2 className="text-emerald-400 font-bold uppercase tracking-[0.4em] text-xs mb-6">Expertise & Solutions</h2>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">Layanan Eksklusif Kami</h1>
        <p className="text-slate-400 text-lg max-w-2xl font-light">
          Kami menggabungkan strategi bisnis dengan teknologi mutakhir untuk menciptakan pengalaman digital yang transformatif.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-24">
        {/* Custom Development Large Card */}
        <div className="md:col-span-8 glass-card rounded-[3rem] p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mb-10 border border-indigo-500/20">
              <Code2 className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className="text-4xl font-black text-white mb-6 tracking-tight">Custom Web Development</h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
              Membangun aplikasi web dari nol menggunakan stack modern. Kami fokus pada skalabilitas, keamanan, dan performa tingkat tinggi.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Single Page Application', 'Progressive Web Apps', 'SaaS Architecture', 'Cloud Integration'].map(item => (
                <li key={item} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Small Side Cards */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="glass-card rounded-[2.5rem] p-8 flex-grow group hover:border-emerald-500/30 transition-all">
            <Palette className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-2xl font-bold text-white mb-3">UI/UX Strategy</h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              Desain berpusat pada pengguna untuk memaksimalkan retensi bisnis Anda.
            </p>
          </div>
          <div className="glass-card rounded-[2.5rem] p-8 flex-grow group hover:border-purple-500/30 transition-all">
            <Search className="w-10 h-10 text-purple-400 mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-2xl font-bold text-white mb-3">SEO & Analytics</h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              Optimasi mesin pencari mendalam dan integrasi pelacakan data yang presisi.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Packages */}
      <div className="mb-32">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-black text-white">Paket Pengembangan</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Starter', price: '1.500.000', features: ['Responsive Design', '3 Halaman', 'Basic SEO', '1 Bulan Support'], color: 'slate' },
            { name: 'Business', price: '5.000.000', features: ['Custom UI/UX', 'Unlimited Halaman', 'E-Commerce Ready', 'Dashboard Admin', '3 Bulan Support'], color: 'indigo', active: true },
            { name: 'Enterprise', price: 'Negosiasi', features: ['Full SaaS Dev', 'Advanced Security', 'Dedicated Team', 'Lifetime Support'], color: 'emerald' }
          ].map((pkg, i) => (
            <div key={i} className={`p-10 rounded-[2.5rem] ${pkg.active ? 'bg-gradient-to-b from-indigo-900/40 to-black/40 border-indigo-500/30' : 'glass-card'} relative flex flex-col`}>
              {pkg.active && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">Paling Populer</div>}
              <h5 className="text-xl font-bold text-white mb-2">{pkg.name}</h5>
              <div className="text-4xl font-black text-white mb-8">
                <span className="text-lg font-normal text-slate-500">Mulai </span>{pkg.price === 'Negosiasi' ? 'Nego' : `Rp ${pkg.price.replace('.000', 'k')}`}
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {pkg.features.map(f => (
                  <li key={f} className="text-sm text-slate-400 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div> {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => openPayment(pkg.name, pkg.price)}
                className={`w-full py-4 rounded-xl font-bold transition-all ${pkg.active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}`}
              >
                Pilih Paket
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const PaymentOverlay = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-card w-full max-w-2xl rounded-[3rem] border-white/10 overflow-hidden shadow-[0_0_100px_rgba(79,70,229,0.2)] flex flex-col md:flex-row"
      >
        {/* Order Details Panel */}
        <div className="w-full md:w-2/5 bg-white/5 p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/10">
          <div className="mb-10">
            <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Ringkasan Pesanan</h4>
            <div className="w-12 h-1 bg-indigo-600 rounded-full"></div>
          </div>
          
          <div className="space-y-6">
            <div>
              <p className="text-slate-400 text-sm mb-1">Paket Dipilih</p>
              <h5 className="text-2xl font-black text-white">{selectedPackage?.name}</h5>
            </div>
            <div>
              <p className="text-slate-400 text-sm mb-1">Total Pembayaran</p>
              <h5 className="text-3xl font-black text-emerald-400">
                {selectedPackage?.price === 'Negosiasi' ? 'Hubungi Kami' : `Rp ${selectedPackage?.price}`}
              </h5>
            </div>
          </div>

          <div className="mt-12 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-indigo-400 flex-shrink-0" />
            <p className="text-[10px] text-indigo-200 leading-relaxed uppercase font-bold tracking-tight">
              Pembayaran Anda diamankan dengan enkripsi SSL 256-bit kelas enterprise.
            </p>
          </div>
        </div>

        {/* Payment Methods Panel */}
        <div className="w-full md:w-3/5 p-8 md:p-12 relative">
          <button onClick={() => setIsPaymentOpen(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>

          <AnimatePresence mode="wait">
            {paymentStep === 'selection' ? (
              <motion.div key="selection" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h4 className="text-white font-bold text-xl mb-8">Pilih Metode Pembayaran</h4>
                
                <div className="space-y-8">
                  {/* QRIS */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Metode Instan</p>
                    <button 
                      onClick={() => setSelectedMethod('qris')}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between group ${selectedMethod === 'qris' ? 'bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-600/10' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                          <QrCode className="w-6 h-6 text-indigo-400" />
                        </div>
                        <span className="font-bold text-white">QRIS (All Payment)</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${selectedMethod === 'qris' ? 'border-emerald-500 bg-emerald-500' : 'border-white/20'}`}>
                        {selectedMethod === 'qris' && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </button>
                  </div>

                  {/* E-Wallets */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">E-Wallet</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {['DANA', 'OVO', 'GoPay'].map(item => (
                        <button 
                          key={item}
                          onClick={() => setSelectedMethod(item)}
                          className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${selectedMethod === item ? 'bg-indigo-600/20 border-indigo-500' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                        >
                          <Wallet className={`w-5 h-5 ${selectedMethod === item ? 'text-indigo-400' : 'text-slate-500'}`} />
                          <span className="text-[10px] font-black text-white uppercase">{item}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bank Transfer */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Transfer Bank</p>
                    <div className="grid grid-cols-2 gap-3">
                      {['BCA', 'Mandiri'].map(item => (
                        <button 
                          key={item}
                          onClick={() => setSelectedMethod(item)}
                          className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${selectedMethod === item ? 'bg-indigo-600/20 border-indigo-500' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                        >
                          <Building2 className={`w-5 h-5 ${selectedMethod === item ? 'text-indigo-400' : 'text-slate-500'}`} />
                          <span className="text-xs font-bold text-white">{item} Transfer</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  disabled={!selectedMethod}
                  onClick={handleConfirmPayment}
                  className="w-full mt-10 py-5 bg-white text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-400 transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-xl shadow-white/5"
                >
                  Proses Pembayaran
                </button>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center text-center py-10">
                <div className="w-24 h-24 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                </div>
                <h4 className="text-3xl font-black text-white mb-4">Instruksi Terkirim!</h4>
                <p className="text-slate-400 text-sm mb-10 leading-relaxed max-w-xs mx-auto">
                  Instruksi pembayaran melalui <span className="text-white font-bold">{selectedMethod}</span> telah dikirim ke perangkat Anda. Silakan selesaikan transaksi.
                </p>
                <div className="flex flex-col gap-3 w-full max-w-xs">
                  <button 
                    onClick={() => handleContactCS(`Halo Mandala Putra, saya ingin konfirmasi pembayaran paket ${selectedPackage?.name} melalui ${selectedMethod}.`)}
                    className="w-full py-4 bg-emerald-500 text-black rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
                  >
                    <MessageCircle className="w-5 h-5" /> Konfirmasi ke CS
                  </button>
                  <button 
                    onClick={() => setIsPaymentOpen(false)}
                    className="w-full py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all"
                  >
                    Tutup Panel
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-screen">
      {/* Floating Header */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[95%] max-w-5xl rounded-2xl border ${scrolled ? 'bg-black/60 backdrop-blur-xl border-white/10 py-3 shadow-2xl' : 'bg-transparent border-transparent py-5'}`}>
        <div className="px-6 flex items-center justify-between">
          <div onClick={() => setCurrentPage('home')} className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg group-hover:rotate-[360deg] transition-transform duration-700">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="text-lg font-bold tracking-tighter text-white uppercase">Mandala<span className="text-emerald-400">Putra</span></span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <button 
              onClick={() => setCurrentPage('home')} 
              className={`transition-colors ${currentPage === 'home' ? 'text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Beranda
            </button>
            <button 
              onClick={() => setCurrentPage('layanan')} 
              className={`transition-colors ${currentPage === 'layanan' ? 'text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Layanan
            </button>
            <button 
              onClick={() => handleContactCS("Halo Mandala Putra, saya butuh bantuan mengenai layanan web.")}
              className="px-6 py-2 bg-white text-black rounded-xl font-bold hover:bg-emerald-400 transition-all active:scale-95 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Hubungi CS
            </button>
          </div>
          
          <button className="md:hidden text-white" onClick={() => handleContactCS()}><Phone className="w-5 h-5" /></button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' ? <HomeView key="home" /> : <ServicesView key="layanan" />}
        </AnimatePresence>
      </main>

      {/* Overlay Components */}
      <AnimatePresence>
        {isPaymentOpen && <PaymentOverlay />}
      </AnimatePresence>

      {/* Minimalist Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-10">
            <Sparkles className="text-emerald-400 w-8 h-8" />
            <span className="text-2xl font-black text-white tracking-tighter uppercase">Mandala<span className="text-emerald-400">Putra</span></span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-slate-500 font-medium mb-10 text-sm">
            <button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">Home</button>
            <button onClick={() => setCurrentPage('layanan')} className="hover:text-white transition-colors">Layanan</button>
            <button onClick={() => handleContactCS()} className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3" /> WhatsApp Support
            </button>
            <a href="#" className="hover:text-white transition-colors">Portofolio</a>
          </div>
          <p className="text-slate-600 text-[10px] tracking-widest uppercase">
            &copy; 2025 MANDALA PUTRA FIRMANSYAH. PREMIUM DIGITAL SOLUTIONS. 0896-1852-7652
          </p>
        </div>
      </footer>

      {/* Floating Action Buttons Area */}
      <div className="fixed bottom-10 right-10 z-[60] flex flex-col gap-4">
        {/* WhatsApp CS Button */}
        <motion.button 
          whileHover={{ scale: 1.1, rotate: -10 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleContactCS("Halo CS Mandala Putra, saya ingin bertanya.")}
          className="w-16 h-16 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-2xl shadow-[#25D366]/20 border border-white/10"
        >
          <Phone className="w-8 h-8" />
        </motion.button>

        {/* AI Assistant FAB */}
        <div className="relative">
          <AnimatePresence>
            {isChatOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 50, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
                exit={{ opacity: 0, y: 50, scale: 0.9, x: 50 }}
                className="absolute bottom-24 right-0 w-[90vw] sm:w-[400px] h-[550px] glass-card rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border-white/10 origin-bottom-right"
              >
                <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                        <Cpu className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold text-white">Aurora AI</h5>
                        <span className="text-[10px] text-emerald-200 tracking-[0.2em] uppercase font-bold">Online</span>
                      </div>
                    </div>
                    <button onClick={() => setIsChatOpen(false)} className="text-white/60 hover:text-white transition-colors">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="flex-grow p-8 overflow-y-auto space-y-6 scroll-smooth">
                  {messages.length === 0 && (
                    <div className="text-center py-20 opacity-30">
                      <Globe className="w-12 h-12 mx-auto mb-4 text-slate-400" />
                      <p className="text-sm">Tanyakan tentang layanan pengembangan web kami.</p>
                      <button 
                        onClick={() => handleContactCS()}
                        className="mt-4 text-xs font-bold text-emerald-400 underline"
                      >
                        Atau hubungi CS langsung
                      </button>
                    </div>
                  )}
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] px-5 py-4 rounded-3xl text-sm leading-relaxed ${
                        m.role === 'user' 
                          ? 'bg-emerald-500 text-black font-bold rounded-tr-none shadow-xl shadow-emerald-500/10' 
                          : 'bg-white/5 text-slate-200 rounded-tl-none border border-white/10 backdrop-blur-md'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isLoadingChat && (
                    <div className="flex justify-start">
                      <div className="bg-white/5 p-4 rounded-3xl flex gap-1.5 border border-white/10">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 bg-black/40 border-t border-white/5">
                  <div className="relative flex items-center gap-3">
                    <input 
                      type="text" 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Apa yang ingin Anda buat?"
                      className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-emerald-500/50 transition-all text-white placeholder-slate-600"
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="p-4 bg-white text-black rounded-2xl hover:bg-emerald-400 transition-all shadow-lg"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-2xl transition-all duration-500 ${isChatOpen ? 'bg-white text-black rotate-90' : 'bg-gradient-to-tr from-indigo-600 to-emerald-600 text-white shadow-indigo-500/40'}`}
          >
            {isChatOpen ? <X className="w-8 h-8" /> : <MessageSquare className="w-9 h-9" />}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
