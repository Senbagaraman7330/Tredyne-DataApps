import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import LogoPng from "../assets/Logo.webp";

export function Footer() {
    return (
        <footer className="bg-primary text-white pt-20 pb-0 relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Brief */}
                    <div className="space-y-6">
                        <Link to="/" className="inline-block">
                            <img src={LogoPng} alt="Tredyne Logo" className="h-12 w-auto brightness-110" />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            We provide outstanding technology solutions globally. We aim to transform ideas into scalable and effective IT solutions that drive digital excellence.
                        </p>
                        <div className="flex space-x-3">
                            <SocialIcon icon={Facebook} />
                            <SocialIcon icon={Twitter} />
                            <SocialIcon icon={Linkedin} />
                            <SocialIcon icon={Instagram} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-8 relative">
                            Quick Links
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full" />
                        </h3>
                        <ul className="space-y-4">
                            <FooterLink label="About Us" to="/about" />
                            <FooterLink label="Our Services" to="/#services" isHash />
                            <FooterLink label="Contact Us" to="/contact" />
                            <FooterLink label="Privacy Policy" to="/privacy-policy" />
                            <FooterLink label="Terms & Conditions" to="#" />
                        </ul>
                    </div>

                    {/* Our Services */}
                    <div>
                        <h3 className="text-lg font-bold mb-8 relative">
                            Our Services
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full" />
                        </h3>
                        <ul className="space-y-4">
                            <FooterLink label="Software Development" to="/service/software-development" />
                            <FooterLink label="Web Development" to="/service/web-development" />
                            <FooterLink label="App Development" to="/service/app-development" />
                            <FooterLink label="Cloud Services" to="/service/cloud-services" />
                            <FooterLink label="IT Consulting" to="/service/it-consulting-staffing" />
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:pl-8">
                        <h3 className="text-lg font-bold mb-8 relative">
                            Contact Info
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full" />
                        </h3>
                        <div className="space-y-6">
                            <ContactItem
                                icon={MapPin}
                                title="Office Address"
                                content="Hyderabad, India"
                            />
                            <ContactItem
                                icon={Phone}
                                title="Mobile Number"
                                content="+91 9966757861"
                                href="tel:+919966757861"
                            />
                            <ContactItem
                                icon={Mail}
                                title="Email Address"
                                content="info@tredyne.com"
                                href="mailto:info@tredyne.com"
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                        <p className="font-medium">
                            Copyright © {new Date().getFullYear()}. All Rights Reserved <span className="text-secondary font-bold">Tredyne Technology</span>.
                        </p>
                        <div className="flex items-center gap-6">
                            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
                            <Link to="#" className="hover:text-white transition-colors">Terms</Link>
                            <Link to="#" className="hover:text-white transition-colors">Cookies</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Colored Accent Strip at the very bottom */}
            <div className="h-1.5 w-full bg-secondary" />
        </footer>
    );
}

function SocialIcon({ icon: Icon }: { icon: any }) {
    return (
        <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300 border border-white/10 hover:border-secondary group">
            <Icon size={18} className="group-hover:scale-110 transition-transform" />
        </a>
    );
}

function FooterLink({ label, to, isHash }: { label: string; to: string; isHash?: boolean }) {
    if (isHash) {
        return (
            <li>
                <a href={to} className="text-gray-400 hover:text-white transition-all flex items-center group text-sm">
                    <span className="w-2 h-2 bg-secondary rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100" />
                    {label}
                </a>
            </li>
        );
    }
    return (
        <li>
            <Link to={to} className="text-gray-400 hover:text-white transition-all flex items-center group text-sm">
                <span className="w-2 h-2 bg-secondary rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100" />
                {label}
            </Link>
        </li>
    );
}

function ContactItem({ icon: Icon, title, content, href }: { icon: any, title: string, content: string, href?: string }) {
    const Content = () => (
        <div className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary transition-colors duration-300">
                <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors" />
            </div>
            <div>
                <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-0.5">{title}</p>
                <p className="text-sm text-gray-300 font-medium group-hover:text-white transition-colors">{content}</p>
            </div>
        </div>
    );

    if (href) {
        return <a href={href} className="block">{Content()}</a>;
    }
    return <div>{Content()}</div>;
}
