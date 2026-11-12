
import { ServiceHero } from "./ServiceHero";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceWhyChooseUs } from "./ServiceWhyChooseUs";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceFAQ } from "./ServiceFAQ";
import { Cloud, Lock, RefreshCw, Server, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import cloudCircuitImg from "../../assets/ourservice/cloud_circuit.webp";

export function CloudServicesPage() {
    const features = [
        {
            icon: <RefreshCw size={32} />,
            title: "Scalability",
            description: "Easily scale your resources up or down based on demand."
        },
        {
            icon: <Lock size={32} />,
            title: "Data Security",
            description: "Enterprise-grade security protocols for your sensitive data."
        },
        {
            icon: <Cloud size={32} />,
            title: "High Availability",
            description: "99.99% uptime guarantees with redundant infrastructure."
        },
        {
            icon: <Server size={32} />,
            title: "Cost Optimization",
            description: "Pay only for the resources you actually use."
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Assessment",
            description: "Evaluating current infrastructure and defining cloud objectives."
        },
        {
            number: "02",
            title: "Strategy",
            description: "Planning the migration path and selecting the right cloud model."
        },
        {
            number: "03",
            title: "Migration",
            description: "Moving data and applications to the cloud with minimal downtime."
        },
        {
            number: "04",
            title: "Management",
            description: "Ongoing optimization and support for your cloud environment."
        },
    ];

    const faqs = [
        {
            question: "Which cloud platforms do you support?",
            answer: "We support AWS, Google Cloud, and Microsoft Azure, as well as hybrid environments."
        },
        {
            question: "Is cloud migration disruptive?",
            answer: "We plan migrations carefully to ensure zero or minimal downtime for your business operations."
        },
        {
            question: "How safe is my data in the cloud?",
            answer: "Cloud providers offer security features that often exceed on-premise solutions, and we add extra layers of protection."
        },
        {
            question: "Do you offer multi-cloud solutions?",
            answer: "Yes, we can help you distribute workloads across multiple providers for better resilience."
        },
        {
            question: "How do you handle cost management?",
            answer: "We implement monitoring and automated scaling to ensure you don't overpay for resources."
        }
    ];

    const checklist = [
        "Public Cloud",
        "Private Cloud",
        "Migration",
        "Monitoring",
        "Disaster Recovery",
        "Cost Optimization"
    ];

    return (
        <main className="flex-grow pt-24 bg-white">
            <ServiceHero title="Cloud Services" breadcrumb="Cloud Services" />

            <ServiceAbout
                imageSrc={cloudCircuitImg}
                subHeadline="About Services"
                headline="Transform Your Business with Our Cloud Services"
                description="At ZeroAndOne Technology, we offer secure, scalable, and efficient cloud solutions tailored to your business needs. Whether you're migrating to the cloud, optimizing existing infrastructure, or building cloud-native applications, our team ensures seamless integration and performance. Our cloud services help reduce costs, improve agility, and support innovation, empowering businesses to operate smarter, faster, and more securely in today’s digital environment."
                badgeText="Premium"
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
