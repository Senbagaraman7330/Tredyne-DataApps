import { Box, Cloud, Monitor, Shield, Cpu, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";

export function ServicesGrid() {
    const services = [
        {
            id: 1,
            title: "Software Development",
            path: "/service/software-development",
            description: "We offer end-to-end software development services, including custom applications, system integration, testing, deployment, and ongoing support.",
            icon: <Box size={24} className="text-[#3b82f6] group-hover:text-white transition-colors" />
        },
        {
            id: 2,
            title: "Web Development",
            path: "/service/web-development",
            description: "We provide custom web development services, including responsive design, e-commerce solutions, CMS integration, and SEO optimization.",
            icon: <Monitor size={24} className="text-[#3b82f6] group-hover:text-white transition-colors" />
        },
        {
            id: 3,
            title: "IT Consulting & Staffing",
            path: "/service/it-consulting-staffing",
            description: "We provide expert IT consulting and staffing solutions, helping businesses scale with skilled professionals and strategic technology guidance.",
            icon: <Cpu size={24} className="text-[#3b82f6] group-hover:text-white transition-colors" />
        },
        {
            id: 4,
            title: "Cloud Services",
            path: "/service/cloud-services",
            description: "We deliver secure, scalable cloud services including migration, management, backup, storage, and cloud-native application development.",
            icon: <Cloud size={24} className="text-[#3b82f6] group-hover:text-white transition-colors" />
        },
        {
            id: 5,
            title: "Backup & Recovery",
            path: "/service/backup-recovery",
            description: "We offer reliable backup and recovery services to protect critical data, ensure business continuity, and minimize downtime risks.",
            icon: <Shield size={24} className="text-[#3b82f6] group-hover:text-white transition-colors" />
        },
        {
            id: 6,
            title: "App Development",
            path: "/service/app-development",
            description: "We provide end-to-end app development services for iOS, Android, and cross-platform, tailored to your business goals.",
            icon: <Smartphone size={24} className="text-[#3b82f6] group-hover:text-white transition-colors" />
        }
    ];

    return (
        <section id="services" className="py-20 bg-[#FAFAFA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-[32px] md:text-[40px] leading-tight font-extrabold text-[#001F3F] mb-6 tracking-tight">
                        15+ Years of Delivering Custom<br className="hidden md:block" /> IT Solutions Services.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="bg-white p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="w-[60px] h-[60px] bg-gray-50/80 rounded-[14px] flex items-center justify-center mb-6 group-hover:bg-[#3b82f6] transition-colors border border-gray-100">
                                {service.icon}
                            </div>
                            <h3 className="text-[22px] font-bold text-[#001F3F] mb-4 group-hover:text-[#3b82f6] transition-colors">{service.title}</h3>
                            <p className="text-gray-500 text-[15px] leading-relaxed mb-8 flex-grow">
                                {service.description}
                            </p>
                            <Link
                                to={service.path}
                                className="inline-flex items-center text-[#001F3F] font-semibold text-sm group-hover:text-[#3b82f6] transition-colors mt-auto"
                            >
                                Learn More <span className="ml-1 text-base font-normal">→</span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
