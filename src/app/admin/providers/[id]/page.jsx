"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function ProviderDetailPage({ params }) {
  const router = useRouter();
  const { id } = params; // ✅ Directly destructure params
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // ✅ Fetch provider details
  const fetchProviderDetails = async () => {
    try {
      const response = await fetch(`/api/admin/providers/${id}`);
      const data = await response.json();
      if (data.success) {
        setProvider(data.data);
      }
    } catch (error) {
      console.error("Error fetching provider:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProviderDetails();
  }, [id]);

  // ✅ Update status
  const handleStatusUpdate = async (newStatus) => {
    try {
      setUpdating(true);
      const res = await fetch(`/api/admin/providers/${provider._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (data.success) {
        setProvider(data.data); // ✅ update instantly
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error updating provider status:", error);
    } finally {
      setUpdating(false);
    }
  };

  // ✅ Loading states
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Provider Not Found
          </h2>
          <Link
            href="/admin/providers"
            className="text-green-600 hover:underline mt-4 block"
          >
            Back to Providers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Provider Review
              </h1>
              <p className="text-gray-600">
                Review provider application details
              </p>
            </div>
            <Link
              href="/admin/providers"
              className="text-green-600 hover:text-green-700"
            >
              ← Back to Providers
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <p className="text-gray-900">{provider.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <p className="text-gray-900">{provider.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Phone
                  </label>
                  <p className="text-gray-900">{provider.phone}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Business Name
                  </label>
                  <p className="text-gray-900">
                    {provider.businessName || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Service Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Service Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Category
                  </label>
                  <p className="text-gray-900">{provider.category}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Sub Category
                  </label>
                  <p className="text-gray-900">{provider.subCategory}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Experience
                  </label>
                  <p className="text-gray-900">{provider.experience}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Location
                  </label>
                  <p className="text-gray-900">{provider.location}</p>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <p className="text-gray-900 bg-gray-50 p-3 rounded">
                  {provider.description}
                </p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Services Offered
                </label>
                <ul className="list-disc list-inside text-gray-900">
                  {provider.services?.map((service, index) => (
                    <li key={index}>{service}</li>
                  ))}
                </ul>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pricing
                </label>
                <div className="bg-gray-50 p-3 rounded">
                  <p>
                    <strong>Type:</strong> {provider.pricing?.type}
                  </p>
                  {provider.pricing?.amount && (
                    <p>
                      <strong>Amount:</strong> {provider.pricing.currency}{" "}
                      {provider.pricing.amount}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Availability
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(provider.availability || {}).map(
                  ([day, schedule]) => (
                    <div
                      key={day}
                      className="flex justify-between items-center p-2 bg-gray-50 rounded"
                    >
                      <span className="capitalize font-medium">{day}</span>
                      <span
                        className={
                          schedule.available ? "text-green-600" : "text-red-600"
                        }
                      >
                        {schedule.available
                          ? `${schedule.from} - ${schedule.to}`
                          : "Unavailable"}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Documents
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {provider.profileImage && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Photo
                    </label>
                    <img
                      src={provider.profileImage}
                      alt="Profile"
                      className="w-32 h-32 object-cover rounded-lg border"
                    />
                  </div>
                )}
                {provider.idDocument && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ID Document
                    </label>
                    <a
                      href={provider.idDocument}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded hover:bg-blue-200"
                    >
                      View Document
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Application Status
              </h3>
              <div className="mb-4">
                <span
                  className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                    provider.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : provider.status === "approved"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {provider.status?.toUpperCase() || "PENDING"}
                </span>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p>
                <strong>Applied:</strong>{" "}
                {provider.createdAt
                  ? new Date(provider.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>
              <p>
                <strong>Last Updated:</strong>{" "}
                {provider.updatedAt
                  ? new Date(provider.updatedAt).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
            {/* Action Buttons */}
            {provider.status === "pending" && (
              <div className="mt-6 space-y-2">
                <button
                  onClick={() => handleStatusUpdate("approved")}
                  disabled={updating}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Approve Provider"}
                </button>
                <button
                  onClick={() => handleStatusUpdate("rejected")}
                  disabled={updating}
                  className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Reject Provider"}
                </button>
              </div>
            )}{" "}
            {provider.status !== "pending" && (
              <div className="mt-6">
                <button
                  onClick={() => handleStatusUpdate("pending")}
                  disabled={updating}
                  className="w-full bg-yellow-600 text-white py-2 px-4 rounded-md hover:bg-yellow-700 disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Reset to Pending"}
                </button>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Rating</span>
                <span className="font-semibold">{provider.rating || 0}/5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Reviews</span>
                <span className="font-semibold">
                  {provider.reviews?.length || 0}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Bookings</span>
                <span className="font-semibold">0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    // </div>
  );
}
