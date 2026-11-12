
import { ServiceHero } from "./ServiceHero";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceWhyChooseUs } from "./ServiceWhyChooseUs";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceFAQ } from "./ServiceFAQ";
import { Smartphone, Zap, Search, ArrowRight, Mail, Phone, MapPin, Globe } from "lucide-react";
import webImg from "../../assets/ourservice/web-development.webp";

export function WebDevelopmentPage() {
    const features = [
        {
            icon: <Globe size={32} />,
            title: "Custom Design",
            description: "We create unique websites tailored to your business needs."
        },
        {
            icon: <Smartphone size={32} />,
            title: "Mobile Responsive",
            description: "Websites look great and function perfectly on all devices."
        },
        {
            icon: <Search size={32} />,
            title: "SEO Optimized",
            description: "Built with best practices to boost visibility and rankings."
        },
        {
            icon: <Zap size={32} />,
            title: "Scalable Solutions",
            description: "Easily grow and adapt your site as your business expands."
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
            question: "How long does it take to build a website?",
            answer: "Project timelines vary based on complexity, typically ranging from 2 to 8 weeks."
        },
        {
            question: "Will my website be mobile-friendly?",
            answer: "Yes, all our websites are fully responsive across all devices."
        },
        {
            question: "Can I update the website myself after launch?",
            answer: "Absolutely! We provide CMS-based solutions with easy editing capabilities."
        },
        {
            question: "Do you offer SEO with web development?",
            answer: "Yes, we follow SEO best practices during development for better visibility."
        },
        {
            question: "What technologies do you use for web development?",
            answer: "We use HTML, CSS, JavaScript, WordPress, Shopify, React, and more."
        }
    ];

    const checklist = [
        "Custom Website Development",
        "Responsive Design",
        "E-Commerce Solutions",
        "CMS Integration",
        "Web Application Development",
        "Website Maintenance & Support"
    ];

    return (
        <main className="flex-grow pt-24 bg-white">
            <ServiceHero title="Web Development" breadcrumb="Web Development" />

            <ServiceAbout
                imageSrc={webImg}
                subHeadline="About Services"
                headline="Crafting Experiences Through Web Development"
                description="At ZeroAndOne Technology, we deliver modern, responsive, and scalable web development solutions tailored to your business needs. Our expert team creates visually engaging, SEO-friendly websites that provide seamless user experiences across all devices. Whether you're building a corporate site, e-commerce platform, or custom web application, we combine creativity with technical excellence to bring your vision to life. From concept to launch and ongoing support, we ensure your online presence drives growth, engagement, and lasting impact."
                badgeText="Standard"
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
