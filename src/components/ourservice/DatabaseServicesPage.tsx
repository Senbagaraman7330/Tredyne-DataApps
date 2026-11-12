
import { ServiceHero } from "./ServiceHero";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceWhyChooseUs } from "./ServiceWhyChooseUs";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceFAQ } from "./ServiceFAQ";
import { Database, ShieldCheck, Activity, Headphones, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import databasePremiumImg from "../../assets/ourservice/database_premium.webp";

export function DatabaseServicesPage() {
    const features = [
        {
            icon: <Database size={32} />,
            title: "Expert Database Team",
            description: "Certified professionals ensuring robust, secure, and scalable database systems."
        },
        {
            icon: <Activity size={32} />,
            title: "Performance Focused",
            description: "We optimize databases for speed, efficiency, and minimal downtime."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Customized Solutions",
            description: "Tailored database strategies to meet unique business and technical needs."
        },
        {
            icon: <Headphones size={32} />,
            title: "End-to-End Support",
            description: "From design to maintenance, we provide full lifecycle database management."
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Requirement Analysis",
            description: "We assess your data needs and define the best database strategy."
        },
        {
            number: "02",
            title: "Design & Architecture",
            description: "We create a scalable, secure, and optimized database structure."
        },
        {
            number: "03",
            title: "Implementation & Testing",
            description: "We build, integrate, and thoroughly test for performance and accuracy."
        },
        {
            number: "04",
            title: "Maintenance & Support",
            description: "We monitor, update, and ensure smooth operation with ongoing support."
        },
    ];

    const faqs = [
        {
            question: "What types of databases do you support?",
            answer: "We support SQL, NoSQL, cloud, and hybrid database environments."
        },
        {
            question: "Can you migrate our existing data to a new system?",
            answer: "Yes, we handle seamless data migrations with minimal disruption."
        },
        {
            question: "How do you ensure database security?",
            answer: "We implement advanced encryption, access controls, and regular security audits."
        },
        {
            question: "Do you offer 24/7 database monitoring?",
            answer: "Yes, we provide round-the-clock monitoring to ensure high availability and performance."
        },
        {
            question: "Can you optimize an existing database for better performance?",
            answer: "Absolutely, we specialize in query optimization and performance tuning."
        }
    ];

    const checklist = [
        "Database Design & Architecture",
        "Data Migration & Integration",
        "Database Performance Tuning",
        "Backup & Recovery Solutions",
        "Cloud Database Management",
        "Database Security & Compliance"
    ];

    return (
        <main className="flex-grow pt-24 bg-white">
            <ServiceHero title="Database Services" breadcrumb="Database Services" />

            <ServiceAbout
                imageSrc={databasePremiumImg}
                subHeadline="About Services"
                headline="Reliable Database Solutions for Your Business"
                description="At ZeroAndOne Technology, we offer robust and reliable database services to ensure your data is secure, accessible, and optimized for performance. From design and development to maintenance and migration, our solutions support your business-critical operations. We work with SQL, NoSQL, cloud databases, and more to manage structured and unstructured data efficiently. Whether you're a startup or enterprise, our database experts deliver scalable solutions tailored to your specific needs with a strong focus on security and speed."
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
