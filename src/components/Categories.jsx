import Link from "next/link";

import { Wrench, Zap, Droplets, Wind, Hammer, Paintbrush } from "lucide-react";

const categories = [
  { icon: Zap, name: "Electrician", count: 124, color: "from-yellow-500 to-orange-500" },
  { icon: Droplets, name: "Plumber", count: 98, color: "from-blue-500 to-cyan-500" },
  { icon: Wind, name: "AC Repair", count: 67, color: "from-sky-500 to-blue-500" },
  { icon: Hammer, name: "Carpenter", count: 84, color: "from-amber-600 to-orange-600" },
  { icon: Wrench, name: "Mechanic", count: 112, color: "from-gray-600 to-gray-700" },
  { icon: Paintbrush, name: "Painter", count: 56, color: "from-purple-500 to-pink-500" },
];

const Categories = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Popular Service Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse by category to find the right professional for your needs
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href="/services"
                className="group bg-card rounded-xl p-6 shadow-soft hover:shadow-medium transition-all hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                
                <p className="text-sm text-muted-foreground">
                  {category.count} providers
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
