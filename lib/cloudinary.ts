// lib/cloudinary.ts
export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  // Apna Cloudinary preset yahan dalein (Cloudinary Dashboard > Settings > Upload > Upload presets)
  formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "ml_default"); 

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";
  
  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || "Failed to upload image");
  
  return data.secure_url; // Yeh URL aap Firestore mein save karenge
}
// Adds automatic format and quality optimization to Cloudinary delivery URLs.
// Does not modify the original URL stored in Firestore.
export function optimizeCloudinaryImageUrl(
  url: string | undefined | null
): string {
  if (!url || !url.includes("/image/upload/")) {
    return url || "";
  }

  if (/\/image\/upload\/[^/]*f_auto/.test(url)) {
    return url;
  }

  return url.replace(
    "/image/upload/",
    "/image/upload/f_auto,q_auto/"
  );
}
