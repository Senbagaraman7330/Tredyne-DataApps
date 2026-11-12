import { Building2, HeartPulse, Wifi, GraduationCap, Film, Truck, Car, Home } from "lucide-react";

export function IndustryExpertise() {
    const industries = [
        { name: "Financial Services", icon: <Building2 className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
        { name: "Healthcare", icon: <HeartPulse className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
        { name: "Telecom", icon: <Wifi className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
        { name: "Education", icon: <GraduationCap className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
        { name: "Media & Entertainment", icon: <Film className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
        { name: "Logistics", icon: <Truck className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
        { name: "Automotive", icon: <Car className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
        { name: "Real Estate", icon: <Home className="w-10 h-10 mb-4 text-white group-hover:text-secondary transition-colors" /> },
    ];

    return (
        <section className="py-24 bg-primary text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div className="max-w-2xl">
                        <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-2 block">
                            [ Industries ]
                        </span>
                        <h2 className="text-4xl font-bold mb-4">Our Industry Expertise</h2>
                        <p className="text-gray-400 text-lg">
                            We deliver tailored technology solutions across diverse sectors, understanding the unique challenges and opportunities of every industry.
                        </p>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <a href="#" className="inline-flex items-center font-medium hover:text-secondary transition-colors pb-1 border-b-2 border-transparent hover:border-secondary">
                            View All Industries <span className="ml-2">→</span>
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {industries.map((industry, index) => (
                        <div
                            key={index}
                            className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition-all duration-300 group cursor-pointer text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[180px]"
                        >
                            {/* Highlight effect */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>

                            {industry.icon}
                            <h3 className="font-semibold text-lg">{industry.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
