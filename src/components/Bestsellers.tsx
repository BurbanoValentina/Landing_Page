import Image from "next/image";
import { Heart, ChevronDown, Star } from "lucide-react";

const products = [
  {
    name: "Rich Chroctate Truffle Tuffle Cake",
    price: 500,
    rating: 4,
    reviews: "1Rev(note)",
    reviewCount: 500,
    img: "/images/truffle-cake.jpg",
  },
  {
    name: "Checo Chip Truffle Cake Cake",
    price: 509,
    rating: 4,
    reviews: "1Rev(note)",
    reviewCount: 300,
    img: "/images/choco-chip-cake.jpg",
  },
  {
    name: "Tropical Fruit N Almond Cake Cake",
    price: 509,
    rating: 4,
    reviews: "5Rev(note)",
    reviewCount: 100,
    img: "/images/fruit-cake.jpg",
  },
  {
    name: "Rich Buttenscoch Crunch Cairte Cake",
    price: 399,
    rating: 4,
    reviews: "1Rev(note)",
    reviewCount: 300,
    img: "/images/butterscotch-cake.jpg",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${i <= count ? "fill-yellow-400 text-yellow-400" : "text-gray-200 fill-gray-200"}`}
        />
      ))}
    </div>
  );
}

export default function Bestsellers() {
  return (
    <section className="py-10 bg-[#FFF5F5]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
          Bestsellers from Across the Country
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Image + heart */}
              <div className="relative h-40 md:h-48 bg-gray-100">
                <Image
                  src={product.img}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                <button className="absolute top-2.5 left-2.5 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                  <Heart className="w-3.5 h-3.5 text-[#8B1932] fill-[#8B1932]" />
                </button>
              </div>

              {/* Info */}
              <div className="p-3">
                <h3 className="text-xs font-semibold text-gray-800 leading-tight mb-2 line-clamp-2 min-h-[30px]">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#8B1932] font-bold text-sm">₹{product.price}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-gray-400 text-[10px]">5 Stars</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <StarRating count={product.rating} />
                      <span className="text-gray-400 text-[10px]">{product.reviewCount}</span>
                    </div>
                  </div>
                  <button className="w-8 h-8 bg-[#8B1932] rounded-full flex items-center justify-center shadow-sm hover:bg-[#721528] transition-colors shrink-0">
                    <ChevronDown className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="flex justify-end mt-6">
          <a
            href="#"
            className="bg-[#8B1932] text-white text-sm font-bold px-8 py-2.5 rounded-full hover:bg-[#721528] transition-colors"
          >
            VIEW ALL
          </a>
        </div>
      </div>
    </section>
  );
}
