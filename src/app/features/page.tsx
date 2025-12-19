import Navbar from "@/components/Navbar"
import FeaturesComponent from "@/components/Features"
import Footer from "@/components/Footer"

export default function FeaturesPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            <Navbar />
            <div className="pt-20">
                <FeaturesComponent />
            </div>
            <Footer />
        </main>
    )
}
