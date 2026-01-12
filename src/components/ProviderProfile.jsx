"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";

import {
  Star,
  MapPin,
  CheckCircle,
  Phone,
  Mail,
  Clock,
  Award,
} from "lucide-react";
import ReviewModal from "./ReviewModal";

const ProviderProfile = () => {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [canReview, setCanReview] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [showReviewModal, setShowReviewModal] = useState(false);

  const toastHook = useToast();
  const toast = (opts = {}) => {
    if (typeof toastHook?.toast === "function") return toastHook.toast(opts);
    if (typeof toastHook?.showToast === "function")
      return toastHook.showToast(
        opts.title || opts.description || "Done",
        opts.variant || "default"
      );
    alert(`${opts.title || ""}\n${opts.description || ""}`);
  };

  // Fetch Provider
  useEffect(() => {
    async function fetchProvider() {
      try {
        setLoading(true);
        const res = await fetch(`/api/admin/providers/${id}`);
        const data = await res.json();
        if (data.success) {
          setProvider(data.data);
          setReviews(data.data.reviews || []);
        } else {
          console.error("Failed to fetch provider:", data.error);
        }
      } catch (err) {
        console.error("Error fetching provider:", err);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchProvider();
  }, [id]);

useEffect(() => {
  async function checkLogin() {
    const res = await fetch("/api/auth/session");
    const session = await res.json();
    setCanReview(!!session?.user);
  }
  checkLogin();
}, []);

  

  // Toggle favorite
  async function toggleFavorite() {
    if (!provider?._id)
      return toast({ title: "Error", description: "Provider not loaded" });

    const sessionRes = await fetch("/api/auth/session");
    const session = await sessionRes.json();

    if (!session?.user) {
      return toast({
        title: "Login required",
        description: "You must be logged in.",
        variant: "destructive",
      });
    }

    try {
      const res = await fetch("/api/favorites/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ providerId: provider._id }),
      });
      const data = await res.json();

      if (data.added || data.favorite === true)
        toast({ title: "Added", description: "Provider saved to favorites." });
      else if (data.removed || data.favorite === false)
        toast({
          title: "Removed",
          description: "Provider removed from favorites.",
          variant: "destructive",
        });
      else toast({ title: "Done", description: "Favorite toggled." });
    } catch (err) {
      console.error(err);
      toast({ title: "Error", description: "Failed to toggle favorite" });
    }
  }

  // Submit booking
  async function submitBooking() {
    if (!serviceType || !address || !bookingDate || !bookingTime) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const sessionRes = await fetch("/api/auth/session");
      const session = await sessionRes.json();
      if (!session?.user) return alert("You must be logged in to book.");

      const payload = {
        customerName: session.user.name,
        customerEmail: session.user.email,
        customerPhone: session.user.phone || "N/A",
        providerId: provider._id,
        providerName: provider.name,
        providerCategory: provider.category,
        serviceType,
        serviceDate: bookingDate,
        serviceTime: bookingTime,
        description,
        address,
        urgency: "normal",
        estimatedCost: provider.pricing?.amount || 0,
      };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!data.success)
        return alert(data.message || "Failed to create booking");

      setShowBookingModal(false);

      const phone = (provider.phone || "").replace(/[^0-9]/g, "");
      const msg = encodeURIComponent(
        `Hello ${provider.name}, I just booked your service for ${bookingDate} at ${bookingTime}.`
      );

      if (!phone)
        return toast({
          title: "Booked",
          description: "Booking created. Provider phone missing.",
        });

      window.location.href = `https://wa.me/${phone}?text=${msg}`;
    } catch (err) {
      console.error(err);
      alert("Booking error");
    }
  }

  // Refresh reviews
  async function fetchReviews() {
    if (!provider?._id) return;
    const res = await fetch(`/api/reviews/get?providerId=${provider._id}`);
    const data = await res.json();
    if (data.success) setReviews(data.reviews);
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-b-2 border-green-600 rounded-full"></div>
      </div>
    );

  if (!provider)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Provider not found.</p>
      </div>
    );

  const formatAvailability = (availability) => {
    if (!availability) return "Not specified";
    const days = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ];
    const openDays = days.filter((day) => availability[day]?.available);
    if (openDays.length === 0) return "Closed";

    const start = availability[openDays[0]].from;
    const end = availability[openDays[0]].to;
    const sameHours = openDays.every(
      (d) => availability[d].from === start && availability[d].to === end
    );
    if (sameHours) {
      const first = openDays[0].slice(0, 3).toUpperCase();
      const last = openDays[openDays.length - 1].slice(0, 3).toUpperCase();
      return openDays.length > 1
        ? `${first}-${last}, ${start} - ${end}`
        : `${first}, ${start} - ${end}`;
    }
    return openDays
      .map(
        (d) =>
          `${d.charAt(0).toUpperCase() + d.slice(1, 3)}: ${
            availability[d].from
          } - ${availability[d].to}`
      )
      .join(", ");
  };
  const availabilityString = formatAvailability(provider.availability);

  return (
    <div className="min-h-screen bg-[#FCFDFC]">
      <Navbar />
      <div className="pt-24 pb-16 container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-2xl bg-[#F7F9F8] flex items-center justify-center text-6xl flex-shrink-0 overflow-hidden">
                  {provider.profileImage ? (
                    <img
                      src={provider.profileImage}
                      alt={provider.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    provider.name[0]
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h1 className="text-3xl font-bold text-black mb-1">
                        {provider.name}
                      </h1>
                      <p className="text-lg text-gray-400">
                        {provider.category || "Service Provider"}
                      </p>
                    </div>
                    {provider.status === "approved" && (
                      <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2">
                        <CheckCircle size={16} />
                        Verified
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.round(provider.rating?.average || 0)
                            ? "fill-orange-500 text-orange-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 font-semibold text-foreground">
                      {provider.rating?.average?.toFixed(1) || 0}
                    </span>
                    <span className="text-gray-400 ml-1">
                      ({reviews.length} reviews)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-400 mt-2">
                    <MapPin size={14} /> {provider.location || "Unknown"}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-500 leading-relaxed">
                {provider.description}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow">
              <h2 className="text-2xl font-bold mb-4">Services Offered</h2>
              <div className="grid grid-cols-2 gap-3">
                {provider.services?.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-3 rounded-lg bg-[#F7F9F8]"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow sticky top-24">
              <p className="text-sm text-gray-400 mb-1">Starting from</p>
              {/* <div className="flex items-center justify-between pt-4 border-t mt-4"> */}
              {provider.pricing?.amount ? (
                <p className="text-lg font-bold text-green-600">
                  ₦{provider.pricing.amount}
                </p>
              ) : (
                <p className="text-sm text-gray-400">Price not set</p>
              )}
              {/* </div> */}
              <button
                onClick={() => setShowBookingModal(true)}
                className="w-full mt-3 bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Contact Provider
              </button>
              <button
                onClick={toggleFavorite}
                className="w-full mt-2 border border-gray-400 rounded-2xl h-12"
              >
                Save to Favorites
              </button>

              <div className="space-y-4 pt-6 border-t mt-5">
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-green-600" />
                  {provider.phone}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-green-600" />
                  {provider.email}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock size={16} className="text-green-600" />
                  {availabilityString}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Award size={16} className="text-green-600" />
                  {provider.experience} experience
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Review Modal */}
        <ReviewModal
          provider={provider}
          reviews={reviews}
          fetchReviews={fetchReviews}
          canReview={canReview}
        />

        {/* Booking Modal */}
        {showBookingModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Book This Provider</h2>
              <label className="block mb-1 text-sm font-semibold">
                Service Type
              </label>
              <input
                type="text"
                className="w-full border p-2 rounded mb-4"
                onChange={(e) => setServiceType(e.target.value)}
                placeholder="E.g. Painting, AC Repair"
              />
              <label className="block mb-1 text-sm font-semibold">
                Address
              </label>
              <input
                type="text"
                className="w-full border p-2 rounded mb-4"
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Where should the provider come?"
              />
              <label className="block mb-1 text-sm font-semibold">
                Select Date
              </label>
              <input
                type="date"
                className="w-full border p-2 rounded mb-4"
                onChange={(e) => setBookingDate(e.target.value)}
              />
              <label className="block mb-1 text-sm font-semibold">
                Select Time
              </label>
              <input
                type="time"
                className="w-full border p-2 rounded mb-4"
                onChange={(e) => setBookingTime(e.target.value)}
              />
              <label className="block mb-1 text-sm font-semibold">
                Description (optional)
              </label>
              <textarea
                className="w-full border p-2 rounded mb-4"
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue..."
              />
              <button
                onClick={submitBooking}
                className="w-full bg-green-600 text-white py-2 rounded"
              >
                Confirm Booking
              </button>
              <button
                onClick={() => setShowBookingModal(false)}
                className="w-full mt-2 text-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProviderProfile;
