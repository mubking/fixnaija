import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, CheckCircle } from "lucide-react";

async function getProviders(page = 1) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/admin/providers?page=${page}`,
    { cache: "no-store" }
  );
  return res.json();
}

export default async function ProvidersPage({ searchParams }) {
  const page = Number(searchParams?.page) || 1;
  const { data: providers, totalPages } = await getProviders(page);

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {providers.map((provider) => (
          <div
            key={provider._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <div className="relative h-48 bg-gray-100">
              {provider.profileImage ? (
                <Image
                  src={provider.profileImage}
                  alt={provider.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No profile image
                </div>
              )}

              <span className="absolute top-4 right-4 bg-green-600 text-white text-xs px-3 py-1 rounded-full flex gap-1 items-center">
                <CheckCircle size={12} /> Verified
              </span>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-lg">{provider.name}</h3>
              <p className="text-sm text-gray-400">{provider.category}</p>

              <div className="flex items-center gap-1 mt-2">
                {provider.rating.count > 0 ? (
                  <>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.round(provider.rating.average)
                            ? "fill-orange-500 text-orange-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-sm">
                      {provider.rating.average.toFixed(1)} (
                      {provider.rating.count})
                    </span>
                  </>
                ) : (
                  <span className="text-sm text-gray-400">
                    No ratings yet
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 text-sm text-gray-400 mt-2">
                <MapPin size={14} />
                {provider.location}
              </div>

              <div className="mt-4 flex justify-between items-center">
                {provider.pricing?.amount ? (
                  <span className="font-bold text-green-600">
                    ₦{provider.pricing.amount}
                  </span>
                ) : (
                  <span className="text-sm text-gray-400">
                    Price not set
                  </span>
                )}

                <Link href={`/providerprofile/${provider._id}`}>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm">
                    View Profile
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-3 mt-10">
        {[...Array(totalPages)].map((_, i) => (
          <Link key={i} href={`/providers?page=${i + 1}`}>
            <button className="px-4 py-2 border rounded-md">
              {i + 1}
            </button>
          </Link>
        ))}
      </div>
    </section>
  );
}
