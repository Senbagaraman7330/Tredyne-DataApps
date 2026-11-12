import { useState, useEffect } from "react";
import Logo1Png from "../assets/Logo1.webp";

export function SplashLoader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate initial loading time
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    if (!loading) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center transition-opacity duration-500">
            <div className="relative flex items-center justify-center">
                {/* Blinking ring effect */}
                <div className="absolute w-40 h-40 rounded-full border-4 border-secondary/50 animate-ping"></div>
                <div className="absolute w-48 h-48 rounded-full border-2 border-primary/20 animate-pulse"></div>

                {/* Core Logo Icon */}
                <img
                    src={Logo1Png}
                    alt="Tredyne Loading"
                    className="w-24 h-24 object-contain relative z-10 animate-pulse"
                />
            </div>
        </div>
    );
}
