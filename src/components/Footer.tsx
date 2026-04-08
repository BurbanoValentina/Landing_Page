"use client";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer>
      {/* CTA Banner */}
      <div className="bg-[#8B1932] text-white py-4 px-4 text-center">
        <p className="text-sm font-medium">
          Dakingo – Your Trusted FSSAI Certified Online Bakery for Every Celebration
        </p>
      </div>

      {/* Main footer */}
      <div className="bg-[#FFF5F5] py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            {/* Brand column */}
            <div className="col-span-1">
              <h3
                className="font-bold text-xl text-[#8B1932] mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Dakingo
              </h3>
              <ul className="space-y-1.5 text-xs text-gray-600">
                {["Our Story", "Contact Us", "Loyalty Miles", "Woolla", "Careers"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#8B1932] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Know Us */}
            <div>
              <h4 className="font-bold text-xs mb-4 text-gray-800 uppercase tracking-wide">
                KNOW US
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-600">
                {["Contact Us", "Blog"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#8B1932] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Need Help */}
            <div>
              <h4 className="font-bold text-xs mb-4 text-gray-800 uppercase tracking-wide">
                NEED HELP
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-600">
                {["Cancellation And Refund", "Privacy Policy"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#8B1932] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* More Info 1 */}
            <div>
              <h4 className="font-bold text-xs mb-4 text-gray-800 uppercase tracking-wide">
                MORE INFO
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-600">
                {["Terms And Giftcy", "Custorm Grievance"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#8B1932] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* More Info 2 */}
            <div>
              <h4 className="font-bold text-xs mb-4 text-gray-800 uppercase tracking-wide">
                MORE INFO
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-600">
                {["Coupons & Offers", "Download App"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#8B1932] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Email subscribe */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex gap-2 items-center">
                <input
                  type="email"
                  placeholder="Enter Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-[#8B1932]"
                />
                <button className="bg-[#8B1932] text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-[#721528] transition-colors whitespace-nowrap">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="bg-[#8B1932] text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg hover:bg-[#721528] transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
          </svg>
          Hey, need any help?
        </button>
      </div>
    </footer>
  );
}
