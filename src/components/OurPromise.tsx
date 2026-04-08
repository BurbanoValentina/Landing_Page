import Image from "next/image";

const stats = [
  {
    label: "ON TIME",
    sublabel: "DELIVERY",
    icon: (
      <svg className="w-6 h-6 text-[#8B1932]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    label: "5100+",
    sublabel: "DESIGNS",
    icon: (
      <svg className="w-6 h-6 text-[#8B1932]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" />
      </svg>
    ),
  },
  {
    label: "2 CR+",
    sublabel: "ORDERS",
    icon: (
      <svg className="w-6 h-6 text-[#8B1932]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
        <path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z" />
      </svg>
    ),
  },
  {
    label: "BAKED",
    sublabel: "FRESHN",
    icon: (
      <svg className="w-6 h-6 text-[#8B1932]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M3 11l19-9-9 19-2-8-8-2z" />
      </svg>
    ),
  },
];

const galleryImages = [
  { src: "/images/1.jpeg", alt: "Cake 1" },
  { src: "/images/2.jpeg", alt: "Cake 2" },
  { src: "/images/3.jpeg", alt: "Cake 3" },
  { src: "/images/4.jpeg", alt: "Cake 4" },
  { src: "/images/5.jpeg", alt: "Cake 5" },
  { src: "/images/6.jpeg", alt: "Cake 6" },
];

const avatars = [
  "/images/1.jpeg",
  "/images/2.jpeg",
  "/images/3.jpeg",
  "/images/4.jpeg",
  "/images/5.jpeg",
];

export default function OurPromise() {
  return (
    <section className="py-10 max-w-6xl mx-auto px-6">
      {/* Header */}
      <h2 className="text-2xl font-bold text-gray-800 mb-1">Our Promise</h2>
      <p className="text-gray-400 text-sm mb-6">
        Therts no secret spell – only honest the wark!
      </p>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left card */}
        <div className="flex-1 bg-[#FFF5F5] rounded-3xl p-6 border border-pink-100">
          {/* Italic sub-text */}
          <p className="text-gray-500 text-sm italic mb-6">
            A glinpes roo secret spell – only hocial world!
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {stats.map(({ label, sublabel, icon }) => (
              <div key={label} className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-pink-100">
                  {icon}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-800 leading-tight">{label}</p>
                  <p className="text-[10px] text-gray-500 leading-tight">{sublabel}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Magical Ticket banner */}
          <div className="bg-gradient-to-r from-[#C41E3A] to-[#E8941E] rounded-2xl p-4 flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-yellow-300 rounded-lg flex items-center justify-center shrink-0 shadow">
              <svg className="w-6 h-6 text-yellow-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v3c1.1 0 2 .9 2 2s-.9 2-2 2v3c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-3c-1.1 0-2-.9-2-2s.9-2 2-2V6c0-1.1-.9-2-2-2z"/>
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-xs tracking-widest mb-0.5">THE MAGICAL TICKET</p>
              <p className="text-white/85 text-[11px] leading-snug">
                Add 3 reminders in your account.<br />Win offers worth Rs. 750
              </p>
            </div>
            <button className="bg-white text-[#8B1932] text-[10px] font-bold px-3 py-1.5 rounded-lg shrink-0 hover:bg-gray-100 transition-colors whitespace-nowrap">
              UNLOCK NOW
            </button>
          </div>

          {/* Social followers row */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {avatars.map((src, i) => (
                <div key={i} className="w-7 h-7 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <Image src={src} alt="User" width={28} height={28} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <span className="text-sm text-gray-600 font-medium">Follow us on social!</span>
          </div>
        </div>

        {/* Right: image gallery 2x3 */}
        <div className="w-full lg:w-72 grid grid-cols-2 gap-2">
          {galleryImages.map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden aspect-square bg-gray-100">
              <Image
                src={img.src}
                alt={img.alt}
                width={140}
                height={140}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
