import Navbar from "@/components/Navbar"
import FeatureCards from "@/components/FeatureCards"
import Footer from "@/components/Footer"

export default function MyCardsPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            <Navbar />
            <div className="pt-20">
                <FeatureCards />
            </div>
            <Footer />
        </main>
    )
}
