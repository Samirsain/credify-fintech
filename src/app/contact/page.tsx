"use client"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            <Navbar />
            <div className="pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-5xl font-bold text-[#0B1215] mb-6">Contact Us</h1>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Have questions? We're here to help. Reach out to our team.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {/* Contact Info */}
                        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                            <h3 className="text-2xl font-bold text-[#0B1215] mb-8">Get in Touch</h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#D1F366]/20 rounded-full flex items-center justify-center text-[#0B1215]">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email us</p>
                                        <p className="font-semibold text-[#0B1215]">support@banklio.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#D1F366]/20 rounded-full flex items-center justify-center text-[#0B1215]">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Call us</p>
                                        <p className="font-semibold text-[#0B1215]">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#D1F366]/20 rounded-full flex items-center justify-center text-[#0B1215]">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Visit us</p>
                                        <p className="font-semibold text-[#0B1215]">123 Finance Street, NY</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                            <h3 className="text-2xl font-bold text-[#0B1215] mb-8">Send a Message</h3>
                            <form className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D1F366] focus:ring-1 focus:ring-[#D1F366] outline-none transition-all" placeholder="Your name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D1F366] focus:ring-1 focus:ring-[#D1F366] outline-none transition-all" placeholder="your@email.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D1F366] focus:ring-1 focus:ring-[#D1F366] outline-none transition-all" placeholder="How can we help?"></textarea>
                                </div>
                                <button type="button" className="w-full bg-[#D1F366] text-[#0B1215] font-bold py-3 rounded-xl hover:bg-[#bfe055] transition-colors">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    )
}
