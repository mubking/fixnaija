"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Star, MapPin, CheckCircle, Search as SearchIcon, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Services() {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [noResultsMessage, setNoResultsMessage] = useState(""); // New state

  const LIMIT = 10;

  // Fetch providers
  const fetchProviders = async (reset = false) => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        search: searchQuery,
        location: location,
        page: page.toString(),
        limit: LIMIT.toString(),
      });

      const res = await fetch(`/api/admin/providers?status=approved&${queryParams.toString()}`);
      const data = await res.json();

      const fetchedProviders = data.data || [];

      if (reset) setProviders(fetchedProviders);
      else setProviders((prev) => [...prev, ...fetchedProviders]);

      setHasMore(fetchedProviders.length === LIMIT);

      // Show no results message
      if (reset && fetchedProviders.length === 0) {
        const message = searchQuery || location
          ? `No providers found for "${searchQuery || ''}" in "${location || 'all locations'}".`
          : "No approved providers available at the moment.";
        setNoResultsMessage(message);
      } else {
        setNoResultsMessage(""); // clear message if results found
      }
    } catch (err) {
      console.error("Error fetching providers:", err);
      if (reset) setProviders([]);
      setNoResultsMessage("Error fetching providers. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchProviders(true);
  }, []);

  // Load more when page changes
  useEffect(() => {
    if (page > 1) fetchProviders();
  }, [page]);

  const handleSearch = () => {
    setPage(1);
    fetchProviders(true);
  };

  const handleLoadMore = () => {
    if (hasMore) setPage((prev) => prev + 1);
  };

  // Deduplicate providers
  const uniqueProviders = Array.from(new Map(providers.map(p => [p._id, p])).values());

  // Loading state
  if (loading && uniqueProviders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-b-2 border-green-600 rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#ffffff]">
      <Navbar />
      <div className="pt-24 pb-16 container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Find Service Providers
        </h1>
        <p className="text-lg text-[#628476] mb-8">
          Browse verified professionals in your area
        </p>

        {/* Search Card */}
        <div className="bg-[#FBFBFB] rounded-2xl shadow-md p-4 md:p-6 mb-2">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 h-12 text-base rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>

            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-12 pr-4 h-12 text-base rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>

            <button
              onClick={handleSearch}
              className="h-12 px-6 rounded-xl bg-green-600 hover:bg-green-700 transition text-white font-medium flex items-center justify-center"
            >
              <SearchIcon className="h-5 w-5 mr-2" /> Search
            </button>

            <button className="h-12 px-6 rounded-xl bg-white border border-gray-300 hover:bg-gray-100 transition flex items-center justify-center">
              <SlidersHorizontal className="h-5 w-5 mr-2" /> Filters
            </button>
          </div>
        </div>

        {/* No results message */}
        {noResultsMessage && (
          <div className="text-center text-gray-500 mb-4">
            {noResultsMessage}
          </div>
        )}

        {/* Providers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {uniqueProviders.map((provider) => (
            <div key={provider._id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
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
                  <div className="absolu  te top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" /> Verified
                  </div>
                )}
              </div>

              <div className="p-6">
                <Link href={`/provider/${provider._id}`}>
                  <h3 className="font-bold text-lg group-hover:text-green-600">{provider.name}</h3>
                </Link>
                <p className="text-sm text-gray-400">{provider.category}</p>

                <div className="flex items-center gap-1 mt-2">
                  {provider.rating?.count > 0 ? (
                    <>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < Math.round(provider.rating.average) ? "fill-orange-500 text-orange-500" : "text-gray-300"}`}
                        />
                      ))}
                      <span className="text-sm font-semibold">{provider.rating.average.toFixed(1)}</span>
                      <span className="text-sm text-gray-400">({provider.rating.count})</span>
                    </>
                  ) : (
                    <span className="text-sm text-gray-400">No ratings yet</span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
                  <MapPin className="h-4 w-4" /> {provider.location}
                </div>

                <div className="flex items-center justify-between pt-4 border-t mt-4">
                  {provider.pricing?.amount ? (
                    <p className="text-lg font-bold text-green-600">₦{provider.pricing.amount}</p>
                  ) : (
                    <p className="text-sm text-gray-400">Price not set</p>
                  )}

                  <Link href={`/providerprofile/${provider._id}`}>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm">View Profile</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {hasMore && !loading && (
          <div className="flex justify-center mt-6">
            <button
              onClick={handleLoadMore}
              className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
            >
              Load More
            </button>
          </div>
        )}

        {loading && uniqueProviders.length > 0 && (
          <p className="text-center mt-4">Loading more...</p>
        )}
      </div>
    </div>
  );
}
