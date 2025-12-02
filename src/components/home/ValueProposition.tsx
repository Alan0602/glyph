export default function ValueProposition() {
    const items = [
        "Strategy",
        "Design",
        "Development",
        "Deployment",
        "Marketing",
        "Analytics",
    ];

    return (
        <section className="w-full py-12 bg-black border-y border-white/10 overflow-hidden">
            <div className="relative w-full flex">
                <div className="flex animate-marquee whitespace-nowrap">
                    {[...items, ...items, ...items, ...items].map((item, index) => (
                        <div key={index} className="flex items-center mx-8">
                            <span className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 uppercase">
                                {item}
                            </span>
                            <span className="ml-8 text-neon-purple text-4xl md:text-6xl">*</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
