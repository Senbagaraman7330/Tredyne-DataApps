import { Code, Globe, Database, Smartphone, Cloud, Cpu } from "lucide-react";

export function ServicesMarquee() {
    const services = [
        { name: "WEB DEVELOPMENT", icon: <Globe size={24} className="text-primary" />, bg: "bg-secondary" },
        { name: "APP DEVELOPMENT", icon: <Smartphone size={24} className="text-primary" />, bg: "bg-blue-500" },
        { name: "CLOUD SERVICES", icon: <Cloud size={24} className="text-primary" />, bg: "bg-blue-600" },
        { name: "SOFTWARE DEVELOPMENT", icon: <Code size={24} className="text-primary" />, bg: "bg-blue-700" },
        { name: "BACKUP & RECOVERY", icon: <Database size={24} className="text-primary" />, bg: "bg-blue-800" },
        { name: "IT CONSULTING", icon: <Cpu size={24} className="text-primary" />, bg: "bg-blue-900" },
    ];

    return (
        <div className="w-full overflow-hidden bg-primary flex -mt-8 relative z-20">
            <div className="flex items-center w-[200%] md:w-[150%] animate-[marquee_20s_linear_infinite]">
                {/* We map twice to create the infinite scroll effect seamlessly */}
                {[...services, ...services].map((service, index) => (
                    <div
                        key={index}
                        className={`${service.bg} py-8 px-12 flex items-center space-x-4 flex-shrink-0 flex-1 transform -skew-x-[15deg] border-r border-white/20 relative z-20 group hover:bg-secondary/90 transition-colors`}
                    >
                        <div className="transform skew-x-[15deg] flex items-center space-x-4">
                            <div className="bg-white rounded-full p-2 group-hover:scale-110 transition-transform">
                                {service.icon}
                            </div>
                            <span className="text-white font-bold text-lg tracking-wider md:text-xl whitespace-nowrap">
                                {service.name}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
