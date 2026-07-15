import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Search,
  Zap,
  Shield,
  Globe,
  BarChart2,
  CheckCircle,
  ArrowRight,
  Star,
  Building2,
  Calendar,
  Filter,
  Menu,
  X,
  Clock,
  Sparkles,
  Bell,
  FileText,
  ChevronRight,
  MapPin,
  Tag,
  SlidersHorizontal,
  TrendingUp,
  IndianRupee,
  LayoutGrid,
  List,
  Sun,
  Moon,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────────── */

const SUGGESTIONS = [
  "Road construction Assam",
  "IT hardware GeM",
  "Medical equipment NHM",
  "Solar energy bids",
  "School furniture",
  "Security services",
];

const TENDERS = [
  {
    id: "GEM/2024/B/4892341",
    title: "Supply of Laboratory Equipment for IIT Guwahati — Spectroscopy & Thermal Analysis",
    department: "Ministry of Education",
    ministry: "IIT Guwahati",
    value: "₹86,25,000",
    deadline: "28 Jul 2025",
    category: "Equipment",
    source: "GeM",
    status: "Open",
    daysLeft: 16,
    bids: 3,
  },
  {
    id: "ASSAM/MHA/2025/0211",
    title: "Annual Maintenance Contract — CCTV Surveillance Systems (Pan-India, 16,000+ Cameras)",
    department: "Ministry of Home Affairs",
    ministry: "6+ Locations",
    value: "₹3,20,00,000",
    deadline: "5 Aug 2025",
    category: "Security",
    source: "GeM",
    status: "Open",
    daysLeft: 24,
    bids: 7,
  },
  {
    id: "GEM/2024/B/5103847",
    title: "Cloud Computing Services — NIC Data Centre Tier-III Upgrade & Migration",
    department: "Ministry of Electronics",
    ministry: "New Delhi",
    value: "₹18,75,000",
    deadline: "22 Jul 2025",
    category: "IT Services",
    source: "GeM",
    status: "Closing Soon",
    daysLeft: 10,
    bids: 12,
  },
  {
    id: "ASSAM/HEALTH/2025/0119",
    title: "Procurement of Medical Equipment for District Hospitals — National Health Mission",
    department: "National Health Mission, Assam",
    ministry: "Guwahati, Assam",
    value: "₹8,90,00,000",
    deadline: "15 Aug 2025",
    category: "Healthcare",
    source: "Assam",
    status: "Open",
    daysLeft: 34,
    bids: 2,
  },
  {
    id: "GEM/2024/B/5210093",
    title: "Solar Power Plant Installation — Guwahati Municipal Corporation Rooftop Programme",
    department: "Guwahati Municipal Corp.",
    ministry: "Guwahati, Assam",
    value: "₹1,05,00,000",
    deadline: "30 Jul 2025",
    category: "Energy",
    source: "Assam",
    status: "Open",
    daysLeft: 18,
    bids: 5,
  },
  {
    id: "ASSAM/EDU/2025/0087",
    title: "Supply of School Furniture for Upgraded Samagra Shiksha Schools — Assam",
    department: "Samagra Shiksha Abhiyan",
    ministry: "Assam",
    value: "₹67,30,000",
    deadline: "18 Jul 2025",
    category: "Furniture",
    source: "Assam",
    status: "Closing Soon",
    daysLeft: 6,
    bids: 9,
  },
  {
    id: "GEM/2024/B/5318240",
    title: "Cybersecurity Audit & Penetration Testing — Central Government IT Infrastructure",
    department: "NIC — MEITY",
    ministry: "New Delhi",
    value: "₹32,00,000",
    deadline: "10 Aug 2025",
    category: "IT Services",
    source: "GeM",
    status: "Open",
    daysLeft: 29,
    bids: 4,
  },
  {
    id: "ASSAM/PWD/2025/0034",
    title: "Construction of Rural Roads under PMGSY Phase-IV — Kamrup District",
    department: "Public Works Dept., Assam",
    ministry: "Kamrup, Assam",
    value: "₹3,20,00,000",
    deadline: "12 Aug 2025",
    category: "Construction",
    source: "Assam",
    status: "Open",
    daysLeft: 31,
    bids: 6,
  },
];

const SIDEBAR_CATEGORIES = [
  { label: "All Tenders", count: 47312, key: "All" },
  { label: "IT Equipment", count: 8420, key: "IT Equipment" },
  { label: "IT Services", count: 6210, key: "IT Services" },
  { label: "Construction", count: 12340, key: "Construction" },
  { label: "Healthcare", count: 5890, key: "Healthcare" },
  { label: "Security", count: 3120, key: "Security" },
  { label: "Energy", count: 2780, key: "Energy" },
  { label: "Equipment", count: 4560, key: "Equipment" },
  { label: "Furniture", count: 1890, key: "Furniture" },
];

const FEATURES = [
  { icon: Sparkles, title: "AI Tender Matching", desc: "Describe your business once. Get matched to relevant tenders instantly." },
  { icon: Bell, title: "Real-time Alerts", desc: "Get notified the moment a relevant tender drops, with deadline reminders." },
  { icon: FileText, title: "Document Summariser", desc: "Upload a bid PDF, get plain-language breakdown of scope and eligibility." },
  { icon: BarChart2, title: "Competitor Intel", desc: "Analyse historical awards to understand who wins and at what rates." },
  { icon: Shield, title: "Eligibility Pre-check", desc: "Cross-reference your registrations against tender requirements instantly." },
  { icon: Globe, title: "Unified Feed", desc: "GeM + Assam portal in one clean interface. No toggling between sites." },
];

const STATS = [
  { value: "47,312", label: "Active Tenders" },
  { value: "₹12,400 Cr", label: "Live Value" },
  { value: "3,200+", label: "Businesses" },
  { value: "94%", label: "Match Accuracy" },
];

/* ─── Helpers ───────────────────────────────────────────── */

function SourceBadge({ source }: { source: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded ${
        source === "GeM"
          ? "bg-sky-500/15 text-sky-400 border border-sky-500/20"
          : "bg-primary/15 text-primary border border-primary/20"
      }`}
    >
      {source === "GeM" ? "GeM" : "Assam"}
    </span>
  );
}

function StatusBadge({ status, daysLeft }: { status: string; daysLeft: number }) {
  if (status === "Closing Soon" || daysLeft <= 10)
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/15">
        <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
        {daysLeft}d left
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
      <span className="w-1 h-1 rounded-full bg-emerald-400" />
      {daysLeft}d left
    </span>
  );
}

/* ─── Main Component ─────────────────────────────────────── */

export default function LandingPage({
  onStart,
}: {
  onStart: () => void;
}) {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSource, setActiveSource] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme, setTheme } = useTheme();

  const filtered = TENDERS.filter((t) => {
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    const matchSrc = activeSource === "All" || t.source === activeSource;
    const matchQ =
      !query ||
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.department.toLowerCase().includes(query.toLowerCase()) ||
      t.category.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchSrc && matchQ;
  });

  return (
    <div
      className={`min-h-screen ${
  theme === "dark"
    ? "bg-[var(--primary-foreground)] text-white"
    : "bg-white text-gray-900"
}`}
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* dot-grid texture */}
     <div
  className="fixed inset-0 pointer-events-none opacity-40"
  style={{
    backgroundImage:
      theme === "dark"
        ? "radial-gradient(circle, rgba(255,255,255,.05) 1px, transparent 1px)"
        : "radial-gradient(circle, rgba(0,0,0,.05) 1px, transparent 1px)",
    backgroundSize: "28px 28px",
  }}
/>

      {/* ── NAV ── */}
       <nav
        className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-5 border-b border-border bg-background/90"
        style={{
        backdropFilter: "blur(16px)",
        }}
         >
        <div className="w-full flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Zap size={13} fill="white" className="text-primary-foreground" />
            </div>
            <span
              className="text-base font-semibold"
              style={{ fontFamily: "'Spectral', serif" }}
            >
              tender<span className="text-primary">.ai</span>
            </span>
          </div>

          {/* Search bar — centre */}
          <div className="hidden md:flex flex-1 max-w-xl items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-1.5">
            <Search size={13} className="text-muted-foreground shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tenders, departments, categories..."
              className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-muted-foreground hover:text-foreground">
                <X size={12} />
              </button>
            )}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1 bg-secondary border border-border rounded-lg p-1">
              {["All", "GeM", "Assam"].map((src) => (
                <button
                  key={src}
                  onClick={() => setActiveSource(src)}
                  className={`text-xs px-3 py-1 rounded-md transition-colors font-medium ${
                    activeSource === src ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {src}
                </button>
              ))}
            </div>

          <button
         onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="p-2 rounded-lg border border-border bg-card hover:bg-secondary transition-colors"
         >
         {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
         </button>

         <button
         onClick={onStart}
          className="text-xs bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-1.5 rounded-lg font-medium transition-colors"
         >
         Sign In
         </button>

          <button className="md:hidden text-muted-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-36 pb-20 px-6">
        <div
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[320px] pointer-events-none"
          style={{ background:
  theme === "dark"
    ? "radial-gradient(ellipse, rgba(245,130,31,0.12) 0%, transparent 65%)"
    : "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 65%)",
          }}
          >
        </div>

        <div className="relative inline-flex items-center gap-2 border border-border rounded-full px-4 py-1.5 mb-7 bg-secondary/60">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-muted-foreground tracking-wide">
            47,312 tenders live · GeM &amp; Assam portals synced
          </span>
        </div>

        <h1
  className="relative text-5xl md:text-[68px] font-semibold leading-none mb-5 max-w-3xl"
  style={{
    fontFamily: "'Spectral', serif",
    letterSpacing: "-0.025em",
  }}
>
  <span
    className="bg-clip-text text-transparent"
    style={{
      backgroundImage:
        theme === "dark"
          ? "linear-gradient(160deg,#E8EDF5,#94A3B8)"
          : "linear-gradient(160deg,#111827,#6B7280)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
  >
    Welcome to&nbsp;
  </span>

  <span
    className="bg-clip-text text-transparent"
    style={{
      backgroundImage:
        theme === "dark"
          ? "linear-gradient(135deg,#F97316,#FBBF24)"
          : "linear-gradient(135deg,#7C3AED,#A855F7)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
  >
    tender.ai
  </span>
</h1>
        <p className="relative text-sm text-muted-foreground max-w-lg mb-10 leading-relaxed">
          AI-powered discovery across GeM and Assam government portals.
          Search 47,000+ live tenders, get matched by AI, and never miss a deadline.
        </p>

        {/* Glow search bar */}
       <div
  className="relative w-full max-w-2xl mb-5 rounded-xl p-px"
  style={{
    background:
      theme === "dark"
        ? "linear-gradient(135deg, rgba(245,130,31,0.5) 0%, rgba(255,255,255,0.05) 50%, rgba(245,130,31,0.2) 100%)"
        : "linear-gradient(135deg, rgba(124,58,237,0.35) 0%, rgba(255,255,255,1) 50%, rgba(124,58,237,0.2) 100%)",
  }}
>
          <div className="flex items-center bg-card rounded-[11px] px-4 gap-3">
            <Search size={15} className="text-muted-foreground shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tenders, departments, categories..."
              className="flex-1 bg-transparent py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none"
              onKeyDown={(e) => e.key === "Enter" && document.getElementById("tenders")?.scrollIntoView({ behavior: "smooth" })}
            />
            <button
              className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium px-5 py-2 rounded-lg transition-colors"
              onClick={() => document.getElementById("tenders")?.scrollIntoView({ behavior: "smooth" })}
            >
              Search
            </button>
          </div>
        </div>

        <div className="relative flex flex-wrap justify-center gap-2 max-w-xl">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => { setQuery(s); document.getElementById("tenders")?.scrollIntoView({ behavior: "smooth" }); }}
              className="text-xs border border-border rounded-lg px-3 py-1.5 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors bg-secondary/40"
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div className="border-y border-border bg-card/50">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-xl font-semibold text-foreground mb-0.5" style={{ fontFamily: "'Spectral', serif" }}>
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TENDERS DASHBOARD ── */}
      <section id="tenders" className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex gap-5">

          {/* ── Sidebar ── */}
          <aside
            className={`${sidebarOpen ? "w-52 shrink-0" : "hidden"} hidden md:block`}
          >
            <div className="sticky top-20">
              {/* Source filter */}
              <div className="mb-5">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3 px-1">Source</p>
                <div className="space-y-0.5">
                  {["All", "GeM", "Assam"].map((src) => (
                    <button
                      key={src}
                      onClick={() => setActiveSource(src)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                        activeSource === src
                          ? "bg-primary/15 text-primary"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <span>{src === "All" ? "All Sources" : src === "GeM" ? "GeM Portal" : "Assam Portal"}</span>
                      {src !== "All" && (
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded-md ${
                            src === "GeM" ? "bg-sky-500/10 text-sky-400" : "bg-primary/10 text-primary"
                          }`}
                        >
                          {src === "GeM" ? "28.4k" : "18.9k"}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-px bg-border mb-5" />

              {/* Category filter */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3 px-1">Category</p>
                <div className="space-y-0.5">
                  {SIDEBAR_CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => setActiveCategory(cat.key)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                        activeCategory === cat.key
                          ? "bg-primary/15 text-primary"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="text-muted-foreground/60 tabular-nums" style={{ fontFamily: "'DM Mono', monospace" }}>
                        {cat.count.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ── Main feed ── */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <button
                  className="md:hidden p-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                  <SlidersHorizontal size={14} />
                </button>
                <span className="text-xs text-muted-foreground">
                  <span className="text-foreground font-medium">{filtered.length}</span> tenders found
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 border border-border rounded-lg p-0.5">
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === "list" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <List size={13} />
                  </button>
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <LayoutGrid size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* Tender list */}
            {filtered.length === 0 ? (
              <div className="text-center py-24 text-muted-foreground">
                <FileText size={32} className="mx-auto mb-4 opacity-20" />
                <p className="text-sm">No tenders match your filters.</p>
              </div>
            ) : viewMode === "list" ? (
              <div className="space-y-2">
                {filtered.map((t) => (
                  <div
                    key={t.id}
                    className="group bg-card border border-border rounded-xl px-5 py-4 hover:border-primary/30 transition-all cursor-pointer"
                  >
                    {/* Row 1: badges + status */}
                    <div className="flex items-center gap-2 mb-2.5">
                      <SourceBadge source={t.source} />
                      <span className="text-xs text-muted-foreground border border-border px-2 py-0.5 rounded">
                        {t.category}
                      </span>
                      <div className="flex-1" />
                      <StatusBadge status={t.status} daysLeft={t.daysLeft} />
                    </div>

                    {/* Row 2: title */}
                    <h3 className="text-sm font-medium text-foreground leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {t.title}
                    </h3>

                    {/* Row 3: meta */}
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Building2 size={11} />
                        {t.department}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin size={11} />
                        {t.ministry}
                      </span>
                      <div className="flex-1" />
                      <span
                        className="text-sm font-semibold text-foreground"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        {t.value}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar size={11} />
                        {t.deadline}
                      </span>
                      <span className="text-xs text-muted-foreground/50" style={{ fontFamily: "'DM Mono', monospace" }}>
                        {t.id}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-3">
                {filtered.map((t) => (
                  <div
                    key={t.id}
                    className="group bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <SourceBadge source={t.source} />
                      <span className="text-xs text-muted-foreground border border-border px-2 py-0.5 rounded">
                        {t.category}
                      </span>
                      <div className="flex-1" />
                      <StatusBadge status={t.status} daysLeft={t.daysLeft} />
                    </div>
                    <h3 className="text-sm font-medium text-foreground leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {t.title}
                    </h3>
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4 truncate">
                      <Building2 size={10} /> {t.department}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="text-sm font-semibold text-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
                        {t.value}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar size={11} /> {t.deadline}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="text-center mt-8">
              <button className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground border border-border hover:border-primary/40 px-6 py-2.5 rounded-xl transition-colors">
                Load more tenders <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOURCES ── */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Powered by</p>
            <h2
              className="text-2xl font-semibold text-foreground"
              style={{ fontFamily: "'Spectral', serif", letterSpacing: "-0.02em" }}
            >
              Two portals. One unified AI feed.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { letter: "G", color: "sky", name: "GeM — Govt. e-Marketplace", desc: "India's national procurement platform — goods, services, and works — pulled in real time.", sync: "gem.gov.in · synced every 15 min", count: "28,400+ tenders" },
              { letter: "A", color: "orange", name: "Assam Tenders Portal", desc: "State-level procurement from 126 departments across all 35 Assam districts.", sync: "assamtenders.gov.in · synced every 30 min", count: "18,900+ tenders" },
            ].map((src) => (
              <div key={src.name} className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold mb-4 ${src.color === "sky" ? "bg-sky-500/10 text-sky-400" : "bg-primary/10 text-primary"}`}>
                  {src.letter}
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1.5">{src.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{src.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${src.color === "sky" ? "bg-sky-400" : "bg-primary"}`} />
                    {src.sync}
                  </div>
                  <span className={`text-xs font-medium ${src.color === "sky" ? "text-sky-400" : "text-primary"}`}>{src.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-16 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Capabilities</p>
            <h2
              className="text-2xl font-semibold text-foreground"
              style={{ fontFamily: "'Spectral', serif", letterSpacing: "-0.02em" }}
            >
              Everything you need to bid smarter
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <f.icon size={15} className="text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1.5">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Pricing</p>
            <h2
              className="text-2xl font-semibold text-foreground mb-2"
              style={{ fontFamily: "'Spectral', serif", letterSpacing: "-0.02em" }}
            >
              Simple, honest pricing
            </h2>
            <p className="text-xs text-muted-foreground">No hidden charges. Cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Starter", price: "₹499", period: "/mo", features: ["50 alerts/month", "GeM feed", "Basic AI matching", "Email notifications"], cta: "Start free", highlight: false },
              { name: "Professional", price: "₹1,999", period: "/mo", features: ["Unlimited alerts", "GeM + Assam feed", "Advanced AI matching", "Eligibility pre-check", "Bid document summariser", "Competitor intelligence"], cta: "Get started", highlight: true },
              { name: "Enterprise", price: "Custom", period: "", features: ["Everything in Pro", "Multi-user access", "API access", "Dedicated manager", "Custom integrations", "SLA guarantee"], cta: "Contact sales", highlight: false },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl p-6 flex flex-col border ${plan.highlight ? "border-primary/40 bg-primary/5" : "border-border bg-card"}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-3 py-0.5 rounded-full font-medium">
                    Most popular
                  </div>
                )}
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">{plan.name}</p>
                <div className="flex items-end gap-1 mb-5">
                  <span className="text-2xl font-semibold text-foreground" style={{ fontFamily: "'Spectral', serif" }}>{plan.price}</span>
                  <span className="text-xs text-muted-foreground mb-1">{plan.period}</span>
                </div>
                <ul className="space-y-2 flex-1 mb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-foreground">
                      <CheckCircle size={12} className="text-primary shrink-0 mt-px" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 rounded-lg text-xs font-medium transition-colors ${plan.highlight ? "bg-primary hover:bg-primary/90 text-primary-foreground" : "border border-border hover:border-primary/50 text-foreground hover:text-primary"}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-xl mx-auto text-center">
          <div
            className="absolute left-1/2 -translate-x-1/2 w-80 h-40 pointer-events-none"
            style={{ background: "radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)" }}
          />
          <p className="relative text-xs text-primary uppercase tracking-widest mb-4 font-medium">Early Access Open</p>
          <h2
            className="relative text-3xl font-semibold text-foreground mb-4 leading-tight"
            style={{ fontFamily: "'Spectral', serif", letterSpacing: "-0.02em" }}
          >
            Start finding tenders{" "}
            <span style={{ background: "linear-gradient(135deg, #F97316, #FBBF24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              today
            </span>
          </h2>
          <p className="relative text-xs text-muted-foreground mb-8">
            Join 3,200+ businesses using AI to discover and win government contracts.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-2 justify-center">
            <input
              type="email"
              placeholder="your@company.com"
              className="bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 sm:w-64 transition-colors"
            />
            <button
           onClick={onStart}
           className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl text-xs font-medium transition-colors flex items-center justify-center gap-2"
            >
           Get Early Access
           <ArrowRight size={13} />
           </button>
          </div>
          <p className="relative text-xs text-muted-foreground mt-3">Free 14-day trial · No credit card required</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
              <Zap size={11} fill="white" className="text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold" style={{ fontFamily: "'Spectral', serif" }}>
              tender<span className="text-primary">.ai</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            {["Features", "Tenders", "Pricing", "Privacy", "Terms"].map((item) => (
              <a key={item} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                {item}
              </a>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">© 2025 tender.ai · gem.gov.in &amp; assamtenders.gov.in</p>
        </div>
      </footer>
    </div>
  );
}
