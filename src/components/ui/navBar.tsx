import { ArrowRight } from "lucide-react";
import { Button } from "./button";

function CarePointLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 4L24 4L24 20L16 28L8 20L8 4Z" fill="#6366F1" />
      <path d="M8 4L16 12L24 4" fill="#4F46E5" />
      <path d="M8 4L8 20L16 12L8 4Z" fill="#818CF8" />
    </svg>
  );
}

export function NavBar() {
  return (
    <header className="container mx-auto px-4 py-6">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CarePointLogo />
          <span className="text-xl font-bold text-gray-900">CarePoint</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button className="text-gray-900 font-medium border border-gray-300 rounded-full px-5 py-2 hover:bg-gray-50 transition-colors">
            Home
          </button>
          <button className="text-gray-600 font-medium hover:text-gray-900 transition-colors">
            About us
          </button>
          <button className="text-gray-600 font-medium hover:text-gray-900 transition-colors">
            Services
          </button>
          <button className="text-gray-600 font-medium hover:text-gray-900 transition-colors">
            Blog
          </button>
        </div>

        <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-5 py-2">
          Contact Us
          <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center ml-2">
            <ArrowRight className="w-3 h-3 text-gray-900" />
          </span>
        </Button>
      </nav>
    </header>
  );
}
   