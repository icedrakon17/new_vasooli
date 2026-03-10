"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabaseBrowser";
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

            setStatusMsg({ type: "success", text: "TARGET LOCKED. DOGS UNLEASHED. 🐕💨" });
            setTargetName("");
            setTargetPhone("");
            setAmount("");
            setReason("");
        } catch (err: unknown) {
            console.error(err);
            setStatusMsg({ type: "error", text: err instanceof Error ? err.message : "SYSTEM FAILURE." });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loadingContext) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-[#22c55e] font-mono font-black text-2xl uppercase tracking-tighter">
                LOADING_PROTOCOL...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-[#ededed] font-mono selection:bg-[#22c55e] selection:text-black p-6 md:p-12 relative overflow-x-hidden">
            {/* Background grid */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />

            <div className="max-w-4xl mx-auto relative z-10 pt-20">
                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 border-b-4 border-white pb-6 relative">
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                        <div className="w-12 h-12 bg-[#22c55e] border-4 border-white flex items-center justify-center transform -rotate-6 shadow-[4px_4px_0_0_#ffffff]">
                            <span className="text-black font-black text-2xl">V</span>
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase leading-none">
                                Vasooli<span className="text-[#22c55e]">.ai</span>
                            </h1>
                            <p className="text-xs text-[#22c55e] font-bold uppercase tracking-widest mt-1">
                                TARGET_ACQUISITION_TERMINAL
                            </p>
                        </div>
                    </div>
                    {user && (
                        <button
                            onClick={handleLogout}
                            className="text-sm font-black uppercase text-white hover:text-black hover:bg-white border-2 border-white px-4 py-2 transition-colors shadow-[4px_4px_0_0_#22c55e]"
                        >
                            SYS.LOGOUT
                        </button>
                    )}
                </header>

                {!user ? (
                    // UNAUTHENTICATED STATE
                    <div className="flex flex-col items-start border-4 border-white bg-black p-8 md:p-16 relative shadow-[16px_16px_0_0_#22c55e]">
                        <div className="bg-white text-black font-black uppercase text-sm px-4 py-2 border-2 border-black inline-block mb-8">
                            AUTHENTICATION_REQUIRED
                        </div>

                        <h2 className="text-6xl md:text-[100px] font-black tracking-tighter uppercase leading-[0.85] mb-6 text-white">
                            SEND IN THE<br /><span className="text-[#22c55e]">DOGS.</span>
                        </h2>

                        <p className="text-xl md:text-2xl text-white/80 max-w-xl font-bold mb-12 border-l-4 border-white pl-4">
                            Tired of begging your friends to pay you back? Let Vasooli Bhai handle it. Chaotic automated WhatsApp reminders that sound like you.
                        </p>

                        <button
                            onClick={handleLogin}
                            className="w-full md:w-auto bg-[#22c55e] text-black font-black uppercase text-xl md:text-3xl px-12 py-6 border-4 border-white hover:bg-white hover:text-[#22c55e] hover:border-[#22c55e] transition-all duration-0 shadow-[8px_8px_0_0_#ffffff] hover:shadow-[12px_12px_0_0_#22c55e] active:translate-x-1 active:translate-y-1 active:shadow-[4px_4px_0_0_#22c55e]"
                        >
                            LOGIN VIA GOOGLE -&gt;
                        </button>
                    </div>
                ) : (
                    // AUTHENTICATED STATE
                    <div className="border-4 border-white bg-black p-8 md:p-12 relative shadow-[16px_16px_0_0_#ef4444]">
                        <div className="absolute top-0 right-0 bg-[#ef4444] text-black font-black text-xs px-3 py-1 border-b-4 border-l-4 border-white hidden md:block">
                            LOCKED_ON_TARGET
                        </div>

                        <div className="mb-10 mt-4 md:mt-0">
                            <h2 className="text-4xl md:text-6xl font-black mb-2 uppercase tracking-tighter text-white">Initiate Bounty</h2>
                            <p className="text-[#22c55e] font-bold text-sm uppercase tracking-widest">
                                &gt; ENTER_TARGET_COORDINATES
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                <div className="space-y-4">
                                    <label className="text-sm font-black text-white uppercase tracking-widest block">
                                        &gt; TARGET_ID (NAME)
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={targetName}
                                        onChange={(e) => setTargetName(e.target.value)}
                                        className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b-4 border-white border-dashed rounded-none px-0 py-3 text-white placeholder-white/30 text-2xl font-bold focus:outline-none focus:ring-0 focus:border-[#22c55e] focus:border-solid transition-colors"
                                        placeholder="e.g. Ramesh"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-sm font-black text-white uppercase tracking-widest block">
                                        &gt; COMM_LINK (PHONE)
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        pattern="[0-9]{10}"
                                        value={targetPhone}
                                        onChange={(e) => setTargetPhone(e.target.value)}
                                        className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b-4 border-white border-dashed rounded-none px-0 py-3 text-white placeholder-white/30 text-2xl font-bold focus:outline-none focus:ring-0 focus:border-[#22c55e] focus:border-solid transition-colors"
                                        placeholder="10 digit number"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                <div className="space-y-4">
                                    <label className="text-sm font-black text-white uppercase tracking-widest block">
                                        &gt; AMOUNT_INR (₹)
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b-4 border-white border-dashed rounded-none px-0 py-3 text-white placeholder-white/30 text-2xl font-bold focus:outline-none focus:ring-0 focus:border-[#22c55e] focus:border-solid transition-colors"
                                        placeholder="e.g. 500"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-sm font-black text-white uppercase tracking-widest block">
                                        &gt; MISSION_REASON
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                        className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b-4 border-white border-dashed rounded-none px-0 py-3 text-white placeholder-white/30 text-2xl font-bold focus:outline-none focus:ring-0 focus:border-[#22c55e] focus:border-solid transition-colors"
                                        placeholder="e.g. Friday Pizza"
                                    />
                                </div>
                            </div>

                            {statusMsg.text && (
                                <div className={`p-4 border-4 font-bold uppercase ${statusMsg.type === 'success' ? 'bg-[#22c55e] text-black border-white' : 'bg-[#ef4444] text-white border-black'}`}>
                                    {statusMsg.text}
                                </div>
                            )}

                            <div className="pt-8">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-black text-[#22c55e] font-black uppercase text-2xl md:text-4xl py-6 border-4 border-[#22c55e] hover:bg-[#22c55e] hover:text-black transition-colors duration-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-[8px_8px_0_0_#ffffff] hover:shadow-[12px_12px_0_0_#ffffff] active:translate-x-1 active:translate-y-1 active:shadow-[4px_4px_0_0_#ffffff]"
                                >
                                    {isSubmitting ? "PROCESSING..." : "[ INIT_VASOOLI_PROTOCOL ]"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
