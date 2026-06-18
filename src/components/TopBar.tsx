import { Facebook, Twitter, Dribbble, Linkedin } from "lucide-react";

export function TopBar() {
    return (
        <div className="bg-secondary text-white py-2 px-4 md:px-8 text-sm flex justify-between items-center w-full z-50 relative">
            <div className="flex items-center space-x-4">
                <a href="mailto:info@tredyne.com" className="hover:text-gray-200 transition-colors">
                    info@tredyne.com
                </a>
            </div>
            <div className="flex items-center space-x-4">
                <a href="#" className="hover:text-gray-200 transition-colors">
                    <Facebook size={16} />
                </a>
                <a href="#" className="hover:text-gray-200 transition-colors">
                    <Twitter size={16} />
                </a>
                <a href="#" className="hover:text-gray-200 transition-colors">
                    <Dribbble size={16} />
                </a>
                <a href="#" className="hover:text-gray-200 transition-colors">
                    <Linkedin size={16} />
                </a>
            </div>
        </div>
    );
}
