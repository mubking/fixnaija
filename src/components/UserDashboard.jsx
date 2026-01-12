// src/components/UserDashboard.jsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Calendar, Heart, User, LogOut, Trash } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSession, signOut } from "next-auth/react";

const UserDashboard = () => {
  const router = useRouter();
  const toastHook = useToast();
  const { toast: showToast } = typeof toastHook === "object" && toastHook ? toastHook : {};
  const { data: session, status } = useSession();
  const user = session?.user;

  const [profile, setProfile] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState("bookings");
  const [isEditing, setIsEditing] = useState(false);


  // profile edit state
  const [editingPhone, setEditingPhone] = useState("");
  const [editingPassword, setEditingPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // fetchers
  useEffect(() => {
    if (status === "loading") return;

    if (!session?.user) {
      router.push("/login");
      return;
    }

    fetchProfile();
    fetchBookings();
    fetchFavorites();
  }, [status, session]);

  const toast = (opts = {}) => {
    if (typeof showToast === "function") {
      return showToast(opts);
    }
    // fallback to alert
    if (opts.title || opts.description) {
      alert(`${opts.title ? opts.title + " — " : ""}${opts.description || ""}`);
    } else {
      alert("Done");
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
        setEditingPhone(data?.phone === "Not set" ? "" : data?.phone || "");
      } else {
        console.error("Profile fetch non-ok", res.status);
      }
    } catch (err) {
      console.error("Profile error:", err);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      if (res.ok) {
        const data = await res.json();
        setBookings(Array.isArray(data) ? data : []);
      } else {
        console.error("Bookings fetch non-ok", res.status);
      }
    } catch (err) {
      console.error("Bookings error:", err);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await fetch("/api/favorites");
      if (res.ok) {
        const data = await res.json();
        setFavorites(Array.isArray(data) ? data : []);
      } else {
        console.error("Favorites fetch non-ok", res.status);
      }
    } catch (err) {
      console.error("Favorites error:", err);
    }
  };

  // remove favorite
  const removeFavorite = async (providerId) => {
    if (!confirm("Remove this provider from favorites?")) return;
    try {
      const res = await fetch("/api/favorites", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ providerId }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFavorites((prev) => prev.filter((f) => String(f.providerId) !== String(providerId) && String(f.id) !== String(providerId)));
        toast({ title: "Removed", description: "Provider removed from favorites." });
      } else {
        toast({ title: "Error", description: data.message || "Could not remove favorite", variant: "destructive" });
      }
    } catch (err) {
      console.error("Remove favorite error:", err);
      toast({ title: "Error", description: "Server error", variant: "destructive" });
    }
  };

  // profile update
  const handleProfileSave = async () => {
    if (!editingPhone && !editingPassword) {
      toast({ title: "No changes", description: "Nothing to update." });
      return;
    }
    setSavingProfile(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: editingPhone || undefined,
          password: editingPassword || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast({ title: "Saved", description: "Profile updated." });
        await fetchProfile(); // refresh
        setEditingPassword("");
      } else {
        toast({ title: "Error", description: data.message || "Could not update profile", variant: "destructive" });
      }
    } catch (err) {
      console.error("Profile save error:", err);
      toast({ title: "Error", description: "Server error", variant: "destructive" });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.push("/");
    toast({ title: "Signed out", description: "You've been signed out successfully." });
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading your dashboard...
      </div>
    );
  }

  if (!user) return null;

  const TabCard = ({ icon: Icon, label, tabKey }) => (
    <div
      onClick={() => setActiveTab(activeTab === tabKey ? null : tabKey)}
      className={`flex items-center justify-center gap-2 p-4 cursor-pointer rounded-lg border transition-all ${
        activeTab === tabKey ? "border-white bg-white shadow" : "border-gray-200 bg-[#F0F5F3]"
      }`}
    >
      <Icon className="h-5 w-5" />
      <span className="font-medium">{label}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FEFEFE]">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">My Dashboard</h1>
              <p className="text-lg text-[#908476]">Welcome back, {profile?.fullName || user?.name || user.email}</p>
            </div>
            <Button variant="outline" onClick={handleSignOut} className="flex items-center gap-2" style={{ border: "2px solid #DDDDDD" }}>
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </div>

          {/* TABS */}
          <div className="grid grid-cols-3 text-[#74897A] gap-4 max-w-md">
            <TabCard icon={Calendar} label="Bookings" tabKey="bookings" />
            <TabCard icon={Heart} label="Favorites" tabKey="favorites" />
            <TabCard icon={User} label="Profile" tabKey="profile" />
          </div>

          {/* TAB CONTENT */}
          <div className="mt-6 space-y-4">
            {/* BOOKINGS */}
            {activeTab === "bookings" && (
              <div className="space-y-4">
                {bookings.length === 0 ? (
                  <div className="p-8 text-center border rounded-lg bg-white" style={{ border: " 2px solid #DAE7E1 " }}>
                    <p className="text-muted-foreground">No bookings yet</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {bookings.map((booking) => {
                      // Try provider info from bookings.providers first, fallback to booking fields
                      const prov = booking.providers || {};
                      const image = prov.image || booking.providerImage || "/default-profile.png";
                      const name = prov.fullName || prov.service || booking.providerName || booking.providerName || "Provider";
                      const service = prov.service || booking.serviceType || booking.serviceType || "Service";
                      const location = prov.location || booking.address || "Location not set";
                      const price = prov.price ?? booking.estimatedCost ?? prov.pricing?.amount ?? "N/A";
                      const statusLabel = booking.status || "pending";
                      const desc = booking.service_description || booking.description || "";
                      const date = booking.serviceDate ? new Date(booking.serviceDate).toLocaleDateString() : booking.serviceDate || "Date not set";
                      const time = booking.serviceTime || booking.serviceTime || "Time not set";

                      return (
                        <div key={booking.id || booking._id} className="p-6 border rounded-lg bg-white shadow flex flex-col md:flex-row gap-4 md:items-center justify-between">
                          <div className="flex items-start gap-4">
                            <img src={image} alt={name} className="w-28 h-20 rounded object-cover flex-shrink-0" />
                            <div>
                              <h3 className="font-semibold text-lg">{name}</h3>
                              <p className="text-muted-foreground">{service} • {location}</p>
                              <p className="text-sm text-muted-foreground mt-2">{desc}</p>
                              <p className="text-sm text-[#6B6B6B] mt-2">{date} • {time}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 mt-4 md:mt-0">
                            <div className="text-right">
                              <div className="text-sm text-[#6B6B6B]">Estimated</div>
                              <div className="font-semibold">{typeof price === "number" ? `₦${price}` : price}</div>
                            </div>
                            <span className="px-3 py-1 rounded-full text-sm bg-primary/10 text-primary">{statusLabel}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* FAVORITES */}
            {activeTab === "favorites" && (
              <div className="space-y-4">
                {favorites.length === 0 ? (
                  <div className="p-8 text-center border rounded-lg bg-white" style={{ border: " 2px solid #DAE7E1 " }}>
                    <p className="text-muted-foreground">No favorites yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((fav) => {
                      // fav.providers shape from back-end mapping
                      const p = fav.providers || {};
                      const image = p.image || "/default-profile.png";
                      const title = p.fullName || p.service || "Provider";
                      const service = p.service || p.category || "Service";
                      const location = p.location || "Unknown";
                      const price = p.price ?? (p.pricing?.amount ?? "N/A");
                      const providerId = fav.providerId || fav.provider || fav.id;

                      return (
                        <div key={fav.id || providerId} className="p-6 border rounded-lg bg-white shadow flex flex-col">
                          <img src={image} alt={title} className="w-full h-44 mb-4 rounded object-cover" />
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{title}</h3>
                            <p className="text-sm text-muted-foreground">{service} • {p.subCategory || ""}</p>
                            <p className="text-sm text-muted-foreground mt-2">{p.description || ""}</p>
                            <p className="text-primary font-semibold mt-3">₦{price}</p>

                            <div className="text-sm text-[#6B6B6B] mt-2">
                              <div>{location}</div>
                              {p.phone && <div>Phone: {p.phone}</div>}
                              {p.email && <div>Email: {p.email}</div>}
                            </div>
                          </div>

                          <div className="mt-4 flex gap-2">
                            <a href={`/providerprofile/${providerId}`} className="flex-1 text-center bg-green-600 text-white py-2 rounded">View</a>

                            <button
                              onClick={() => removeFavorite(providerId)}
                              className="flex items-center gap-2 px-3 py-2 border border-red-200 rounded text-red-600"
                              aria-label="Remove favorite"
                            >
                              <Trash className="h-4 w-4" /> Remove
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* PROFILE */}
            {activeTab === "profile" && (
  <div className="p-8 border rounded-lg bg-white shadow" style={{ border: "2px solid #DAE7E1" }}>
    <h3 className="text-xl font-semibold mb-4">Profile Information</h3>

    <div className="space-y-4 max-w-md">

      {/* FULL NAME */}
      <div>
        <label className="text-sm text-muted-foreground block">Full Name</label>
        <p className="font-medium">{profile?.fullName || user?.name || "Not set"}</p>
      </div>

      {/* EMAIL */}
      <div>
        <label className="text-sm text-muted-foreground block">Email</label>
        <p className="font-medium">{user.email}</p>
      </div>

      {/* ---------- VIEW MODE ---------- */}
      {!isEditing && (
        <>
          <div>
            <label className="text-sm text-muted-foreground block">Phone</label>
            <p className="font-medium">{profile?.phone || "Not set"}</p>
          </div>

          <button
            onClick={() => {
              setIsEditing(true);
              setEditingPhone(profile?.phone || "");
              setEditingPassword("");
            }}
            className="px-4 py-2 border rounded"
          >
            Edit
          </button>
        </>
      )}

      {/* ---------- EDIT MODE ---------- */}
      {isEditing && (
        <>
          <div>
            <label className="text-sm text-muted-foreground block">Phone</label>
            <input
              value={editingPhone}
              onChange={(e) => setEditingPhone(e.target.value)}
              className="w-full border p-2 rounded"
              placeholder="Enter phone number"
            />
          </div>

          <div>
            <label className="text-sm text-muted-foreground block">New Password</label>
            <input
              value={editingPassword}
              onChange={(e) => setEditingPassword(e.target.value)}
              className="w-full border p-2 rounded"
              placeholder="New password"
              type="password"
            />
          </div>

          <div className="flex gap-3">
            <button
              disabled={savingProfile}
              onClick={async () => {
                await handleProfileSave();
                setIsEditing(false);   // <-- IMPORTANT
              }}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              {savingProfile ? "Saving..." : "Save Changes"}
            </button>

            <button
              onClick={() => {
                setIsEditing(false);
                setEditingPhone("");
                setEditingPassword("");
              }}
              className="px-4 py-2 rounded border"
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  </div>
)}

          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
