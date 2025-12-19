"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Testimonials() {
    return (
        <section className="py-24 px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-[#D1F366] rounded-3xl transform rotate-3 translate-x-2 translate-y-2"></div>
                        <div className="relative rounded-3xl shadow-2xl w-full h-[500px] overflow-hidden">
                            <Image
                                src="/testimonials_user.png"
                                alt="Happy User"
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </motion.div>

                    {/* Right - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-8 leading-tight">
                            Join 16M+ Users Managing Money Smarter with Us
                        </h2>

                        {/* Quote Card */}
                        <div className="bg-gray-50 p-8 rounded-2xl relative">
                            {/* Quote Icon */}
                            <svg className="absolute top-6 left-6 w-10 h-10 text-[#D1F366]/20" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                            </svg>

                            <p className="text-gray-600 relative z-10 pt-4 mb-6 italic text-lg leading-relaxed">
                                "Feature a few standout reviews with images of clients or their logos. Include short snippets like 'Exceeded expectations,' 'Made my vision a reality,' etc."
                            </p>

                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">samirsain</h4>
                                    <p className="text-xs text-gray-500">CEO, TechStart</p>
                                </div>
                                <div className="flex gap-2">
                                    <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors">
                                        <ChevronLeft className="w-5 h-5 text-gray-500" />
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-emerald-900 text-white flex items-center justify-center hover:bg-emerald-800 transition-colors">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
