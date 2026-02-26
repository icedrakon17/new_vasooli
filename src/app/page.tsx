import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-[family-name:var(--font-geist-sans)] selection:bg-[#22c55e] selection:text-black">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#22c55e] rounded-full mix-blend-screen filter blur-[150px] opacity-10 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#22c55e] rounded-full mix-blend-screen filter blur-[150px] opacity-10 blur-3xl" />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-24 sm:px-12 md:px-24">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80 tracking-wide backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#22c55e]" />
            <span>Almmatix Hub</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/40 leading-tight">
            Building hyper-local <br className="hidden sm:block" />
            <span className="text-[#22c55e] drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]">campus infrastructure.</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto font-[family-name:var(--font-geist-mono)]">
            Connecting students, empowering micro-economies, and unleashing
            the next generation of digital tools for campuses everywhere.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
          {/* Card 1: DoItForMe */}
          <a
            href="https://doitforme.in"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col bg-white/[0.03] border border-white/10 rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:bg-white/[0.05] hover:border-[#22c55e]/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.1)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#22c55e]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="text-6xl filter drop-shadow-md group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all duration-300 transform group-hover:-rotate-6 group-hover:scale-110">🦥</div>
              <ArrowRight className="w-6 h-6 text-white/30 group-hover:text-[#22c55e] transition-colors group-hover:-rotate-45" />
            </div>

            <div className="mt-auto relative z-10">
              <h2 className="text-3xl font-bold text-white mb-2 tracking-tight group-hover:text-[#22c55e] transition-colors">DoItForMe</h2>
              <p className="text-white/60 font-[family-name:var(--font-geist-mono)] leading-relaxed">
                The ultimate campus marketplace. Buy, sell, and trade services with verified students in your ecosystem.
              </p>
            </div>
          </a>

          {/* Card 2: Vasooli.ai */}
          <Link
            href="/vasooli"
            className="group relative flex flex-col bg-white/[0.03] border border-white/10 rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:bg-white/[0.05] hover:border-[#22c55e]/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.1)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#22c55e]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="text-6xl filter drop-shadow-md group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6">🕶️</div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 text-xs font-bold text-[#0a0a0a] bg-[#22c55e] rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]">
                  NEW
                </span>
                <ArrowRight className="w-6 h-6 text-white/30 group-hover:text-[#22c55e] transition-colors group-hover:-rotate-45" />
              </div>
            </div>

            <div className="mt-auto relative z-10">
              <h2 className="text-3xl font-bold text-white mb-2 tracking-tight group-hover:text-[#22c55e] transition-colors">Vasooli.ai</h2>
              <p className="text-white/60 font-[family-name:var(--font-geist-mono)] leading-relaxed">
                Meme-powered debt collector. Send the dogs, collect your debts with chaotic good energy.
              </p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
