"use client"

import { motion } from "framer-motion"
import { Archive, CreditCard, Globe, Plus, User } from "lucide-react"

export default function Comparison() {
    return (
        <section className="py-24 px-8 bg-white border-t border-gray-100">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-xs font-bold text-gray-600 uppercase tracking-wider mb-6">
                        Global Scale
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                        Connect your finance <br /> with the world
                    </h2>
                    <p className="text-xl text-gray-500 leading-relaxed">
                        From local transactions to global payouts, Credify powers your financial growth with enterprise-grade infrastructure.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Card 1: World Map / Global */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="p-10 bg-[#F9FAFB] rounded-[40px] border border-gray-100 overflow-hidden relative group"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                            <Globe className="w-64 h-64" />
                        </div>

                        <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-8 shadow-sm">
                            <Globe className="w-7 h-7 text-black" />
                        </div>
                        <h3 className="text-3xl font-bold mb-4 text-black">Global Payments</h3>
                        <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-sm">
                            Send payments in 135+ currencies with real-time exchange rates and transparent fees.
                        </p>

                        <div className="relative h-48 bg-white rounded-3xl border border-gray-100 p-6 flex flex-col justify-between shadow-sm group-hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">US</div>
                                    <div>
                                        <div className="text-sm font-bold text-black">United States</div>
                                        <div className="text-xs text-gray-400">USD</div>
                                    </div>
                                </div>
                                <div className="text-lg font-bold text-black">$8,500.00</div>
                            </div>

                            <div className="w-full h-px bg-gray-100 my-2" />

                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center font-bold text-yellow-600">EU</div>
                                    <div>
                                        <div className="text-sm font-bold text-black">Europe</div>
                                        <div className="text-xs text-gray-400">EUR</div>
                                    </div>
                                </div>
                                <div className="text-lg font-bold text-black">€7,842.15</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Testimonial / Community */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="p-10 bg-[#0F1C18] rounded-[40px] text-white overflow-hidden relative"
                    >
                        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(217,255,102,0.1),transparent_60%)] pointer-events-none" />

                        <div className="w-14 h-14 bg-[#D9FF66] rounded-xl flex items-center justify-center mb-8">
                            <User className="w-7 h-7 text-black" />
                        </div>
                        <h3 className="text-3xl font-bold mb-4">Dedicated Support</h3>
                        <p className="text-lg text-white/60 mb-8 leading-relaxed max-w-sm">
                            Our expert team is available 24/7 to help you manage your account and resolve issues instantly.
                        </p>

                        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-white/20 overflow-hidden">
                                    {/* Placeholder for user avatar */}
                                    <div className="w-full h-full bg-gray-400" />
                                </div>
                                <div>
                                    <div className="font-bold">Sarah Jenkins</div>
                                    <div className="text-xs text-[#D9FF66]">Product Manager</div>
                                </div>
                            </div>
                            <p className="text-sm leading-relaxed text-white/80 italic">
                                "Credify has completely transformed how I manage my freelance finances. The support team is incredible!"
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* CTA Section */}
                <div className="mt-20 rounded-[40px] bg-[#0A0A0A] p-16 text-center relative overflow-hidden">
                    <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to get started?</h2>
                        <div className="flex justify-center gap-4">
                            <button className="px-10 py-4 bg-[#D9FF66] text-black rounded-full font-bold text-lg hover:shadow-[0_0_20px_rgba(217,255,102,0.4)] transition-all">
                                Create free account
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
