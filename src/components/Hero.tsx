"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Partners from "./Partners"
import {
    CreditCard,
    CreditCardBack,
    CreditCardChip,
    CreditCardCvv,
    CreditCardExpiry,
    CreditCardFlipper,
    CreditCardFront,
    CreditCardLogo,
    CreditCardMagStripe,
    CreditCardName,
    CreditCardNumber,
    CreditCardServiceProvider,
} from "@/components/kibo-ui/credit-card"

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
                        className="relative lg:h-[600px] flex items-center justify-center perspective-1000"
                    >
                        <div className="relative w-full max-w-md mx-auto transform hover:scale-105 transition-transform duration-500">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-[#D1F366]/20 blur-3xl rounded-full"></div>

                            <CreditCard className="z-20">
                                <CreditCardFlipper>
                                    <CreditCardFront className="bg-gradient-to-br from-[#e4efe9] to-[#d6ded8] border border-white/20 shadow-2xl">
                                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />

                                        <div className="w-full h-full flex flex-col justify-between p-6 relative z-10">
                                            <div className="flex justify-between items-start">
                                                <Image
                                                    src="/credify-logo.png"
                                                    alt="Credify"
                                                    width={100}
                                                    height={40}
                                                    className="h-10 w-auto object-contain"
                                                />
                                                <div className="text-right">
                                                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Balance</p>
                                                    <p className="text-xl font-bold text-[#0B1215]">$24,500.00</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-4 mt-8">
                                                <CreditCardChip className="w-12" />
                                                <div className="rotate-90">
                                                    <div className="flex gap-1">
                                                        <div className="w-3 h-3 rounded-full border border-gray-400/50" />
                                                        <div className="w-3 h-3 rounded-full border border-gray-400/50" />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-6 mt-auto">
                                                <CreditCardNumber className="text-2xl text-[#0B1215] tracking-widest">
                                                    4532 12** **** 8896
                                                </CreditCardNumber>

                                                <div className="flex justify-between items-end">
                                                    <div className="space-y-1">
                                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Card Holder</p>
                                                        <CreditCardName className="text-sm font-bold text-[#0B1215]">
                                                            SAMIRSAIN
                                                        </CreditCardName>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Expires</p>
                                                        <CreditCardExpiry className="text-sm font-bold text-[#0B1215]">
                                                            12/28
                                                        </CreditCardExpiry>
                                                    </div>
                                                    <CreditCardServiceProvider type="Visa" className="h-8 !relative !bottom-auto !right-auto text-[#0B1215]" />
                                                </div>
                                            </div>
                                        </div>
                                    </CreditCardFront>

                                    <CreditCardBack className="bg-[#1a2327] border border-white/10 shadow-2xl">
                                        <CreditCardMagStripe />
                                        <div className="w-full h-full p-6 flex flex-col pt-16">
                                            <div className="bg-white/90 h-10 w-full mb-4 flex items-center justify-end px-4">
                                                <CreditCardCvv className="text-black font-bold">123</CreditCardCvv>
                                            </div>
                                            <div className="mt-auto text-gray-400 text-[10px] leading-relaxed">
                                                <p>This card is property of Credify Bank. If found, please return to any Credify branch or call support immediately.</p>
                                                <p className="mt-2">Authorized Signature - Not valid unless signed.</p>
                                            </div>
                                            <div className="mt-4 flex justify-end">
                                                <Image
                                                    src="/credify-logo.png"
                                                    alt="Credify"
                                                    width={60}
                                                    height={24}
                                                    className="h-5 w-auto object-contain opacity-50"
                                                />
                                            </div>
                                        </div>
                                    </CreditCardBack>
                                </CreditCardFlipper>
                            </CreditCard>
                        </div>
                    </motion.div>
                </div>

                {/* Partners Section */}
                <Partners />
            </div>
        </section>
    )
}
