import { Quote, Star } from "lucide-react";

export function Testimonials() {
    const testimonials = [
        {
            id: 1,
            name: "Ankit Sharma",
            location: "Delhi, India",
            text: "Tredyne transformed our supply chain with their innovative solutions. Their expertise is unmatched and the support team is incredible.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80"
        },
        {
            id: 2,
            name: "Ritu Mehra",
            location: "Mumbai, India",
            text: "The web application they built for us exceeded all expectations. It's fast, secure, and exactly what our users needed. Highly recommended!",
            rating: 5,
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80"
        },
        {
            id: 3,
            name: "James Wilson",
            location: "London, UK",
            text: "Their cloud migration services saved us countless hours and reduced our operational costs significantly. A truly global standard team.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80"
        }
    ];

    return (
        <section className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-2 block">
                        [ Testimonials ]
                    </span>
                    <h2 className="text-4xl font-bold text-primary mb-6">What Our Clients Say</h2>
                    <p className="text-gray-600 text-lg">
                        Hear from our satisfied clients about how we've helped them achieve their business goals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-gray-50 p-8 rounded-2xl relative group hover:bg-primary transition-colors duration-500 shadow-sm hover:shadow-xl"
                        >
                            <Quote className="absolute top-6 right-6 text-gray-200 w-12 h-12 group-hover:text-white/10 transition-colors" />

                            <div className="flex space-x-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={18} className="text-secondary fill-secondary" />
                                ))}
                            </div>

                            <p className="text-gray-600 italic mb-8 relative z-10 group-hover:text-gray-300 transition-colors">
                                "{testimonial.text}"
                            </p>

                            <div className="flex items-center">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full object-cover border-2 border-white group-hover:border-secondary transition-colors"
                                />
                                <div className="ml-4">
                                    <h4 className="font-bold text-primary group-hover:text-white transition-colors">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">{testimonial.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
