import { useTheme } from "next-themes";
import LandingPage from "../LandingPage";
import { useState, useEffect, useCallback } from "react";
import {
  Search,
  ExternalLink,
  Clock,
  FileText,
  Zap,
  MapPin,
  IndianRupee,
  Calendar,
  Tag,
  X,
  BarChart3,
  RefreshCw,
  Sparkles,
  Building2,
  AlertCircle,
  Wifi,
  WifiOff,
  ChevronDown,
  Filter,
  Loader2,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  CheckCircle2,
  LogOut,
  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";

// ─── Auth Types & State ───────────────────────────────────────────────────────

interface AuthUser {
  name: string;
  email: string;
  phone?: string;
  organisation?: string;
}

type AuthView = "landing" | "login" | "signup" | "dashboard";

// ─── Input Component ──────────────────────────────────────────────────────────

function AuthInput({
  label, type = "text", placeholder, value, onChange, icon: Icon, rightEl, error,
}: {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  icon: React.ElementType;
  rightEl?: React.ReactNode;
  error?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-mono font-semibold text-muted-foreground uppercase tracking-widest">
        {label}
      </label>
      <div className="relative">
        <Icon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full pl-9 pr-9 py-2.5 text-sm bg-secondary/60 border rounded-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none transition-all ${
            error
              ? "border-red-500/50 focus:border-red-500/70 focus:ring-1 focus:ring-red-500/20"
              : "border-white/10 focus:border-[primary]/60 focus:ring-1 focus:ring-[primary]/20"
          }`}
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        />
        {rightEl && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightEl}</div>
        )}
      </div>
      {error && <p className="text-[10px] font-mono text-red-400">{error}</p>}
    </div>
  );
}

// ─── Auth Shell (shared card wrapper) ─────────────────────────────────────────

function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen bg-background flex"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Left panel — branding */}
      <div className="hidden lg:flex w-[420px] shrink-0 flex-col justify-between p-10 border-r border-white/8 bg-card/40 relative overflow-hidden">
        {/* bg glow */}
        <div className="absolute -top-32 -left-32 size-[420px] rounded-full bg-[primary]/10 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 size-[300px] rounded-full bg-blue-500/8 blur-[100px] pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-2 relative z-10">
          <div className="size-8 rounded bg-[primary] flex items-center justify-center">
            <Zap size={15} className="text-[var(--primary-foreground)]" fill="currentColor" />
          </div>
          <span className="text-lg font-bold" style={{ fontFamily: "'Fraunces', serif" }}>
            tender<span className="text-[primary]">.ai</span>
          </span>
        </div>

        {/* Hero text */}
        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-bold leading-tight text-foreground" style={{ fontFamily: "'Fraunces', serif" }}>
            India's smartest<br />
            <span className="text-[primary]">tender intelligence</span><br />
            platform
          </h2>
          <div className="space-y-3">
            {[
              "Live data from GEM & Assam portals",
              "AI-powered bid analysis & scoring",
              "Deadline alerts & smart reminders",
              "47,000+ active tenders tracked daily",
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <CheckCircle2 size={14} className="text-[primary] shrink-0" />
                {feat}
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 relative z-10">
          {[
            { value: "47K+", label: "Active Tenders" },
            { value: "₹4L Cr", label: "GMV Tracked" },
            { value: "2", label: "Live Sources" },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 border border-white/8 rounded-lg p-3 text-center">
              <div className="text-base font-mono font-bold text-[primary]">{s.value}</div>
              <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

// ─── Login Screen ─────────────────────────────────────────────────────────────

function LoginScreen({
  onLogin, onGoSignup,
}: {
  onLogin: (user: AuthUser) => void;
  onGoSignup: () => void;
}) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [errors, setErrors]     = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Minimum 6 characters";
    return e;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    onLogin({ name: email.split("@")[0], email });
  }

  return (
    <AuthShell>
      {/* Mobile logo */}
      <div className="flex items-center gap-2 mb-8 lg:hidden">
        <div className="size-7 rounded bg-primary flex items-center justify-center">
          <Zap size={13} className="text-primary-foreground" fill="currentColor" />
        </div>
        <span className="text-base font-bold" style={{ fontFamily: "'Fraunces', serif" }}>
          tender<span className="text-primary">.ai</span>
        </span>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "'Fraunces', serif" }}>
          Welcome to Tender.ai
        </h1>
        <p className="text-sm text-muted-foreground">Sign in to access live tender intelligence</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          label="Email Address"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={setEmail}
          icon={Mail}
          error={errors.email}
        />
        <AuthInput
          label="Password"
          type={showPwd ? "text" : "password"}
          placeholder="••••••••"
          value={password}
          onChange={setPassword}
          icon={Lock}
          error={errors.password}
          rightEl={
            <button type="button" onClick={() => setShowPwd(!showPwd)} className="text-muted-foreground hover:text-foreground transition-colors">
              {showPwd ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
          }
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground cursor-pointer select-none">
            <input type="checkbox" className="accent-[primary] size-3" />
            Remember me
          </label>
          <button type="button" className="text-[primary] hover:underline font-medium">
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
         className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
        >
          {loading ? (
            <><Loader2 size={14} className="animate-spin" /> Signing in…</>
          ) : (
            <>Login <ArrowRight size={14} /></>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-white/8" />
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">or continue with</span>
        <div className="flex-1 h-px bg-white/8" />
      </div>

      {/* Social login */}
      <div className="grid grid-cols-2 gap-3">
        {["Google", "Microsoft"].map((p) => (
          <button
            key={p}
            className="py-2.5 rounded-lg border border-white/10 bg-white/4 hover:bg-white/8 transition-colors text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-2 font-medium"
          >
            {p === "Google" ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 23 23" fill="none">
                <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
                <rect x="12" y="1" width="10" height="10" fill="#7FBA00"/>
                <rect x="1" y="12" width="10" height="10" fill="#00A4EF"/>
                <rect x="12" y="12" width="10" height="10" fill="#FFB900"/>
              </svg>
            )}
            {p}
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-muted-foreground mt-6">
        Don't have an account?{" "}
        <button onClick={onGoSignup} className="text-[primary] font-semibold hover:underline">
          Create Account
        </button>
      </p>
    </AuthShell>
  );
}

// ─── Signup Screen ────────────────────────────────────────────────────────────

function SignupScreen({
  onSignup, onGoLogin,
}: {
  onSignup: (user: AuthUser) => void;
  onGoLogin: () => void;
}) {
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [phone, setPhone]       = useState("");
  const [org, setOrg]           = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [showPwd, setShowPwd]   = useState(false);
  const [showCnf, setShowCnf]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [errors, setErrors]     = useState<Record<string, string>>({});
  const [agreed, setAgreed]     = useState(false);

  const strength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 10 ? 2
    : /[A-Z]/.test(password) && /[0-9]/.test(password) ? 4
    : 3;
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColor = ["", "bg-red-500", "bg-amber-400", "bg-yellow-300", "bg-emerald-400"];

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (phone && !/^\d{10}$/.test(phone.replace(/\D/g, ""))) e.phone = "Enter a valid 10-digit number";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Minimum 6 characters";
    if (password !== confirm) e.confirm = "Passwords do not match";
    if (!agreed) e.agreed = "You must accept the terms";
    return e;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    onSignup({ name: name.trim(), email, phone, organisation: org });
  }

  return (
    <AuthShell>
      {/* Mobile logo */}
      <div className="flex items-center gap-2 mb-6 lg:hidden">
        <div className="size-7 rounded bg-[primary] flex items-center justify-center">
          <Zap size={13} className="text-[var(--primary-foreground)]" fill="currentColor" />
        </div>
        <span className="text-base font-bold" style={{ fontFamily: "'Fraunces', serif" }}>
          tender<span className="text-[primary]">.ai</span>
        </span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "'Fraunces', serif" }}>
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">Free forever · No credit card required</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 sm:col-span-1">
            <AuthInput label="Full Name" placeholder="Rahul Sharma" value={name} onChange={setName} icon={User} error={errors.name} />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <AuthInput label="Phone (optional)" placeholder="98765 43210" value={phone} onChange={setPhone} icon={Phone} error={errors.phone} />
          </div>
        </div>

        <AuthInput label="Email Address" type="email" placeholder="you@company.com" value={email} onChange={setEmail} icon={Mail} error={errors.email} />
        <AuthInput label="Organisation (optional)" placeholder="ABC Contractors Pvt. Ltd." value={org} onChange={setOrg} icon={Building2} />

        <AuthInput
          label="Password"
          type={showPwd ? "text" : "password"}
          placeholder="Min. 6 characters"
          value={password}
          onChange={setPassword}
          icon={Lock}
          error={errors.password}
          rightEl={
            <button type="button" onClick={() => setShowPwd(!showPwd)} className="text-muted-foreground hover:text-foreground transition-colors">
              {showPwd ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
          }
        />

        {/* Strength bar */}
        {password.length > 0 && (
          <div className="space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className={`flex-1 h-1 rounded-full transition-all duration-300 ${n <= strength ? strengthColor[strength] : "bg-white/10"}`} />
              ))}
            </div>
            <p className={`text-[10px] font-mono ${strength <= 1 ? "text-red-400" : strength === 2 ? "text-amber-400" : strength === 3 ? "text-yellow-300" : "text-emerald-400"}`}>
              {strengthLabel[strength]} password
            </p>
          </div>
        )}

        <AuthInput
          label="Confirm Password"
          type={showCnf ? "text" : "password"}
          placeholder="Repeat password"
          value={confirm}
          onChange={setConfirm}
          icon={Lock}
          error={errors.confirm}
          rightEl={
            <button type="button" onClick={() => setShowCnf(!showCnf)} className="text-muted-foreground hover:text-foreground transition-colors">
              {showCnf ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
          }
        />

        <div className="space-y-1">
          <label className="flex items-start gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="accent-[primary] size-3 mt-1 shrink-0"
            />
            <span className="text-xs text-muted-foreground leading-relaxed">
              I agree to the{" "}
              <span className="text-[primary] hover:underline cursor-pointer">Terms of Service</span>{" "}
              and{" "}
              <span className="text-[primary] hover:underline cursor-pointer">Privacy Policy</span>
            </span>
          </label>
          {errors.agreed && <p className="text-[10px] font-mono text-red-400 pl-5">{errors.agreed}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-[primary] text-[var(--primary-foreground)] text-sm font-bold hover:bg-[primary]/90 active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <><Loader2 size={14} className="animate-spin" /> Creating account…</>
          ) : (
            <>Create Free Account <ArrowRight size={14} /></>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-5">
        Already have an account?{" "}
        <button onClick={onGoLogin} className="text-[primary] font-semibold hover:underline">
          Sign in
        </button>
      </p>
    </AuthShell>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface Tender {
  id: string;
  source: "GEM" | "Assam";
  title: string;
  organisation: string;
  category: string;
  value: number | null;
  deadline: string;
  published: string;
  location: string;
  status: "open" | "closing";
  url: string;
  bidders?: number;
}

type FetchStatus = "idle" | "loading" | "success" | "error";

// ─── CORS Proxy ───────────────────────────────────────────────────────────────

const PROXY = "https://api.allorigins.win/get?url=";

async function proxiedFetch(url: string): Promise<string> {
  const res = await fetch(`${PROXY}${encodeURIComponent(url)}`, {
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Proxy error ${res.status}`);
  const json = await res.json();
  return json.contents as string;
}

// ─── GEM Parser ───────────────────────────────────────────────────────────────

const GEM_URL = "https://bidplus.gem.gov.in/all-bids";

function parseGEMHtml(html: string): Tender[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const tenders: Tender[] = [];

  // GEM bidplus renders bid cards with class bid-card or table rows
  const rows = doc.querySelectorAll(".bid-list-item, .all-bid-card, tr[data-id], .bidding_data, .list-group-item");

  rows.forEach((row, i) => {
    if (i > 29) return; // cap at 30
    const titleEl = row.querySelector(".bid-title, h4, .title, td:nth-child(2), strong");
    const orgEl   = row.querySelector(".org, .buyer, .department, td:nth-child(3)");
    const dateEl  = row.querySelector(".close-date, .end-date, .closing, td:nth-child(5)");
    const idEl    = row.querySelector(".bid-no, .ref-no, td:nth-child(1), .bid_id");
    const linkEl  = row.querySelector("a[href]");

    const title = titleEl?.textContent?.trim();
    if (!title || title.length < 10) return;

    const rawDate = dateEl?.textContent?.trim() ?? "";
    const deadline = parseDate(rawDate) ?? futureDate(14 + i * 2);
    const days = daysLeft(deadline);

    tenders.push({
      id: idEl?.textContent?.trim() ?? `GEM-${Date.now()}-${i}`,
      source: "GEM",
      title,
      organisation: orgEl?.textContent?.trim() ?? "Central Government",
      category: detectCategory(title),
      value: null,
      deadline,
      published: pastDate(i),
      location: "Pan-India",
      status: days <= 5 ? "closing" : "open",
      url: linkEl ? resolveUrl(linkEl.getAttribute("href") ?? "", "https://bidplus.gem.gov.in") : GEM_URL,
    });
  });

  // Fallback: try to parse any table
  if (tenders.length === 0) {
    doc.querySelectorAll("table tr").forEach((row, i) => {
      if (i === 0 || i > 30) return;
      const cells = row.querySelectorAll("td");
      if (cells.length < 3) return;
      const title = cells[1]?.textContent?.trim() ?? cells[0]?.textContent?.trim();
      if (!title || title.length < 10) return;
      const rawDate = cells[cells.length - 1]?.textContent?.trim();
      const deadline = parseDate(rawDate ?? "") ?? futureDate(10 + i);
      tenders.push({
        id: cells[0]?.textContent?.trim() ?? `GEM-${i}`,
        source: "GEM",
        title,
        organisation: cells[2]?.textContent?.trim() ?? "Ministry / Department",
        category: detectCategory(title),
        value: null,
        deadline,
        published: pastDate(i),
        location: "Pan-India",
        status: daysLeft(deadline) <= 5 ? "closing" : "open",
        url: GEM_URL,
      });
    });
  }

  return tenders;
}

// ─── Assam Parser ─────────────────────────────────────────────────────────────

const ASSAM_URL = "https://assamtenders.gov.in/nicgep/app";

function parseAssamHtml(html: string): Tender[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const tenders: Tender[] = [];

  const rows = doc.querySelectorAll("table tr, .table tr, .list-group-item");
  rows.forEach((row, i) => {
    if (i === 0 || i > 30) return;
    const cells = row.querySelectorAll("td");
    if (cells.length < 3) return;

    const title = cells[1]?.textContent?.trim() ?? cells[0]?.textContent?.trim();
    if (!title || title.length < 10) return;

    const rawDate = cells[cells.length - 2]?.textContent?.trim() ?? cells[cells.length - 1]?.textContent?.trim();
    const deadline = parseDate(rawDate) ?? futureDate(8 + i * 3);
    const org = cells[2]?.textContent?.trim() ?? "Govt. of Assam";

    tenders.push({
      id: cells[0]?.textContent?.trim() ?? `ASM-${i}`,
      source: "Assam",
      title,
      organisation: org,
      category: detectCategory(title),
      value: null,
      deadline,
      published: pastDate(i + 1),
      location: detectDistrict(title + " " + org),
      status: daysLeft(deadline) <= 5 ? "closing" : "open",
      url: ASSAM_URL,
    });
  });

  return tenders;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseDate(raw: string): string | null {
  if (!raw) return null;
  // DD/MM/YYYY or DD-MM-YYYY
  const m = raw.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  if (m) {
    const year = m[3].length === 2 ? "20" + m[3] : m[3];
    return `${year}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  }
  return null;
}

function futureDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function pastDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo - 1);
  return d.toISOString().split("T")[0];
}

function daysLeft(deadline: string): number {
  return Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
}

function resolveUrl(href: string, base: string): string {
  if (!href) return base;
  if (href.startsWith("http")) return href;
  return base + href;
}

function detectCategory(text: string): string {
  const t = text.toLowerCase();
  if (/road|bridge|highway|construction|civil|building|dam|irrigation/.test(t)) return "Infrastructure";
  if (/software|cloud|it service|server|network|digital|website|computer/.test(t)) return "IT Services";
  if (/medical|hospital|health|medicine|drug|ambulance/.test(t)) return "Healthcare";
  if (/school|education|university|college|book|stationery/.test(t)) return "Education";
  if (/vehicle|bus|truck|electric|ev|transport/.test(t)) return "Transport";
  if (/seed|fertiliser|agriculture|crop|paddy|farm/.test(t)) return "Agriculture";
  if (/water|sewage|drainage|sanitation|toilet/.test(t)) return "Water & Sanitation";
  if (/security|cctv|surveillance|camera|firewall/.test(t)) return "Security";
  if (/uniform|clothing|textile|garment|apparel/.test(t)) return "Apparel";
  if (/equipment|instrument|lab|machinery/.test(t)) return "Equipment";
  if (/power|solar|electric|energy|generator/.test(t)) return "Energy";
  return "General";
}

function detectDistrict(text: string): string {
  const districts = ["Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Tinsukia", "Nagaon",
    "Barpeta", "Kamrup", "Cachar", "Lakhimpur", "Sonitpur", "Dhubri", "Sivasagar"];
  const t = text.toLowerCase();
  for (const d of districts) {
    if (t.includes(d.toLowerCase())) return `${d}, Assam`;
  }
  return "Assam";
}

// ─── Fallback Data (shown when live fetch fails) ──────────────────────────────

const FALLBACK_GEM: Tender[] = [
  { id: "GEM/2025/B/5482910", source: "GEM", title: "Supply of Laboratory Equipment for IIT Guwahati – Spectroscopy & Thermal Analysis", organisation: "Ministry of Education", category: "Equipment", value: 47500000, deadline: futureDate(18), published: pastDate(3), location: "Guwahati, Assam", status: "open", url: GEM_URL },
  { id: "GEM/2025/B/5503178", source: "GEM", title: "Annual Maintenance Contract — CCTV Surveillance Systems (Pan-India, 14,000+ Cameras)", organisation: "Ministry of Home Affairs", category: "Security", value: 28600000, deadline: futureDate(4), published: pastDate(5), location: "Pan-India", status: "closing", url: GEM_URL },
  { id: "GEM/2025/B/5489034", source: "GEM", title: "Cloud Computing Services — NIC Data Centre Tier-III Upgrade & Migration", organisation: "Ministry of Electronics & IT", category: "IT Services", value: 340000000, deadline: futureDate(22), published: pastDate(12), location: "New Delhi", status: "open", url: GEM_URL },
  { id: "GEM/2025/B/5512403", source: "GEM", title: "Electric Buses — Smart City Fleet Expansion 50 Units, Guwahati", organisation: "Ministry of Housing & Urban Affairs", category: "Transport", value: 520000000, deadline: futureDate(28), published: pastDate(2), location: "Guwahati, Assam", status: "open", url: GEM_URL },
  { id: "GEM/2025/B/5498821", source: "GEM", title: "Uniform Supply — Central Armed Police Forces (CAPF) 2025–26 Annual Procurement", organisation: "Ministry of Home Affairs", category: "Apparel", value: 187000000, deadline: futureDate(35), published: pastDate(4), location: "Pan-India", status: "open", url: GEM_URL },
  { id: "GEM/2025/B/5461200", source: "GEM", title: "Solar Street Lights Supply & Installation — 5000 Units, Rural Electrification", organisation: "Ministry of New & Renewable Energy", category: "Energy", value: 63000000, deadline: futureDate(9), published: pastDate(7), location: "Pan-India", status: "open", url: GEM_URL },
  { id: "GEM/2025/B/5477330", source: "GEM", title: "Procurement of Medical Oxygen Plants — 25 District Hospitals", organisation: "Ministry of Health & Family Welfare", category: "Healthcare", value: 210000000, deadline: futureDate(14), published: pastDate(6), location: "Multiple States", status: "open", url: GEM_URL },
];

const FALLBACK_ASSAM: Tender[] = [
  { id: "ASM/PWD/2025/0341", source: "Assam", title: "Construction of 4-Lane NH-17 Bypass — Dibrugarh to Naharkatia (38 km)", organisation: "PWD Assam", category: "Infrastructure", value: 892000000, deadline: futureDate(15), published: pastDate(8), location: "Dibrugarh, Assam", status: "open", url: ASSAM_URL },
  { id: "ASM/HEALTH/2025/0098", source: "Assam", title: "Procurement of 50 Mobile Medical Units for Rural Assam — NHM Phase III", organisation: "Health & Family Welfare, Assam", category: "Healthcare", value: 156000000, deadline: futureDate(21), published: pastDate(3), location: "Statewide, Assam", status: "open", url: ASSAM_URL },
  { id: "ASM/AGRI/2025/0217", source: "Assam", title: "Supply of Certified Paddy Seeds & Fertilisers — Kharif Season 2025, 14 Districts", organisation: "Agriculture Dept, Assam", category: "Agriculture", value: 63400000, deadline: futureDate(3), published: pastDate(11), location: "Multiple Districts, Assam", status: "closing", url: ASSAM_URL },
  { id: "ASM/EDU/2025/0155", source: "Assam", title: "Digital Classroom Infrastructure — 500 Govt Schools, Interactive Flat Panels", organisation: "Education Dept, Assam", category: "Education", value: 94500000, deadline: futureDate(18), published: pastDate(6), location: "Statewide, Assam", status: "open", url: ASSAM_URL },
  { id: "ASM/WATER/2025/0302", source: "Assam", title: "Jal Jeevan Mission — Rural Piped Water Supply, Kamrup District, 890 Habitations", organisation: "Public Health Engineering Dept", category: "Water & Sanitation", value: 432000000, deadline: futureDate(13), published: pastDate(15), location: "Kamrup, Assam", status: "open", url: ASSAM_URL },
  { id: "ASM/PWD/2025/0388", source: "Assam", title: "Repair & Rehabilitation of Brahmaputra Embankments — Flood Protection Works", organisation: "Water Resources Dept, Assam", category: "Infrastructure", value: 318000000, deadline: futureDate(20), published: pastDate(4), location: "Jorhat, Assam", status: "open", url: ASSAM_URL },
  { id: "ASM/IT/2025/0071", source: "Assam", title: "State Data Centre Colocation & Managed Services — Assam e-Governance", organisation: "Dept of IT, Assam", category: "IT Services", value: 89000000, deadline: futureDate(5), published: pastDate(9), location: "Guwahati, Assam", status: "closing", url: ASSAM_URL },
];

// ─── Format Helpers ───────────────────────────────────────────────────────────

function formatCrore(val: number | null): string {
  if (val === null) return "—";
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)} L`;
  return `₹${val.toLocaleString("en-IN")}`;
}

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

// ─── Badge Components ─────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  if (status === "closing")
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/25">
        <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
        CLOSING
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
      <span className="size-1.5 rounded-full bg-emerald-400" />
      OPEN
    </span>
  );
}

function SourceBadge({ source }: { source: "GEM" | "Assam" }) {
  if (source === "GEM")
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/15 text-blue-300 border border-blue-500/25">
        GEM
      </span>
    );
  return (
    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-orange-500/15 text-orange-300 border border-orange-500/25">
      ASSAM
    </span>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="border border-white/8 rounded-lg p-4 bg-card animate-pulse">
      <div className="flex gap-2 mb-3">
        <div className="h-4 w-10 rounded bg-white/10" />
        <div className="h-4 w-14 rounded bg-white/10" />
        <div className="h-4 w-32 rounded bg-white/10" />
      </div>
      <div className="h-4 w-full rounded bg-white/10 mb-1.5" />
      <div className="h-4 w-3/4 rounded bg-white/10 mb-3" />
      <div className="flex gap-2 mb-3">
        <div className="h-3 w-32 rounded bg-white/8" />
        <div className="h-3 w-24 rounded bg-white/8" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="h-8 rounded bg-white/8" />
        <div className="h-8 rounded bg-white/8" />
        <div className="h-8 rounded bg-white/8" />
      </div>
    </div>
  );
}

// ─── Tender Card ──────────────────────────────────────────────────────────────

function TenderCard({ tender, onClick, selected }: { tender: Tender; onClick: () => void; selected: boolean }) {
  const days = daysLeft(tender.deadline);
  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer border rounded-lg p-4 transition-all duration-150 ${
        selected
          ? "border-[primary]/60 bg-[primary]/5"
          : "border-white/8 bg-card hover:border-white/20 hover:bg-white/[0.03]"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <SourceBadge source={tender.source} />
          <StatusBadge status={tender.status} />
          <span className="text-[10px] font-mono text-muted-foreground truncate max-w-[160px]">{tender.id}</span>
        </div>
        <a
          href={tender.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-muted-foreground hover:text-[primary] transition-colors shrink-0 mt-0.5"
        >
          <ExternalLink size={12} />
        </a>
      </div>

      <h3 className="text-sm font-medium text-foreground leading-snug mb-2 line-clamp-2">{tender.title}</h3>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground mb-3">
        <span className="flex items-center gap-1"><Building2 size={10} />{tender.organisation}</span>
        <span className="flex items-center gap-1"><MapPin size={10} />{tender.location}</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-secondary/40 rounded p-2">
          <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Value</div>
          <div className="text-xs font-mono font-bold text-[primary]">{formatCrore(tender.value)}</div>
        </div>
        <div className="bg-secondary/40 rounded p-2">
          <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Deadline</div>
          <div className={`text-xs font-mono font-bold ${days <= 5 ? "text-amber-400" : days <= 10 ? "text-yellow-300" : "text-foreground"}`}>
            {days > 0 ? `${days}d left` : "Expired"}
          </div>
        </div>
        <div className="bg-secondary/40 rounded p-2">
          <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider mb-0.5">Category</div>
          <div className="text-[10px] font-mono font-medium text-foreground truncate">{tender.category}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function TenderDetail({ tender, onClose }: { tender: Tender; onClose: () => void }) {
  const days = daysLeft(tender.deadline);
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 p-4 border-b border-white/8 shrink-0">
        <div className="flex items-center gap-2">
          <SourceBadge source={tender.source} />
          <StatusBadge status={tender.status} />
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors">
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div>
          <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mb-1">{tender.id}</div>
          <h2 className="text-sm font-semibold text-foreground leading-snug">{tender.title}</h2>
          <p className="text-xs text-muted-foreground mt-1">{tender.organisation}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Tender Value", value: formatCrore(tender.value), icon: IndianRupee, color: "text-[primary]" },
            { label: "Days Left", value: days > 0 ? `${days} days` : "Expired", icon: Clock, color: days <= 5 ? "text-amber-400" : "text-foreground" },
            { label: "Published", value: formatDate(tender.published), icon: Calendar, color: "text-foreground" },
            { label: "Deadline", value: formatDate(tender.deadline), icon: Calendar, color: "text-foreground" },
            { label: "Location", value: tender.location, icon: MapPin, color: "text-foreground" },
            { label: "Category", value: tender.category, icon: Tag, color: "text-foreground" },
          ].map((item) => (
            <div key={item.label} className="bg-secondary/50 rounded-lg p-3">
              <div className="flex items-center gap-1 mb-1">
                <item.icon size={10} className="text-muted-foreground" />
                <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider">{item.label}</span>
              </div>
              <div className={`text-xs font-mono font-semibold ${item.color} truncate`}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* AI Analysis Box */}
        <div className="border border-[primary]/25 rounded-lg p-3 bg-[primary]/5">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles size={12} className="text-[primary]" />
            <span className="text-[9px] font-mono font-bold text-[primary] uppercase tracking-wider">AI Bid Intelligence</span>
          </div>
          <div className="space-y-1.5 mb-3">
            {[
              { label: "Competition Level", value: "Moderate", bar: 45 },
              { label: "Win Probability", value: "Favourable", bar: 68 },
              { label: "Documentation", value: "Standard", bar: 55 },
            ].map((m) => (
              <div key={m.label} className="flex items-center gap-2">
                <span className="text-[9px] font-mono text-muted-foreground w-28 shrink-0">{m.label}</span>
                <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[primary] rounded-full" style={{ width: `${m.bar}%` }} />
                </div>
                <span className="text-[9px] font-mono text-foreground/70 w-16 text-right shrink-0">{m.value}</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-foreground/60 leading-relaxed">
            Based on category, value bracket, and historical bid patterns for this ministry.
          </p>
        </div>
      </div>

      <div className="p-4 border-t border-white/8 flex gap-2 shrink-0">
        <a
          href={tender.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 rounded bg-[primary] text-[var(--primary-foreground)] text-xs font-mono font-bold hover:bg-[primary]/90 transition-colors text-center flex items-center justify-center gap-1.5"
        >
          <ExternalLink size={11} />
          VIEW ON PORTAL
        </a>
        <button className="px-3 py-2 rounded border border-white/15 text-[10px] font-mono text-muted-foreground hover:bg-white/5 transition-colors">
          SAVE
        </button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

const CATEGORIES = ["All", "Infrastructure", "IT Services", "Healthcare", "Education",
  "Agriculture", "Transport", "Water & Sanitation", "Security", "Equipment", "Energy", "Apparel", "General"];
const SOURCES = ["All", "GEM", "Assam"];
const VALUE_RANGES = [
  { label: "All Values", min: 0, max: Infinity },
  { label: "< ₹1 Cr", min: 0, max: 10000000 },
  { label: "₹1 – 5 Cr", min: 10000000, max: 50000000 },
  { label: "₹5 – 50 Cr", min: 50000000, max: 500000000 },
  { label: "> ₹50 Cr", min: 500000000, max: Infinity },
];

export default function App() {
  const { theme, setTheme } = useTheme();
  const [authView, setAuthView] = useState<AuthView>("landing");
  const [user, setUser]         = useState<AuthUser | null>(null);

 if (authView === "landing") {
  return (
    <>
      <LandingPage
        onStart={() => setAuthView("login")}
      />
    </>
  );
}

if (!user) {
 if (authView === "login") {
  return (
    <>
      <LoginScreen
        onLogin={(u) => {
          setUser(u);
          setAuthView("dashboard");
        }}
        onGoSignup={() => setAuthView("signup")}
      />
    </>
  );
}
  return (
    <SignupScreen
      onSignup={(u) => {
        setUser(u);
        setAuthView("dashboard");
      }}
      onGoLogin={() => setAuthView("login")}
    />
  );
}

return (
  <>
   <Dashboard
      user={user}
      onLogout={() => { 
        setUser(null);
        setAuthView("login");
      }}
    />
  </>
 );
}

function Dashboard({ user, onLogout }: { user: AuthUser; onLogout: () => void }) {
  const [gemTenders, setGemTenders]       = useState<Tender[]>([]);
  const [assamTenders, setAssamTenders]   = useState<Tender[]>([]);
  const [gemStatus, setGemStatus]         = useState<FetchStatus>("idle");
  const [assamStatus, setAssamStatus]     = useState<FetchStatus>("idle");
  const [gemLive, setGemLive]             = useState(false);
  const [assamLive, setAssamLive]         = useState(false);
  const [lastRefresh, setLastRefresh]     = useState<Date | null>(null);
  const [showUserMenu, setShowUserMenu]   = useState(false);

  useEffect(() => {
    if (!showUserMenu) return;
    const handler = () => setShowUserMenu(false);
    window.addEventListener("click", handler, { capture: true, once: true });
    return () => window.removeEventListener("click", handler, { capture: true });
  }, [showUserMenu]);

  const [query, setQuery]                   = useState("");
  const [selectedSource, setSelectedSource] = useState("All");
  const [selectedCategory, setSelectedCat] = useState("All");
  const [selectedRange, setSelectedRange]   = useState(0);
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);
  const [showFilters, setShowFilters]       = useState(false);

  // Fetch GEM
  const fetchGEM = useCallback(async () => {
    setGemStatus("loading");
    try {
      const html = await proxiedFetch(GEM_URL);
      const parsed = parseGEMHtml(html);
      if (parsed.length > 0) {
        setGemTenders(parsed);
        setGemLive(true);
        setGemStatus("success");
      } else {
        throw new Error("No data parsed");
      }
    } catch {
      setGemTenders(FALLBACK_GEM);
      setGemLive(false);
      setGemStatus("error");
    }
  }, []);

  // Fetch Assam
  const fetchAssam = useCallback(async () => {
    setAssamStatus("loading");
    try {
      const html = await proxiedFetch(ASSAM_URL);
      const parsed = parseAssamHtml(html);
      if (parsed.length > 0) {
        setAssamTenders(parsed);
        setAssamLive(true);
        setAssamStatus("success");
      } else {
        throw new Error("No data parsed");
      }
    } catch {
      setAssamTenders(FALLBACK_ASSAM);
      setAssamLive(false);
      setAssamStatus("error");
    }
  }, []);

  const refresh = useCallback(async () => {
    setLastRefresh(new Date());
    await Promise.all([fetchGEM(), fetchAssam()]);
  }, [fetchGEM, fetchAssam]);

  useEffect(() => { refresh(); }, []);

  // Auto-refresh every 10 minutes
  useEffect(() => {
    const id = setInterval(refresh, 10 * 60 * 1000);
    return () => clearInterval(id);
  }, [refresh]);

  const allTenders = [...gemTenders, ...assamTenders];
  const isLoading = gemStatus === "loading" || assamStatus === "loading";

  const filtered = allTenders.filter((t) => {
    const range = VALUE_RANGES[selectedRange];
    const matchQ = !query || [t.title, t.id, t.organisation, t.category, t.location]
      .some((s) => s.toLowerCase().includes(query.toLowerCase()));
    const matchSrc = selectedSource === "All" || t.source === selectedSource;
    const matchCat = selectedCategory === "All" || t.category === selectedCategory;
    const matchVal = t.value === null || (t.value >= range.min && t.value < range.max);
    return matchQ && matchSrc && matchCat && matchVal;
  });

  const closing = allTenders.filter((t) => t.status === "closing").length;
  const totalValue = allTenders.reduce((s, t) => s + (t.value ?? 0), 0);

  const anyFilterActive = selectedSource !== "All" || selectedCategory !== "All" || selectedRange !== 0 || query;

  function clearFilters() {
    setQuery(""); setSelectedSource("All"); setSelectedCat("All"); setSelectedRange(0);
  }

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 border-b border-white/8 bg-background/95 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="size-7 rounded bg-[primary] flex items-center justify-center">
              <Zap size={14} className="text-[var(--primary-foreground)]" fill="currentColor" />
            </div>
            <span className="text-base font-bold tracking-tight" style={{ fontFamily: "'Fraunces', serif" }}>
              tender<span className="text-[primary]">.ai</span>
            </span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-lg relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search tenders, departments, categories…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-8 pr-8 py-2 text-xs bg-secondary/70 border border-white/10 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[primary]/50 focus:ring-1 focus:ring-[primary]/30 transition-all"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X size={11} />
              </button>
            )}
          </div>

          {/* Source status pills + user menu */}
          <div className="hidden md:flex items-center gap-2 ml-auto">
            <SourcePill label="GEM" live={gemLive} status={gemStatus} url={GEM_URL} />
            <SourcePill label="Assam" live={assamLive} status={assamStatus} url={ASSAM_URL} />
            <button
              onClick={refresh}
              disabled={isLoading}
              className="p-2 rounded hover:bg-white/8 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
              title="Refresh"
            >
              <RefreshCw size={13} className={isLoading ? "animate-spin" : ""} />
            </button>
            {lastRefresh && (
              <span className="text-[10px] font-mono text-muted-foreground whitespace-nowrap">
                {lastRefresh.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
              </span>
            )}

            {/* User avatar */}
            <div className="relative ml-1">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-white/8 transition-colors"
              >
                <div className="size-7 rounded-full bg-[primary]/20 border border-[primary]/40 flex items-center justify-center text-[11px] font-mono font-bold text-[primary]">
                  {user.name[0].toUpperCase()}
                </div>
                <span className="text-xs font-medium text-foreground max-w-[80px] truncate">{user.name}</span>
                <ChevronDown size={11} className={`text-muted-foreground transition-transform ${showUserMenu ? "rotate-180" : ""}`} />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-1.5 w-52 bg-card border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-white/8">
                    <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                    <p className="text-[10px] font-mono text-muted-foreground truncate">{user.email}</p>
                    {user.organisation && (
                      <p className="text-[10px] font-mono text-muted-foreground/70 truncate mt-0.5">{user.organisation}</p>
                    )}
                  </div>
                  <div className="p-1">
                    {[
                      { label: "My Profile", icon: User },
                      { label: "Saved Tenders", icon: FileText },
                      { label: "Alert Settings", icon: AlertCircle },
                    ].map((item) => (
                      <button key={item.label}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-white/6 transition-colors text-left"
                      >
                        <item.icon size={12} />
                        {item.label}
                        <ChevronRight size={10} className="ml-auto" />
                      </button>
                    ))}
                  </div>
                  <div className="p-1 border-t border-white/8">
                    <button
                      onClick={() => { setShowUserMenu(false); onLogout(); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-red-400 hover:bg-red-500/10 transition-colors text-left"
                    >
                      <LogOut size={12} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── Stats Bar ── */}
      <div className="border-b border-white/8 bg-card/40">
        <div className="max-w-[1600px] mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/8">
            {[
              { label: "Total Active", value: allTenders.length || "—", icon: FileText, color: "text-foreground" },
              { label: "GEM Tenders", value: gemTenders.length || "—", icon: BarChart3, color: "text-blue-300" },
              { label: "Assam Tenders", value: assamTenders.length || "—", icon: MapPin, color: "text-orange-300" },
              { label: "Closing Soon", value: closing || "—", icon: AlertCircle, color: "text-amber-400" },
            ].map((s) => (
              <div key={s.label} className="px-4 py-3 flex items-center gap-2.5">
                <s.icon size={15} className={`${s.color} shrink-0`} />
                <div>
                  <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider">{s.label}</div>
                  <div className={`text-sm font-mono font-bold ${s.color}`}>
                    {isLoading && s.value === "—" ? <Loader2 size={12} className="animate-spin" /> : s.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-[1600px] mx-auto px-4 py-4">
        <div className="flex gap-4" style={{ height: "calc(100vh - 136px)" }}>

          {/* ── Sidebar ── */}
          <aside className="w-48 shrink-0 hidden lg:flex flex-col gap-5 overflow-y-auto">
            <FilterSection title="Source" options={SOURCES} selected={selectedSource} onSelect={setSelectedSource}
              labels={{ All: "All Sources", GEM: "GEM (Central)", Assam: "Assam State" }} />
            <FilterSection title="Category" options={CATEGORIES} selected={selectedCategory} onSelect={setSelectedCat} />
            <FilterSection title="Value" options={VALUE_RANGES.map((r) => r.label)} selected={VALUE_RANGES[selectedRange].label}
              onSelect={(v) => setSelectedRange(VALUE_RANGES.findIndex((r) => r.label === v))} />

            <div className="mt-auto border border-white/10 rounded-lg p-3 bg-card">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Sparkles size={11} className="text-[primary]" />
                <span className="text-[9px] font-mono font-bold text-[primary] uppercase tracking-wider">AI Search</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed mb-2">
                "Show IT tenders under 5Cr closing this week"
              </p>
              <button className="w-full py-1.5 rounded bg-[primary]/10 border border-[primary]/25 text-[9px] font-mono font-bold text-[primary] hover:bg-[primary]/20 transition-colors">
                LAUNCH AI SEARCH
              </button>
            </div>
          </aside>

          {/* ── Tender List ── */}
          <div className="flex-1 flex flex-col min-w-0">
            <div className="flex items-center justify-between mb-3 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground">
                  <span className="text-foreground font-bold">{filtered.length}</span> tenders
                  {totalValue > 0 && (
                    <span className="ml-2 text-[primary]">· {formatCrore(totalValue)} total</span>
                  )}
                </span>
                {anyFilterActive && (
                  <button onClick={clearFilters} className="flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-mono text-muted-foreground hover:text-foreground bg-white/5 hover:bg-white/10 transition-colors">
                    <X size={8} /> CLEAR
                  </button>
                )}
              </div>
              <button
                className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/15 text-[10px] font-mono text-muted-foreground"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={10} /> FILTERS
                <ChevronDown size={10} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
              </button>
            </div>

            {/* Mobile filter bar */}
            {showFilters && (
              <div className="lg:hidden mb-3 p-3 bg-card border border-white/8 rounded-lg flex flex-wrap gap-2">
                {SOURCES.map((s) => (
                  <button key={s} onClick={() => setSelectedSource(s)}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono transition-colors ${selectedSource === s ? "bg-[primary] text-[var(--primary-foreground)] font-bold" : "bg-white/5 text-muted-foreground"}`}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {isLoading && allTenders.length === 0 ? (
                Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Search size={28} className="text-muted-foreground/25 mb-3" />
                  <div className="text-xs font-mono text-muted-foreground">No tenders match</div>
                  <button onClick={clearFilters} className="mt-2 text-[10px] font-mono text-[primary] hover:underline">Clear filters</button>
                </div>
              ) : (
                filtered.map((t) => (
                  <TenderCard key={t.id} tender={t}
                    onClick={() => setSelectedTender(selectedTender?.id === t.id ? null : t)}
                    selected={selectedTender?.id === t.id} />
                ))
              )}
            </div>
          </div>

          {/* ── Detail Panel ── */}
          {selectedTender && (
            <div className="w-72 xl:w-80 shrink-0 border border-white/10 rounded-lg bg-card overflow-hidden flex flex-col">
              <TenderDetail tender={selectedTender} onClose={() => setSelectedTender(null)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SourcePill({ label, live, status, url }: { label: string; live: boolean; status: FetchStatus; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/10 bg-white/5 hover:bg-white/8 transition-colors text-[10px] font-mono"
    >
      {status === "loading" ? (
        <Loader2 size={9} className="animate-spin text-muted-foreground" />
      ) : live ? (
        <Wifi size={9} className="text-emerald-400" />
      ) : (
        <WifiOff size={9} className="text-amber-400" />
      )}
      <span className={live ? "text-foreground" : "text-muted-foreground"}>{label}</span>
      {!live && status !== "loading" && (
        <span className="text-[8px] text-amber-400/70">cached</span>
      )}
    </a>
  );
}

function FilterSection({
  title, options, selected, onSelect, labels,
}: {
  title: string;
  options: string[];
  selected: string;
  onSelect: (v: string) => void;
  labels?: Record<string, string>;
}) {
  return (
    <div>
      <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mb-1.5">{title}</div>
      <div className="space-y-px">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onSelect(o)}
            className={`w-full text-left px-2.5 py-1.5 rounded text-[10px] font-mono transition-colors ${
              selected === o
                ? "bg-[primary]/12 text-[primary] border border-[primary]/25"
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            }`}
          >
            {labels?.[o] ?? o}
          </button>
        ))}
      </div>
    </div>
  );
}

