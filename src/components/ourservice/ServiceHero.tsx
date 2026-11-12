

interface ServiceHeroProps {
    title: string;
    breadcrumb: string;
}

export function ServiceHero({ title, breadcrumb }: ServiceHeroProps) {
    return (
        <div className="relative pt-24 pb-12 md:pt-32 md:pb-24 overflow-hidden bg-slate-900 border-b border-white/10">
            {/* Background with gradient and abstract elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-[#0a1128] to-slate-900 opacity-90"></div>

            {/* Abstract circles / decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
                    {title}
                </h1>
                <div className="flex items-center justify-center space-x-2 text-sm md:text-base font-medium">
                    <span className="text-gray-400">Tredyne Technology</span>
                    <span className="text-gray-500">/</span>
                    <span className="text-blue-400">{breadcrumb}</span>
                </div>
            </div>
        </div>
    );
}
