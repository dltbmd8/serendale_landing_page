'use client';
import avatar1 from "@/public/images/avatar-1.png"
import avatar2 from "@/public/images/avatar-2.png"
import avatar3 from "@/public/images/avatar-3.png"
import avatar4 from "@/public/images/avatar-4.png"
import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
    {
        text: "“NeuroFlow helped us reduce fraud detection time by 60%.”",
        name: "Anna Smirnova",
        title: "Head of Data, FinTech Corp",
        avatarImg: avatar1,
    },
    {
        text: "“With NeuroFlow, our analytics pipeline became faster and more reliable within weeks.”",
        name: "Michael Turner",
        title: "Chief Technology Officer, SaaSify",
        avatarImg: avatar2,
    },
    {
        text: "“AI-driven insights from NeuroFlow helped our team spot critical risks before they escalated.”",
        name: "Elena Kovalenko",
        title: "Risk Analytics Lead, GlobalBank",
        avatarImg: avatar3,
    },
    {
        text: "“NeuroFlow seamlessly integrated into our existing systems and scaled as our business grew.”",
        name: "David Chen",
        title: "VP of Engineering, CloudScale",
        avatarImg: avatar4,
    },
];

export const Testimonials = () => {
    return(
        <section className="py-20 md:py-24 bg-black">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-5xl md:text-6xl text-white text-center tracking-tighter font-medium">
                    Beyond Expectations.
                </h2>
                <p className="text-white/70 text-lg md:text-xl text-center mt-5 tracking-tight max-w-sm mx-auto">
                    Our revolutionary NeuroFlow have transformed our clients'
                    strategies.
                </p>
                <div className="flex overflow-hidden mt-10 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
                <motion.div 
                    initial={{
                        translateX: '-50%',
                    }}
                    animate={{
                        translateX: '0',
                    }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30,
                    }}
                className="flex gap-5 pr-5 flex-none">
                {[...testimonials, ...testimonials].map((testimonial) => (
                    <div
                     key={testimonial.name} 
                     className="border border-white/15 p-6 md:p-10 rounded-xl bg-[linear-gradient(to_bottom_left,rgb(148,69,255,.3),black)] max-w-xs md:max-w-md flex-none text-white"
                     >
                      <div className="text-lg tracking-tight md:text-2xl">
                          {testimonial.text}
                      </div>
                      <div className="flex items-center gap-3 mt-5">
                       <div className="relative after:content-[''] after:absolute after:inset-0 after:bg-[rgb(140,69,244)] after:mix-blend-soft-light before:content-[''] before:absolute before:inset-0 before:border before:border-white/30 before:z-10 before:rounded-lg">
                            <Image 
                                src={testimonial.avatarImg} 
                                alt={`Avatar for ${testimonial.name}`}
                                className="h-11 w-11 rounded-lg grayscale"
                            />
                        </div>
                        <div className="">
                            <div>{testimonial.name}</div>
                            <div className="text-white/50 text-sm">{testimonial.title}</div>
                        </div>
                      </div>
                    </div>
                ))}
                </motion.div>
             </div>
            </div>
        </section>
    );
};


export default Testimonials;