"use client";

import {
  User,
  Home,
  UserSquare,
  ShieldCheck,
  Car,
  MapPin,
  BarChart2,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

const AddVehicle = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    registrationNumber: "",
    companyModel: "",
    pucDate: "",
    maintenanceDate: "",
    lastFastagDate: "",
  });

  const [files, setFiles] = useState({
    vehiclePhoto: null,
    rcBookPhoto: null,
    pucPhoto: null,
    maintenancePhoto: null,
    fastagPhoto: null,
  });

  const [previews, setPreviews] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/");
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "admin") return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    if (selectedFiles[0]) {
      setFiles((prev) => ({ ...prev, [name]: selectedFiles[0] }));
      setPreviews((prev) => ({
        ...prev,
        [name]: URL.createObjectURL(selectedFiles[0]),
      }));
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setSubmitting(true);
  setMessage("");

  try {
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    Object.keys(files).forEach((key) => {
      if (files[key]) data.append(key, files[key]);
    });

    const response = await axios.post(
      "http://localhost:5000/api/admin/vehicles",
      data,
      { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
    );

    setMessage(response.data.message || "Vehicle added successfully");
    router.push("/admin/vehicle");
  } catch (error) {
    console.error("Add Vehicle Error:", error); // ← Corrected line
    // Use error.response if available
    setMessage(error.response?.data?.message || error.message || "Failed to add vehicle");
  } finally {
    setSubmitting(false);
  }
};


  return (
    <div className="!flex !min-h-screen !font-sans !bg-[#F7F2E9]">
      {/* Sidebar */}
      <aside className="!w-64 !bg-[#c52c2d] !text-white !min-h-screen !p-5 !flex !flex-col !items-center !shadow-md !fixed">
        <div className="!flex !flex-col !items-center !mb-12 !mt-10">
          <div className="!w-24 !h-24 !bg-white !rounded-full !flex !items-center !justify-center !text-[#0b2c4d] !font-bold !text-xl !mb-4">
            <User size={40} />
          </div>
          <h2 className="!text-center !text-2xl !font-semibold">
            Mrs. Sharada Dhumal
          </h2>
          <p className="!text-sm !text-gray-300">sharada@company.com</p>
        </div>

        <nav className="!w-full !flex !flex-col !gap-2 !text-left">
          <Link href="/admin/dashboard">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
              <Home size={18} /> Home
            </div>
          </Link>
          <Link href="/admin/driver">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
              <UserSquare size={18} /> Driver Master
            </div>
          </Link>
          <Link href="/admin/security">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
              <ShieldCheck size={18} /> Security Master
            </div>
          </Link>
          <Link href="/admin/vehicle">
            <div
              style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
              className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
            >
              <Car size={18} /> Vehicle Master
            </div>
          </Link>
          <Link href="/admin/request">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
              <MapPin size={18} /> Request
            </div>
          </Link>
          <Link href="/admin/reports">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
              <BarChart2 size={18} /> Reports
            </div>
          </Link>
          <div
            className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !cursor-pointer"
            onClick={logout}
          >
            <LogOut size={18} /> Log Out
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="!mx-auto !mt-8 !p-4 !bg-white !rounded-lg !shadow-lg !ml-85 !w-[1100px] !h-full">
        <h1 className="!text-3xl !font-bold !text-[#C62829] !mb-3 !text-center">
          Add New Vehicle
        </h1>
        <p className="!text-gray-600 !mb-6 !text-center">
          Fill in vehicle details and upload required documents.
        </p>

        {message && (
          <p className="!mb-2 !text-center !text-red-500 !font-medium">
            {message}
          </p>
        )}

        <form className="!space-y-6" onSubmit={handleSubmit}>
          {/* Text Inputs */}
          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                Registration Number
              </label>
              <input
                type="text"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                Company & Model
              </label>
              <input
                type="text"
                name="companyModel"
                value={formData.companyModel}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>
          </div>

          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                PUC Date
              </label>
              <input
                type="date"
                name="pucDate"
                value={formData.pucDate}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                PUC Photo
              </label>
              <input
                type="file"
                name="pucPhoto"
                onChange={handleFileChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 text-black"
              />
              {previews.pucPhoto && (
                <img
                  src={previews.pucPhoto}
                  alt="Preview"
                  className="!ml-[25%] !mt-1 !h-32 !w-32 !object-cover !rounded-md !border"
                />
              )}
            </div>
          </div>

          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                Maintenance Date
              </label>
              <input
                type="date"
                name="maintenanceDate"
                value={formData.maintenanceDate}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                Maintenance Photo
              </label>
              <input
                type="file"
                name="maintenancePhoto"
                onChange={handleFileChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 text-black"
              />
              {previews.maintenancePhoto && (
                <img
                  src={previews.maintenancePhoto}
                  alt="Preview"
                  className="!ml-[25%] !mt-1 !h-32 !w-32 !object-cover !rounded-md !border"
                />
              )}
            </div>
          </div>

          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                Last FASTag Date
              </label>
              <input
                type="date"
                name="lastFastagDate"
                value={formData.lastFastagDate}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                FASTag Photo
              </label>
              <input
                type="file"
                name="fastagPhoto"
                onChange={handleFileChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 text-black"
              />
              {previews.fastagPhoto && (
                <img
                  src={previews.fastagPhoto}
                  alt="Preview"
                  className="!ml-[25%] !mt-1 !h-32 !w-32 !object-cover !rounded-md !border"
                />
              )}
            </div>
          </div>

          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                Vehicle Photo
              </label>
              <input
                type="file"
                name="vehiclePhoto"
                onChange={handleFileChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 text-black"
              />
              {previews.vehiclePhoto && (
                <img
                  src={previews.vehiclePhoto}
                  alt="Preview"
                  className="!ml-[25%] !mt-1 !h-32 !w-32 !object-cover !rounded-md !border"
                />
              )}
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                RC Book Photo
              </label>
              <input
                type="file"
                name="rcBookPhoto"
                onChange={handleFileChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 text-black"
              />
              {previews.rcBookPhoto && (
                <img
                  src={previews.rcBookPhoto}
                  alt="Preview"
                  className="!ml-[25%] !mt-1 !h-32 !w-32 !object-cover !rounded-md !border"
                />
              )}
            </div>
          </div>

          <div className="!flex !flex-row !gap-4 !justify-center !mt-4">
            <button
              type="submit"
              disabled={submitting}
              className="!bg-[#C62829] !text-white !font-bold !py-2 !px-4 !rounded-md hover:!bg-[#9E1F24] disabled:!opacity-50"
            >
              {submitting ? "Submitting..." : "Save and Continue"}
            </button>
            <Link href="/admin/vehicle">
              <button className="!bg-[#C62829] !text-white !font-bold !py-2 !px-4 !rounded-md hover:!bg-[#9E1F24]">
                Back to the List
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVehicle;
