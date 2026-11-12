import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface FAQItem {
    question: string;
    answer: string;
}

interface ServiceFAQProps {
    faqs: FAQItem[];
}

export function ServiceFAQ({ faqs }: ServiceFAQProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-[#F8F9FA]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-4 block">
                        F.A.Q
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#111827]">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-lg p-6 cursor-pointer transition-all duration-300 ${openIndex === index ? 'shadow-md border-l-4 border-blue-600' : 'shadow-sm border border-gray-100'}`}
                            onClick={() => toggleFAQ(index)}
                        >
                            <div className="flex justify-between items-center">
                                <h3 className={`font-semibold text-lg ${openIndex === index ? 'text-blue-600' : 'text-gray-900'}`}>
                                    {faq.question}
                                </h3>
                                <div className="text-gray-400">
                                    {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </div>
                            </div>

                            <div
                                className={`mt-4 text-gray-600 leading-relaxed overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
