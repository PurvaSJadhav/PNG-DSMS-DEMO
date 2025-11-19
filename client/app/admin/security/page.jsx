// "use client";

// import {
//   User,
//   Home,
//   UserSquare,
//   ShieldCheck,
//   Car,
//   MapPin,
//   BarChart2,
//   LogOut,
//   Eye,
//   Edit,
// } from "lucide-react";
// import Link from "next/link";
// import { useAuth } from "@/context/AuthContext";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// const Security = () => {
//   const { logout, user, loading } = useAuth();
//   const router = useRouter();

//   const [securityList, setSecurityList] = useState([]);
//   const [loadingSecurity, setLoadingSecurity] = useState(true);

//   const [selectedSecurity, setSelectedSecurity] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const openModal = (security) => {
//     setSelectedSecurity(security);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setSelectedSecurity(null);
//     setIsModalOpen(false);
//   };

//   // Redirect non-admin users
//   useEffect(() => {
//     if (!loading && (!user || user.role !== "admin")) {
//       router.replace("/");
//     }
//   }, [user, loading, router]);

//   // Fetch security list from backend
//   useEffect(() => {
//     if (!loading && user?.role === "admin") {
//       const fetchSecurity = async () => {
//         try {
//           const res = await fetch(
//             `${process.env.NEXT_PUBLIC_API_URL}/api/admin/securities`,
//             { credentials: "include" }
//           );

//           if (!res.ok) {
//             throw new Error(`HTTP error! status: ${res.status}`);
//           }

//           const data = await res.json();
//           if (data.success) setSecurityList(data.securities); // note plural
//         } catch (error) {
//           console.error("Error fetching security:", error);
//         } finally {
//           setLoadingSecurity(false);
//         }
//       };
//       fetchSecurity();
//     }
//   }, [loading, user]);

//   // Delete security
//   const handleDelete = async (securityId, securityName) => {
//     if (confirm(`Do you want to delete ${securityName}?`)) {
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/admin/securities/${securityId}`,
//           { method: "DELETE", credentials: "include" }
//         );
//         const data = await res.json();
//         if (data.success) {
//           alert("Security deleted successfully");
//           setSecurityList(securityList.filter((s) => s._id !== securityId));
//         } else {
//           alert(data.message || "Failed to delete security");
//         }
//       } catch (err) {
//         console.error(err);
//         alert("Something went wrong");
//       }
//     }
//   };

//   if (loading || !user || user.role !== "admin") return null;

//   return (
//     <div className="!flex !min-h-screen !font-sans !bg-[#F7F2E9]">
//       {/* Sidebar */}
//       <aside className="!w-64 !bg-[#c52c2d] !text-white !min-h-screen !p-5 !flex !flex-col !items-center !shadow-md !fixed">
//         <div className="!flex !flex-col !items-center !mb-12 !mt-10">
//           <div className="!w-24 !h-24 !bg-white !rounded-full !flex !items-center !justify-center !text-[#0b2c4d] !font-bold !text-xl !mb-4">
//             <User size={40} />
//           </div>
//           <h2 className="!text-2xl !font-semibold !text-center">
//             Mrs. Sharada Dhumal
//           </h2>
//           <p className="!text-sm !text-gray-300">sharada@company.com</p>
//         </div>

//         <nav className="!w-full !flex !flex-col !gap-2 !text-left">
//           <Link href="/admin/dashboard">
//             <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
//               <Home size={18} /> Home
//             </div>
//           </Link>
//           <Link href="/admin/driver">
//             <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
//               <UserSquare size={18} /> Driver Master
//             </div>
//           </Link>
//           <Link href="/admin/security">
//             <div
//               style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
//               className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
//             >
//               <ShieldCheck size={18} /> Security Master
//             </div>
//           </Link>
//           <Link href="/admin/vehicle">
//             <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
//               <Car size={18} /> Vehicle Master
//             </div>
//           </Link>
//           <Link href="/admin/request">
//             <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
//               <MapPin size={18} /> Request
//             </div>
//           </Link>
//           <Link href="/admin/reports">
//             <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
//               <BarChart2 size={18} /> Reports
//             </div>
//           </Link>
//           <div
//             className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !cursor-pointer"
//             onClick={logout}
//           >
//             <LogOut size={18} /> Log Out
//           </div>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="!flex-1 !p-10 !ml-64 !bg-gray-100 !min-h-screen">
//         <div className="!flex !justify-between !items-center !mb-8">
//           <h1 className="!text-3xl !font-bold !text-gray-800">Security List</h1>
//           <Link href="/admin/add-security">
//             <button
//               style={{ color: "#e0e7ff", backgroundColor: "#d8373fff" }}
//               className="!text-white !px-5 !py-2 !rounded-lg !transition"
//             >
//               Add New Security
//             </button>
//           </Link>
//         </div>

//         <div className="!overflow-x-auto">
//           {/* Table Header */}
//           <div className="!bg-white !rounded-lg !shadow !p-4 !mb-4">
//             <div className="!flex !items-center !space-x-8 !font-semibold !text-gray-700">
//               <div className="!w-10">No.</div>
//               <div className="!flex-1">Full Name</div>
//               <div className="!w-40">Mobile No.</div>
//               <div className="!flex-1">Email</div>
//               <div className="!w-30">Gender</div>
//               <div className="!w-24">View Details</div>
//               <div className="!w-24">Edit Details</div>
//               <div className="!w-20">Delete</div>
//             </div>
//           </div>

//           {/* Table Body */}
//           {loadingSecurity ? (
//             <p className="!text-gray-600">Loading security staff...</p>
//           ) : securityList.length === 0 ? (
//             <p className="!text-gray-600">No security staff found.</p>
//           ) : (
//             <div className="!space-y-4">
//               {securityList.map((sec, index) => (
//                 <div
//                   key={sec._id}
//                   className="!bg-white !rounded-lg !shadow !p-4 hover:!shadow-lg !transition"
//                 >
//                   <div className="!flex !items-center !space-x-8">
//                     <div className="!w-10 !text-sm !text-gray-700 !font-medium">
//                       {index + 1}
//                     </div>
//                     <div className="!flex-1 !text-sm !text-gray-800">
//                       {sec.fullName}
//                     </div>
//                     <div className="!w-40 !text-sm !text-gray-700">
//                       {sec.mobileNumber}
//                     </div>
//                     <div className="!flex-1 !text-sm !text-blue-600 !underline">
//                       {sec.email}
//                     </div>
//                     <div className="!w-30 !text-sm !text-gray-700">
//                       {sec.gender}
//                     </div>
//                     {/* View Button */}
//                     <div className="!w-24 !flex !items-center !justify-center">
//                       <Eye
//                         size={18}
//                         className="!cursor-pointer !text-blue-600 hover:!text-blue-800"
//                         onClick={() => openModal(sec)}
//                       />
//                     </div>
//                     {/* edit button */}
//                     <div className="!w-24 !text-sm !text-gray-700 !flex !items-center !justify-center">
//                       <button className="!text-red-600 hover:!text-red-800">
//                         <Edit size={18} />
//                       </button>
//                     </div>
//                     {/* Delete Button */}
//                     <div className="!w-20 !flex !items-center !justify-center">
//                       <button
//                         className="!text-red-600 hover:!text-red-800"
//                         onClick={() => handleDelete(sec._id, sec.fullName)}
//                       >
//                         🗑️
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </main>

//       {/* Modal */}
//       {isModalOpen && selectedSecurity && (
//         <div className="!fixed !inset-0 !bg-black !bg-opacity-50 !flex !items-center !justify-center !z-50">
//           <div className="!bg-white !rounded-lg !shadow-lg !w-[450px] !max-h-[90vh] !overflow-y-auto !p-6">
//             <h2 className="!text-2xl !font-bold !mb-4 !text-gray-800 !text-center">
//               Security Details
//             </h2>
//             <div className="!flex !items-center !gap-4">
//               <div className="!flex !flex-col">
//                 <div>
//                   {selectedSecurity.profilePhoto?.url && (
//                     <div>
//                       <p className="!font-semibold !text-black">Profile Photo</p>
//                       <img
//                         src={selectedSecurity.profilePhoto.url}
//                         alt="Profile"
//                         className="!w-38 !h-38 !object-cover !rounded !border-gray-300 !border"
//                       />
//                     </div>
//                   )}
//                 </div>
//                 <div>
//                   {selectedSecurity.aadharCardPhoto?.url && (
//                     <div>
//                       <p className="!font-semibold !text-black">Aadhar Card</p>
//                       <img
//                         src={selectedSecurity.aadharCardPhoto.url}
//                         alt="Aadhar"
//                         className="!w-38 !h-38 !object-cover !rounded !border !border-gray-300"
//                       />
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="!space-y-3 !text-gray-700">
//                 <p>
//                   <strong>Full Name:</strong> {selectedSecurity.fullName}
//                 </p>
//                 <p>
//                   <strong>Email:</strong> {selectedSecurity.email}
//                 </p>
//                 <p>
//                   <strong>Mobile:</strong> {selectedSecurity.mobileNumber}
//                 </p>
//                 <p>
//                   <strong>Aadhar:</strong> {selectedSecurity.aadharNumber}
//                 </p>
//                 <p>
//                   <strong>Gender:</strong> {selectedSecurity.gender}
//                 </p>
//                 <p>
//                   <strong>Date of Birth:</strong>{" "}
//                   {new Date(selectedSecurity.dateOfBirth).toLocaleDateString()}
//                 </p>
//                 <p>
//                   <strong>Weapon License Number:</strong>{" "}
//                   {selectedSecurity.weaponLicenseNumber || "N/A"}
//                 </p>
//                 <p>
//                   <strong>Weapon ID:</strong> {selectedSecurity.weaponId || "N/A"}
//                 </p>
//               </div>
//             </div>

//             <div className="!flex !justify-center">
//               <button
//                 onClick={closeModal}
//                 className="!mt-6 !px-6 !py-2 !bg-red-500 !text-white !rounded-lg hover:!bg-red-600 !transition"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Security;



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
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Security = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();

  const [securityList, setSecurityList] = useState([]);
  const [loadingSecurity, setLoadingSecurity] = useState(true);

  // Details modal
  const [selectedSecurity, setSelectedSecurity] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Delete modals
  const [deleteSecurity, setDeleteSecurity] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const openModal = (security) => {
    setSelectedSecurity(security);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setSelectedSecurity(null);
    setIsModalOpen(false);
  };

  const openDeleteModal = (security) => {
    setDeleteSecurity(security);
    setIsConfirmOpen(true);
  };
  const closeDeleteModal = () => {
    setDeleteSecurity(null);
    setIsConfirmOpen(false);
  };

  // Redirect non-admin
  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) router.replace("/");
  }, [user, loading, router]);

  // Fetch security list
  useEffect(() => {
    if (!loading && user?.role === "admin") {
      const fetchSecurity = async () => {
        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/admin/securities`,
            { credentials: "include" }
          );
          const data = await res.json();
          if (data.success) setSecurityList(data.securities);
        } catch (error) {
          console.error("Error fetching security:", error);
        } finally {
          setLoadingSecurity(false);
        }
      };
      fetchSecurity();
    }
  }, [loading, user]);

  // Handle delete confirmed
  const handleDeleteConfirmed = async () => {
    if (!deleteSecurity) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/securities/${deleteSecurity._id}`,
        { method: "DELETE", credentials: "include" }
      );
      const data = await res.json();
      if (data.success) {
        setSecurityList(securityList.filter((s) => s._id !== deleteSecurity._id));
        setIsConfirmOpen(false);
        setIsSuccessOpen(true); // show success modal
      } else {
        console.error(data.message || "Failed to delete security");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !user || user.role !== "admin") return null;

  return (
    <div className="!flex !min-h-screen !font-sans !bg-[#F7F2E9]">
      {/* Sidebar */}
      <aside className="!w-64 !bg-[#c52c2d] !text-white !min-h-screen !p-5 !flex !flex-col !items-center !shadow-md !fixed">
        <div className="!flex !flex-col !items-center !mb-12 !mt-10">
          <div className="!w-24 !h-24 !bg-white !rounded-full !flex !items-center !justify-center !text-[#0b2c4d] !font-bold !text-xl !mb-4">
            <User size={40} />
          </div>
          <h2 className="!text-2xl !font-semibold !text-center">
            Mrs. Sharada Dhumal
          </h2>
          <p className="!text-sm !text-gray-300">sharada@company.com</p>
        </div>

        <nav className="!w-full !flex !flex-col !gap-2 !text-left">
          <Link href="/admin/dashboard">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260]">
              <Home size={18} /> Home
            </div>
          </Link>
          <Link href="/admin/driver">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260]">
              <UserSquare size={18} /> Driver Master
            </div>
          </Link>
          <Link href="/admin/security">
            <div
              style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
              className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md"
            >
              <ShieldCheck size={18} /> Security Master
            </div>
          </Link>
          <Link href="/admin/vehicle">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260]">
              <Car size={18} /> Vehicle Master
            </div>
          </Link>
          <Link href="/admin/request">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260]">
              <MapPin size={18} /> Request
            </div>
          </Link>
          <Link href="/admin/reports">
            <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260]">
              <BarChart2 size={18} /> Reports
            </div>
          </Link>
          <div
            onClick={logout}
            className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !cursor-pointer"
          >
            <LogOut size={18} /> Log Out
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="!flex-1 !p-10 !ml-64 !bg-gray-100 !min-h-screen">
        <div className="!flex !justify-between !items-center !mb-8">
          <h1 className="!text-3xl !font-bold !text-gray-800">Security List</h1>
          <Link href="/admin/add-security">
            <button
              style={{ color: "#e0e7ff", backgroundColor: "#d8373fff" }}
              className="!text-white !px-5 !py-2 !rounded-lg !transition"
            >
              Add New Security
            </button>
          </Link>
        </div>

        <div className="!overflow-x-auto">
          <div className="!bg-white !rounded-lg !shadow !p-4 !mb-4">
            <div className="!flex !items-center !space-x-8 !font-semibold !text-gray-700">
              <div className="!w-10">No.</div>
              <div className="!flex-1">Full Name</div>
              <div className="!w-40">Mobile No.</div>
              <div className="!w-40">Email</div>
              <div className="!w-30">Gender</div>
              <div className="!w-24">View</div>
              <div className="!w-24">Edit</div>
              <div className="!w-20">Delete</div>
            </div>
          </div>

          {loadingSecurity ? (
            <p className="!text-gray-600">Loading security staff...</p>
          ) : securityList.length === 0 ? (
            <p className="!text-gray-600">No security staff found.</p>
          ) : (
            <div className="!space-y-4">
              {securityList.map((sec, index) => (
                <div
                  key={sec._id}
                  className="!bg-white !rounded-lg !shadow !p-4 hover:!shadow-lg !transition"
                >
                  <div className="!flex !items-center !space-x-8">
                    <div className="!w-10 !text-sm !text-gray-700 !font-medium">
                      {index + 1}
                    </div>
                    <div className="!flex-1 !text-sm !text-gray-800">
                      {sec.fullName}
                    </div>
                    <div className="!w-40 !text-sm !text-gray-700">
                      {sec.mobileNumber}
                    </div>
                    <div className="!w-40 !text-sm !text-blue-600 !underline">
                      {sec.email}
                    </div>
                    <div className="!w-30 !text-sm !text-gray-700">
                      {sec.gender}
                    </div>
                    <div className="!w-24 ">
                      <Eye
                        size={18}
                        className="!cursor-pointer !text-blue-600 hover:!text-blue-800"
                        onClick={() => openModal(sec)}
                      />
                    </div>
                    <div className="!w-24 ">
                      <button className="!text-red-600 hover:!text-red-800">
                        <Edit size={18} />
                      </button>
                    </div>
                    <div className="!w-20">
                      <button
                        onClick={() => openDeleteModal(sec)}
                        className="!text-red-600 hover:!text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ===== Details Modal ===== */}
      {isModalOpen && selectedSecurity && (
        <Modal onClose={closeModal}>
          <h2 className="!text-2xl !font-bold !mb-4 !text-gray-800 !text-center">
            Security Details
          </h2>
          <div className="!flex !items-center !gap-4 !text-gray-700">
            <div className="!flex !flex-col">
              {selectedSecurity.profilePhoto?.url && (
                <div>
                  <p className="!font-semibold">Profile Photo</p>
                  <img
                    src={selectedSecurity.profilePhoto.url}
                    alt="Profile"
                    className="!w-40 !h-40 !object-cover !rounded !border !border-gray-300"
                  />
                </div>
              )}
              {selectedSecurity.aadharCardPhoto?.url && (
                <div className="!mt-4">
                  <p className="!font-semibold">Aadhar Card</p>
                  <img
                    src={selectedSecurity.aadharCardPhoto.url}
                    alt="Aadhar"
                    className="!w-40 !h-40 !object-cover !rounded !border !border-gray-300"
                  />
                </div>
              )}
            </div>
            <div className="!space-y-2">
              <p>
                <strong>Full Name:</strong> {selectedSecurity.fullName}
              </p>
              <p>
                <strong>Email:</strong> {selectedSecurity.email}
              </p>
              <p>
                <strong>Mobile:</strong> {selectedSecurity.mobileNumber}
              </p>
              <p>
                <strong>Aadhar:</strong> {selectedSecurity.aadharNumber}
              </p>
              <p>
                <strong>Gender:</strong> {selectedSecurity.gender}
              </p>
              <p>
                <strong>DOB:</strong>{" "}
                {new Date(selectedSecurity.dateOfBirth).toLocaleDateString()}
              </p>
              <p>
                <strong>Weapon License:</strong>{" "}
                {selectedSecurity.weaponLicenseNumber || "N/A"}
              </p>
              <p>
                <strong>Weapon ID:</strong> {selectedSecurity.weaponId || "N/A"}
              </p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="!ml-[40%] !mt-6 !px-6 !py-2 !bg-red-500 !text-white !rounded-lg hover:!bg-red-600"
          >
            Close
          </button>
        </Modal>
      )}

      {/* ===== Delete Confirmation Modal ===== */}
      {isConfirmOpen && deleteSecurity && (
        <Modal onClose={closeDeleteModal}>
          <div className="!flex !flex-col !items-center !text-center">
            <Trash2 size={60} className="!text-red-500 !mb-4" />
            <h2 className="!text-2xl !font-bold !mb-2 !text-gray-800">
              Are you sure?
            </h2>
            <p className="!text-gray-600 !mb-6">
              You want to delete <strong>{deleteSecurity.fullName}</strong>?
            </p>
            <div className="!flex !gap-4">
              <button
                onClick={closeDeleteModal}
                className="!px-5 !py-2 !rounded-lg !bg-gray-200 !text-gray-800 hover:!bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirmed}
                className="!px-5 !py-2 !rounded-lg !bg-gradient-to-r !from-red-500 !to-red-400 !text-white hover:!from-red-600 hover:!to-red-500"
              >
                Yes, Delete it!
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ===== Success Modal ===== */}
      {isSuccessOpen && (
        <Modal onClose={() => setIsSuccessOpen(false)}>
          <div className="!flex !flex-col !items-center !text-center">
            <CheckCircle2 size={60} className="!text-green-500 !mb-4" />
            <h2 className="!text-2xl !font-bold !text-gray-800 !mb-2">
              Security Deleted Successfully!
            </h2>
            <button
              onClick={() => setIsSuccessOpen(false)}
              className="!mt-4 !px-6 !py-2 !bg-green-500 !text-white !rounded-lg hover:!bg-green-600"
            >
              OK
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* ---------- Reusable Modal ---------- */
function Modal({ children, onClose }) {
  return (
    <div className="!fixed !inset-0 !bg-white/30 !backdrop-blur-sm !flex !items-center !justify-center !z-50">
      <div className="!bg-white !rounded-2xl !shadow-xl !p-6 !w-full !max-w-md !relative">
        <button
          onClick={onClose}
          className="!absolute !top-3 !right-3 !text-gray-400 hover:!text-gray-600"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

export default Security;
