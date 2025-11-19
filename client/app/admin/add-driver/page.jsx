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

const AddDriver = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    mobileNumber: "",
    aadharNumber: "",
    gender: "",
    dateOfBirth: "",
  });

  const [files, setFiles] = useState({
    profilePhoto: null,
    licensePhoto: null,
    aadharCardPhoto: null,
  });

  const [previews, setPreviews] = useState({
    profilePhoto: null,
    licensePhoto: null,
    aadharCardPhoto: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/");
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "admin") return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const name = e.target.name;

    setFiles({ ...files, [name]: file });

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews({ ...previews, [name]: reader.result });
      };
      reader.readAsDataURL(file);
    } else {
      setPreviews({ ...previews, [name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const form = new FormData();
      Object.keys(formData).forEach((key) => form.append(key, formData[key]));
      Object.keys(files).forEach((key) => {
        if (files[key]) form.append(key, files[key]);
      });

      await axios.post("http://localhost:5000/api/admin/drivers", form, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      setMessage("✅ Driver has been created successfully!");
      setTimeout(() => router.push("/admin/driver"), 1500);
    } catch (err) {
      setMessage(
        "❌ " + (err.response?.data?.message || "Something went wrong")
      );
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
            <div
              style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
              className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
            >
              <UserSquare size={18} /> Driver Master
            </div>
          </Link>
          <Link href="/admin/security">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
              <ShieldCheck size={18} /> Security Master
            </div>
          </Link>
          <Link href="/admin/vehicle">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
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
      <div className="!mx-auto !mt-16 !p-6 !bg-white !rounded-lg !shadow-lg !ml-85 !w-[1100px] !h-full">
        <h1 className="!text-3xl !font-bold !text-[#C62829] !mb-3 !text-center">
          Add New Driver
        </h1>
        <p className="!text-gray-600 !mb-6 !text-center">
          Fill in driver login credentials and details.
        </p>

        {message && <p className="!mb-2 !text-red-500">{message}</p>}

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
              <label className="!mb-1 !font-medium !text-gray-700">Password</label>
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

          {/* File Uploads with Preview */}
          <div className="!grid !grid-cols-3 !gap-4">
            {[
              { label: "Profile Photo", name: "profilePhoto" },
              { label: "Driving License Photo", name: "licensePhoto" },
              { label: "Aadhar Card Photo", name: "aadharCardPhoto" },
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
                    className="!ml-[25%] !mt-2 !h-35 !w-35 !object-cover !rounded-md !border"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Submit Buttons */}
          <div className="!flex !flex-row !gap-4 !justify-center !mt-4">
            <button
              type="submit"
              disabled={submitting}
              className="!bg-[#C62829] !text-white !font-bold !py-2 !px-4 !rounded-md hover:!bg-[#9E1F24] disabled:!opacity-50"
            >
              {submitting ? "Submitting..." : "Save and Continue"}
            </button>
            <Link href="/admin/driver">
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

export default AddDriver;
