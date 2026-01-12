"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Edit,
  Trash2,
  Pause,
  Play,
} from "lucide-react";

/* ------------------ DUMMY DATA ------------------ */

const categories = ["Photography", "Cleaning", "Beauty", "Repair"];

const initialServices = [
  {
    id: "1",
    title: "Professional Portrait Session",
    description: "High-quality studio and outdoor portrait photography.",
    category: "Photography",
    price: 150,
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
    status: "active",
    bookings: 12,
  },
  {
    id: "2",
    title: "Home Deep Cleaning",
    description: "Thorough cleaning for apartments and houses.",
    category: "Cleaning",
    price: 50,
    location: "Abuja, Nigeria",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
    status: "paused",
    bookings: 5,
  },
];

export default function ServicesPage() {
  const [services, setServices] = useState(initialServices);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    location: "",
  });

  const openModal = (service = null) => {
    if (service) {
      setEditing(service);
      setForm(service);
    } else {
      setEditing(null);
      setForm({
        title: "",
        description: "",
        category: "",
        price: "",
        location: "",
      });
    }
    setIsOpen(true);
  };

  const saveService = () => {
    if (!form.title || !form.price || !form.category) return;

    if (editing) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === editing.id ? { ...s, ...form } : s
        )
      );
    } else {
      setServices((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          ...form,
          price: Number(form.price),
          image:
            "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
          status: "draft",
          bookings: 0,
        },
      ]);
    }
    setIsOpen(false);
  };

  const toggleStatus = (id) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "active" ? "paused" : "active" }
          : s
      )
    );
  };

  const deleteService = (id) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Services</h1>
          <p className="text-gray-500">Manage your service offerings</p>
        </div>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded"
        >
          <Plus size={16} /> Add Service
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="border rounded overflow-hidden"
          >
            <img
              src={service.image}
              className="h-48 w-full object-cover"
            />
            <div className="p-4 space-y-3">
              <div className="flex justify-between">
                <h3 className="font-semibold">{service.title}</h3>
                <span className="text-xs px-2 py-1 border rounded">
                  {service.status}
                </span>
              </div>

              <p className="text-sm text-gray-500">
                {service.description}
              </p>

              <div className="flex justify-between text-sm">
                <span>${service.price}</span>
                <span>{service.bookings} bookings</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => openModal(service)}
                  className="p-2 border rounded"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => toggleStatus(service.id)}
                  className="p-2 border rounded"
                >
                  {service.status === "active" ? (
                    <Pause size={14} />
                  ) : (
                    <Play size={14} />
                  )}
                </button>
                <button
                  onClick={() => deleteService(service.id)}
                  className="p-2 border rounded text-red-600"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-full max-w-md space-y-4">
            <h2 className="text-lg font-semibold">
              {editing ? "Edit Service" : "Add Service"}
            </h2>

            <input
              placeholder="Title"
              className="w-full border p-2"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <textarea
              placeholder="Description"
              className="w-full border p-2"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <select
              className="w-full border p-2"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Price"
              className="w-full border p-2"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={saveService}
                className="px-4 py-2 bg-black text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
