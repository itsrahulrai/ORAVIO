import { Truck, RotateCcw, Headset, Smartphone, MapPin } from "lucide-react";

export function TopBar() {
  return (
    <div className="hidden md:block bg-[var(--color-text)] text-white/80 text-xs">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 lg:px-8 py-2">
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5" /> Free Delivery on orders over $150
          </span>
          <span className="flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" /> 30 Days Return &amp; Refund
          </span>
          <span className="flex items-center gap-1.5">
            <Headset className="h-3.5 w-3.5" /> 24/7 Customer Support
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a href="#" className="flex items-center gap-1.5 hover:text-white">
            <Smartphone className="h-3.5 w-3.5" /> Download App
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-white">
            <MapPin className="h-3.5 w-3.5" /> Track Order
          </a>
          <select className="bg-transparent hover:text-white cursor-pointer outline-none">
            <option className="text-black">English</option>
            <option className="text-black">Hindi</option>
            <option className="text-black">Arabic</option>
          </select>
          <select className="bg-transparent hover:text-white cursor-pointer outline-none">
            <option className="text-black">USD</option>
            <option className="text-black">INR</option>
            <option className="text-black">EUR</option>
          </select>
        </div>
      </div>
    </div>
  );
}
