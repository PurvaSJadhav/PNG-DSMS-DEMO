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

// const Driver = () => {
//   const { logout, user, loading } = useAuth();
//   const router = useRouter();

//   const [drivers, setDrivers] = useState([]);
//   const [loadingDrivers, setLoadingDrivers] = useState(true);

//   const [selectedDriver, setSelectedDriver] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const openModal = (driver) => {
//     setSelectedDriver(driver);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setSelectedDriver(null);
//     setIsModalOpen(false);
//   };

//   useEffect(() => {
//     if (!loading && (!user || user.role !== "admin")) {
//       router.replace("/");
//     }
//   }, [user, loading, router]);

//   useEffect(() => {
//     if (!loading && user?.role === "admin") {
//       const fetchDrivers = async () => {
//         try {
//           const res = await fetch(
//             `${process.env.NEXT_PUBLIC_API_URL}/api/admin/drivers`,
//             { credentials: "include" }
//           );
//           const data = await res.json();
//           if (data.success) setDrivers(data.drivers);
//         } catch (error) {
//           console.error("Error fetching drivers:", error);
//         } finally {
//           setLoadingDrivers(false);
//         }
//       };
//       fetchDrivers();
//     }
//   }, [loading, user]);

//   const handleDelete = async (driverId, driverName) => {
//     if (confirm(`Do you want to delete ${driverName}?`)) {
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/admin/drivers/${driverId}`,
//           { method: "DELETE", credentials: "include" }
//         );
//         const data = await res.json();
//         if (data.success) {
//           alert("Driver deleted successfully");
//           setDrivers(drivers.filter((d) => d._id !== driverId));
//         } else {
//           alert(data.message || "Failed to delete driver");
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
//             <div
//               style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
//               className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
//             >
//               <UserSquare size={18} /> Driver Master
//             </div>
//           </Link>
//           <Link href="/admin/security">
//             <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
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
//           <h1 className="!text-3xl !font-bold !text-gray-800">Drivers List</h1>
//           <Link href="/admin/add-driver">
//             <button
//               style={{ color: "#e0e7ff", backgroundColor: "#d8373fff" }}
//               className="!text-white !px-5 !py-2 !rounded-lg !transition"
//             >
//               Add New Driver
//             </button>
//           </Link>
//         </div>

//         <div className="!overflow-x-auto">
//           {/* Table Header */}
//           <div className="!bg-white !rounded-lg !shadow !p-4 !mb-4">
//             <div className="!flex !items-center !space-x-8 !font-semibold !text-gray-700">
//               <div className="!w-10">No.</div>
//               <div className="!flex-1">Full Name</div>
//               <div className="!w-35">Mobile No.</div>
//               <div className="!w-60">Email</div>
//               <div className="!w-25">Gender</div>
//               <div className="!w-24">View Details</div>
//               <div className="!w-24">Edit Details</div>
//               <div className="!w-20">Delete</div>
//             </div>
//           </div>

//           {/* Table Body */}
//           {loadingDrivers ? (
//             <p className="!text-gray-600">Loading drivers...</p>
//           ) : drivers.length === 0 ? (
//             <p className="!text-gray-600">No drivers found.</p>
//           ) : (
//             <div className="!space-y-4">
//               {drivers.map((driver, index) => (
//                 <div
//                   key={driver._id}
//                   className="!bg-white !rounded-lg !shadow !p-4 hover:!shadow-lg !transition"
//                 >
//                   <div className="!flex !items-center !space-x-8">
//                     <div className="!w-10 !text-sm !text-gray-700 !font-medium">
//                       {index + 1}
//                     </div>
//                     <div className="!flex-1 !text-sm !text-gray-800">
//                       {driver.fullName}
//                     </div>
//                     <div className="!w-35 !text-sm !text-gray-700">
//                       {driver.mobileNumber}
//                     </div>
//                     <div className="!w-60 !text-sm !text-blue-600 !underline">
//                       {driver.email}
//                     </div>
//                     <div className="!w-25 !text-sm !text-gray-700">
//                       {driver.gender}
//                     </div>
//                     <div className="!w-24 !text-sm !text-gray-700 !flex !items-center !justify-center">
//                       <Eye
//                         size={18}
//                         className="!cursor-pointer !text-blue-600 hover:!text-blue-800"
//                         onClick={() => openModal(driver)}
//                       />
//                       {isModalOpen && selectedDriver && (
//                         <div className="!fixed !inset-0 !bg-black !bg-opacity-50 !flex !items-center !justify-center !z-50">
//                           <div className="!bg-white !rounded-lg !shadow-lg !w-[450px] !max-h-[90vh] !overflow-y-auto !p-6">
//                             <h2 className="!text-2xl !font-bold !mb-4 !text-gray-800 !text-center">
//                               Driver Details
//                             </h2>

//                             <div className="!space-y-3 !text-gray-700">
//                               <div className="!flex !items-center !gap-4">
//                                 <div>
//                                   {selectedDriver.profilePhoto?.url && (
//                                     <div>
//                                       <img
//                                         src={selectedDriver.profilePhoto.url}
//                                         alt="Profile"
//                                         className="!w-40 !h-40 !object-cover !rounded"
//                                       />
//                                     </div>
//                                   )}
//                                 </div>
//                                 <div>
//                                   <p>
//                                     <strong>Full Name:</strong>{" "}
//                                     {selectedDriver.fullName}
//                                   </p>
//                                   <p>
//                                     <strong>Email:</strong>{" "}
//                                     {selectedDriver.email}
//                                   </p>
//                                   <p>
//                                     <strong>Mobile No:</strong>{" "}
//                                     {selectedDriver.mobileNumber}
//                                   </p>
//                                   <p>
//                                     <strong>Aadhar No:</strong>{" "}
//                                     {selectedDriver.aadharNumber}
//                                   </p>
//                                   <p>
//                                     <strong>Gender:</strong>{" "}
//                                     {selectedDriver.gender}
//                                   </p>
//                                   <p>
//                                     <strong>Date of Birth:</strong>{" "}
//                                     {selectedDriver.dateOfBirth
//                                       ? new Date(
//                                           selectedDriver.dateOfBirth
//                                         ).toLocaleDateString()
//                                       : "N/A"}
//                                   </p>
//                                 </div>
//                               </div>

//                               <div className="!grid !grid-cols-2 !gap-2 !mt-4 !items-center">
//                                 {selectedDriver.aadharCardPhoto?.url && (
//                                   <div>
//                                     <p className="!font-semibold">
//                                       Aadhar Card
//                                     </p>
//                                     <img
//                                       src={selectedDriver.aadharCardPhoto.url}
//                                       alt="Aadhar"
//                                       className="!w-40 !h-40 !object-cover !rounded !border !border-gray-300"
//                                     />
//                                   </div>
//                                 )}
//                                 {selectedDriver.licensePhoto?.url && (
//                                   <div>
//                                     <p className="!font-semibold">License</p>
//                                     <img
//                                       src={selectedDriver.licensePhoto.url}
//                                       alt="License"
//                                       className="!w-40 !h-40 !object-cover !rounded !border !border-gray-300"
//                                     />
//                                   </div>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="!flex !justify-center">
//                               <button
//                                 onClick={closeModal}
//                                 className="!mt-6 !px-6 !py-2 !bg-red-500 !text-white !rounded-lg hover:!bg-red-600 !transition"
//                               >
//                                 Close
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                     {/* edit button */}
//                     <div className="!w-24 !text-sm !text-gray-700 !flex !items-center !justify-center">
//                       <button className="!text-red-600 hover:!text-red-800">
//                         <Edit size={18} />
//                       </button>
//                     </div>

//                     {/* Delete Button */}
//                     <div className="!w-20 !text-sm !text-gray-700 !flex !items-center !justify-center">
//                       <button
//                         className="!text-red-600 hover:!text-red-800"
//                         onClick={() =>
//                           handleDelete(driver._id, driver.fullName)
//                         }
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
//     </div>
//   );
// };

// export default Driver;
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

const Driver = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();

  const [drivers, setDrivers] = useState([]);
  const [loadingDrivers, setLoadingDrivers] = useState(true);

  // View details modal
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Delete modals
  const [deleteDriver, setDeleteDriver] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const openDetails = (driver) => {
    setSelectedDriver(driver);
    setIsDetailsOpen(true);
  };
  const closeDetails = () => {
    setSelectedDriver(null);
    setIsDetailsOpen(false);
  };

  const openDeleteModal = (driver) => {
    setDeleteDriver(driver);
    setIsConfirmOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteDriver(null);
    setIsConfirmOpen(false);
  };

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) router.replace("/");
  }, [user, loading, router]);

  useEffect(() => {
    if (!loading && user?.role === "admin") {
      const fetchDrivers = async () => {
        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/admin/drivers`,
            { credentials: "include" }
          );
          const data = await res.json();
          if (data.success) setDrivers(data.drivers);
        } catch (error) {
          console.error("Error fetching drivers:", error);
        } finally {
          setLoadingDrivers(false);
        }
      };
      fetchDrivers();
    }
  }, [loading, user]);

  const handleDeleteConfirmed = async () => {
    if (!deleteDriver) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/drivers/${deleteDriver._id}`,
        { method: "DELETE", credentials: "include" }
      );
      const data = await res.json();
      if (data.success) {
        setDrivers(drivers.filter((d) => d._id !== deleteDriver._id));
        setIsConfirmOpen(false);
        setIsSuccessOpen(true); // show green tick modal
      } else {
        console.error(data.message || "Failed to delete driver");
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
          {[
            { href: "/admin/dashboard", icon: Home, label: "Home" },
            {
              href: "/admin/driver",
              icon: UserSquare,
              label: "Driver Master",
              active: true,
            },
            {
              href: "/admin/security",
              icon: ShieldCheck,
              label: "Security Master",
            },
            { href: "/admin/vehicle", icon: Car, label: "Vehicle Master" },
            { href: "/admin/request", icon: MapPin, label: "Request" },
            { href: "/admin/reports", icon: BarChart2, label: "Reports" },
          ].map((item) => (
            <Link key={item.label} href={item.href}>
              <div
                className={`!flex !items-center !gap-3 !px-3 !py-2 !rounded-md !transition-colors ${
                  item.active
                    ? "!bg-[#e0e7ff] !text-[#a33036ff]"
                    : "hover:!bg-[#D7A260]"
                }`}
              >
                <item.icon size={18} /> {item.label}
              </div>
            </Link>
          ))}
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
          <h1 className="!text-3xl !font-bold !text-gray-800">Drivers List</h1>
          <Link href="/admin/add-driver">
            <button
              style={{ color: "#e0e7ff", backgroundColor: "#d8373fff" }}
              className="!text-white !px-5 !py-2 !rounded-lg !transition"
            >
              Add New Driver
            </button>
          </Link>
        </div>

        <div className="!overflow-x-auto">
          <div className="!bg-white !rounded-lg !shadow !p-4 !mb-4">
            <div className="!flex !items-center !space-x-8 !font-semibold !text-gray-700">
              <div className="!w-10">No.</div>
              <div className="!flex-1">Full Name</div>
              <div className="!w-35">Mobile No.</div>
              <div className="!w-60">Email</div>
              <div className="!w-25">Gender</div>
              <div className="!w-24">View</div>
              <div className="!w-24">Edit</div>
              <div className="!w-20">Delete</div>
            </div>
          </div>

          {loadingDrivers ? (
            <p className="!text-gray-600">Loading drivers...</p>
          ) : drivers.length === 0 ? (
            <p className="!text-gray-600">No drivers found.</p>
          ) : (
            <div className="!space-y-4">
              {drivers.map((driver, index) => (
                <div
                  key={driver._id}
                  className="!bg-white !rounded-lg !shadow !p-4 hover:!shadow-lg !transition"
                >
                  <div className="!flex !items-center !space-x-8">
                    <div className="!w-10 !text-sm !text-gray-700 !font-medium">
                      {index + 1}
                    </div>
                    <div className="!flex-1 !text-sm !text-gray-800">
                      {driver.fullName}
                    </div>
                    <div className="!w-35 !text-sm !text-gray-700">
                      {driver.mobileNumber}
                    </div>
                    <div className="!w-60 !text-sm !text-blue-600 !underline">
                      {driver.email}
                    </div>
                    <div className="!w-25 !text-sm !text-gray-700">
                      {driver.gender}
                    </div>
                    <div className="!w-24 !flex !justify-center">
                      <Eye
                        size={18}
                        className="!cursor-pointer !text-blue-600 hover:!text-blue-800"
                        onClick={() => openDetails(driver)}
                      />
                    </div>
                    <div className="!w-24 !flex !justify-center">
                      <button className="!text-red-600 hover:!text-red-800">
                        <Edit size={18} color="black" />
                      </button>
                    </div>
                    <div className="!w-20 !flex !justify-center">
                      <button
                        onClick={() => openDeleteModal(driver)}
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

      {/* ======== Details Modal ======== */}
      {isDetailsOpen && selectedDriver && (
        <Modal onClose={closeDetails}>
          <h2 className="!text-2xl !font-bold !mb-4 !text-gray-800 !text-center">
            Driver Details
          </h2>
          <div className="!space-y-3 !text-gray-700">
            <div className="!flex !items-center !gap-4">
              {selectedDriver.profilePhoto?.url && (
                <img
                  src={selectedDriver.profilePhoto.url}
                  alt="Profile"
                  className="!w-40 !h-40 !object-cover !rounded"
                />
              )}
              <div>
                <p>
                  <strong>Full Name:</strong> {selectedDriver.fullName}
                </p>
                <p>
                  <strong>Email:</strong> {selectedDriver.email}
                </p>
                <p>
                  <strong>Mobile No:</strong> {selectedDriver.mobileNumber}
                </p>
                <p>
                  <strong>Aadhar No:</strong> {selectedDriver.aadharNumber}
                </p>
                <p>
                  <strong>Gender:</strong> {selectedDriver.gender}
                </p>
                <p>
                  <strong>Date of Birth:</strong>{" "}
                  {selectedDriver.dateOfBirth
                    ? new Date(selectedDriver.dateOfBirth).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>
            <div className="!grid !grid-cols-2 !gap-2 !mt-4">
              {selectedDriver.aadharCardPhoto?.url && (
                <div>
                  <p className="!font-semibold">Aadhar Card</p>
                  <img
                    src={selectedDriver.aadharCardPhoto.url}
                    alt="Aadhar"
                    className="!w-40 !h-40 !object-cover !rounded !border !border-gray-300"
                  />
                </div>
              )}
              {selectedDriver.licensePhoto?.url && (
                <div>
                  <p className="!font-semibold">License</p>
                  <img
                    src={selectedDriver.licensePhoto.url}
                    alt="License"
                    className="!w-40 !h-40 !object-cover !rounded !border !border-gray-300"
                  />
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* ======== Delete Confirmation Modal ======== */}
      {isConfirmOpen && deleteDriver && (
        <Modal onClose={closeDeleteModal}>
          <div className="!flex !flex-col !items-center !text-center">
            <Trash2 size={60} className="!text-red-500 !mb-4" />
            <h2 className="!text-2xl !font-bold !mb-2 !text-gray-800">
              Are you sure?
            </h2>
            <p className="!text-gray-600 !mb-6">
              You want to delete <strong>{deleteDriver.fullName}</strong>?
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

      {/* ======== Success Modal ======== */}
      {isSuccessOpen && (
        <Modal onClose={() => setIsSuccessOpen(false)}>
          <div className="!flex !flex-col !items-center !text-center">
            <CheckCircle2 size={60} className="!text-green-500 !mb-4" />
            <h2 className="!text-2xl !font-bold !text-gray-800 !mb-2">
              Driver Deleted Successfully!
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

/* ---------- Reusable Modal Wrapper ---------- */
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

export default Driver;
