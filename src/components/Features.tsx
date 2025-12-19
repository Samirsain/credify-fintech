"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Features() {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="order-2 lg:order-1"
                    >
                        <h2 className="text-3xl md:text-4xl font-semibold text-[#1e293b] mb-6">
                            Smarter Finance<br />Better Decisions
                        </h2>

                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-3">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></span>
                                <span className="text-gray-600">Get 3% Cash Back On Everyday Purchases, 2% On Everything Else</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></span>
                                <span className="text-gray-600">Extra Spending Power When You Have Rewards Checking Through Upgrade</span>
                            </li>
                        </ul>

                        <button className="inline-flex items-center gap-2 bg-[#D1F366]/20 text-emerald-800 px-6 py-3 rounded-full hover:bg-[#D1F366]/30 transition-colors font-medium text-sm">
                            Explore More <ArrowRight className="w-4 h-4" />
                        </button>
                    </motion.div>

                    {/* Right Visual - Dashboard */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="order-1 lg:order-2 relative"
                    >
                        {/* Dashboard Card */}
                        <div className="bg-gray-50 rounded-3xl p-8 shadow-xl border border-gray-100 relative z-10">
                            {/* Header */}
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-gray-500 text-sm font-medium">Spent this day</h3>
                                <button className="text-xs border border-gray-200 px-2 py-1 rounded text-gray-500 flex items-center gap-1">
                                    Week
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                            </div>

                            {/* Amount */}
                            <div className="text-3xl font-bold text-[#1e293b] mb-8">$259.75</div>

                            {/* Mini Cards */}
                            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                                <div className="bg-white p-4 rounded-xl shadow-sm min-w-[140px] border border-gray-100">
                                    <p className="text-[10px] text-gray-400 mb-2">Available cards</p>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-lg font-bold text-[#1e293b]">98,500</span>
                                        <span className="text-[10px] text-gray-400">USD</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-red-500"></div>
                                        <span className="text-xs text-gray-500">...4141</span>
                                    </div>
                                </div>
                                <div className="bg-white p-4 rounded-xl shadow-sm min-w-[140px] border border-gray-100 opacity-60">
                                    <p className="text-[10px] text-gray-400 mb-2">Total Balance</p>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-lg font-bold text-[#1e293b]">76,280</span>
                                        <span className="text-[10px] text-gray-400">EUR</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold italic text-blue-800">VISA</span>
                                        <span className="text-xs text-gray-500">...8345</span>
                                    </div>
                                </div>
                            </div>

                            {/* Chart */}
                            <div className="mt-4 h-24 w-full relative">
                                <svg className="w-full h-full stroke-emerald-500 fill-none stroke-2" preserveAspectRatio="none" viewBox="0 0 100 30">
                                    <path d="M0,25 C10,25 15,10 25,10 C35,10 40,20 50,20 C60,20 65,5 75,5 C85,5 90,15 100,15" />
                                </svg>
                                <div className="absolute bottom-0 w-full flex justify-between text-[10px] text-gray-400 mt-2">
                                    <span>Tue</span>
                                    <span>Wed</span>
                                    <span>Thu</span>
                                    <span>Fri</span>
                                    <span>Sat</span>
                                </div>
                            </div>
                        </div>

                        {/* Glow Effect */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#D1F366]/20 rounded-full blur-3xl -z-10"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
