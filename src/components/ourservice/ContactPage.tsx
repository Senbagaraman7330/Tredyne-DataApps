import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import contactHeroImg from '../../assets/ourservice/contact-hero.webp';

export function ContactPage() {
    return (
        <main className="flex-grow pt-24 bg-white">
            {/* Hero Section */}
            <section className="relative h-[450px] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={contactHeroImg}
                        alt="Contact Hero"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-white">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">Contact Us</h1>
                    <div className="flex items-center gap-2 text-sm md:text-base font-medium">
                        <span className="text-blue-400">Tredyne Technology</span>
                        <span className="text-white/40">/</span>
                        <span>Contact</span>
                    </div>
                </div>
            </section>

            {/* Contact Info & Form Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Text */}
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-8 bg-blue-600"></div>
                            <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">Any Query</span>
                            <div className="h-[2px] w-8 bg-blue-600"></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-primary">Let's Contact With Us</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Contact Details cards */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 group hover:border-blue-500 transition-all duration-300">
                                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <MapPin size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Our Location</h3>
                                <p className="text-gray-600">Hyderabad India</p>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 group hover:border-blue-500 transition-all duration-300">
                                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <Phone size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Call Us Now</h3>
                                <p className="text-gray-600">+91 9966757861</p>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 group hover:border-blue-500 transition-all duration-300">
                                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <Mail size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Email Us</h3>
                                <p className="text-gray-600">info@tredyne.com</p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-2xl">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full bg-gray-50 border border-gray-200 py-4 px-6 rounded-xl focus:outline-none focus:border-blue-600 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            placeholder="Your Email"
                                            className="w-full bg-gray-50 border border-gray-200 py-4 px-6 rounded-xl focus:outline-none focus:border-blue-600 transition-colors"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                                        <input
                                            type="tel"
                                            placeholder="Your Phone"
                                            className="w-full bg-gray-50 border border-gray-200 py-4 px-6 rounded-xl focus:outline-none focus:border-blue-600 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                                        <input
                                            type="text"
                                            placeholder="Your Company Name"
                                            className="w-full bg-gray-50 border border-gray-200 py-4 px-6 rounded-xl focus:outline-none focus:border-blue-600 transition-colors"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                    <textarea
                                        placeholder="Write Your Message Here"
                                        rows={6}
                                        className="w-full bg-gray-50 border border-gray-200 py-4 px-6 rounded-xl focus:outline-none focus:border-blue-600 transition-colors"
                                    ></textarea>
                                </div>
                                <button className="bg-blue-600 hover:bg-black text-white font-bold py-5 px-10 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform hover:translate-y-[-2px] shadow-lg hover:shadow-xl w-full md:w-auto">
                                    Submit Now <ArrowRight size={20} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section Placeholder */}
            {/* You can integrate Google Maps here if needed */}
            <section className="h-[400px] w-full bg-gray-200 grayscale">
                <iframe
                    title="Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.410123456789!2d78.4485!3d17.4447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI2JzQxLjAiTiA3OMKwMjYnNTQuNiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                ></iframe>
            </section>
        </main>
    );
}
