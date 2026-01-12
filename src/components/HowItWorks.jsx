import { Search, CheckCircle, Star } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search & Browse",
    description:
      "Find verified service providers in your area by category and location",
  },
  {
    icon: CheckCircle,
    title: "Compare & Choose",
    description:
      "Review ratings, prices, and profiles to find the perfect match",
  },
  {
    icon: Star,
    title: "Book & Review",
    description:
      "Connect with providers and share your experience with the community",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FAFBFB]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How FixNaija Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Finding reliable service providers has never been easier
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative bg-[#FFFFFF] rounded-2xl p-8 shadow-medium hover:shadow-strong transition-shadow"
              >
                <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-[#25A16D] from-primary to-primary-light flex items-center justify-center text-white font-bold text-lg shadow-medium">
                  {index + 1}
                </div>

                <div className="mt-6">
                  <div className="w-14 h-14 rounded-xl bg-[#E8F4EF] flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>

                  <p className="text-[#D4D5CD]">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
