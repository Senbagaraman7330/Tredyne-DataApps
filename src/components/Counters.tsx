import { useState, useEffect, useRef } from "react";

interface CounterProps {
    end: number;
    duration: number;
    suffix?: string;
    label: string;
}

function Counter({ end, duration, suffix = "", label }: CounterProps) {
    const [count, setCount] = useState(0);
    const countRef = useRef(0);
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        const currentRef = elementRef.current;

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };

    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime: number | null = null;
        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Easing function for smooth deceleration
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentCount = Math.floor(easeOutQuart * end);

            if (currentCount !== countRef.current) {
                setCount(currentCount);
                countRef.current = currentCount;
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(end); // Ensure it reaches exact end
            }
        };

        requestAnimationFrame(animate);
    }, [end, duration, isVisible]);

    return (
        <div ref={elementRef} className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
            <div className="text-5xl font-bold text-white mb-2 flex justify-center items-center">
                {count}
                <span className="text-secondary ml-1">{suffix}</span>
            </div>
            <p className="text-gray-300 font-medium tracking-wide uppercase text-sm mt-4">{label}</p>
        </div>
    );
}

export function Counters() {
    return (
        <section className="py-20 bg-primary relative overflow-hidden">
            {/* Background Graphic */}
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none flex items-center justify-center">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-[150%] h-[150%] text-blue-500 fill-current ml-[50%] mt-[-20%] animate-spin-slow">
                    <path d="M45.7,-68.8C59.3,-58.5,70.5,-44.6,78.2,-28.4C85.9,-12.3,90.2,6.1,86.2,22.4C82.1,38.7,69.6,52.9,55,62.8C40.4,72.7,23.6,78.5,5.8,71.2C-12.1,64,-31.1,43.7,-46.8,29.3C-62.5,15,-74.9,6.7,-77.8,-2.8C-80.6,-12.2,-73.9,-22.7,-64.8,-31.7C-55.7,-40.7,-44.2,-48.2,-31.7,-58.9C-19.1,-69.5,-5.5,-83.4,9.2,-94.1C24,-104.9,32.2,-79.1,45.7,-68.8Z" transform="translate(100 100)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <Counter end={10} duration={2000} suffix="+" label="Years of Experience" />
                    <Counter end={250} duration={2500} suffix="+" label="Projects Delivered" />
                    <Counter end={20} duration={2000} suffix="+" label="Professional Developers" />
                    <Counter end={100} duration={2500} suffix="+" label="Happy Clients" />
                </div>
            </div>
        </section>
    );
}
