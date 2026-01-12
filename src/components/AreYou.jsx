import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Index = () => {
  return (
      <div className=" bg-[#FFFFFF]">
      {/* Featured Providers */}

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-[#2BB179] from-primary via-primary-light to-primary rounded-3xl p-8 md:p-16 text-center shadow-strong">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Are You a Service Provider?
            </h2>
            <p className="text-lg md:text-xl text-[#A0ECF2] mb-8 max-w-2xl mx-auto">
              Join FixNaija and connect with thousands of customers looking for
              your services. Get verified and start growing your business today.
            </p>
            <button
              size="lg"
              className="bg-[#F97415] rounded hover:bg-accent-light text-[white] h-14 px-8 text-lg shadow-medium flex items-center justify-center mx-auto cursor-pointer"
            >
              List Your Service Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
