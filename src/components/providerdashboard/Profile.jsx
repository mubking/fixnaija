"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, MapPin, Mail, Phone, Calendar, Shield, Save, X } from "lucide-react";

/* ------------------ DUMMY PROVIDER DATA ------------------ */
const initialProvider = {
  avatar: "https://i.pravatar.cc/150?img=5",
  name: "Jane Doe",
  location: "Lagos, Nigeria",
  verified: true,
  memberSince: "Jan 2021",
  specialties: ["Cleaning", "Plumbing", "Electrical"],
  email: "jane@example.com",
  phone: "+2348012345678",
  bio: "I provide professional services with over 5 years of experience.",
};

export default function Profile() {
  const [provider, setProvider] = useState(initialProvider);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(provider);
  const [newSpecialty, setNewSpecialty] = useState("");

  const handleSave = () => {
    setProvider(formData);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setFormData(provider);
    setIsEditing(false);
  };

  const addSpecialty = () => {
    if (newSpecialty.trim() && !formData.specialties.includes(newSpecialty.trim())) {
      setFormData({
        ...formData,
        specialties: [...formData.specialties, newSpecialty.trim()],
      });
      setNewSpecialty("");
    }
  };

  const removeSpecialty = (specialty) => {
    setFormData({
      ...formData,
      specialties: formData.specialties.filter((s) => s !== specialty),
    });
  };

  return (
    <div className="space-y-6 p-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-500">Manage your public profile</p>
        </div>
        {!isEditing ? (
          <button
            className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              className="flex items-center gap-1 px-3 py-2 border rounded hover:bg-gray-100"
              onClick={handleCancel}
            >
              <X className="h-4 w-4" /> Cancel
            </button>
            <button
              className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              onClick={handleSave}
            >
              <Save className="h-4 w-4" /> Save
            </button>
          </div>
        )}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-white shadow rounded-xl p-6">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <img
                  src={provider.avatar}
                  alt={provider.name}
                  className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-200"
                />
                {isEditing && (
                  <button className="absolute bottom-0 right-0 bg-green-600 text-white rounded-full p-2 hover:bg-green-700">
                    <Camera className="h-4 w-4" />
                  </button>
                )}
              </div>
              <h2 className="mt-4 text-xl font-bold">{provider.name}</h2>
              <div className="flex items-center gap-2 mt-2 text-gray-500">
                <MapPin className="h-4 w-4" />
                {provider.location}
              </div>
              {provider.verified && (
                <div className="flex items-center gap-1 mt-3 text-green-600">
                  <Shield className="h-4 w-4" />
                  <span className="text-sm font-medium">Verified Provider</span>
                </div>
              )}
              <div className="flex items-center gap-1 mt-2 text-gray-500">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">Member since {provider.memberSince}</span>
              </div>

              {/* Specialties */}
              <div className="mt-6 pt-6 border-t border-gray-200 w-full">
                <h3 className="text-sm font-semibold mb-3">Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {(isEditing ? formData : provider).specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1 text-sm"
                    >
                      {specialty}
                      {isEditing && (
                        <button onClick={() => removeSpecialty(specialty)}>
                          <X className="h-3 w-3 text-red-500" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                {isEditing && (
                  <div className="flex gap-2 mt-3">
                    <input
                      type="text"
                      placeholder="Add specialty"
                      value={newSpecialty}
                      onChange={(e) => setNewSpecialty(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addSpecialty()}
                      className="flex-1 border rounded px-3 py-1"
                    />
                    <button
                      className="px-3 py-1 border rounded hover:bg-gray-100"
                      onClick={addSpecialty}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Profile Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <div className="bg-white shadow rounded-xl p-6 space-y-6">
            <h3 className="text-lg font-bold">Profile Information</h3>
            <p className="text-gray-500 text-sm">
              Your profile information is visible to customers
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-medium">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  />
                ) : (
                  <div className="flex items-center h-10 px-3 border rounded bg-gray-100">
                    {provider.name}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">Location</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  />
                ) : (
                  <div className="flex items-center h-10 px-3 border rounded bg-gray-100">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" /> {provider.location}
                  </div>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-medium">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  />
                ) : (
                  <div className="flex items-center h-10 px-3 border rounded bg-gray-100">
                    <Mail className="h-4 w-4 mr-2 text-gray-400" /> {provider.email}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">Phone</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  />
                ) : (
                  <div className="flex items-center h-10 px-3 border rounded bg-gray-100">
                    <Phone className="h-4 w-4 mr-2 text-gray-400" /> {provider.phone}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Bio</label>
              {isEditing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  placeholder="Tell customers about yourself..."
                  className="w-full border rounded px-3 py-2"
                />
              ) : (
                <div className="p-3 rounded border bg-gray-100 min-h-[100px]">{provider.bio}</div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
