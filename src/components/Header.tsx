import { Search, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import LogoPng from "../assets/Logo.webp";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const services = [
        { name: "Software Development", path: "/service/software-development" },
        { name: "Web Development", path: "/service/web-development" },
        { name: "Cloud Services", path: "/service/cloud-services" },
        { name: "Database Services", path: "/service/database-services" },
        { name: "Backup & Recovery", path: "/service/backup-recovery" },
        { name: "IT Consulting & Staffing", path: "/service/it-consulting-staffing" },
        { name: "App Development", path: "/service/app-development" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-4 top-0" : "bg-white py-6 top-9"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center">
                    <img src={LogoPng} alt="Tredyne Logo" className="h-10 w-auto" />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8 items-center">
                    <Link to="/" className="text-primary hover:text-accent font-medium transition-colors">Home</Link>
                    <Link to="/about" className="text-primary hover:text-accent font-medium transition-colors">About Us</Link>

                    <div
                        className="relative group"
                        onMouseEnter={() => setServicesDropdownOpen(true)}
                        onMouseLeave={() => setServicesDropdownOpen(false)}
                    >
                        <button className="flex items-center gap-1 text-primary hover:text-accent font-medium transition-colors">
                            Our Services <ChevronDown size={16} />
                        </button>

                        {servicesDropdownOpen && (
                            <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-lg py-4 border border-gray-100 z-50">
                                {services.map((service, index) => (
                                    <Link
                                        key={index}
                                        to={service.path}
                                        className="block px-6 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                        onClick={() => setServicesDropdownOpen(false)}
                                    >
                                        {service.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <Link to="/contact" className="text-primary hover:text-accent font-medium transition-colors">Contact Us</Link>
                    <button className="text-primary hover:text-accent transition-colors">
                        <Search size={20} />
                    </button>
                </nav>

                {/* Mobile menu button */}
                <div className="md:hidden flex items-center space-x-4">
                    <button className="text-primary hover:text-accent transition-colors">
                        <Search size={20} />
                    </button>
                    <button
                        className="text-primary"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full shadow-lg h-screen overflow-y-auto pb-40">
                    <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-primary font-medium hover:text-accent py-2">Home</Link>
                        <Link to="/about" className="text-primary font-medium hover:text-accent py-2 border-t pt-4" onClick={() => setMobileMenuOpen(false)}>About Us</Link>

                        <div className="space-y-2 border-t pt-4">
                            <span className="text-gray-400 text-xs uppercase font-bold tracking-widest block mb-2">Our Services</span>
                            {services.map((service, index) => (
                                <Link
                                    key={index}
                                    to={service.path}
                                    className="block text-primary font-medium hover:text-accent py-2 ml-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {service.name}
                                </Link>
                            ))}
                        </div>

                        <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-primary font-medium hover:text-accent py-2 border-t pt-4">Contact Us</Link>
                    </div>
                </div>
            )}
        </header>
    );
}
