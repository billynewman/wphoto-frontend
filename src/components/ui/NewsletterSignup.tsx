"use client";

import { useState } from "react";

export function NewsletterSignup({ className = "" }: { className?: string }) {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        setStatus("success");
        setEmail("");

        setTimeout(() => setStatus("idle"), 3000);
    };

    return (
        <div className={`bg-[#24283b] border border-[#414868] rounded-lg p-8 ${className}`}>
            <h3 className="text-2xl font-bold text-[#c0caf5] mb-3">
                Stay Updated
            </h3>
            <p className="text-[#9aa5ce] mb-6">
                Get the latest photography tips, tutorials, and behind-the-scenes stories delivered to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-[#1a1b26] border border-[#414868] rounded-lg text-[#c0caf5] placeholder:text-[#565f89] focus:outline-none focus:border-[#7aa2f7] transition-colors"
                        disabled={status === "loading" || status === "success"}
                    />
                </div>

                <button
                    type="submit"
                    disabled={status === "loading" || status === "success"}
                    className="w-full px-6 py-3 bg-[#7aa2f7] text-white font-medium rounded-lg hover:bg-[#89b4f8] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {status === "loading" ? "Subscribing..." : status === "success" ? "✓ Subscribed!" : "Subscribe"}
                </button>
            </form>

            {status === "success" && (
                <p className="mt-4 text-[#9ece6a] text-sm">
                    Thanks! Check your inbox for a confirmation email.
                </p>
            )}
        </div>
    );
}
