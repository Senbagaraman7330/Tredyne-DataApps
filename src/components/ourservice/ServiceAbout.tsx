import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

interface ServiceAboutProps {
    imageSrc: string;
    headline: string;
    description: string;
    subHeadline?: string;
    badgeText?: string;
    checklistItems?: string[];
    phoneNumber?: string;
}

export function ServiceAbout({
    imageSrc,
    headline,
    description,
    subHeadline,
    badgeText,
    checklistItems,
    phoneNumber
}: ServiceAboutProps) {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left side Image */}
                    <div className="relative group">
                        <div className="rounded-2xl overflow-hidden shadow-2xl relative z-10">
                            <div className="absolute inset-0 bg-blue-600/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                            <img
                                src={imageSrc}
                                alt={headline}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Since Badge */}
                        {badgeText && (
                            <div className="absolute bottom-1 right-2 -translate-y-1/2 bg-blue-600 text-white p-8 rounded-2xl shadow-xl z-20 hidden md:flex flex-col items-center justify-center text-center animate-bounce-subtle">
                                <div className="bg-white/20 p-2 rounded-lg mb-2">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                </div>
                                <span className="text-2xl font-bold block">{badgeText}</span>
                                <span className="text-sm opacity-90">Industry Leader in<br />Innovation</span>
                            </div>
                        )}
                    </div>

                    {/* Right side Text */}
                    <div className="lg:pl-8">
                        {subHeadline && (
                            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-4 block">
                                {subHeadline}
                            </span>
                        )}
                        <h2 className="text-3xl md:text-5xl font-extrabold text-[#111827] mb-8 leading-tight">
                            {headline}
                        </h2>
                        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                            {description}
                        </p>

                        {/* Checklist */}
                        {checklistItems && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                {checklistItems.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <div className="bg-blue-50 p-1 rounded-full text-blue-600">
                                            <CheckCircle2 size={18} />
                                        </div>
                                        <span className="font-semibold text-gray-800">{item}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="flex flex-wrap items-center gap-8 border-t border-gray-100 pt-10">
                            <button className="bg-blue-600 hover:bg-black text-white font-bold py-4 px-10 rounded-lg flex items-center gap-2 transition-all group">
                                Contact Us <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>

                            {phoneNumber && (
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg transform rotate-[15deg]">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-sm font-medium">Call Us Now</p>
                                        <p className="text-[#111827] font-bold text-lg">{phoneNumber}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
