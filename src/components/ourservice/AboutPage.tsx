import { CheckCircle2, Users, Cpu, Code2, Globe, Database, Cloud, Zap, ShieldCheck, Headphones, Trophy } from 'lucide-react';
import aboutHeroImg from '../../assets/ourservice/about-hero.webp';
import aboutTeamImg from '../../assets/ourservice/about-team.webp';
import aboutWhyChooseUsImg from '../../assets/ourservice/about-why-choose-us.webp';

export function AboutPage() {
    const services = [
        { name: 'TECHNOLOGY', icon: Cpu },
        { name: 'APP DEVELOPMENT', icon: Zap },
        { name: 'IT CONSULTING', icon: Globe },
        { name: 'WEB DEVELOPMENT', icon: Code2 },
        { name: 'DATABASE SERVICES', icon: Database },
        { name: 'CLOUD SERVICES', icon: Cloud },
    ];

    const checklist = [
        'Software Development',
        'Web & App Development',
        'UI/UX Design',
        'Cloud Services',
        'IT Consulting',
        'AI Solutions',
    ];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative h-[450px] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${aboutHeroImg})` }}
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative z-10 flex flex-col justify-center text-white">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">Tredyne Technology</h1>
                    <div className="flex items-center gap-2 text-sm md:text-base font-medium">
                        <div className="w-8 h-[2px] bg-blue-500 rounded-full" />
                        <span className="text-blue-400">Tredyne Technology</span>
                        <span className="text-white/40">/</span>
                        <span>About</span>
                    </div>
                </div>
            </div>

            {/* Services Bar */}
            <div className="bg-blue-600 overflow-hidden py-6">
                <div className="flex animate-scroll whitespace-nowrap">
                    {[...services, ...services].map((service, index) => (
                        <div key={index} className="flex items-center gap-4 px-12 text-white">
                            <service.icon className="w-8 h-8 opacity-80" />
                            <span className="text-xl font-bold tracking-wider">{service.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* About Company Section */}
            <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="rounded-[40px] overflow-hidden transform -rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
                            <img
                                src={aboutTeamImg}
                                alt="Team Working"
                                className="w-full h-[600px] object-cover"
                            />
                        </div>
                        {/* 2k+ Experience Card */}
                        <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl border border-blue-50 max-w-[280px]">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <Users className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">Total Clients</p>
                                    <h4 className="text-3xl font-bold text-gray-900">2k+</h4>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-green-500 text-sm font-semibold">
                                <span className="bg-green-100 px-2 py-0.5 rounded">↑ 1.3%</span>
                                <span className="text-gray-400">Up from past week</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-[2px] bg-blue-600" />
                            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">About Company</span>
                            <div className="w-2 h-2 rotate-45 bg-blue-600" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                            Leading Software Development Solutions Provider
                        </h2>
                        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                            Tredyne Technology is a leading software development company providing end-to-end digital solutions. We specialize in creating innovative, scalable, and user-friendly products that drive business growth across industries.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                            {checklist.map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="p-1 bg-blue-50 rounded-full">
                                        <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="bg-gray-50 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16">
                        <div className="lg:w-1/3">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-[2px] bg-blue-600" />
                                <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
                                <div className="w-2 h-2 rotate-45 bg-blue-600" />
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                15+ Years of Delivering Custom <span className="text-blue-600">IT Solutions</span>
                            </h2>
                            <p className="text-gray-600 mb-8">
                                15+ years of experience delivering innovative, reliable, and tailored IT solutions to global businesses and startups.
                            </p>
                            <div className="rounded-2xl overflow-hidden shadow-lg">
                                <img
                                    src={aboutWhyChooseUsImg}
                                    alt="Collaborative meeting"
                                    className="w-full h-[300px] object-cover"
                                />
                            </div>
                        </div>

                        <div className="lg:w-2/3 flex flex-col gap-6">
                            <WhyChooseCard
                                icon={Trophy}
                                title="Proven Industry Experience"
                                description="With over 15 years of success, we deliver trusted, scalable IT solutions that drive measurable value for global clients."
                            />
                            <WhyChooseCard
                                icon={Headphones}
                                title="Dedicated Customer Support"
                                description="We offer 24/7 technical support, quick issue resolution, and personalized assistance to ensure smooth, uninterrupted service and client satisfaction."
                            />
                            <WhyChooseCard
                                icon={ShieldCheck}
                                title="Expert Development Team"
                                description="Our experienced team blends technical expertise and creative thinking to build powerful, user-focused solutions tailored to your business goals."
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function WhyChooseCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-6 hover:shadow-md transition-shadow">
            <div className="flex-shrink-0">
                <div className="p-4 bg-blue-50 rounded-xl">
                    <Icon className="w-8 h-8 text-blue-600" />
                </div>
            </div>
            <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
        </div>
    );
}
