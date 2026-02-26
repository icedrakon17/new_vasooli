"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabaseBrowser";
import { Skull, LogIn, ArrowRight, Loader2, Dog, Wallet, Target, MessageSquare } from "lucide-react";
import type { User } from '@supabase/supabase-js';

export default function VasooliApp() {
    const [user, setUser] = useState<User | null>(null);
    const [loadingContext, setLoadingContext] = useState(true);

    const [targetName, setTargetName] = useState("");
    const [targetPhone, setTargetPhone] = useState("");
    const [amount, setAmount] = useState("");
    const [reason, setReason] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

    const supabase = createClient();

    useEffect(() => {
        async function getUser() {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user || null);
            setLoadingContext(false);
        }
        getUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user || null);
        });

        return () => subscription.unsubscribe();
    }, [supabase.auth]);

    const handleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/vasooli`,
            },
        });
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsSubmitting(true);
        setStatusMsg({ type: "", text: "" });

        try {
            // 1. Insert into Supabase
            const { error: insertError } = await supabase
                .from("vasooli_bounties")
                .insert({
                    creditor_id: user.id,
                    target_name: targetName,
                    target_phone: targetPhone,
                    amount: Number(amount),
                    reason: reason,
                })
                .select()
                .single();

            if (insertError) throw new Error("Failed to save bounty to database.");

            // 2. Fetch user's UPI ID (assuming it exists in a 'users' table, or we can prompt for it)
            const { data: userData } = await supabase
                .from("users")
                .select("upi_id")
                .eq("id", user.id)
                .single();

            // If user doesn't have UPI ID, we pass a fallback
            const upiId = userData?.upi_id || "not_set@ybl";

            // 3. Trigger Bot API
            const res = await fetch("/api/vasooli/trigger", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    targetPhone,
                    targetName,
                    amount: Number(amount),
                    reason,
                    upiId,
                }),
            });

            if (!res.ok) {
                throw new Error("Bot trigger failed. Check API bridge.");
            }

            setStatusMsg({ type: "success", text: "Target locked. Dogs unleashed. 🐕💨" });
            setTargetName("");
            setTargetPhone("");
            setAmount("");
            setReason("");
        } catch (err: unknown) {
            console.error(err);
            setStatusMsg({ type: "error", text: err instanceof Error ? err.message : "Something went wrong." });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loadingContext) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-[#22c55e]">
                <Loader2 className="w-12 h-12 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-[family-name:var(--font-geist-sans)] selection:bg-[#22c55e] selection:text-black p-6 md:p-12 relative overflow-hidden">
            {/* Background decorations */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#22c55e] rounded-full mix-blend-screen filter blur-[200px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600 rounded-full mix-blend-screen filter blur-[200px]" />
            </div>

            <div className="max-w-3xl mx-auto relative z-10">
                {/* Header */}
                <header className="flex justify-between items-center mb-16 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-3">
                        <span className="text-4xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">🕶️</span>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-white group-hover:text-[#22c55e] transition-colors">Vasooli<span className="text-[#22c55e]">.ai</span></h1>
                            <p className="text-xs text-white/50 font-[family-name:var(--font-geist-mono)]">Meme-Powered Debt Collection</p>
                        </div>
                    </div>
                    {user && (
                        <button
                            onClick={handleLogout}
                            className="text-sm px-4 py-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors font-medium"
                        >
                            Sign Out
                        </button>
                    )}
                </header>

                {!user ? (
                    // UNAUTHENTICATED STATE
                    <div className="flex flex-col items-center text-center py-20">
                        <div className="mb-8 relative">
                            <div className="absolute inset-0 bg-[#22c55e] blur-3xl opacity-20 animate-pulse rounded-full" />
                            <Skull className="w-32 h-32 text-[#22c55e] relative z-10 drop-shadow-[0_0_15px_rgba(34,197,94,0.4)]" />
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase leading-none">
                            Send the dogs. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#22c55e]">Collect your debts.</span>
                        </h2>

                        <p className="text-xl text-white/60 mb-12 max-w-xl font-[family-name:var(--font-geist-mono)]">
                            Tired of begging your friends to pay you back for that Friday night pizza? Let Vasooli Bhai handle it. Chaotic good automated WhatsApp reminders.
                        </p>

                        <button
                            onClick={handleLogin}
                            className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 text-lg font-bold text-black bg-[#22c55e] rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:shadow-[0_0_60px_rgba(34,197,94,0.5)]"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                            <LogIn className="w-6 h-6 relative z-10" />
                            <span className="relative z-10">Login with Google</span>
                            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                ) : (
                    // AUTHENTICATED STATE
                    <div className="bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-xl shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#22c55e] to-transparent opacity-50" />

                        <div className="mb-10 text-center">
                            <h2 className="text-3xl font-black mb-2 uppercase tracking-wide">Launch a Bounty</h2>
                            <p className="text-white/50 text-sm font-[family-name:var(--font-geist-mono)]">
                                Fill the details. We&apos;ll do the dirty work.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                                        <Target className="w-4 h-4 text-[#22c55e]" /> Target&apos;s Name
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={targetName}
                                        onChange={(e) => setTargetName(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 focus:border-transparent transition-all"
                                        placeholder="e.g. Ramesh"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4 text-[#22c55e]" /> Target&apos;s WhatsApp
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        pattern="[0-9]{10}"
                                        value={targetPhone}
                                        onChange={(e) => setTargetPhone(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 focus:border-transparent transition-all"
                                        placeholder="10 digit number"
                                    />
                                    <p className="text-xs text-white/40">Don&apos;t include country code.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                                        <Wallet className="w-4 h-4 text-[#22c55e]" /> Amount (₹)
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 focus:border-transparent transition-all"
                                        placeholder="e.g. 500"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                                        <Dog className="w-4 h-4 text-[#22c55e]" /> Reason
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 focus:border-transparent transition-all"
                                        placeholder="e.g. Friday Pizza"
                                    />
                                </div>
                            </div>

                            {statusMsg.text && (
                                <div className={`p-4 rounded-xl text-sm font-medium ${statusMsg.type === 'success' ? 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                                    {statusMsg.text}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-black tracking-widest uppercase text-black bg-[#22c55e] rounded-xl overflow-hidden transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:hover:scale-100 mt-8"
                            >
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                                {isSubmitting ? (
                                    <Loader2 className="w-6 h-6 animate-spin relative z-10" />
                                ) : (
                                    <>
                                        <Skull className="w-6 h-6 relative z-10" />
                                        <span className="relative z-10">Unleash Vasooli Bhai</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
