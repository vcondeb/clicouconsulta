import { ArrowRight } from "lucide-react";
import { Button } from "./button";
export function NavBar(){
    return(
    <header className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
                </div>
                <span className="text-xl font-bold text-gray-900">CarePoint</span>
            </div>
            
            <div className="hidden md:flex items-center gap-1">
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600 rounded-full px-4">
                Home
                </Button>
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600 rounded-full px-4">
                About us
                </Button>
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600 rounded-full px-4">
                Services
                </Button>
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600 rounded-full px-4">
                Blog
                </Button>
            </div>
            
                <Button className="bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 rounded-full px-4 shadow-sm">
                    Contact Us
                    <span className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center ml-2">
                        <ArrowRight className="w-3 h-3 text-white" />
                    </span>
                </Button>
            </nav>
        </header>
)}
   