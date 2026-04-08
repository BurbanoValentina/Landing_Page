import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#B01830] overflow-hidden relative py-10">
      {/* Decorative blobs */}
      <div className="absolute top-4 right-16 w-32 h-32 bg-white/10 rounded-full" />
      <div className="absolute bottom-0 right-4 w-20 h-20 bg-white/10 rounded-full" />
      <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/5 rounded-full" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Left: large circular cake */}
          <div className="shrink-0">
            <div className="w-60 h-60 lg:w-72 lg:h-72 rounded-full overflow-hidden border-8 border-white shadow-2xl">
              <Image
                src="/images/hero-cake.jpg"
                alt="Chocolate cake"
                width={288}
                height={288}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>

          {/* Center: text */}
          <div className="flex-1 text-center lg:text-left">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-2"
              style={{ fontFamily: "Georgia, serif" }}
            >
              DECADENT<br />
              CHOCOLATE<br />
              BLISS!
            </h1>
            <p className="text-white/85 text-base mb-6 font-light italic">
              Satify Your Sweest Cravings
            </p>

            {/* Special offer badge */}
            <div className="inline-flex flex-col items-center">
              <span className="text-white/80 text-xs font-semibold mb-1 bg-white/20 px-3 py-0.5 rounded-full">
                Special Offer!
              </span>
              <div className="bg-[#8B1932] text-white font-extrabold text-xl px-8 py-2.5 rounded-full shadow-lg border-2 border-white/30">
                SAVE 20%
              </div>
            </div>
          </div>

          {/* Right: two smaller circular cakes */}
          <div className="hidden lg:flex flex-col gap-5 shrink-0">
            <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <Image
                src="/images/cake-side1.jpg"
                alt="Cake"
                width={144}
                height={144}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <Image
                src="/images/cake-side2.jpg"
                alt="Cake slice"
                width={144}
                height={144}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
