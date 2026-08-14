export async function UploadImageUrl(url) {
  const formData = new FormData();
  formData.append("file", url);
  formData.append("upload_preset", "ml_default");
  // formData.append("cloud_name", "dpaxenomu");
  const uploadImage = await fetch(
    "https://api.cloudinary.com/v1_1/dpaxenomu/image/upload",
    {
      method: "POST",
      body: formData,
    },
  );
  if (!uploadImage.ok) {
    throw new Error("Upload to Cloudinary failed");
  }
  const uploadData = await uploadImage.json();
  const imageUrl = uploadData.secure_url;
  return imageUrl;
}
