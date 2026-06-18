

export interface ProcessStep {
    number: string;
    title: string;
    description: string;
}

interface ServiceProcessProps {
    steps: ProcessStep[];
}

export function ServiceProcess({ steps }: ServiceProcessProps) {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-4 block">
                        Our Work Process
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#111827]">
                        How We Execute
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connector Line (visible on lg screens) */}
                    <div className="hidden lg:block absolute top-[40px] left-[10%] w-[80%] h-0.5 bg-gray-200 z-0"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="relative z-10 text-center group">
                            <div className="w-20 h-20 mx-auto bg-white border-4 border-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:border-blue-600 transition-colors duration-300 shadow-lg">
                                <span className="text-2xl font-bold text-blue-600">{step.number}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-gray-500">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
