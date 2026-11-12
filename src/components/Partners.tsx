import { ArrowRight } from "lucide-react";
import csccImg from "../assets/happyCustomers/CSCC.webp";
// import dataAppsImg from "../assets/happyCustomers/DataApps.webp";
import ecoAppsImg from "../assets/happyCustomers/EcoApps.webp";
import ggmsImg from "../assets/happyCustomers/GGMS.webp";
import liveSoundImg from "../assets/happyCustomers/LiveSoundTrading.webp";
import mImg from "../assets/happyCustomers/M.webp";
import countQuinaryImg from "../assets/happyCustomers/countQuinary.webp";
import holdingImg from "../assets/happyCustomers/holding.webp";

const partners = [
    { name: "Holding", src: holdingImg },
    { name: "CSCC", src: csccImg },
    { name: "Live Sound Trading", src: liveSoundImg },
    { name: "CountQuinary", src: countQuinaryImg },
    // { name: "Data Apps", src: dataAppsImg },
    { name: "GGMS", src: ggmsImg },
    { name: "M", src: mImg },
    { name: "Eco Apps", src: ecoAppsImg },
];

export function Partners() {
    return (
        <section className="py-20 bg-gradient-to-br from-[#F4F7FF] via-white to-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Text Content */}
                    <div className="pr-0 lg:pr-12">
                        <span className="text-blue-600 font-bold text-sm tracking-wide mb-4 block">
                            [ Partners ]
                        </span>
                        <h2 className="text-4xl md:text-[2.75rem] font-extrabold text-[#111827] leading-[1.2] mb-6">
                            We Have Worked With 200+ Happy Customers
                        </h2>
                        <p className="text-gray-500 mb-8 max-w-md">
                            Join our growing list today !
                        </p>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-md flex items-center gap-2 transition-colors shadow-lg shadow-blue-600/20">
                            Let's Talk <ArrowRight size={18} />
                        </button>
                    </div>

                    {/* Right Logos Grid */}
                    <div className="grid grid-cols-3 gap-3">
                        {partners.map((partner, index) => (
                            <div
                                key={index}
                                className="bg-[#F8F9FA] rounded-xl p-4 flex items-center justify-center h-[100px] border border-gray-100/50 hover:bg-white hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all duration-300 group"
                            >
                                <img
                                    src={partner.src}
                                    alt={partner.name}
                                    className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
