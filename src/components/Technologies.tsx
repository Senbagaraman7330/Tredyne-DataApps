
import javaImg from "../assets/ourservice/java.webp";
import amazonImg from "../assets/ourservice/amazon.webp";
import amazon2Img from "../assets/ourservice/amazon2.webp";
import awsImg from "../assets/ourservice/aws.webp";
import stormImg from "../assets/ourservice/storm.webp";
import dockerImg from "../assets/ourservice/docker.webp";
import tensorFlowImg from "../assets/ourservice/tensorFlow.webp";
import nodeImg from "../assets/ourservice/node.webp";
import oracleImg from "../assets/ourservice/oracle.webp";
import jmeterImg from "../assets/ourservice/jmeter.webp";
import mongoDBImg from "../assets/ourservice/mongoDB.webp";
import mysqlImg from "../assets/ourservice/mysql.webp";

const technologies = [
    { name: "Java", src: javaImg },
    { name: "Amazon DynamoDB", src: amazonImg },
    { name: "Amazon Redshift", src: amazon2Img },
    { name: "AWS", src: awsImg },
    { name: "Apache Storm", src: stormImg },
    { name: "Docker", src: dockerImg },
    { name: "TensorFlow", src: tensorFlowImg },
    { name: "Node.js", src: nodeImg },
    { name: "Oracle", src: oracleImg },
    { name: "JMeter", src: jmeterImg },
    { name: "MongoDB", src: mongoDBImg },
    { name: "MySQL", src: mysqlImg },
];

export function Technologies() {
    return (
        <section className="py-20 bg-[#F8F9FB] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="flex items-center">
                            <div className="w-2 h-2 bg-blue-500 transform rotate-45"></div>
                            <div className="w-12 h-px bg-blue-500/30"></div>
                        </div>
                        <span className="text-blue-500 font-semibold tracking-wider text-sm uppercase">
                            Our Technologies
                        </span>
                        <div className="flex items-center">
                            <div className="w-12 h-px bg-blue-500/30"></div>
                            <div className="w-2 h-2 bg-blue-500 transform rotate-45"></div>
                        </div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1A237E]">
                        What Technologies We Use
                    </h2>
                </div>

                {/* Technologies Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {technologies.map((tech, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 flex items-center justify-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all duration-300 group hover:-translate-y-1"
                        >
                            <img
                                src={tech.src}
                                alt={tech.name}
                                className="max-h-12 w-auto max-w-full object-contain grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
