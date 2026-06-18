import type { ReactNode } from "react";

export interface FeatureCard {
    icon: ReactNode;
    title: string;
    description: string;
}

interface ServiceWhyChooseUsProps {
    features: FeatureCard[];
}

export function ServiceWhyChooseUs({ features }: ServiceWhyChooseUsProps) {
    return (
        <section className="py-20 bg-[#F8F9FA] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 px-4">
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="h-[2px] w-8 md:w-16 bg-blue-600"></div>
                        <div className="w-3 h-3 bg-blue-600 rotate-45"></div>
                        <span className="text-blue-600 font-bold tracking-wider text-sm uppercase">
                            Why Choose Us
                        </span>
                        <div className="w-3 h-3 bg-blue-600 rotate-45"></div>
                        <div className="h-[2px] w-8 md:w-16 bg-blue-600"></div>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-[#111827] leading-tight">
                        Why Our Software Development <br className="hidden md:block" /> Services Stand Out
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center group"
                        >
                            <div className="w-16 h-16 mx-auto bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
