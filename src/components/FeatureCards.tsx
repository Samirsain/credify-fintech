"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function FeatureCards() {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-semibold text-[#1e293b] mb-4">
                        Simple, Fast & Hassle-Free
                    </h2>
                    <p className="text-gray-600">
                        Sign Up, Connect Accounts, And Manage Finances Effortlessly With Smart Tracking And Budgeting.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Card 1 - Sync Cards */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-3xl shadow-lg border border-transparent hover:border-[#D1F366]/30 transition-colors group"
                    >
                        <h3 className="text-xl font-semibold text-[#1e293b] mb-4 group-hover:text-[#D1F366] transition-colors">
                            Sync your bank, wallet, or cards securely.
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                            Create a custom card that reflects your unique style and personality. Choose from a range of colors, patterns, and designs to customize the look of your card.
                        </p>
                        {/* Dark Card Visual */}
                        <div className="relative mt-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 transform rotate-2 group-hover:rotate-0 transition-transform duration-300 shadow-xl">
                            <Image
                                src="/credify-logo.png"
                                alt="Credify"
                                width={90}
                                height={30}
                                className="h-7 w-auto object-contain mb-3 opacity-90"
                            />
                            <div className="text-white text-lg tracking-widest mb-4">5789 **** **** 2847</div>
                            <div className="flex justify-between text-[10px] text-white/60 uppercase">
                                <span>samirsain</span>
                                <span>04/25</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2 - AI Insights */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-3xl shadow-lg border border-transparent hover:border-[#D1F366]/30 transition-colors group"
                    >
                        <h3 className="text-xl font-semibold text-[#1e293b] mb-4 group-hover:text-[#D1F366] transition-colors">
                            Get AI-driven insights to manage spending and grow wealth.
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                            Track your sending patterns, analyze income or expenses easily, and receive personalized recommendations to optimize your financial habits.
                        </p>
                        {/* Income/Expense Cards */}
                        <div className="flex gap-3 mt-8 overflow-hidden">
                            <div className="bg-gray-50 p-3 rounded-lg flex-1 text-center">
                                <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-2">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20 6h-3V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM9 4h6v2H9V4zm11 16H4V8h16v12z" />
                                    </svg>
                                </div>
                                <div className="text-[10px] text-gray-500">Freelance</div>
                                <div className="font-bold text-sm text-[#1e293b]">$1,500</div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg flex-1 text-center scale-110 shadow-lg border border-[#D1F366]/20 relative z-10">
                                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-2">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                                    </svg>
                                </div>
                                <div className="text-[10px] text-gray-500">Salary</div>
                                <div className="font-bold text-sm text-[#1e293b]">$4,000</div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg flex-1 text-center">
                                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-2">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                                    </svg>
                                </div>
                                <div className="text-[10px] text-gray-500">Grocery</div>
                                <div className="font-bold text-sm text-[#1e293b]">$450</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 3 - Quick Account */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-3xl shadow-lg border border-transparent hover:border-[#D1F366]/30 transition-colors group"
                    >
                        <h3 className="text-xl font-semibold text-[#1e293b] mb-4 group-hover:text-[#D1F366] transition-colors">
                            Create your account in minutes
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                            Create a custom card that reflects your unique style and personality. Choose from a range of colors, patterns, and designs.
                        </p>
                        {/* World Map Visual */}
                        <div className="relative h-32 bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center">
                            <Image
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMiuwLJ_gOamc8NzpDkYHthk5ERsf9xBa2jwbQMZT2InurJnE6Fx1mtMpvIsRqwP1D0mmgFVjaeGflyzFrqwbMUVl3PPFJhYIZUYnneWvi9J-2VDPSKdD-4M-vk6ye016PwmBWPyP3n5sHA1TnEsoFJAMiyJnWEfgap-P6Jq4Grcqy57bRt1QOQ3k84A7_lzFgfxCnJwu7PKtQT4OZzIvU5EU7qUhpbGuS9YSvQRm956oyIW4IDi8y19RbJ9EYk5wO2VVJZnZsmFG0"
                                alt="World Map"
                                fill
                                className="object-cover opacity-10 grayscale"
                            />
                            <div className="bg-[#151C20] text-white text-xs px-3 py-1 rounded-full shadow-lg z-10 flex items-center gap-2">
                                <div className="flex -space-x-2">
                                    <div className="w-4 h-4 rounded-full bg-red-400"></div>
                                    <div className="w-4 h-4 rounded-full bg-blue-400"></div>
                                    <div className="w-4 h-4 rounded-full bg-green-400"></div>
                                </div>
                                <span>107+ Happy Clients</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
