import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadBufferToCloudinary(buffer, originalName) {
  const base64 = `data:image/jpeg;base64,${buffer.toString("base64")}`;
  const cleanName = (originalName || "produto").replace(/\.[^/.]+$/, "");
  const result = await cloudinary.uploader.upload(base64, {
    folder: "queen-store/produtos",
    public_id: `${Date.now()}-${cleanName}`,
    resource_type: "image",
  });
  return result.secure_url;
}
