"use client"

import Navbar from "@/components/Navbar"
import Stats from "@/components/Stats"
import Testimonials from "@/components/Testimonials"
import Footer from "@/components/Footer"
import Image from "next/image"
import { ArrowUpRight, Github, Linkedin, Instagram, Twitter } from "lucide-react"

export default function AboutPage() {
    const stack = [
        "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Python",
        "Figma", "Docker", "Git", "MongoDB", "Redux", "Motion"
    ]

    const experience = [
        {
            role: "Founder & Lead Developer",
            company: "Zenviq Agency",
            period: "Present",
            desc: "Founded and lead a digital agency specializing in high-performance web solutions. Delivering custom Next.js projects and integrating AI solutions."
        },
        {
            role: "Full Stack Developer",
            company: "Freelance",
            period: "5 Years Exp",
            desc: "Creating websites, tools, and smart solutions that solve real problems. Focused on building useful projects and creating real value."
        }
    ]

    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            <Navbar />

            {/* Hero Content */}
            <div className="pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                        <div>
                            <div className="inline-block px-4 py-1.5 rounded-full bg-[#D1F366]/20 text-[#0B1215] font-semibold text-sm mb-6">
                                Meet the Developer
                            </div>
                            <h1 className="text-5xl md:text-6xl font-bold text-[#0B1215] mb-6 leading-tight">
                                Building Digital <span className="text-emerald-600">Excellence</span>
                            </h1>
                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                I’m <span className="font-bold text-[#0B1215]">Samir Sain</span>, a passionate self-taught coder with 5 years of hands-on experience in building modern digital solutions. Coding is not just my skill — it’s something I genuinely enjoy.
                                <br /><br />
                                My goal is simple: Build products that matter, help businesses grow, and keep improving myself as a developer daily.
                            </p>

                            <div className="flex gap-4">
                                <a href="https://samirsain.com" target="_blank" className="bg-[#0B1215] text-white px-6 py-3 rounded-full font-semibold hover:bg-black/80 transition-all flex items-center gap-2">
                                    Visit Portfolio <ArrowUpRight className="w-4 h-4" />
                                </a>
                                <div className="flex gap-2">
                                    <a href="https://instagram.com/codexmir" target="_blank" className="p-3 bg-white border border-gray-200 rounded-full hover:border-[#D1F366] transition-colors"><Instagram className="w-5 h-5" /></a>
                                    <a href="#" className="p-3 bg-white border border-gray-200 rounded-full hover:border-[#D1F366] transition-colors"><Linkedin className="w-5 h-5" /></a>
                                    <a href="#" className="p-3 bg-white border border-gray-200 rounded-full hover:border-[#D1F366] transition-colors"><Github className="w-5 h-5" /></a>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-square rounded-3xl overflow-hidden bg-gray-100 relative">
                                {/* Using the user provided image or a placeholder if strictly needed, but let's use the local 'testimonials_user.png' as it is Samirsain per previous context */}
                                <Image
                                    src="/testimonials_user.png"
                                    alt="Samir Sain"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs">
                                <p className="font-bold text-lg text-[#0B1215] mb-2">Zenviq Agency</p>
                                <p className="text-sm text-gray-500">Founder & Lead Developer</p>
                            </div>
                        </div>
                    </div>

                    <Stats />

                    {/* Experience & Stack */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 my-24">
                        {/* Experience */}
                        <div>
                            <h3 className="text-3xl font-bold text-[#0B1215] mb-8">Experience</h3>
                            <div className="space-y-8">
                                {experience.map((exp, i) => (
                                    <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-[#D1F366] transition-colors shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h4 className="text-xl font-bold text-[#0B1215]">{exp.role}</h4>
                                                <p className="text-emerald-600 font-medium">{exp.company}</p>
                                            </div>
                                            <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-medium">{exp.period}</span>
                                        </div>
                                        <p className="text-gray-600">{exp.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stack */}
                        <div>
                            <h3 className="text-3xl font-bold text-[#0B1215] mb-8">Tech Stack</h3>
                            <div className="bg-[#0B1215] p-8 rounded-3xl text-white">
                                <p className="text-gray-400 mb-8">
                                    My tech stack is built on modern, scalable technologies designed for performance and developer experience.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {stack.map((tech, i) => (
                                        <span key={i} className="px-4 py-2 bg-white/10 rounded-lg hover:bg-[#D1F366] hover:text-[#0B1215] transition-colors cursor-default">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <Testimonials />
            </div>
            <Footer />
        </main>
    )
}
