
import { ServiceHero } from "./ServiceHero";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceWhyChooseUs } from "./ServiceWhyChooseUs";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceFAQ } from "./ServiceFAQ";
import { Monitor, Users, Zap, LifeBuoy, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import softwareImg from "../../assets/ourservice/software-development.webp";

export function SoftwareDevelopmentPage() {
    const features = [
        {
            icon: <Monitor size={32} />,
            title: "Tailored Solutions",
            description: "We build software customized to your unique business needs."
        },
        {
            icon: <Users size={32} />,
            title: "Expert Team",
            description: "Skilled developers with years of experience across diverse technologies."
        },
        {
            icon: <Zap size={32} />,
            title: "Agile Methodology",
            description: "Flexible, efficient development with regular updates and client feedback."
        },
        {
            icon: <LifeBuoy size={32} />,
            title: "End-to-End Support",
            description: "From planning to post-launch, we're with you at every step."
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Discovery & Planning",
            description: "We understand goals, gather requirements, and plan project roadmap."
        },
        {
            number: "02",
            title: "Design & Prototype",
            description: "Create wireframes, design layouts, and build interactive prototypes."
        },
        {
            number: "03",
            title: "Development & Testing",
            description: "Code the website, perform testing, and ensure functionality works."
        },
        {
            number: "04",
            title: "Launch & Support",
            description: "Deploy the site and provide ongoing updates and support."
        },
    ];

    const faqs = [
        {
            question: "What types of software do you develop?",
            answer: "We develop custom web applications, desktop software, mobile apps, enterprise systems, SaaS platforms, and more across multiple industries."
        },
        {
            question: "How long does it take to build a custom software solution?",
            answer: "Timelines vary depending on the project’s complexity and features. We provide detailed timelines after the discovery phase."
        },
        {
            question: "Can you modernize or improve our existing software?",
            answer: "Yes, we offer software reengineering, code refactoring, and system upgrades to improve performance and usability."
        },
        {
            question: "What technologies do you use?",
            answer: "Our stack includes modern languages and frameworks like JavaScript (React, Node.js), Python, .NET, PHP, Java, and cloud platforms such as AWS, Azure, and Google Cloud."
        },
        {
            question: "Do you offer ongoing maintenance and support?",
            answer: "Absolutely! We offer post-deployment support, bug fixes, performance monitoring, and feature enhancements as needed."
        }
    ];

    const checklist = [
        "Best Value Solutions",
        "Trusted IT Partner",
        "Driving IT Excellence",
        "Digital Transformation",
        "Digital Innovation",
        "Cutting-Edge IT"
    ];

    return (
        <main className="flex-grow pt-24 bg-white">
            <ServiceHero title="Software Development" breadcrumb="Software Development" />

            <ServiceAbout
                imageSrc={softwareImg}
                subHeadline="Since 2010 | Industry Leader in Innovation"
                headline="Your Vision, Our Code: Custom Software Development"
                description="At ZeroAndOne Technology, we specialize in building robust, scalable, and efficient software solutions that align with your business objectives. Whether you're a startup looking to develop your first product or an enterprise modernizing your existing systems, our custom software development services cover the full lifecycle — from strategy and design to development, testing, deployment, and support. We work across various industries and technology stacks to deliver secure, high-performing applications that solve real business problems."
                badgeText="Since 2010"
                checklistItems={checklist}
                phoneNumber="+919966757861"
            />

            <ServiceWhyChooseUs features={features} />

            <ServiceProcess steps={steps} />

            {/* Consultation Section */}
            <section className="py-20 bg-blue-600 text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[80%] bg-white rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[80%] bg-white rounded-full blur-[120px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
                                Book A Free IT Consultation
                            </h2>
                            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
                                Book your free consultation today and discover how ZeroAndOne Technology can transform your ideas into powerful software solutions—no obligations, just expert guidance to kickstart your digital journey!
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-blue-200 text-sm">Email Us</p>
                                        <p className="font-bold">info@zeroandonetechnology.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-blue-200 text-sm">Call Us Now</p>
                                        <p className="font-bold">+919966757861</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-blue-200 text-sm">Our Location</p>
                                        <p className="font-bold">Hyderabad India</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl text-gray-900">
                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" placeholder="Your Name" className="w-full bg-gray-50 border border-gray-200 py-3 px-4 rounded-lg focus:outline-none focus:border-blue-600 transition-colors" />
                                    <input type="email" placeholder="Your Email" className="w-full bg-gray-50 border border-gray-200 py-3 px-4 rounded-lg focus:outline-none focus:border-blue-600 transition-colors" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="tel" placeholder="Your Phone" className="w-full bg-gray-50 border border-gray-200 py-3 px-4 rounded-lg focus:outline-none focus:border-blue-600 transition-colors" />
                                    <input type="text" placeholder="Your Company Name" className="w-full bg-gray-50 border border-gray-200 py-3 px-4 rounded-lg focus:outline-none focus:border-blue-600 transition-colors" />
                                </div>
                                <textarea placeholder="Write Your Message Here" rows={4} className="w-full bg-gray-50 border border-gray-200 py-3 px-4 rounded-lg focus:outline-none focus:border-blue-600 transition-colors"></textarea>
                                <button className="w-full bg-blue-600 hover:bg-black text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all">
                                    Submit Now <ArrowRight size={20} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <ServiceFAQ faqs={faqs} />
        </main>
    );
}
