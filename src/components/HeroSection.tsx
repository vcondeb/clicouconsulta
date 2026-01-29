import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Heart } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-white overflow-hidden">
      {/* Header */}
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

      {/* Hero Content */}
      <div className="container mx-auto px-4 pt-12 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
                                                <div className="flex items-center gap-2 text-blue-600">
                                                  <span className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                                                    <Heart className="w-3.5 h-3.5 fill-white text-white" />
                                                  </span>
                                                  <span className="text-sm font-medium">Your health, your choice</span>
                                                </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Secure Your Doctor Visit{" "}
              <span className="text-blue-600">Anytime, Anywhere</span>
            </h1>
            
            <p className="text-gray-600 text-lg max-w-md">
              Easily schedule a medical consultation with your preferred doctor at a time that suits you best.
            </p>
            
                        <div className="flex items-center gap-4">
                          <Button className="bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 rounded-full px-6 py-6 shadow-sm">
                            Contact Us
                            <span className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center ml-2">
                              <ArrowRight className="w-4 h-4 text-white" />
                            </span>
                          </Button>
                          <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow">
                            <Play className="w-5 h-5 text-blue-600 fill-blue-600" />
                          </button>
                        </div>

            {/* Doctor Cards */}
            <div className="flex flex-wrap gap-4 pt-8">
              {/* Latest visited doctors card */}
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <p className="text-xs text-gray-500 mb-2">Latest visited doctors</p>
                <div className="flex -space-x-2 mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center text-xs font-medium">D1</div>
                  <div className="w-10 h-10 rounded-full bg-green-200 border-2 border-white flex items-center justify-center text-xs font-medium">D2</div>
                  <div className="w-10 h-10 rounded-full bg-purple-200 border-2 border-white flex items-center justify-center text-xs font-medium">D3</div>
                </div>
                <p className="text-xs text-gray-600">
                  More than <span className="font-semibold">5k doctors</span><br />
                  at your services
                </p>
              </div>

              {/* Video call preview card */}
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-3 shadow-lg w-32 h-40 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/30"></div>
                  </div>
                </div>
              </div>

              {/* Statistics card */}
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <p className="text-xs text-gray-500 mb-3">Statistical</p>
                <div className="relative w-20 h-20 mx-auto">
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="#e5e7eb"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="#3b82f6"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${0.96 * 2 * Math.PI * 32} ${2 * Math.PI * 32}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-gray-900">96%</span>
                  </div>
                </div>
                <p className="text-xs text-center text-blue-600 mt-2">Successful Diagnosis</p>
              </div>
            </div>
          </div>

          {/* Right Content - Doctor Image */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Background blob */}
              <div className="absolute -top-10 -right-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-100 to-blue-200 rounded-full opacity-50"></div>
              
              {/* Doctor placeholder */}
              <div className="relative z-10 flex justify-center">
                <div className="w-80 h-[500px] bg-gradient-to-b from-blue-100 to-blue-200 rounded-t-full flex items-end justify-center overflow-hidden">
                  <div className="text-center pb-8">
                    <div className="w-32 h-32 bg-blue-300 rounded-full mx-auto mb-4"></div>
                    <div className="w-48 h-64 bg-white rounded-t-3xl"></div>
                  </div>
                </div>
              </div>

                            {/* 100k+ badge - circular glassmorphism style */}
                            <div className="absolute top-20 right-0">
                              <div className="relative">
                                <div className="w-28 h-28 rounded-full bg-blue-600 flex flex-col items-center justify-center text-white shadow-lg">
                                  <p className="text-2xl font-bold">100k+</p>
                                  <p className="text-xs opacity-80">Satisfied patients</p>
                                </div>
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full"></div>
                                <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-blue-300 rounded-full"></div>
                              </div>
                            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12 shadow-inner">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-blue-600">15</p>
              <p className="text-gray-600 mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">100+</p>
              <p className="text-gray-600 mt-1">Expert doctors</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">200+</p>
              <p className="text-gray-600 mt-1">Medical Staff</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">400+</p>
              <p className="text-gray-600 mt-1">Patient Capacity</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Visual Appointment */}
          <div className="flex gap-6">
            <div className="w-48 h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex-shrink-0 relative overflow-hidden">
              <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                12:34 Min
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex justify-center gap-2">
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
                <div className="w-8 h-8 bg-red-500 rounded-full"></div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Visual Appointment</h3>
              <div className="space-y-4">
                <span className="inline-block text-xs text-gray-500 border border-gray-200 rounded-full px-3 py-1">Easy to use</span>
                
                <div className="flex items-start gap-3">
                  <p className="text-gray-600 text-sm">Give yourself at least 10-15 minutes for paperwork.</p>
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <p className="text-gray-600 text-sm font-medium">Be honest</p>
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <p className="text-gray-600 text-sm font-medium">Ask for clarity</p>
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <p className="text-gray-600 text-sm font-medium">At least 10-15 minutes</p>
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Online Services */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Online Services</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                <span className="text-gray-700">Video/audio calls with...</span>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                <span className="text-gray-700">24/7 Availability</span>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                <span className="text-gray-700">Reminders & Notifications</span>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                <span className="text-gray-700">Prescription Services</span>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
