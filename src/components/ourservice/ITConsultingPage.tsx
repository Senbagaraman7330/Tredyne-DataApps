import { ServiceHero } from "./ServiceHero";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceWhyChooseUs } from "./ServiceWhyChooseUs";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceFAQ } from "./ServiceFAQ";
import { Briefcase, UserPlus, Users, Gauge, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import itConsultingPremium from "../../assets/ourservice/it_consulting_premium.webp";

export function ITConsultingPage() {
    const features = [
        {
            icon: <Briefcase size={32} />,
            title: "Expert Consultants",
            description: "Our team provides strategic IT advice, driving impactful technology solutions."
        },
        {
            icon: <UserPlus size={32} />,
            title: "Tailored Staffing Solutions",
            description: "We match skilled professionals to your business needs and goals."
        },
        {
            icon: <Users size={32} />,
            title: "Access to Top Talent",
            description: "Pre-vetted professionals ensure your projects are completed on time."
        },
        {
            icon: <Gauge size={32} />,
            title: "Flexible, Scalable Services",
            description: "Our staffing and consulting solutions adapt to meet evolving business demands."
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Needs Assessment",
            description: "We analyze your business goals and IT requirements to tailor solutions."
        },
        {
            number: "02",
            title: "Strategy Development",
            description: "Our experts create a roadmap for technology adoption and staffing needs."
        },
        {
            number: "03",
            title: "Talent Sourcing & Selection",
            description: "We provide pre-vetted professionals and match the right fit."
        },
        {
            number: "04",
            title: "Implementation & Ongoing Support",
            description: "What industries do you provide IT consulting for? We cater to industries such as healthcare, finance, retail, and more."
        },
    ];

    const faqs = [
        {
            question: "What industries do you provide IT consulting for?",
            answer: "We cater to industries such as healthcare, finance, retail, and more."
        },
        {
            question: "How do you source candidates for IT staffing?",
            answer: "We source candidates through rigorous screening, assessments, and extensive networks."
        },
        {
            question: "Can you help with short-term project staffing?",
            answer: "Yes, we provide flexible staffing solutions for short-term or project needs."
        },
        {
            question: "How do you ensure the quality of IT consultants?",
            answer: "We vet all consultants through skills testing, background checks, and interviews."
        },
        {
            question: "Do you offer remote IT staffing services?",
            answer: "Yes, we offer both remote and on-site staffing services to suit your business requirements and ensure seamless team integration."
        }
    ];

    const checklist = [
        "Strategic IT Consultation",
        "Technology Roadmap Planning",
        "Short-Term & Long-Term Staffing",
        "Project-Based Resource Allocation",
        "Remote & Onsite Talent Placement",
        "Skill Gap Analysis & Fulfillment"
    ];

    return (
        <main className="flex-grow pt-24 bg-white">
            <ServiceHero
                title="IT Consulting & Staffing"
                breadcrumb="IT Consulting & Staffing"
            />
            <ServiceAbout
                imageSrc={itConsultingPremium}
                subHeadline="About Services"
                headline="Expert IT Consulting & Staffing Solutions"
                description="At ZeroAndOne Technology, we deliver expert IT consulting and staffing solutions tailored to your business goals. Our experienced consultants provide strategic guidance, helping you adopt the right technologies and optimize performance. Whether you're scaling up, launching a project, or need specialized talent, we supply pre-vetted professionals to meet your exact needs. From short-term hires to long-term placements, we ensure smooth integration, high productivity, and lasting results for your IT initiatives."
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
