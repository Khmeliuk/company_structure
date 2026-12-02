import {
  Briefcase,
  Camera,
  Car,
  FileText,
  Loader2,
  Phone,
  Plus,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { uploadEmployeePhoto } from "../services/Porters.axiosAPI";

const EmployeeForm = ({ onSave, initialData, onCancel }) => {
  const fileInputRef = useRef(null);

  const [employee, setEmployee] = useState({
    id: initialData?.id || `emp-${Date.now()}`,
    firstName: initialData?.firstName || initialData?.name?.split(" ")[0] || "",
    lastName: initialData?.lastName || initialData?.name?.split(" ")[1] || "",
    position: initialData?.position || "",
    phone: initialData?.phone || "",
    photo: initialData?.photo || "", // Зберігаємо існуюче фото або порожній рядок
    hasCompanyCar: initialData?.hasCar || initialData?.hasCompanyCar || false,
    carModel:
      initialData?.carModel || initialData?.carInfo?.split(" (")[0] || "",
    carNumber:
      initialData?.carNumber ||
      initialData?.carInfo?.split("(")[1]?.replace(")", "") ||
      "",
    notes: initialData?.notes || [],
  });

  const [currentNote, setCurrentNote] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEmployee((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Обробка вибору та завантаження фото в Cloudinary
  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Будь ласка, виберіть файл зображення");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Максимальний розмір фото — 5 МБ");
      return;
    }

    try {
      setIsUploading(true);
      const uploadedUrl = await uploadEmployeePhoto(file);
      setEmployee((prev) => ({ ...prev, photo: uploadedUrl }));
    } catch (error) {
      console.error("Помилка завантаження фото:", error);
      alert("Не вдалося завантажити фото. Перевірте налаштування Cloudinary.");
    } finally {
      setIsUploading(false);
      // Очищаємо інпут, щоб можна було завантажити той самий файл повторно
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemovePhoto = () => {
    setEmployee((prev) => ({ ...prev, photo: "" }));
  };

  const addNote = () => {
    if (currentNote.trim()) {
      setEmployee((prev) => ({
        ...prev,
        notes: [...prev.notes, currentNote.trim()],
      }));
      setCurrentNote("");
    }
  };

  const removeNote = (index) => {
    setEmployee((prev) => ({
      ...prev,
      notes: prev.notes.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isUploading) return;

    // Генеруємо заглушку ТІЛЬКИ якщо користувач не завантажив власне фото
    const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
      employee.firstName,
    )}+${encodeURIComponent(employee.lastName)}&background=${
      initialData ? "0054a6" : "64748b"
    }&color=fff`;

    onSave({
      ...initialData, // Обов'язково зберігаємо _id для коректного редагування в DepartmentCard
      ...employee,
      name: `${employee.firstName} ${employee.lastName}`.trim(),
      hasCar: employee.hasCompanyCar,
      carInfo: employee.hasCompanyCar
        ? `${employee.carModel} (${employee.carNumber})`
        : null,
      photo: employee.photo || fallbackAvatar,
    });
  };

  // URL для прев'ю у формі
  const previewUrl =
    employee.photo ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      employee.firstName || "User",
    )}+${encodeURIComponent(employee.lastName || "")}&background=0054a6&color=fff`;

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden text-left border-t-4 border-[#0054a6]">
      <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-[#0054a6] p-2 rounded-xl text-white shadow-md">
            <UserPlus size={20} />
          </div>
          <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight italic">
            Картка працівника
          </h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="bg-slate-100 p-2 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
        >
          <X size={20} />
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-8 space-y-6 max-h-[75vh] overflow-y-auto"
      >
        {/* Блок завантаження фото */}
        <div className="flex items-center gap-5 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="relative shrink-0">
            <img
              src={previewUrl}
              alt="Прев'ю"
              className={`w-20 h-20 rounded-2xl object-cover border-2 border-[#ffed00] shadow-md transition-opacity ${
                isUploading ? "opacity-40" : "opacity-100"
              }`}
            />
            {isUploading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 size={24} className="text-[#0054a6] animate-spin" />
              </div>
            )}
          </div>

          <div className="flex-1 space-y-2">
            <p className="text-[10px] font-black text-[#0054a6] uppercase tracking-[0.2em]">
              Фото профілю
            </p>
            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
                disabled={isUploading}
              />
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="bg-[#0054a6] hover:bg-blue-700 disabled:opacity-50 text-white text-[10px] font-black uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-sm"
              >
                <Camera size={14} className="text-[#ffed00]" />
                {isUploading ? "Завантаження..." : "Завантажити фото"}
              </button>

              {employee.photo && !employee.photo.includes("ui-avatars.com") && (
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={handleRemovePhoto}
                  className="bg-white border border-slate-200 hover:border-red-300 hover:text-red-500 text-slate-500 text-[10px] font-black uppercase tracking-wider px-3 py-2.5 rounded-xl flex items-center gap-1 transition-all"
                  title="Видалити фото"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
            <p className="text-[10px] text-slate-400 font-medium">
              JPG, PNG або WebP до 5 МБ (автообрізка 300×300)
            </p>
          </div>
        </div>

        {/* Ім'я та Прізвище */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#0054a6] uppercase tracking-[0.2em] ml-1">
              Ім'я
            </label>
            <input
              name="firstName"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-[#ffed00] outline-none transition-all"
              value={employee.firstName}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#0054a6] uppercase tracking-[0.2em] ml-1">
              Прізвище
            </label>
            <input
              name="lastName"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-[#ffed00] outline-none transition-all"
              value={employee.lastName}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Посада та Телефон */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#0054a6] uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
              <Briefcase size={12} /> Посада
            </label>
            <input
              name="position"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-[#ffed00] outline-none transition-all"
              value={employee.position}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#0054a6] uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
              <Phone size={12} /> Телефон
            </label>
            <input
              name="phone"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:ring-2 focus:ring-[#ffed00] outline-none transition-all"
              value={employee.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Примітки */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-[#0054a6] uppercase tracking-[0.2em] ml-1 flex items-center gap-1">
            <FileText size={12} /> Примітки
          </label>
          <div className="flex gap-2">
            <input
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-[#0054a6]"
              placeholder="Додати..."
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && (e.preventDefault(), addNote())
              }
            />
            <button
              type="button"
              onClick={addNote}
              className="bg-[#ffed00] p-3 rounded-xl text-slate-800 shadow-sm hover:brightness-95 transition-all"
            >
              <Plus size={18} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {employee.notes.map((note, idx) => (
              <span
                key={idx}
                className="bg-slate-100 text-slate-700 text-[9px] font-black uppercase px-3 py-1.5 rounded-lg flex items-center gap-2 border border-slate-200"
              >
                {note}{" "}
                <X
                  size={10}
                  className="cursor-pointer hover:text-red-500"
                  onClick={() => removeNote(idx)}
                />
              </span>
            ))}
          </div>
        </div>

        {/* Службове авто */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              name="hasCompanyCar"
              className="w-5 h-5 rounded border-slate-300 text-[#0054a6] focus:ring-0"
              checked={employee.hasCompanyCar}
              onChange={handleChange}
            />
            <span className="text-[11px] font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
              <Car size={16} className="text-[#0054a6]" /> Службове авто
            </span>
          </label>
          {employee.hasCompanyCar && (
            <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2">
              <input
                name="carModel"
                placeholder="Марка авто"
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-bold outline-none focus:ring-1 focus:ring-[#0054a6]"
                value={employee.carModel}
                onChange={handleChange}
              />
              <input
                name="carNumber"
                placeholder="Номер (напр. BX 1234 AA)"
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-bold outline-none focus:ring-1 focus:ring-[#0054a6]"
                value={employee.carNumber}
                onChange={handleChange}
              />
            </div>
          )}
        </div>

        {/* Кнопки дій */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={isUploading}
            className="flex-1 bg-[#0054a6] disabled:opacity-50 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] text-xs shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
          >
            {isUploading ? "Зачекайте..." : "Зберегти дані"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-8 py-4 border-2 border-slate-100 text-slate-400 font-black rounded-xl uppercase tracking-widest text-xs hover:bg-slate-50 transition-all"
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
