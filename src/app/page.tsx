import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Stats from "@/components/Stats"
import Features from "@/components/Features"
import FeatureCards from "@/components/FeatureCards"
import Testimonials from "@/components/Testimonials"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-[#F8FAFC]">
        <Hero />
        <Stats />
        <Features />
        <FeatureCards />
        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </>
  )
}
