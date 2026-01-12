"use client";
import Link from "next/link";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Hero = () => {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (!service.trim()) return;
    router.push(`/services?query=${service}&location=${location}`);
  };
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden ">
      <div className="absolute inset-0 bg-[#FAFCFB] from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Find Trusted Local{" "}
            <span className="bg-[]-to-r from-primary to-primary-light bg-clip-text text-[#259A69]">
              Service Providers
            </span>{" "}
            Near You
          </h1>

          <p className="text-lg md:text-xl text-[#AFBCB6] mb-8 max-w-2xl mx-auto">
            Connect with verified electricians, plumbers, repairers, and more
            across Nigeria. Quality service, every time.
          </p>
          <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 max-w-3xl mx-auto mb-10 mt-8 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Service input */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  placeholder="What service do you need?"
                  className="w-full pl-12 pr-4 h-14 text-base rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#25A36E] transition"
                />
              </div>

              {/* Location input */}
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your location"
                  className="w-full pl-12 pr-4 h-14 text-base rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#25A36E] transition"
                />
              </div>

              {/* Search button */}
              <button
                onClick={handleSearch}
                className="w-full md:w-auto h-14 px-8 bg-[#25A36E] text-white font-semibold rounded-lg hover:opacity-90 transition-all"
              >
                Search
              </button>
            </div>

            {/* Popular quick filters */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 items-center mt-4 text-sm">
                <span className="text-[#AFBCB6] text-lg">Popular:</span> {["Electrician", "Plumber", "AC Repair", "Carpenter"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => router.push(`/services?query=${item}`)}
                    className="px-3 py-1 bg-[#F3F7F5] text-[#173629] rounded-full hover:bg-[#E6F4EE] transition"
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

       
        </div>
      </div>
    </section>
  );
};

export default Hero;
