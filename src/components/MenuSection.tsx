import { Cake, Gift, IceCream, Cookie } from "lucide-react";

const categories = [
  { label: "CLASSIC", icon: Cake },
  { label: "DOURMET", icon: Gift },
  { label: "DESSERTS", icon: IceCream },
  { label: "COOKIES", icon: Cookie },
];

// Mini icon buttons (left side icons in image)
const FilterIcon = () => (
  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="3" width="7" height="7" rx="1" strokeWidth="2" />
    <rect x="14" y="3" width="7" height="7" rx="1" strokeWidth="2" />
    <rect x="3" y="14" width="7" height="7" rx="1" strokeWidth="2" />
    <rect x="14" y="14" width="7" height="7" rx="1" strokeWidth="2" />
  </svg>
);
const ListIcon = () => (
  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" strokeLinecap="round" />
    <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" strokeLinecap="round" />
    <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const GridIcon = () => (
  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="3" width="4" height="4" rx="0.5" strokeWidth="2" />
    <rect x="10" y="3" width="4" height="4" rx="0.5" strokeWidth="2" />
    <rect x="17" y="3" width="4" height="4" rx="0.5" strokeWidth="2" />
    <rect x="3" y="10" width="4" height="4" rx="0.5" strokeWidth="2" />
    <rect x="10" y="10" width="4" height="4" rx="0.5" strokeWidth="2" />
    <rect x="17" y="10" width="4" height="4" rx="0.5" strokeWidth="2" />
  </svg>
);

export default function MenuSection() {
  return (
    <div className="bg-[#FFF5F5] py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          {/* Left: title + filter icons */}
          <div className="shrink-0">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Menu</h2>
            <p className="text-gray-400 text-sm mb-4">What will you wish for?</p>
            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded hover:bg-gray-100 transition-colors"><FilterIcon /></button>
              <button className="p-1.5 rounded hover:bg-gray-100 transition-colors"><ListIcon /></button>
              <button className="p-1.5 rounded hover:bg-gray-100 transition-colors"><GridIcon /></button>
            </div>
          </div>

          {/* Right: category cards */}
          <div className="flex gap-3 md:gap-4 flex-wrap md:flex-nowrap ml-auto">
            {categories.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className="flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl shadow-sm px-5 py-4 min-w-[80px] hover:shadow-md hover:border-[#8B1932]/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center group-hover:bg-pink-100 transition-colors">
                  <Icon className="w-5 h-5 text-[#8B1932]" />
                </div>
                <span className="text-xs font-bold text-gray-700 tracking-wide">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
