
import { ServiceHero } from "./ServiceHero";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceWhyChooseUs } from "./ServiceWhyChooseUs";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceFAQ } from "./ServiceFAQ";
import { Users, Handshake, Clock, Headphones, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import appDevPremium from "../../assets/ourservice/app_development_premium.webp";

export function AppDevelopmentPage() {
    const features = [
        {
            icon: <Users size={32} />,
            title: "Expert Team",
            description: "Professional developers with extensive experience in mobile platforms."
        },
        {
            icon: <Handshake size={32} />,
            title: "Client-Centric Approach",
            description: "Tailored solutions that align with your business goals."
        },
        {
            icon: <Clock size={32} />,
            title: "Fast Delivery",
            description: "Streamlined workflows to get your app to market quickly."
        },
        {
            icon: <Headphones size={32} />,
            title: "24/7 Support",
            description: "Continuous assistance and maintenance after launch."
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Requirement Gathering",
            description: "Understand client goals, target audience, and feature expectations thoroughly."
        },
        {
            number: "02",
            title: "Design & Prototyping",
            description: "Create wireframes and visual prototypes for client approval and feedback."
        },
        {
            number: "03",
            title: "Development & Testing",
            description: "Code the app, perform functional testing, and ensure platform compatibility."
        },
        {
            number: "04",
            title: "Deployment & Support",
            description: "Launch the app and provide continuous updates, monitoring, and support."
        },
    ];

    const faqs = [
        {
            question: "Do you offer post-launch app support and maintenance?",
            answer: "Yes, we provide continuous support, updates, and performance monitoring."
        },
        {
            question: "Can you redesign or update an existing mobile app?",
            answer: "Yes, we can enhance and modernize your current app with new features and improved UI/UX."
        },
        {
            question: "How much does mobile app development cost?",
            answer: "Costs vary based on complexity, features, and platform requirements. Contact us for a custom quote."
        },
        {
            question: "How long does it take to develop a mobile app?",
            answer: "Development timelines depend on the app's scope, ranging from a few weeks to several months."
        },
        {
            question: "Which platforms do you develop mobile apps for?",
            answer: "We develop high-quality apps for both iOS and Android, using native and cross-platform technologies."
        }
    ];

    const checklist = [
        "iOS & Android App Development",
        "Custom Mobile App Design",
        "Cross-Platform App Development",
        "App Maintenance & Support",
        "Mobile App Integration",
        "App Testing & Quality Assurance"
    ];

    return (
        <main className="flex-grow pt-24 bg-white">
            <ServiceHero title="App Development" breadcrumb="App Development" />
            <ServiceAbout
                imageSrc={appDevPremium}
                subHeadline="About Services"
                headline="Building Intuitive, High-Performance Mobile Apps"
                description="At ZeroAndOne Technology, we specialize in delivering high-performance mobile app development solutions tailored to meet your business needs. Our team of expert developers creates intuitive, user-friendly apps for both iOS and Android platforms. From concept and design to development and deployment, we ensure that your mobile app stands out with innovative features, robust functionality, and seamless user experiences. Whether you're looking to build a startup app or an enterprise solution, we deliver results that drive growth."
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
