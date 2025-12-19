"use client"

import { ArrowUpRight } from "lucide-react"

export default function CTA() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto bg-gradient-to-r from-[#0d1f23] to-[#162e33] rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
                {/* Dot Pattern Background */}
                <div
                    className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }}
                ></div>

                <div className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Take Control of Your<br />Finances Today!
                    </h2>
                    <p className="text-gray-400 mb-10 max-w-xl mx-auto">
                        Do you support international transactions? Yes, with multi-currency support.
                    </p>
                    <button className="inline-flex items-center gap-2 bg-[#D1F366] text-[#0B1215] font-bold px-8 py-4 rounded-full hover:bg-[#bfe055] transition-transform hover:scale-105 shadow-lg shadow-[#D1F366]/20">
                        Get Started
                        <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    )
}
