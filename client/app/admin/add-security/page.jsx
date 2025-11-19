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
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import axios from "axios";

const AddSecurity = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    mobileNumber: "",
    aadharNumber: "",
    gender: "",
    dateOfBirth: "",
    weaponLicenseNumber: "",
    weaponID: "",
  });

  const [files, setFiles] = useState({
    aadharCardPhoto: null,
    profilePhoto: null,
  });

  const [previews, setPreviews] = useState({}); // ✅ For image previews
  const [submitting, setSubmitting] = useState(false);

  // Redirect only after auth state is loaded
  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/"); // redirect non-admin users
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "admin") return null;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file changes with preview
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

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });
      Object.keys(files).forEach((key) => {
        if (files[key]) data.append(key, files[key]);
      });

      const response = await axios.post(
        "http://localhost:5000/api/admin/securities", // ✅ check your backend route
        data,
        { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
      );

      setMessage(response.data.message || "Security added successfully");
      router.push("/admin/security");
    } catch (error) {
      console.error("Add Security Error:", error);
      setMessage(error.response?.data?.message || "Failed to add security");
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
            <div style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
            className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
              <ShieldCheck size={18} /> Security Master
            </div>
          </Link>
          <Link href="/admin/vehicle">
            <div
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
          Add New Security
        </h1>
        <p className="!text-gray-600 !mb-6 !text-center">
          Fill in security login credentials and details.
        </p>

        {message && (
          <p className="!mb-2 !text-center !text-red-500 !font-medium">{message}</p>
        )}

        <form className="!space-y-6" onSubmit={handleSubmit}>
          {/* Email & Password */}
          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
              <p className="!text-xs !text-red-500">
                Remember this field for future logins.
              </p>
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
              <p className="!text-xs !text-red-500">
                Remember this field for future logins.
              </p>
            </div>
          </div>

          {/* Full Name & Mobile */}
          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">Mobile Number</label>
              <input
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>
          </div>

          {/* Aadhaar, Gender & Date of Birth */}
          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">Aadhar Number</label>
              <input
                type="text"
                name="aadharNumber"
                value={formData.aadharNumber}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>

            <div className="!grid !grid-cols-2 !gap-4">
              <div className="!flex !flex-col">
                <label className="!mb-1 !font-medium !text-gray-700">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829] !bg-white"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="!flex !flex-col">
                <label className="!mb-1 !font-medium !text-gray-700">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                  className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829] !bg-white"
                />
              </div>
            </div>
          </div>

          {/* Weapon Licence & Weapon ID */}
          <div className="!grid !grid-cols-2 !gap-4">
            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">Weapon Licence No</label>
              <input
                type="text"
                name="weaponLicenseNumber"
                value={formData.weaponLicenseNumber}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>

            <div className="!flex !flex-col">
              <label className="!mb-1 !font-medium !text-gray-700">Weapon ID</label>
              <input
                type="text"
                name="weaponId"
                value={formData.weaponId}
                onChange={handleChange}
                required
                className="!border !border-gray-300 !rounded-md !p-2 !text-black focus:!ring-2 focus:!ring-[#C62829]"
              />
            </div>
          </div>

          {/* File Uploads with Preview */}
          <div className="!grid !grid-cols-2 !gap-4">
            {[
              { label: "Aadhar Card Photo", name: "aadharCardPhoto" },
              { label: "Profile Photo", name: "profilePhoto" },
            ].map((fileInput) => (
              <div key={fileInput.name} className="!flex !flex-col">
                <label className="!mb-1 !font-medium !text-gray-700">{fileInput.label}</label>
                <input
                  type="file"
                  name={fileInput.name}
                  onChange={handleFileChange}
                  required
                  className="!border !border-gray-300 !rounded-md !p-2 !text-black"
                />
                {previews[fileInput.name] && (
                  <img
                    src={previews[fileInput.name]}
                    alt="Preview"
                    className="!ml-[25%] !mt-1 !h-32 !w-32 !object-cover !rounded-md !border"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Submit Buttons */}
          <div className="!flex !flex-row !gap-4 !justify-center !mt-3">
            <button
              type="submit"
              disabled={submitting}
              className="!bg-[#C62829] !text-white !font-bold !py-2 !px-4 !rounded-md hover:!bg-[#9E1F24] disabled:!opacity-50"
            >
              {submitting ? "Submitting..." : "Save and Continue"}
            </button>
            <Link href="/admin/security">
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

export default AddSecurity;
