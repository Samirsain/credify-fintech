export default function Stats() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
                    <div className="py-4">
                        <h2 className="text-5xl font-light text-gray-900 mb-2">
                            524<span className="text-2xl font-normal align-top text-emerald-600">M</span>
                        </h2>
                        <p className="text-gray-500 font-medium">Users Worldwide</p>
                    </div>
                    <div className="py-4">
                        <h2 className="text-5xl font-light text-gray-900 mb-2">
                            124<span className="text-2xl font-normal align-top text-emerald-600">+</span>
                        </h2>
                        <p className="text-gray-500 font-medium">Countries</p>
                    </div>
                    <div className="py-4">
                        <h2 className="text-5xl font-light text-gray-900 mb-2">
                            184<span className="text-2xl font-normal align-top text-emerald-600">M</span>
                        </h2>
                        <p className="text-gray-500 font-medium">Customer Review</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
