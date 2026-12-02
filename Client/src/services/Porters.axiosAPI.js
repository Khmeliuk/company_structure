// axiosAPI.js
import axios from "axios";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME; // або впишіть рядком
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_PRESET; // наприклад, "employees_preset"

export const uploadEmployeePhoto = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      formData,
    );
    // Повертаємо пряме HTTPS-посилання на оптимізоване фото
    return response.data.secure_url;
  } catch (error) {
    console.error("Помилка завантаження в Cloudinary:", error);
    throw new Error("Не вдалося завантажити фото");
  }
};
