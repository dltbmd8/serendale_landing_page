import React from "react";
import Image from "next/image";

const tabs =[
    {
        icon: "/icons/analytics.svg",
        title: "Real-time Analytics",
        isNew: false,
        backgroundPositionX: 0,
        backgroundPositionY: 0,
        backgroundSizeX: 150,
    },
    {
        icon: "/icons/ai.svg",
        title: "AI-Powered Insights",
        isNew: false,
        backgroundPositionX: 98,
        backgroundPositionY: 100,
        backgroundSizeX: 135,
    },
    {
        icon: "/icons/security.svg",
        title: "Enterprise-grade Security",
        isNew: true,
        backgroundPositionX: 100,
        backgroundPositionY: 27,
        backgroundSizeX: 177,
    },
]; 

const Features = () => {
    return (
        <section className="relative min-h-[320px] bg-black overflow-hidden py-24">
                  {/* Glow */}
        <div className="absolute w-72 h-72 rounded-full bg-blue-500 opacity-30 blur-3xl top-[-30px] left-[190px]" />
        <div className="absolute w-72 h-72 rounded-full bg-pink-500 opacity-20 blur-3xl top-[-30px] right-[120px]" />
        <div className="absolute w-96 h-96 rounded-full bg-blue-500 opacity-10 blur-2xl left-1/2 top-[-30px] left-[590px]" />

        <div className="container mx-auto px-4">
          <p className="text-white text-lg md:text-xl max-w-2xl mx-auto tracking-tight text-center mt-5">
              Features of NeuroFlow
          </p>
          <div className="mt-10 flex flex-col lg:flex-row gap-3">
            {tabs.map((tab) => (
                <div
                    key={tab.title}
                    className="border border-white/15 flex p-2.5 rounded-xl gap-2.5 items-center lg:flex-1"
                >
                    <div className="h-12 w-12 border border-white/15 rounded-lg inline-flex items-center justify-center text-white">
                        <Image
                            src={tab.icon}
                            alt={tab.title}
                            width={20} 
                            height={20} 
                            className="invert brightness-0"
                        />
                    </div>
                    <div className="font-medium text-white">{tab.title}</div>
                    {tab.isNew && (
                        <div className="text-xs rounded-full px-2 py-0.5 bg-[#8c44ff] text-black font-semibold">
                            new
                        </div>
                    )}
                </div>
            ))}
          </div>

        </div>
      </section>
    );
  };

export default Features;