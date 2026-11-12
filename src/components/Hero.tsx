import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-primary pt-20 pb-32 text-white min-h-[80vh] flex items-center">
            {/* Background Graphic Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-blue-900 fill-current ml-20 -mt-10">
                    <path d="M45.7,-68.8C59.3,-58.5,70.5,-44.6,78.2,-28.4C85.9,-12.3,90.2,6.1,86.2,22.4C82.1,38.7,69.6,52.9,55,62.8C40.4,72.7,23.6,78.5,5.8,71.2C-12.1,64,-31.1,43.7,-46.8,29.3C-62.5,15,-74.9,6.7,-77.8,-2.8C-80.6,-12.2,-73.9,-22.7,-64.8,-31.7C-55.7,-40.7,-44.2,-48.2,-31.7,-58.9C-19.1,-69.5,-5.5,-83.4,9.2,-94.1C24,-104.9,32.2,-79.1,45.7,-68.8Z" transform="translate(100 100) scale(1.1)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div>
                    <div className="flex items-center space-x-2 mb-6">
                        <span className="w-4 h-4 bg-accent rotate-45 inline-block"></span>
                        <span className="text-secondary font-semibold uppercase tracking-wider text-sm">
                            Tredyne
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                        Transforming Ideas into <br />
                        <span className="text-white">IT Solutions</span>
                    </h1>

                    <p className="text-gray-300 text-lg mb-8 max-w-xl leading-relaxed">
                        Our global marketing expertise, advanced supply chain technology & customized.
                    </p>

                    <Link
                        to="/contact"
                        className="inline-flex items-center text-white font-medium hover:text-secondary hover:underline underline-offset-8 decoration-2 flex-row pb-1 transition-all"
                    >
                        Get Started
                        <ArrowRight size={20} className="ml-2" />
                    </Link>
                </div>

                {/* Right Image/Graphic area */}
                <div className="relative z-10 md:mt-10 lg:mt-0">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 group">
                        {/* The image should ideally be loaded from assets, using a placeholder styling here simulating the tech team image */}
                        <div className="bg-blue-900/50 aspect-video relative flex items-center justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Tech Team Working"
                                className="w-full h-full object-cover rounded-2xl opacity-90 transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent mix-blend-multiply"></div>
                        </div>
                        {/* Decorative float element */}
                        <div className="absolute -bottom-6 -left-6 bg-secondary w-24 h-24 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
