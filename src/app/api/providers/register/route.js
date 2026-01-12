import { dbConnect } from "../../../../lib/mongodb";

import Provider from "../../../../models/Provider";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import fs from "fs";
import path from "path";

// Helper: sanitize text input
const sanitize = (str) => str?.trim()?.replace(/[<>]/g, "") || "";

// Helper: ensure upload directory exists
const ensureUploadDir = () => {
  const uploadDir = path.join(process.cwd(), "public/uploads/providers");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  return uploadDir;
};

// Helper: handle file saving
async function saveFile(file, prefix) {
  if (!file || file.size === 0) return null;

  // Validate file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("File too large (max 5MB)");
  }

  // Validate MIME type
  if (!file.type.startsWith("image/") && prefix === "profile") {
    throw new Error("Invalid image type for profile photo");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const filename = `${prefix}-${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
  const uploadDir = ensureUploadDir();
  const filepath = path.join(uploadDir, filename);
  await writeFile(filepath, buffer);
  return `/uploads/providers/${filename}`;
}

export async function POST(request) {
  await dbConnect();

  try {
    const formData = await request.formData();

    // Extract and sanitize form fields
    const firstName = sanitize(formData.get("firstName"));
    const lastName = sanitize(formData.get("lastName"));
    const email = sanitize(formData.get("email"));
    const phone = sanitize(formData.get("phone"));
    const businessName = sanitize(formData.get("businessName"));
    const category = sanitize(formData.get("category"));
    const subCategory = sanitize(formData.get("subCategory"));
    const experience = sanitize(formData.get("experience"));
    const state = sanitize(formData.get("state"));
    const city = sanitize(formData.get("city"));
    const address = sanitize(formData.get("address"));
    const description = sanitize(formData.get("description"));
    const services = JSON.parse(formData.get("services") || "[]");
    const pricing = JSON.parse(formData.get("pricing") || "{}");
    const availability = JSON.parse(formData.get("availability") || "{}");

    // File uploads
    const profileImage = formData.get("profileImage");
    const idDocument = formData.get("idDocument");

    let profileImagePath = null;
    let idDocumentPath = null;

    // Save files
    if (profileImage && profileImage.size > 0) {
      profileImagePath = await saveFile(profileImage, "profile");
    }

    if (idDocument && idDocument.size > 0) {
      idDocumentPath = await saveFile(idDocument, "id");
    }

    // Check for existing provider
    const existingProvider = await Provider.findOne({ email });
    if (existingProvider) {
      return NextResponse.json(
        {
          success: false,
          message: "A provider with this email already exists.",
        },
        { status: 400 }
      );
    }

    // Create new provider document
    const newProvider = new Provider({
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      email,
      phone,
      businessName,
      category,
      subCategory,
      experience,
      location: `${city}, ${state}`,
      state,
      city,
      address,
      description,
      services,
      pricing,
      availability,
      profileImage: profileImagePath,
      idDocument: idDocumentPath,
      status: "pending",
      verified: false,
      rating: 0,
      reviews: [],
      createdAt: new Date(),
    });

    await newProvider.save();

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully!",
        data: {
          id: newProvider._id,
          name: newProvider.name,
          email: newProvider.email,
          profileImage: newProvider.profileImage,
          status: newProvider.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Error processing application.",
      },
      { status: 500 }
    );
  }
}
