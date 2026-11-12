
import { ServiceHero } from "./ServiceHero";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceWhyChooseUs } from "./ServiceWhyChooseUs";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceFAQ } from "./ServiceFAQ";
import { Database, Clock, Layers, Headset, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import backupRecoveryPremiumImg from "../../assets/ourservice/backup_recovery_premium.webp";

export function BackupRecoveryPage() {
    const features = [
        {
            icon: <Database size={32} />,
            title: "Reliable Data Protection",
            description: "We safeguard your critical data with secure, automated backup systems."
        },
        {
            icon: <Clock size={32} />,
            title: "Fast Recovery Times",
            description: "We minimize downtime with rapid and efficient data restoration processes."
        },
        {
            icon: <Layers size={32} />,
            title: "Customized Backup Solutions",
            description: "Tailored strategies designed to fit your infrastructure and compliance needs."
        },
        {
            icon: <Headset size={32} />,
            title: "24/7 Monitoring Support",
            description: "Round-the-clock backup tracking with proactive issue resolution and alerts."
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Assessment & Planning",
            description: "We evaluate your data environment and create a custom backup strategy."
        },
        {
            number: "02",
            title: "Implementation & Configuration",
            description: "We set up automated backups and secure recovery systems."
        },
        {
            number: "03",
            title: "Monitoring & Management",
            description: "We continuously track backup performance and ensure data integrity."
        },
        {
            number: "04",
            title: "Testing & Recovery",
            description: "We perform regular recovery tests to ensure fast, reliable restoration."
        },
    ];

    const faqs = [
        {
            question: "How often are backups performed?",
            answer: "We offer flexible schedules—daily, weekly, or real-time incremental backups."
        },
        {
            question: "Can you back up both cloud and on-premises data?",
            answer: "Yes! Our solutions are designed to secure data across hybrid environments."
        },
        {
            question: "What happens during a data loss event?",
            answer: "We initiate recovery immediately using the latest secure backup snapshot."
        },
        {
            question: "Is my backup data encrypted and secure?",
            answer: "Absolutely. All data is encrypted during transfer and storage."
        },
        {
            question: "Do you provide disaster recovery planning?",
            answer: "Yes, we develop and test complete disaster recovery strategies for clients."
        }
    ];

    const checklist = [
        "Automated Data Backups",
        "Disaster Recovery Planning",
        "Cloud & On-Premises Backup",
        "Data Restoration Services",
        "Backup Monitoring & Reporting",
        "Ransomware Protection & Recovery"
    ];

    return (
        <main className="flex-grow pt-24 bg-white">
            <ServiceHero title="Backup & Recovery" breadcrumb="Backup & Recovery" />

            <ServiceAbout
                imageSrc={backupRecoveryPremiumImg}
                subHeadline="About Services"
                headline="Business Continuity Through Secure Backups"
                description="At ZeroAndOne Technology, we provide reliable Backup and Recovery solutions that ensure your business data is protected from loss, corruption, or disaster. Our services are designed to minimize downtime and ensure rapid data restoration, keeping your operations running smoothly. With automated backups, secure storage, and disaster recovery strategies, we tailor solutions to your infrastructure and compliance needs. Whether on-premises or cloud-based, we help businesses stay resilient and fully prepared for any unexpected data event."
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
                                Book your free consultation today and discover how ZeroAndOne Technology can transform your ideas into powerful Backup & Recovery services solutions—no obligations, just expert guidance to kickstart your digital journey!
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
