import { ShoppingCart, Heart, User, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyan-400">
            Yu Store
          </h1>
          <p className="text-xs text-slate-400">
            by Yu Services
          </p>
        </div>

        <div className="hidden md:flex items-center gap-8 text-slate-300">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">Categories</a>
          <a href="#">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <Heart />
          <ShoppingCart />
          <User />
          <Menu />
        </div>
      </div>
    </nav>
  );
}