"use client"

export default function Partners() {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-8 mt-16">
            <p className="text-black text-sm">Meet Our Esteemed Partners & Affiliates</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
                {/* Stripe */}
                <span className="text-xl font-bold text-black flex items-center gap-1">
                    <svg className="w-8 h-8" viewBox="0 0 32 32" fill="currentColor">
                        <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
                    </svg>
                    stripe
                </span>

                {/* Mastercard */}
                <span className="text-xl font-bold text-black flex items-center gap-1">
                    <svg className="w-10 h-10" viewBox="0 0 32 32" fill="currentColor">
                        <path d="M15.245 17.831c0-3.313 1.559-6.357 4.234-8.293-1.906-1.493-4.291-2.378-6.869-2.378-6.172 0-11.182 5.009-11.182 11.182 0 6.172 5.01 11.182 11.182 11.182 2.578 0 4.963-.885 6.869-2.378-2.675-1.936-4.234-4.98-4.234-8.315z" />
                        <path d="M31.572 18.342c0-6.172-5.01-11.182-11.182-11.182-2.578 0-4.963.885-6.869 2.378 2.675 1.936 4.234 4.98 4.234 8.293 0 3.335-1.559 6.379-4.234 8.315 1.906 1.493 4.291 2.378 6.869 2.378 6.172 0 11.182-5.01 11.182-11.182z" />
                    </svg>
                </span>

                {/* PayPal */}
                <span className="text-xl font-bold text-black flex items-center gap-1">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" />
                    </svg>
                    PayPal
                </span>

                {/* Google Pay */}
                <span className="text-xl font-bold text-black flex items-center gap-1">
                    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.243 18.614V12.57H8.063l4.97-7.184v6.044h2.694l-4.97 7.184z" />
                    </svg>
                    Pay
                </span>
            </div>
        </div>
    )
}
