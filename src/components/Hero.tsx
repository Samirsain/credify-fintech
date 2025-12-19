"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Partners from "./Partners"

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-[#0B1215] grid-bg">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B1215]/50 to-white pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight text-white">
                            Effortless Finance<br />
                            <span className="text-gray-300">for a Smarter Future</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
                            Track expenses, optimize budgets, and grow wealth with AI-driven
                            insights—secure and seamless finance solutions in one platform.
                        </p>

                        <div className="flex items-center gap-4">
                            <button className="group flex items-center gap-3 pl-6 pr-2 py-2 bg-[#D1F366] text-[#0B1215] rounded-full font-semibold hover:bg-[#bfe055] transition-all hover:scale-105">
                                Start for free
                                <span className="bg-white/90 rounded-full w-8 h-8 flex items-center justify-center">
                                    <ArrowUpRight className="w-4 h-4" />
                                </span>
                            </button>
                        </div>

                        {/* Social Proof */}
                        <div className="pt-8 flex items-center gap-6">
                            <div className="flex -space-x-3">
                                <Image
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ1--e5olKzsRGelPjX_vXiBnXFqorlfZQyzzX7BPh-TEI_f0hC6yJyWJGGi5xPj8H5EF7C6Ps2_1udmQyID-0acto-F87jmElEPMvdFhFFzdLM0CLOyqvIQJjyYpfElFFAN1igFW0Fs1LsA9v8NgpZ-4RDK3ZyEf-Av5W9b5bNGw1FQAJrZPSYAx1e3JcO4Jg55ppQkguuoWT5fWUrEuiJF1a7hkOKAfeuuZQoF6q7azgiZDG4H5Yweci31lalxJ1jvlwxOSbFSuC"
                                    alt="User 1"
                                    width={40}
                                    height={40}
                                    className="w-10 h-10 rounded-full border-2 border-[#0B1215] object-cover"
                                />
                                <Image
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIk8Yh_K83sAcmYGnnpwU49EMLAf2H2nrgKqU-0BvoJD590C0nha6A0of-xRGiQ1BFfLs-8WP1E0CswYjPZvJfg4_0PjkwVWrCMSfEWVnrhUxWIrJDbcZKRzCcIBSO_jd3wmmBzKwnWa6_bNDXMhRZDb1AmK5jmxc9NbRJ0wUrI4LFlFbMBk0SiOoSZdXtxVlI03hPNpg15Cwz3M_ArDLFLS2Y0YzC95Sha8ukRNp975sVibWLvyirrZ8APddVnDEkP8Dxf2sH-Rgn"
                                    alt="User 2"
                                    width={40}
                                    height={40}
                                    className="w-10 h-10 rounded-full border-2 border-[#0B1215] object-cover"
                                />
                                <Image
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD87DosFQklSPwPDwMvtgxe6W76iSbOE2z_qPPNmnPblaN23LPLg4eqBxDlkoe999gziysA1b2KjIsNCVTyBxF71ZO4hL_dDbpXcwhUz1WIjtt-dich3anWdGXUMywG_Ox7NR-9RO0rTXURz4IkOCzvWhlM4Du3x0PcTEdkXNf4F2I5AJxdKe3PmESxagvO9fqrZ7SnwZdy_xiTY3HIR7nv3JRB6Y5FHvQ6mjKGJOb3DiG5tCpU_f3FQNdVwYkgVUuOlgpbJudmRd_J"
                                    alt="User 3"
                                    width={40}
                                    height={40}
                                    className="w-10 h-10 rounded-full border-2 border-[#0B1215] object-cover"
                                />
                                <Image
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIddnAe7MYkBIm2tCmhX8iPi9C1sxakbwQMnx7WuamcmFsU0w1INjKmDVGJw9CmWzUb4wTpUIsBbdt5OVKWPCbSmGT6M-TE2cxNnTyZFO-O-LcK3z30n3JIZQPMxSol_sZwaxrMSNH7qdy-E_oyQJg2LdEeR8xWMi6DyCcVDbUj5Xhgc-rnDrVWQxy7DaWeckk4GGmwoLv_GFIHYqfKXGxdsBfoSArvMAXsG5uLKP0r9qbIwr4Ve6wR7hSSIg0yf7QONzahHuvTIFu"
                                    alt="User 4"
                                    width={40}
                                    height={40}
                                    className="w-10 h-10 rounded-full border-2 border-[#0B1215] object-cover"
                                />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-black">10 Million+</p>
                                <p className="text-sm text-black">Millions trust us with their financial services.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Credit Card Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative lg:h-[600px] flex items-center justify-center"
                    >
                        <div className="relative w-full max-w-md mx-auto transform hover:scale-105 transition-transform duration-500">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-[#D1F366]/20 blur-3xl rounded-full"></div>

                            {/* Credit Card */}
                            <div className="relative bg-gradient-to-br from-[#e4efe9] to-[#d6ded8] text-black rounded-2xl p-6 shadow-2xl w-full aspect-[1.586/1] z-20 overflow-hidden border border-white/20">
                                {/* Card Shine Overlay */}
                                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>

                                {/* Card Header */}
                                <div className="flex justify-between items-start mb-8 relative z-10">
                                    <div>
                                        <Image
                                            src="/credify-logo.png"
                                            alt="Credify"
                                            width={110}
                                            height={40}
                                            className="h-9 w-auto object-contain mb-1"
                                        />
                                        <p className="text-[10px] uppercase tracking-wider opacity-60">Premium Account</p>
                                    </div>
                                    {/* WiFi Icon */}
                                    <svg className="w-6 h-6 rotate-90 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 3C7.46 3 3.34 4.78.29 7.67l1.42 1.42C4.08 6.74 7.84 5 12 5s7.92 1.74 10.29 4.09l1.42-1.42C20.66 4.78 16.54 3 12 3zm0 4c-3.31 0-6.31 1.37-8.45 3.55l1.42 1.42C6.67 10.3 9.22 9 12 9s5.33 1.3 7.03 2.97l1.42-1.42C18.31 8.37 15.31 7 12 7zm0 4c-2.09 0-3.98.87-5.33 2.25l1.42 1.42C9.08 13.68 10.46 13 12 13s2.92.68 3.91 1.67l1.42-1.42C16.02 11.87 14.09 11 12 11zm0 4c-.93 0-1.78.38-2.39.99l2.39 2.4 2.39-2.4c-.61-.61-1.46-.99-2.39-.99z" />
                                    </svg>
                                </div>

                                {/* Card Number */}
                                <div className="text-2xl font-mono tracking-widest mb-6 relative z-10">
                                    5789 **** **** 2847
                                </div>

                                {/* Card Footer */}
                                <div className="flex justify-between items-end text-xs uppercase tracking-wider relative z-10">
                                    <div>
                                        <p className="opacity-50 mb-1">Card Holder</p>
                                        <p className="font-semibold">samirsain</p>
                                    </div>
                                    <div>
                                        <p className="opacity-50 mb-1">Expires</p>
                                        <p className="font-semibold">04/25</p>
                                    </div>
                                    {/* Mastercard Circles */}
                                    <div className="h-8 w-12 bg-black/10 rounded flex items-center justify-center">
                                        <div className="w-6 h-6 rounded-full bg-red-500/50 -mr-3"></div>
                                        <div className="w-6 h-6 rounded-full bg-yellow-500/50"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Partners Section */}
                <Partners />
            </div>
        </section>
    )
}
