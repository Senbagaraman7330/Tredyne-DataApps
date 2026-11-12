import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export function AboutTabs() {
    const [activeTab, setActiveTab] = useState("vision");

    const tabs = [
        { id: "vision", label: "Our Vision" },
        { id: "mission", label: "Our Mission" },
        { id: "history", label: "Our History" },
    ];

    const content = {
        vision: {
            text: "To be a global leader in delivering innovative, scalable, and impactful technology solutions that empower businesses and shape a smarter, more connected digital future.",
            points: [
                "Innovation-Driven Solutions",
                "Client-Centric Approach",
                "Expertise Across Industries",
                "Continuous Improvement"
            ]
        },
        mission: {
            text: "Our mission is to help enterprises accelerate adoption of new technologies, untangle complex issues that always emerge during digital evolution, and orchestrate ongoing innovation.",
            points: [
                "Quality Assurance",
                "Agile Methodology",
                "Dedicated Support",
                "Sustainable Practices"
            ]
        },
        history: {
            text: "Founded over a decade ago, we've grown from a small startup to a leading technology firm, successfully delivering hundreds of robust IT projects globally.",
            points: [
                "10+ Years Experience",
                "Global Reach",
                "Award-Winning",
                "Continuous Growth"
            ]
        }
    };

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Image Collage */}
                    <div className="relative h-full flex items-center">
                        <div className="grid grid-cols-2 gap-4 lg:gap-6 relative z-10 w-full h-[500px]">
                            {/* Tall Image */}
                            <div className="col-span-1 rounded-sm shadow-xl overflow-hidden border-[6px] border-white bg-white">
                                <img
                                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800"
                                    alt="Team collaborating"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            {/* Two stacked Images */}
                            <div className="col-span-1 grid grid-rows-2 gap-4 lg:gap-6">
                                <div className="rounded-sm shadow-xl overflow-hidden border-[6px] border-white bg-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800"
                                        alt="Developer at work"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                                <div className="rounded-sm shadow-xl overflow-hidden border-[6px] border-white bg-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                                        alt="Focused programmer"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Content container */}
                    <div className="flex flex-col justify-center">
                        <div className="mb-8">
                            <span className="text-accent font-bold text-sm tracking-widest uppercase mb-4 block">
                                [ Who We Are ]
                            </span>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-primary flex flex-wrap items-baseline gap-2 mb-2">
                                Welcome To  Tredyne
                            </h2>
                        </div>

                        {/* Tabs Navigation (Horizontal) */}
                        <div className="flex space-x-2 md:space-x-4 mb-8">
                            {tabs.map((tab) => (
                                <div key={tab.id} className="relative flex-1 group">
                                    <button
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full py-3 px-2 md:px-4 rounded-sm font-semibold text-center transition-all duration-300 text-sm md:text-base ${activeTab === tab.id
                                            ? "bg-accent text-white shadow-md relative z-10"
                                            : "bg-[#F3F4F6] text-primary hover:bg-gray-200"
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                    {/* Downward Caret for Active Tab */}
                                    {activeTab === tab.id && (
                                        <div className="absolute left-1/2 -bottom-[7px] transform -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-secondary z-0"></div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <p className="text-gray-600 text-[15px] md:text-base leading-relaxed mb-8">
                                {content[activeTab as keyof typeof content].text}
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-10">
                                {content[activeTab as keyof typeof content].points.map((point, index) => (
                                    <li key={index} className="flex items-center text-gray-700 font-semibold text-sm">
                                        <CheckCircle2 className="text-secondary fill-secondary text-white mr-3 shrink-0" size={20} />
                                        {point}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                to="/contact"
                                className="inline-flex items-center bg-accent text-white font-semibold py-3 px-8 rounded-sm hover:bg-blue-700 transition-colors shadow-md"
                            >
                                Contact Us <span className="ml-2">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
