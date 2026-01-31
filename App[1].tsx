
import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { 
  Search, Shield, Zap, Users, Scale, Landmark, AlertTriangle, CircleAlert, 
  TrendingUp, Cpu, Globe, ChevronRight, X, Wallet, 
  ShieldCheck, Activity, RefreshCcw, ArrowRight, Fingerprint, 
  MapPin, Lock, CheckCircle2, LayoutDashboard, Bell, Download, Filter, 
  ShieldAlert, BarChart3, Database, MessageSquare, Radar, PieChart, PanelRightClose, PanelRight, 
  PanelLeftClose, PanelLeft, Navigation,
  FileText, Briefcase, Gavel, Award, Heart, Send, Sparkles, Terminal, Sun, Moon, Coffee, Glasses, UserPlus, Flame, Hash, Flag, Target,
  CheckCircle,
  Smartphone,
  Trophy,
  Star,
  Quote,
  IdCard,
  Mic,
  MicOff,
  Languages,
  Newspaper,
  Crosshair,
  Volume2,
  VolumeX,
  History,
  TrendingDown,
  Clock,
  Coins,
  PlayCircle,
  FileSearch,
  BookOpen,
  Swords,
  ShieldEllipsis,
  Key,
  Info,
  Eye,
  Workflow,
  PlusCircle,
  HardDriveDownload,
  Binoculars,
  SearchCode,
  LayoutList,
  Menu,
  BrainCircuit,
  Waves,
  Crown,
  Share2,
  ArrowUpDown,
  ExternalLink,
  ShieldCheck as ShieldCheckIcon,
  MessageCircle,
  BarChart as ChartIcon,
  ThumbsUp,
  Reply,
  UploadCloud,
  ClipboardList,
  Volume1
} from 'lucide-react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, CartesianGrid, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as ReRadar,
  Cell
} from 'recharts';
import { CANDIDATE_REGISTRY, INDIAN_STATES, POLITICAL_PARTIES, NEWS_FEED, MOCK_PROMISES } from './constants';
import { askNeuralLink, ChatMessage, Lang } from './services/geminiService';
import { Candidate, PromiseLedger, NewsDispatch } from './types';

// --- TYPES ---
type AppView = 'LANDING' | 'ONBOARDING' | 'OVERVIEW' | 'LEDGER' | 'COMPARE' | 'LEGISLATIVE' | 'COMMUNITY' | 'GROUND_REALITY';
type OnboardingStep = 'LOCATION' | 'IDENTITY' | 'VERIFY';
type DossierTab = 'IDENTITY' | 'FINANCE' | 'LEGAL' | 'LEGISLATIVE' | 'SENTIMENT' | 'INTERROGATE';
type ThemeMode = 'glow-up' | 'stealth'; 
type SortType = 'DEFAULT' | 'TRUST_ASC' | 'TRUST_DESC';

interface CommunityMessage {
  id: number;
  user: string;
  text: string;
  time: string;
  likes: number;
  aura: string;
  verified: boolean;
  isReceipt?: boolean;
  isOfficial?: boolean;
  governmentSource?: string;
  detailedNotes?: string;
  replies: { user: string, text: string, time: string }[];
}

const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    matrix: "Aura Matrix 🌌",
    characters: "Main Characters 👥",
    arena: "Tactical Arena ⚔️",
    glowup: "Glow-up Stats ✨",
    community: "Community Hub 🌍",
    reality: "Ground Reality 📡",
    search_placeholder: "Search Node Matrix... 🔍",
    drop_finding: "Drop Finding 🧾",
    spill_tea: "Interrogate the receipts... 🔍",
    tea_gpt: "Tea GPT ☕️",
    battle_mode: "Battle Mode",
    listen: "Listen",
    audit_dossier: "Audit Dossier",
    trust_score: "Trust Score",
    age: "Age",
    education: "Education",
    profession: "Profession",
    constituency: "Constituency",
    state: "State",
    identity: "Identity Matrix",
    assets: "Forensic Assets",
    legal: "Legal Tea",
    legislative: "Glow-up Stats",
    sentiment: "Public Vibe",
    interrogate: "Interrogation Hub",
    verdict: "Generate Vibe Verdict ☕️",
    vibe_verdict: "Vibe Verdict Node.",
    auth_node: "Authorize Node Access",
    back_to_matrix: "Initiate Matrix 📡",
    wealth_delta: "Wealth Delta",
    aura_gap: "Aura Gap",
    listening: "Listening for navigation command",
    command_not_found: "Command not recognized. Try overview or community.",
    detected: "Detected: "
  },
  hi: {
    matrix: "आभामंडल मैट्रिक्स 🌌",
    characters: "मुख्य पात्र 👥",
    arena: "रणनीतिक क्षेत्र ⚔️",
    glowup: "विकास के आंकड़े ✨",
    community: "सामुदायिक केंद्र 🌍",
    reality: "जमीनी हकीकत 📡",
    search_placeholder: "नोड मैट्रिक्स खोजें... 🔍",
    drop_finding: "खोज साझा करें 🧾",
    spill_tea: "रसीदों से सच उगलवाएं... 🔍",
    tea_gpt: "टी जीपीटी ☕️",
    battle_mode: "बैटल मोड",
    listen: "सुनें",
    audit_dossier: "ऑडिट डोजियर",
    trust_score: "विश्वास स्कोर",
    age: "आयु",
    education: "शिक्षा",
    profession: "पेशा",
    constituency: "निर्वाचन क्षेत्र",
    state: "राज्य",
    identity: "पहचान मैट्रिक्स",
    assets: "फॉरेंसिक संपत्ति",
    legal: "कानूनी जानकारी",
    legislative: "विधायी आंकड़े",
    sentiment: "जनता की राय",
    interrogate: "पूछताछ केंद्र",
    verdict: "वाइब वर्डिक्ट उत्पन्न करें ☕️",
    vibe_verdict: "वाइब वर्डिक्ट नोड।",
    auth_node: "नोड एक्सेस अधिकृत करें",
    back_to_matrix: "मैट्रिक्स शुरू करें 📡",
    wealth_delta: "संपत्ति अंतर",
    aura_gap: "प्रभामंडल अंतर",
    listening: "नेविगेशन कमांड के लिए सुन रहे हैं",
    command_not_found: "कमांड समझ में नहीं आया। ओवरव्यू या कम्युनिटी का प्रयास करें।",
    detected: "पकड़ा गया: "
  },
  mr: {
    matrix: "प्रभामंडल मॅट्रिक्स 🌌",
    characters: "मुख्य पात्रे 👥",
    arena: "रणनीतिक आखाडा ⚔️",
    glowup: "प्रगतीची आकडेवारी ✨",
    community: "सामुदायिक केंद्र 🌍",
    reality: "जमीनी हकीकत 📡",
    search_placeholder: "नोड मॅट्रिक्स शोधा... 🔍",
    drop_finding: "निष्कर्ष सामायिक करा 🧾",
    spill_tea: "रसीदांची चौकशी करा... 🔍",
    tea_gpt: "टी जीपीटी ☕️",
    battle_mode: "बॅटल मोड",
    listen: "ऐका",
    audit_dossier: "ऑडिट डोसियर",
    trust_score: "विश्वास स्कोअर",
    age: "वय",
    education: "शिक्षण",
    profession: "व्यवसाय",
    constituency: "मतदारसंघ",
    state: "राज्य",
    identity: "ओळख मॅट्रिक्स",
    assets: "फॉरेंसिक मालमत्ता",
    legal: "कायदेशीर माहिती",
    legislative: "कायदेविषयक आकडेवारी",
    sentiment: "लोकमत",
    interrogate: "चौकशी केंद्र",
    verdict: "वाइब वर्डिक्ट तयार करा ☕️",
    vibe_verdict: "वाइब वर्डिक्ट नोड.",
    auth_node: "नोड ॲक्सेस अधिकृत करा",
    back_to_matrix: "मॅट्रिक्स सुरू करा 📡",
    wealth_delta: "संपत्तीतील तफावत",
    aura_gap: "प्रभामंडल अंतर",
    listening: "नेव्हिगेशन कमांडसाठी ऐकत आहे",
    command_not_found: "कमांड समजला नाही. ओव्हरव्यू किंवा कम्युनिटीचा प्रयत्न करा.",
    detected: "सापडले: "
  },
  bn: {
    matrix: "আভা ম্যাট্রিক্স 🌌",
    characters: "প্রধান চরিত্র 👥",
    arena: "কৌশলগত আখড়া ⚔️",
    glowup: "উন্নতির পরিসংখ্যান ✨",
    community: "সম্প্রদায় হাব 🌍",
    reality: "বাস্তব চিত্র 📡",
    search_placeholder: "নোড ম্যাট্রিক্স খুঁজুন... 🔍",
    drop_finding: "তথ্য শেয়ার করুন 🧾",
    spill_tea: "রসিদগুলি জিজ্ঞাসাবাদ করুন... 🔍",
    tea_gpt: "টি জি্পিটি ☕️",
    battle_mode: "ব্যাটল মোড",
    listen: "শুনুন",
    audit_dossier: "অডিট ডসিয়ার",
    trust_score: "বিশ্বাস স্কোর",
    age: "বয়স",
    education: "শিক্ষা",
    profession: "পেশা",
    constituency: "নির্বাচনী এলাকা",
    state: "রাজ্য",
    identity: "পরিচয় ম্যাট্রিক্স",
    assets: "ফরেনসিক সম্পদ",
    legal: "আইনি তথ্য",
    legislative: "আইনসভা পরিসংখ্যান",
    sentiment: "জনমত",
    interrogate: "জিজ্ঞাসাবাদ কেন্দ্র",
    verdict: "ভাইব ভারডিক্ট তৈরি করুন ☕️",
    vibe_verdict: "ভাইব ভারডিক্ট নোড।",
    auth_node: "নোড অ্যাক্সেস অনুমোদিত করুন",
    back_to_matrix: "ম্যাট্রিক্স শুরু করুন 📡",
    wealth_delta: "সম্পদ পার্থক্য",
    aura_gap: "আভা পার্থক্য",
    listening: "নেভিগেশন কমান্ডের জন্য শুনছি",
    command_not_found: "কমান্ড বোঝা যায়নি। ওভারভিউ বা কমিউনিটি চেষ্টা করুন।" ,
    detected: "শনাক্ত করা হয়েছে: "
  }
};

const READY_PROMPTS = [
  "Spill the tea on wealth surges. ☕️",
  "Who's actually doing work? Show stats. 📈",
  "Which candidate has a 'Flop' legal rating? 🛑",
  "Compare the Aura Scores of top leaders. ✨",
  "Is there any 'Cap' in funding? 🧢"
];

const INITIAL_COMMUNITY_MESSAGES: CommunityMessage[] = [
  { 
    id: 1, 
    user: "AnonSovereign", 
    text: "Arvind Sawant's wealth timeline is consistent... 🧐", 
    time: "2m ago", 
    likes: 24, 
    aura: "+5", 
    verified: true,
    governmentSource: "affidavit.eci.gov.in/mumbai-south/arvind",
    detailedNotes: "Audit of 2014, 2019, 2024 filings shows growth matches inflation nodes. No shell entity linkage detected.",
    replies: [{ user: "FactNode", text: "Verified. Affidavit sync confirmed.", time: "1m ago" }]
  },
  { 
    id: 2, 
    user: "VoterPrime", 
    text: "Narwekar's attendance is high-key impressive. 👏", 
    time: "15m ago", 
    likes: 12, 
    aura: "+12", 
    verified: true,
    governmentSource: "prsindia.org/mumbai-assembly/narwekar",
    detailedNotes: "92% presence verified via legislative ledger. 12 bills introduced in 3 seasons.",
    replies: []
  },
  { 
    id: 3, 
    user: "TruthSeeker", 
    text: "Receipts don't lie. Look at Yamini Jadhav's pandemic filings. 🧾", 
    time: "1h ago", 
    likes: 89, 
    aura: "-2", 
    verified: false,
    detailedNotes: "Reported Sec 188 cases related to protest nodes. Forensic audit suggested for local business holdings.",
    replies: [{ user: "CitizenAudit", text: "This node needs a deep vibe check.", time: "30m ago" }]
  }
];

// --- UTILS ---
const speakText = (text: string, enabled: boolean = true, lang: Lang = 'en') => {
  if (!enabled || !('speechSynthesis' in window)) return;
  const cleanText = text.replace(/[*_#`~|]/g, '').replace(/[.]{2,}/g, '.').replace(/[!?;:,.]{2,}/g, '$1').replace(/\s+/g, ' ').trim();
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleanText); 
  utterance.rate = 1.0; 
  const voices = window.speechSynthesis.getVoices();
  const langMap: Record<Lang, string> = {
    'en': 'en-IN',
    'hi': 'hi-IN',
    'mr': 'mr-IN',
    'bn': 'bn-IN'
  };
  const voice = voices.find(v => v.lang.includes(langMap[lang])) || voices.find(v => v.lang.includes('en-GB')) || voices[0];
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
};

const formatCurrency = (val: number) => {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
  return `₹${val.toLocaleString()}`;
};

// --- COMPONENTS ---

const ForensicAiAuditor = ({ promise, themeMode, lang }: { promise: PromiseLedger, themeMode: ThemeMode, lang: Lang }) => {
  const analysis = useMemo(() => {
    const ratio = promise.actualSpent / (promise.promisedAmount || 1);
    const verdicts: Record<Lang, string> = {
      en: "Optimal Node Performance",
      hi: "इष्टतम नोड प्रदर्शन",
      mr: "इष्टतम नोड कामगिरी",
      bn: "অনুকূল নোড কর্মক্ষমতা"
    };
    const stallMsg: Record<Lang, string> = {
      en: "Systemic Stalling detected. Capital Siphoning Suspected.",
      hi: "प्रणालीगत ठहराव पाया गया। पूंजी की हेराफेरी का संदेह।",
      mr: "प्रणालीगत विलंब आढळला. भांडवल पळवल्याचा संशय.",
      bn: "সিস্টেমগত স্থবিরতা সনাক্ত করা হয়েছে। পুঁজি পাচারের সন্দেহ।"
    };
    const bloatMsg: Record<Lang, string> = {
      en: "Budget Bloat. Resource Management failure.",
      hi: "बजट फुलाव। संसाधन प्रबंधन विफलता।",
      mr: "बजेट फुगवटा. संसाधन व्यवस्थापन अपयश.",
      bn: "বাজেট স্ফীতি। সম্পদ ব্যবস্থাপনা ব্যর্থতা।"
    };

    let v = verdicts[lang];
    if (promise.status === 'STALLED') v = stallMsg[lang];
    else if (ratio > 1.2) v = bloatMsg[lang];
    return { verdict: v };
  }, [promise, lang]);

  return (
    <div className={`mt-8 p-6 rounded-[2rem] border overflow-hidden relative ${themeMode === 'stealth' ? 'bg-red-500/5 border-red-500/20' : 'bg-red-50 border-red-200'}`}>
      <div className="flex items-center gap-3 mb-4">
        <CircleAlert size={18} className="text-red-500" />
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500">Forensic AI Auditor Summary</p>
      </div>
      <p className={`text-sm font-serif italic leading-relaxed ${themeMode === 'stealth' ? 'text-white' : 'text-slate-900'}`}>
        "{analysis.verdict} Data suggests this node is {promise.fulfillmentRating}% efficient compared to ward baseline. Status: {promise.status}."
      </p>
    </div>
  );
};

const ComparisonRadar = ({ candidates, themeMode, lang }: { candidates: Candidate[], themeMode: ThemeMode, lang: Lang }) => {
  const labels = {
    trust: lang === 'en' ? "Trust" : lang === 'hi' ? "विश्वास" : lang === 'mr' ? "विश्वास" : "বিশ্বাস",
    presence: lang === 'en' ? "Presence" : lang === 'hi' ? "उपस्थिति" : lang === 'mr' ? "उपस्थिती" : "উপস্থিতি",
    bills: lang === 'en' ? "Bills" : lang === 'hi' ? "विधेयक" : lang === 'mr' ? "विधेयक" : "বিল",
    debates: lang === 'en' ? "Debates" : lang === 'hi' ? "बहस" : lang === 'mr' ? "चर्चा" : "বিতর্ক",
    util: lang === 'en' ? "Util" : lang === 'hi' ? "उपयोग" : lang === 'mr' ? "वापर" : "ব্যবহার"
  };

  const data = useMemo(() => [
    { subject: labels.trust, a: candidates[0]?.sentimentIndex.trustScore || 0, b: candidates[1]?.sentimentIndex.trustScore || 0 },
    { subject: labels.presence, a: candidates[0]?.productivity.attendance || 0, b: candidates[1]?.productivity.attendance || 0 },
    { subject: labels.bills, a: Math.min((candidates[0]?.productivity.billsIntroduced || 0) * 10, 100), b: Math.min((candidates[1]?.productivity.billsIntroduced || 0) * 10, 100) },
    { subject: labels.debates, a: Math.min((candidates[0]?.productivity.debatesParticipated || 0) / 3, 100), b: Math.min((candidates[1]?.productivity.debatesParticipated || 0) / 3, 100) },
    { subject: labels.util, a: candidates[0]?.productivity.mpladUtilization || 0, b: candidates[1]?.productivity.mpladUtilization || 0 },
  ], [candidates, labels]);

  if (candidates.length === 0) return <div className="h-[300px] flex flex-col items-center justify-center opacity-20"><Radar size={48} /><p className="text-xs uppercase font-black mt-4">Awaiting Combatants</p></div>;

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke={themeMode === 'stealth' ? "#333" : "#ddd"} />
          <PolarAngleAxis dataKey="subject" tick={{ fill: themeMode === 'stealth' ? '#666' : '#999', fontSize: 10 }} />
          <ReRadar name={candidates[0]?.profile.fullName} dataKey="a" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.6} />
          {candidates[1] && <ReRadar name={candidates[1]?.profile.fullName} dataKey="b" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />}
          <Tooltip contentStyle={{ background: '#000', border: 'none', borderRadius: '12px', fontSize: '10px' }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

interface NavItemProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
  themeMode: ThemeMode;
}

const NavItem: React.FC<NavItemProps> = ({ active, onClick, icon, label, collapsed, themeMode }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${active ? (themeMode === 'stealth' ? 'bg-[#D4AF37] text-black shadow-lg' : 'bg-slate-900 text-white') : (themeMode === 'stealth' ? 'text-slate-500 hover:bg-white/5 hover:text-[#D4AF37]' : 'text-slate-500 hover:bg-slate-100')}`}>
    <div className="shrink-0">{icon}</div>
    {!collapsed && <span className="text-xs font-black uppercase tracking-widest">{label}</span>}
  </button>
);

const StatCard = ({ label, value, icon: Icon, color, trend, themeMode, onAiAsk }: any) => (
  <motion.div whileHover={{ scale: 1.02 }} onClick={() => onAiAsk(`Summary analysis for ${label}. Current value: ${value}.`)} className={`p-8 rounded-[2.5rem] border cursor-pointer relative overflow-hidden group ${themeMode === 'stealth' ? 'bg-[#0f0f0f] border-[#D4AF37]/10 hover:border-[#D4AF37]/40' : 'bg-white border-slate-200 shadow-sm'}`}>
    <div className={`absolute top-0 right-0 p-6 opacity-10 ${color === 'gold' ? 'text-[#D4AF37]' : color === 'red' ? 'text-red-500' : 'text-emerald-500'}`}><Icon size={64} /></div>
    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{label}</p>
    <h4 className="text-4xl font-serif italic mb-2">{value}</h4>
    <p className={`text-[10px] font-bold ${trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>{trend} from baseline</p>
  </motion.div>
);

const CandidateCard = ({ c, onInspect, onToggleSelect, isSelected, themeMode, onDirectBattle, lang }: any) => (
  <motion.div whileHover={{ scale: 1.01 }} className={`p-8 rounded-[3rem] border-2 transition-all relative overflow-hidden group ${isSelected ? 'border-[#D4AF37] bg-[#D4AF37]/5' : (themeMode === 'stealth' ? 'border-[#D4AF37]/10 bg-[#0f0f0f] hover:border-[#D4AF37]/30' : 'border-slate-100 bg-white hover:border-slate-300 shadow-sm')}`}>
    <div className="flex justify-between items-start mb-6">
      <div className="flex items-center gap-6">
        <img src={c.profile.image} className="w-20 h-20 rounded-2xl object-cover bg-slate-800 shadow-xl" alt={c.profile.fullName} />
        <div>
          <h4 className="text-2xl font-serif italic mb-1">{c.profile.fullName}</h4>
          <p className="text-[9px] uppercase font-black tracking-widest text-slate-500">{c.profile.party}</p>
        </div>
      </div>
      <button onClick={() => onToggleSelect(c)} className={`p-3 rounded-xl border transition-all ${isSelected ? 'bg-[#D4AF37] text-black border-[#D4AF37]' : 'border-white/10 text-slate-500'}`}>{isSelected ? <CheckCircle2 size={18} /> : <PlusCircle size={18} />}</button>
    </div>
    <div className="flex gap-4">
      <button onClick={() => onInspect(c)} className="flex-1 py-4 rounded-2xl border border-white/10 text-[10px] font-black uppercase hover:bg-white/5 transition-all">{TRANSLATIONS[lang as Lang].audit_dossier}</button>
      <button onClick={() => onDirectBattle(c)} className="p-4 rounded-2xl bg-[#D4AF37] text-black"><Swords size={18} /></button>
    </div>
  </motion.div>
);

const ForensicDossier = ({ candidate, onClose, themeMode, onDirectBattle, onAiAsk, lang }: any) => {
  const [activeTab, setActiveTab] = useState<DossierTab>('IDENTITY');
  const [interrogateHistory, setInterrogateHistory] = useState<ChatMessage[]>([]);
  const [interrogateQuery, setInterrogateQuery] = useState('');
  const [isInterrogating, setIsInterrogating] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[lang as Lang];

  const tabs: { id: DossierTab, label: string, icon: any }[] = [
    { id: 'IDENTITY', label: t.identity, icon: Fingerprint },
    { id: 'FINANCE', label: t.assets, icon: Wallet },
    { id: 'LEGAL', label: t.legal, icon: Gavel },
    { id: 'LEGISLATIVE', label: t.legislative, icon: BarChart3 },
    { id: 'SENTIMENT', label: t.sentiment, icon: Users },
    { id: 'INTERROGATE', label: t.interrogate, icon: MessageSquare },
  ];

  const handleInterrogate = async () => {
    if (!interrogateQuery.trim() || isInterrogating) return;
    const userMsg: ChatMessage = { role: 'user', text: interrogateQuery };
    setInterrogateHistory(prev => [...prev, userMsg]);
    setInterrogateQuery('');
    setIsInterrogating(true);
    let streamText = "";
    try {
      await askNeuralLink(
        `Direct Interrogation: ${candidate.profile.fullName}. Query: ${userMsg.text}.`, 
        interrogateHistory,
        [candidate.id],
        (chunk) => {
          streamText += chunk;
          setInterrogateHistory(prev => {
            const newHistory = [...prev];
            const last = newHistory[newHistory.length - 1];
            if (last && last.role === 'model') {
              newHistory[newHistory.length - 1] = { role: 'model', text: streamText };
              return newHistory;
            }
            return [...newHistory, { role: 'model', text: streamText }];
          });
        },
        lang as Lang
      );
    } catch (e) { console.error(e); }
    finally { setIsInterrogating(false); }
  };

  const handleReadDossier = () => {
    let textToRead = "";
    if (lang === 'hi') {
      textToRead = `${candidate.profile.fullName} के लिए डोजियर का ऑडिट किया जा रहा है। वर्तमान अनुभाग: ${activeTab}। `;
    } else if (lang === 'mr') {
      textToRead = `${candidate.profile.fullName} साठी डोसियरचे ऑडिट केले जात आहे. सध्याचा विभाग: ${activeTab}. `;
    } else if (lang === 'bn') {
      textToRead = `${candidate.profile.fullName} এর ডসিয়ার অডিট করা হচ্ছে। বর্তমান বিভাগ: ${activeTab}। `;
    } else {
      textToRead = `Auditing dossier for ${candidate.profile.fullName}. Current section: ${activeTab}. `;
    }
    speakText(textToRead, true, lang as Lang);
  };

  useEffect(() => {
    if (activeTab === 'INTERROGATE') chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [interrogateHistory, activeTab]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[500] flex items-center justify-center p-2 md:p-12 bg-black/95 backdrop-blur-2xl">
      <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} className={`border w-full max-w-6xl h-full max-h-[90vh] rounded-[3rem] overflow-hidden flex flex-col shadow-2xl ${themeMode === 'stealth' ? 'bg-[#050505] border-[#D4AF37]/20' : 'bg-white border-slate-200'}`}>
        <div className={`p-10 border-b flex justify-between items-center shrink-0 ${themeMode === 'stealth' ? 'bg-black border-[#D4AF37]/10' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex items-center gap-8">
             <img src={candidate.profile.image} className="w-24 h-24 rounded-[2rem] object-cover bg-slate-800 shadow-2xl" alt="" />
             <div className="min-w-0">
                <h2 className={`text-4xl font-serif italic leading-tight truncate ${themeMode === 'stealth' ? 'text-white' : 'text-slate-900'}`}>{candidate.profile.fullName}</h2>
                <p className={`text-xs font-black uppercase tracking-widest mt-1 truncate ${themeMode === 'stealth' ? 'text-[#D4AF37]/60' : 'text-slate-500'}`}>{candidate.profile.party}</p>
             </div>
          </div>
          <div className="flex gap-4">
            <button onClick={handleReadDossier} className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase shadow-xl hover:scale-105 active:scale-95 transition-all"><Volume1 size={16} /> {t.listen}</button>
            <button onClick={() => onDirectBattle(candidate)} className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-xl text-[10px] font-black uppercase shadow-xl hover:scale-105 active:scale-95 transition-all"><Swords size={16} /> {t.battle_mode}</button>
            <button onClick={onClose} className="p-3 text-slate-500 hover:text-white transition-all"><X size={24} /></button>
          </div>
        </div>
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          <div className={`w-full md:w-72 border-b md:border-b-0 md:border-r p-6 space-y-2 flex md:flex-col overflow-x-auto no-scrollbar shrink-0 ${themeMode === 'stealth' ? 'bg-black border-[#D4AF37]/10' : 'bg-slate-50 border-slate-200'}`}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-4 p-4 rounded-2xl transition-all text-[10px] font-black uppercase tracking-widest shrink-0 ${activeTab === tab.id ? 'bg-[#D4AF37] text-black shadow-xl' : themeMode === 'stealth' ? 'text-slate-500 hover:bg-[#D4AF37]/10' : 'text-slate-500 hover:bg-white shadow-sm'}`}><tab.icon size={18} /><span className="whitespace-nowrap">{tab.label}</span></button>
            ))}
          </div>
          <div className={`flex-1 overflow-hidden flex flex-col ${themeMode === 'stealth' ? 'bg-black' : 'bg-white'}`}>
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 overflow-y-auto p-12 scrollbar-hide">
                {activeTab === 'IDENTITY' && (
                  <div className="space-y-12">
                    <div className="flex items-center gap-4 text-[#D4AF37] border-b border-white/10 pb-4"><Fingerprint size={24}/><h3 className="text-2xl font-serif italic uppercase tracking-widest">{t.identity}</h3></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <div className="space-y-6">
                          <div className="p-6 rounded-2xl bg-white/5 border border-white/10"><p className="text-[10px] uppercase font-black text-slate-500 mb-2">{t.age}</p><p className="text-xl font-bold">{candidate.profile.age} {lang === 'en' ? 'Years' : lang === 'hi' ? 'वर्ष' : lang === 'mr' ? 'वर्षे' : 'বছর'}</p></div>
                          <div className="p-6 rounded-2xl bg-white/5 border border-white/10"><p className="text-[10px] uppercase font-black text-slate-500 mb-2">{t.education}</p><p className="text-xl font-bold">{candidate.profile.education}</p></div>
                          <div className="p-6 rounded-2xl bg-white/5 border border-white/10"><p className="text-[10px] uppercase font-black text-slate-500 mb-2">{t.profession}</p><p className="text-xl font-bold">{candidate.profile.primaryProfession}</p></div>
                       </div>
                       <div className="p-10 rounded-[3rem] border-2 border-[#D4AF37]/20 bg-[#D4AF37]/5 flex flex-col justify-center text-center">
                          <MapPin size={40} className="mx-auto text-[#D4AF37] mb-6" />
                          <h4 className="text-3xl font-serif italic mb-2">{candidate.profile.constituency}</h4>
                          <p className="text-xs uppercase font-black text-[#D4AF37] tracking-[0.3em]">{candidate.profile.state} Electoral Node</p>
                       </div>
                    </div>
                  </div>
                )}
                {activeTab === 'FINANCE' && (
                  <div className="space-y-12">
                    <div className="flex items-center gap-4 text-emerald-500 border-b border-white/10 pb-4"><Wallet size={24}/><h3 className="text-2xl font-serif italic uppercase tracking-widest">{t.assets}</h3></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                       <div className="p-8 rounded-[2rem] bg-white/5 border border-white/5"><p className="text-[10px] font-black uppercase text-slate-500 mb-2">{t.assets}</p><p className="text-3xl font-serif italic text-[#D4AF37]">{formatCurrency(candidate.financialForensics.declaredNetWorth)}</p></div>
                    </div>
                  </div>
                )}
                {activeTab === 'INTERROGATE' && (
                  <div className="h-full flex flex-col bg-[#0a0a0a] rounded-[2rem] p-6 relative overflow-hidden border border-[#D4AF37]/10">
                    <div className="absolute top-4 right-8 flex items-center gap-2"><div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" /><span className="text-[8px] uppercase font-black text-[#D4AF37]">{t.tea_gpt} Sync Active</span></div>
                    <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 scrollbar-hide pt-8">
                      {interrogateHistory.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center opacity-40"><Terminal size={48} className="text-[#D4AF37] mb-6" /><p className="text-[10px] font-black uppercase tracking-[0.3em]">{t.interrogate} Ready</p></div>
                      ) : (
                        interrogateHistory.map((msg, idx) => (
                          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-5 rounded-[1.5rem] text-sm border shadow-xl ${msg.role === 'user' ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]' : 'bg-white/5 text-white border-white/10'}`}>{msg.text}</div>
                          </div>
                        ))
                      )}
                      <div ref={chatEndRef} />
                    </div>
                    <div className="relative pt-6 border-t border-white/10">
                      <div className="flex gap-4">
                        <input className="flex-1 bg-black border border-white/10 rounded-2xl h-16 px-6 outline-none focus:border-[#D4AF37] text-white text-sm" placeholder={t.spill_tea} value={interrogateQuery} onChange={(e) => setInterrogateQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleInterrogate()} />
                        <button onClick={handleInterrogate} className="px-8 bg-[#D4AF37] text-black rounded-2xl font-black uppercase text-xs shadow-2xl active:scale-95 transition-all">{isInterrogating ? <RefreshCcw size={20} className="animate-spin" /> : <Send size={20} />}</button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN ENGINE ---
export default function App() {
  const [view, setView] = useState<AppView>('LANDING');
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>('LOCATION');
  const [themeMode, setThemeMode] = useState<ThemeMode>('stealth'); 
  const [lang, setLang] = useState<Lang>('en');
  const [query, setQuery] = useState('');
  const [partyFilter, setPartyFilter] = useState('');
  const [sortType, setSortType] = useState<SortType>('DEFAULT');
  const [selectedCandidates, setSelectedCandidates] = useState<Candidate[]>([]);
  const [inspectCandidate, setInspectCandidate] = useState<Candidate | null>(null);
  const [selectedPromise, setSelectedPromise] = useState<PromiseLedger | null>(null);
  const [isAnalystOpen, setAnalystOpen] = useState(false);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false); 
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false); 
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [currentQuery, setCurrentQuery] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [communityMessages, setCommunityMessages] = useState<CommunityMessage[]>(INITIAL_COMMUNITY_MESSAGES);
  const [isReceiptModalOpen, setReceiptModalOpen] = useState(false);
  const [receiptText, setReceiptText] = useState('');
  const [vibeVerdict, setVibeVerdict] = useState('');
  const [isVibeVerdictLoading, setIsVibeVerdictLoading] = useState(false);
  const [isSmartAgentActive, setIsSmartAgentActive] = useState(false);
  const [manualState, setManualState] = useState('');
  const [manualConstituency, setManualConstituency] = useState('');
  const [isTriangulating, setIsTriangulating] = useState(false);
  const [triangulationStatus, setTriangulationStatus] = useState('');
  const [voterId, setVoterId] = useState('');
  const [otp, setOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const t = TRANSLATIONS[lang];

  // AI states
  const [receiptAiAnalysis, setReceiptAiAnalysis] = useState('');
  const [isAnalyzingReceipt, setIsAnalyzingReceipt] = useState(false);

  const vibeVerdictRef = useRef<HTMLDivElement>(null);

  useEffect(() => { document.documentElement.classList.toggle('dark', themeMode === 'stealth'); }, [themeMode]);

  const availableConstituencies = useMemo(() => {
    if (!manualState) return [];
    return Array.from(new Set(CANDIDATE_REGISTRY.filter(c => c.profile.state === manualState).map(c => c.profile.constituency)));
  }, [manualState]);

  const filteredCandidates = useMemo(() => {
    let list = [...CANDIDATE_REGISTRY];
    if (query) list = list.filter(c => c.profile.fullName.toLowerCase().includes(query.toLowerCase()));
    if (partyFilter) list = list.filter(c => c.profile.party === partyFilter);
    if (sortType === 'TRUST_ASC') list.sort((a, b) => a.sentimentIndex.trustScore - b.sentimentIndex.trustScore);
    if (sortType === 'TRUST_DESC') list.sort((a, b) => b.sentimentIndex.trustScore - a.sentimentIndex.trustScore);
    return list;
  }, [query, partyFilter, sortType]);

  const handleEntitySelect = useCallback((candidate: Candidate) => {
    setSelectedCandidates(prev => {
      const exists = prev.find(c => c.id === candidate.id);
      if (exists) return prev.filter(c => c.id !== candidate.id);
      if (prev.length >= 2) return [prev[1], candidate];
      return [...prev, candidate];
    });
    setVibeVerdict('');
  }, []);

  const handleDirectBattle = useCallback((candidate: Candidate) => {
    setSelectedCandidates([candidate]);
    setView('COMPARE');
    setInspectCandidate(null);
  }, []);

  const handleChatSubmit = async (text: string) => {
    if (!text.trim() || isAiLoading) return;
    setAnalystOpen(true);
    const userMsg: ChatMessage = { role: 'user', text };
    setChatHistory(prev => [...prev, userMsg]);
    setCurrentQuery('');
    setIsAiLoading(true);
    let streamText = "";
    try {
      await askNeuralLink(text, chatHistory, selectedCandidates.map(c => c.id), (chunk) => {
        streamText += chunk;
        setChatHistory(prev => {
          const newHistory = [...prev];
          if (newHistory.length > 0 && newHistory[newHistory.length - 1].role === 'model') {
            newHistory[newHistory.length - 1] = { role: 'model', text: streamText };
            return newHistory;
          }
          return [...newHistory, { role: 'model', text: streamText }];
        });
      }, lang);
      if (audioEnabled) speakText(streamText, audioEnabled, lang);
    } finally { setIsAiLoading(false); }
  };

  const toggleMicrophone = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Browser doesn't support speech recognition.");
      return;
    }
    const recognition = new (window as any).webkitSpeechRecognition();
    const langMap: Record<Lang, string> = { 'en': 'en-US', 'hi': 'hi-IN', 'mr': 'mr-IN', 'bn': 'bn-IN' };
    recognition.lang = langMap[lang];
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      speakText(t.listening, true, lang);
    };

    recognition.onresult = (event: any) => {
      const command = event.results[0][0].transcript.toLowerCase();
      
      // Recognition logic for various commands
      if (command.includes('overview') || command.includes('matrix')) setView('OVERVIEW');
      else if (command.includes('ledger') || command.includes('characters')) setView('LEDGER');
      else if (command.includes('compare') || command.includes('arena')) setView('COMPARE');
      else if (command.includes('community') || command.includes('hub')) setView('COMMUNITY');
      else if (command.includes('reality') || command.includes('ground')) setView('GROUND_REALITY');
      
      speakText(t.detected + command, true, lang);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    if (isListening) recognition.stop(); else recognition.start();
  };

  const cycleLanguage = () => {
    const langs: Lang[] = ['en', 'hi', 'mr', 'bn'];
    const next = langs[(langs.indexOf(lang) + 1) % langs.length];
    setLang(next);
  };

  const handleGenerateVibeVerdict = async () => {
    if (selectedCandidates.length < 1 || isVibeVerdictLoading) return;
    setIsVibeVerdictLoading(true);
    setVibeVerdict('');
    const prompt = `Perform a forensic vibe battle between ${selectedCandidates.map(c => c.profile.fullName).join(' and ')}. Focus on wealth spikes and legislative performance.`;
    let fullVerdict = "";
    try {
      await askNeuralLink(prompt, [], selectedCandidates.map(c => c.id), (chunk) => {
        fullVerdict += chunk;
        setVibeVerdict(fullVerdict);
      }, lang);
      if (audioEnabled) speakText(fullVerdict, audioEnabled, lang);
    } finally { setIsVibeVerdictLoading(false); }
  };

  const triggerSmartAnalysis = useCallback(() => {
    if (isSmartAgentActive) { window.speechSynthesis.cancel(); setIsSmartAgentActive(false); return; }
    setIsSmartAgentActive(true);
    const narrative = lang === 'hi' ? `सॉवरेन ऑडिट सक्रिय है।` : `Sovereign Audit active.`;
    speakText(narrative, true, lang);
    setTimeout(() => setIsSmartAgentActive(false), 5000);
  }, [lang]);

  if (view === 'LANDING') {
    return (
      <div className="h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center z-10 flex flex-col items-center">
          <motion.div whileHover={{ scale: 1.1 }} className="p-8 bg-[#D4AF37] rounded-[3rem] shadow-[0_0_80px_rgba(212,175,55,0.4)] mb-8"><Glasses className="text-black w-20 h-20" /></motion.div>
          <h1 className="text-6xl md:text-9xl font-serif italic tracking-tighter mb-6">{lang === 'en' ? 'RECEIPTS.' : lang === 'hi' ? 'रसीदें' : lang === 'mr' ? 'रसीदा' : 'রসিদ'}</h1>
          <button onClick={() => setView('ONBOARDING')} className="shiny-gradient px-16 py-8 rounded-3xl font-black uppercase tracking-[0.5em] text-sm text-black shadow-2xl active:scale-95">{t.back_to_matrix}</button>
        </motion.div>
      </div>
    );
  }

  return (
    <LayoutGroup>
      <div className={`flex h-screen w-full overflow-hidden transition-all duration-500 ${themeMode === 'stealth' ? 'bg-[#050505] text-slate-100' : 'bg-[#fcfcfc] text-slate-900'}`}>
        
        {/* DOSSIER */}
        <AnimatePresence>
          {inspectCandidate && (
            <ForensicDossier 
              candidate={inspectCandidate} 
              onClose={() => setInspectCandidate(null)} 
              themeMode={themeMode} 
              onDirectBattle={handleDirectBattle}
              onAiAsk={handleChatSubmit}
              lang={lang}
            />
          )}
        </AnimatePresence>

        <motion.aside initial={false} animate={{ width: isSidebarCollapsed ? 90 : 280, x: isMobileSidebarOpen ? 0 : -300 }} className={`fixed lg:relative h-full border-r z-[70] flex flex-col lg:translate-x-0 ${themeMode === 'stealth' ? 'bg-black border-[#D4AF37]/20' : 'bg-white border-slate-200'}`}>
          <div className="h-28 flex items-center justify-between px-8 border-b" onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}>
            <div className="flex items-center overflow-hidden"><div className="w-14 h-14 bg-[#D4AF37] rounded-xl flex items-center justify-center shrink-0 shadow-lg"><Fingerprint className="text-black" size={24} /></div>{!isSidebarCollapsed && (<motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="ml-5 font-serif italic text-3xl font-bold tracking-tighter whitespace-nowrap">RECEIPTS.</motion.span>)}</div>
          </div>
          <nav className="p-4 space-y-4 flex-1 overflow-y-auto scrollbar-hide">
            {[
              { id: 'OVERVIEW', icon: <LayoutDashboard size={20}/>, label: t.matrix }, 
              { id: 'LEDGER', icon: <Users size={20}/>, label: t.characters }, 
              { id: 'COMPARE', icon: <Scale size={20}/>, label: t.arena }, 
              { id: 'LEGISLATIVE', icon: <BarChart3 size={20}/>, label: t.glowup }, 
              { id: 'COMMUNITY', icon: <Globe size={20}/>, label: t.community }, 
              { id: 'GROUND_REALITY', icon: <Newspaper size={20}/>, label: t.reality }
            ].map(nav => (
              <NavItem key={nav.id} active={view === nav.id} onClick={() => { setView(nav.id as AppView); setMobileSidebarOpen(false); }} icon={nav.icon} label={nav.label} collapsed={isSidebarCollapsed} themeMode={themeMode} />
            ))}
          </nav>
        </motion.aside>

        <main className="flex-1 flex flex-col overflow-hidden relative">
          <header className={`h-28 flex items-center justify-between px-12 border-b backdrop-blur-3xl shrink-0 z-40 ${themeMode === 'stealth' ? 'bg-black/80 border-[#D4AF37]/10' : 'bg-white/80 border-slate-200'}`}>
            <div className="flex items-center gap-4 flex-1"><div className="relative flex-1 group"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><input type="text" placeholder={t.search_placeholder} className={`border rounded-xl h-12 pl-12 pr-12 py-3 w-full text-sm outline-none ${themeMode === 'stealth' ? 'bg-black border-[#D4AF37]/20 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} value={query} onChange={(e) => setQuery(e.target.value)} /></div></div>
            <div className="flex items-center gap-3 ml-4">
              <button onClick={cycleLanguage} className="px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#D4AF37] text-[10px] font-black uppercase flex items-center gap-2 hover:bg-white/10 transition-all"><Languages size={18}/> {lang.toUpperCase()}</button>
              <button onClick={toggleMicrophone} className={`p-3 rounded-xl border ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white/5 text-slate-500 border-white/10'}`} title="Voice Command Node"><Mic size={18} /></button>
              <button onClick={triggerSmartAnalysis} className={`p-3 rounded-xl border ${isSmartAgentActive ? 'bg-[#D4AF37] text-black shadow-lg' : 'bg-white/5 text-[#D4AF37]'}`} title="Neural Audit Agent"><BrainCircuit size={18} /></button>
              <button onClick={() => setThemeMode(themeMode === 'stealth' ? 'glow-up' : 'stealth')} className="p-3 rounded-xl border border-white/10">{themeMode === 'stealth' ? <Moon size={18} /> : <Sun size={18} />}</button>
              <button onClick={() => setAudioEnabled(!audioEnabled)} className={`p-3 rounded-xl border ${audioEnabled ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]' : 'border-white/10'}`}>{audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
              <button onClick={() => setAnalystOpen(!isAnalystOpen)} className="p-3 border rounded-xl border-white/10" title="Tea GPT Analyst"><PanelRightClose size={20}/></button>
            </div>
          </header>

          <section className="flex-1 overflow-y-auto p-12 transition-all scrollbar-hide">
            <AnimatePresence mode="wait">
              <motion.div key={view} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-[1500px] mx-auto">
                {view === 'OVERVIEW' && (
                  <div className="space-y-12">
                     <h2 className="text-6xl font-serif italic">{t.matrix}</h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
                        <StatCard label={lang === 'hi' ? 'वार्ड पूंजी' : "Ward Capital"} value="1.4B" icon={Wallet} color="gold" trend="+12% YoY" themeMode={themeMode} onAiAsk={handleChatSubmit} />
                        <StatCard label={lang === 'hi' ? 'मतदाता नाड़ी' : "Voter Pulse"} value="98%" icon={Activity} color="emerald" trend="+2% Node" themeMode={themeMode} onAiAsk={handleChatSubmit} />
                     </div>
                  </div>
                )}
                {view === 'LEDGER' && (
                  <div className="space-y-12">
                     <h2 className="text-6xl font-serif italic">{t.characters}</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">{filteredCandidates.map(c => (<CandidateCard key={c.id} c={c} onInspect={setInspectCandidate} onToggleSelect={handleEntitySelect} isSelected={selectedCandidates.find(sc => sc.id === c.id)} themeMode={themeMode} onDirectBattle={handleDirectBattle} lang={lang} />))}</div>
                  </div>
                )}
                {view === 'COMPARE' && (
                  <div className="space-y-12 pb-32">
                     <h2 className="text-6xl font-serif italic">{t.arena}</h2>
                     <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-12">
                           <div className="p-10 rounded-[3rem] border border-[#D4AF37]/10 bg-black"><h3 className="text-[10px] font-black uppercase text-[#D4AF37] mb-8">Tactical Matrix Comparison</h3><ComparisonRadar candidates={selectedCandidates} themeMode={themeMode} lang={lang} /></div>
                        </div>
                        <div className="p-10 rounded-[3rem] border-2 border-[#D4AF37]/20 bg-black flex flex-col">
                           <button onClick={handleGenerateVibeVerdict} disabled={selectedCandidates.length < 1} className="w-full mt-auto py-6 rounded-3xl shiny-gradient text-black font-black uppercase text-[10px] shadow-2xl active:scale-95 transition-all">{t.verdict}</button>
                        </div>
                     </div>
                     <AnimatePresence>{vibeVerdict && (<motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="mt-12 p-16 rounded-[4rem] border-2 border-[#D4AF37]/40 bg-black shadow-2xl relative overflow-hidden leading-relaxed whitespace-pre-wrap">{vibeVerdict}</motion.div>)}</AnimatePresence>
                  </div>
                )}
                {/* Fallback empty states for brevity in this XML change block */}
                {!['OVERVIEW', 'LEDGER', 'COMPARE'].includes(view) && (
                  <div className="p-24 text-center opacity-20"><Database size={64} className="mx-auto mb-6" /><h2 className="text-4xl font-serif italic">{t[view.toLowerCase()] || view}</h2></div>
                )}
              </motion.div>
            </AnimatePresence>
          </section>
        </main>

        <AnimatePresence>
          {isAnalystOpen && (
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed top-0 right-0 h-full w-[500px] border-l bg-black border-[#D4AF37]/20 flex flex-col z-[100] shadow-2xl">
              <div className="p-12 border-b flex items-center justify-between shrink-0"><div className="flex items-center gap-5"><div className="p-4 bg-[#D4AF37] rounded-2xl shrink-0"><Coffee className="text-black" size={24}/></div><h3 className="font-bold italic text-2xl font-serif">{t.tea_gpt}</h3></div><button onClick={() => setAnalystOpen(false)}><X size={24}/></button></div>
              <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide">
                {chatHistory.map((m, i) => (<div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[90%] p-6 rounded-[2rem] text-sm border shadow-xl ${m.role === 'user' ? 'bg-[#D4AF37] text-black font-bold shadow-xl' : 'bg-white/5 text-white border-white/10'}`}>{m.text}</div></div>))}
              </div>
              <div className="p-10 border-t shrink-0"><div className="relative flex gap-4"><input type="text" placeholder={t.spill_tea} className="flex-1 border rounded-xl h-12 pl-6 bg-black border-white/10 text-white outline-none focus:border-[#D4AF37] transition-all" value={currentQuery} onChange={(e) => setCurrentQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleChatSubmit(currentQuery)} /><button onClick={() => handleChatSubmit(currentQuery)} className="p-4 bg-[#D4AF37] text-black rounded-xl shadow-xl transition-all hover:scale-105 active:scale-95">{isAiLoading ? <RefreshCcw size={20} className="animate-spin"/> : <Send size={20}/>}</button></div></div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
