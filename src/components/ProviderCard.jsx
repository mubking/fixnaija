"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProvidersPage() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProviders() {
      try {
        const res = await fetch("/api/admin/providers?status=approved");
        const data = await res.json();
        if (data.success) setProviders(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProviders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-b-2 border-green-600 rounded-full"></div>
      </div>
    );
  }

  if (providers.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        No approved providers available.
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-16 px-6 bg-[#FAFBFB]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {providers.map((provider) => (
          <div
            key={provider._id}
            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
          >
            {/* IMAGE */}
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
                <div className="flex items-center justify-center h-full text-sm text-gray-400">
                  No profile image
                </div>
              )}

              {provider.status === "approved" && (
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Verified
                </div>
              )}
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <Link href={`/provider/${provider._id}`}>
                <h3 className="font-bold text-lg group-hover:text-green-600">
                  {provider.name}
                </h3>
              </Link>

              <p className="text-sm text-gray-400">{provider.category}</p>

              {/* ⭐ REAL RATING */}
              <div className="flex items-center gap-1 mt-2">
                {provider.rating?.count > 0 ? (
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
                    <span className="text-sm font-semibold">
                      {provider.rating.average.toFixed(1)}
                    </span>
                    <span className="text-sm text-gray-400">
                      ({provider.rating.count})
                    </span>
                  </>
                ) : (
                  <span className="text-sm text-gray-400">
                    No ratings yet
                  </span>
                )}
              </div>

              {/* LOCATION */}
              <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
                <MapPin className="h-4 w-4" />
                {provider.location}
              </div>

              {/* PRICE */}
              <div className="flex items-center justify-between pt-4 border-t mt-4">
                {provider.pricing?.amount ? (
                  <p className="text-lg font-bold text-green-600">
                    ₦{provider.pricing.amount}
                  </p>
                ) : (
                  <p className="text-sm text-gray-400">
                    Price not set
                  </p>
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
    </section>
  );
}
