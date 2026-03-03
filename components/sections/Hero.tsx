import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-screen pb-[400px] bg-black overflow-hidden">

        {/* Glow */}
        <div className="absolute w-72 h-72 rounded-full bg-blue-500 opacity-30 blur-3xl top-[520px] left-[190px]" />
        <div className="absolute w-72 h-72 rounded-full bg-pink-500 opacity-20 blur-3xl bottom-0 right-[120px]" />
        <div className="absolute w-96 h-96 rounded-full bg-blue-500 opacity-10 blur-2xl left-1/2 top-[520px] left-[590px]" />

        {/* Content */}
        <div className="relative z-20 pt-[140px] text-center">
            <h1 className="font-montserrat font-medium text-[80px] leading-none tracking-[0.02em] bg-gradient-to-r from-[#FF3BFF] via-[#ECBFBF] to-[#D94FD5] bg-clip-text text-transparent">
            AI that turns data
            </h1>

            <p className="font-montserrat font-medium text-[80px] leading-none text-white">
            into decisions.
            </p>

            <p className="mt-6 text-white text-lg leading-relaxed max-w-[640px] mx-auto">
            Real-time analytics, predictive models and enterprise-grade security — all in one intelligent platform
            </p>

            <div className="mt-8 flex justify-center gap-4">
            <button className="relative p-[1px] rounded-full bg-gradient-to-r from-[#FF3BFF] via-[#ECBFBF] to-[#D94FD5]">
                <span className="block px-6 py-3 rounded-full bg-black text-white">
                Get started
                </span>
            </button>

            <button className="px-6 py-3 rounded-full border border-white bg-black text-white">
                Read more
            </button>
            </div>
        </div>

        {/* Illustration */}
        <Image
            src="/images/illustration.webp"
            alt="Hero illustration"
            width={1350}
            height={319}
            priority
            className="absolute left-1/2 bottom-[0px] -translate-x-1/2 z-10"
        />
        </section>
    );
  }
