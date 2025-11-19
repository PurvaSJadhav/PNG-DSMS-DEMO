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
//   Edit
// } from "lucide-react";
// import Link from "next/link";
// import { useAuth } from "@/context/AuthContext";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// const Vehicle = () => {
//   const { logout, user, loading } = useAuth();
//   const router = useRouter();

//   const [vehicleList, setVehicleList] = useState([]);
//   const [loadingVehicles, setLoadingVehicles] = useState(true);

//   const [selectedVehicle, setSelectedVehicle] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const openModal = (vehicle) => {
//     setSelectedVehicle(vehicle);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setSelectedVehicle(null);
//     setIsModalOpen(false);
//   };

//   // Redirect non-admin users
//   useEffect(() => {
//     if (!loading && (!user || user.role !== "admin")) {
//       router.replace("/");
//     }
//   }, [user, loading, router]);

//   // Fetch vehicles from backend
//   useEffect(() => {
//     if (!loading && user?.role === "admin") {
//       const fetchVehicles = async () => {
//         try {
//           const res = await fetch(
//             `${process.env.NEXT_PUBLIC_API_URL}/api/admin/vehicles`,
//             { credentials: "include" }
//           );

//           if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//           const data = await res.json();
//           setVehicleList(data.vehicles || []);
//         } catch (error) {
//           console.error("Error fetching vehicles:", error);
//         } finally {
//           setLoadingVehicles(false);
//         }
//       };

//       fetchVehicles();
//     }
//   }, [loading, user]);

//   // Delete vehicle
//   const handleDelete = async (vehicleId, regNumber) => {
//     if (confirm(`Do you want to delete vehicle ${regNumber}?`)) {
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/admin/vehicles/${vehicleId}`,
//           { method: "DELETE", credentials: "include" }
//         );
//         const data = await res.json();
//         if (res.ok) {
//           alert("Vehicle deleted successfully");
//           setVehicleList(vehicleList.filter((v) => v._id !== vehicleId));
//         } else {
//           alert(data.message || "Failed to delete vehicle");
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
//             <div className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors">
//               <ShieldCheck size={18} /> Security Master
//             </div>
//           </Link>
//           <Link href="/admin/vehicle">
//             <div
//               style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
//               className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
//             >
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
//           <h1 className="!text-3xl !font-bold !text-gray-800">Vehicle List</h1>
//           <Link href="/admin/add-vehicle">
//             <button
//               style={{ color: "#e0e7ff", backgroundColor: "#d8373fff" }}
//               className="!text-white !px-5 !py-2 !rounded-lg !transition"
//             >
//               Add New Vehicle
//             </button>
//           </Link>
//         </div>

//         <div className="!overflow-x-auto">
//           {/* Table Header */}
//           <div className="!bg-white !rounded-lg !shadow !p-4 !mb-4">
//             <div className="!flex !items-center !text-gray-700 !font-semibold">
//               <div className="!w-15">No.</div>
//               <div className="!flex-1">Company & Model</div>
//               <div className="!w-65">Registration Number</div>
//               <div className="!w-45">Last FASTag Date</div>
//               <div className="!w-35 !text-center">View Details</div>
//               <div className="!w-35 !text-center">Edit Details</div>
//               <div className="!w-25 !text-center">Delete</div>
//             </div>
//           </div>

//           {/* Table Body */}
//           {loadingVehicles ? (
//             <p className="!text-gray-600">Loading vehicles...</p>
//           ) : vehicleList.length === 0 ? (
//             <p className="!text-gray-600">No vehicles found.</p>
//           ) : (
//             <div className="!space-y-4">
//               {vehicleList.map((vehicle, index) => (
//                 <div
//                   key={vehicle._id}
//                   className="!bg-white !rounded-lg !shadow !p-4 hover:!shadow-lg !transition !cursor-pointer"
//                 >
//                   <div className="!flex !items-center !text-sm !text-gray-700">
//                     <div className="!w-15 !font-medium">{index + 1}</div>
//                     <div className="!flex-1 !text-gray-800">
//                       {vehicle.companyModel}
//                     </div>
//                     <div className="!w-65">{vehicle.registrationNumber}</div>
//                     <div className="!w-45">
//                       {new Date(vehicle.lastFastagDate).toLocaleDateString()}
//                     </div>
//                     <div className="!w-35 !flex !items-center !justify-center">
//                       <Eye
//                         size={18}
//                         className="!cursor-pointer !text-blue-600 hover:!text-blue-800"
//                         onClick={() => openModal(vehicle)}
//                       />
//                     </div>
//                     {/* edit button */}
//                     <div className="!w-35 !text-sm !text-gray-700 !flex !items-center !justify-center">
//                       <button className="!text-red-600 hover:!text-red-800">
//                         <Edit size={18} />
//                       </button>
//                     </div>
//                     {/* delete button */}
//                     <div className="!w-25 !flex !items-center !justify-center">
//                       <button
//                         className="!text-red-600 hover:!text-red-800"
//                         onClick={() =>
//                           handleDelete(vehicle._id, vehicle.registrationNumber)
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

//       {/* Modal */}
//       {isModalOpen && selectedVehicle && (
//         <div className="!fixed !inset-0 !bg-black !bg-opacity-50 !flex !items-center !justify-center !z-50">
//           <div className="!bg-white !rounded-lg !shadow-lg !w-[600px] !max-h-[90vh] !overflow-y-auto !p-6">
//             <h2 className="!text-2xl !font-bold !mb-4 !text-gray-800 !text-center">
//               Vehicle Details
//             </h2>
//             <div className="!flex !gap-6 !mb-2">
//               <div>
//                 {selectedVehicle.vehiclePhoto?.url && (
//                   <img
//                     src={selectedVehicle.vehiclePhoto.url}
//                     alt="vehiclePhoto"
//                     className="!w-45 !h-45 !border !border-gray-300 !object-cover !rounded"
//                   />
//                 )}
//               </div>
//               <div className="!flex !flex-col !gap-3 !text-black">
//                 <p>
//                   <strong>Company & Model:</strong> {selectedVehicle.companyModel}
//                 </p>
//                 <p>
//                   <strong>Registration Number:</strong>{" "}
//                   {selectedVehicle.registrationNumber}
//                 </p>
//                 <p>
//                   <strong>Last FASTag Date:</strong>{" "}
//                   {new Date(selectedVehicle.lastFastagDate).toLocaleDateString()}
//                 </p>
//                 <p>
//                   <strong>Last Maintenance Date:</strong>{" "}
//                   {new Date(selectedVehicle.maintenanceDate).toLocaleDateString()}
//                 </p>
//                 <p>
//                   <strong>PUC Date:</strong>{" "}
//                   {new Date(selectedVehicle.pucDate).toLocaleDateString()}
//                 </p>
//               </div>
//             </div>
//             <div className="!flex !gap-6 !justify-center !mb-2">
//               <div>
//                 {selectedVehicle.rcBookPhoto?.url && (
//                   <img
//                     src={selectedVehicle.rcBookPhoto.url}
//                     alt="rcBookPhoto"
//                     className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
//                   />
//                 )}
//               </div>
//               <div>
//                 {selectedVehicle.fastagPhoto?.url && (
//                   <img
//                     src={selectedVehicle.fastagPhoto.url}
//                     alt="fastagPhoto"
//                     className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
//                   />
//                 )}
//               </div>
//             </div>
//             <div className="!flex !gap-6 !justify-center !mb-2">
//               <div>
//                 {selectedVehicle.maintenancePhoto?.url && (
//                   <img
//                     src={selectedVehicle.maintenancePhoto.url}
//                     alt="maintenancePhoto"
//                     className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
//                   />
//                 )}
//               </div>
//               <div>
//                 {selectedVehicle.pucPhoto?.url && (
//                   <img
//                     src={selectedVehicle.pucPhoto.url}
//                     alt="pucPhoto"
//                     className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
//                   />
//                 )}
//               </div>
//             </div>
//             <div className="!flex !justify-center !mt-4">
//               <button
//                 onClick={closeModal}
//                 className="!px-6 !py-2 !bg-red-500 !text-white !rounded-lg hover:!bg-red-600 !transition"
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

// export default Vehicle;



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

const Vehicle = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();

  const [vehicleList, setVehicleList] = useState([]);
  const [loadingVehicles, setLoadingVehicles] = useState(true);

  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // delete modal states
  const [deleteVehicle, setDeleteVehicle] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const openModal = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setSelectedVehicle(null);
    setIsModalOpen(false);
  };

  // delete modal handlers
  const openDeleteModal = (vehicle) => {
    setDeleteVehicle(vehicle);
    setIsConfirmOpen(true);
  };
  const closeDeleteModal = () => {
    setDeleteVehicle(null);
    setIsConfirmOpen(false);
  };

  // Redirect non-admin users
  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/");
    }
  }, [user, loading, router]);

  // Fetch vehicles from backend
  useEffect(() => {
    if (!loading && user?.role === "admin") {
      const fetchVehicles = async () => {
        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/admin/vehicles`,
            { credentials: "include" }
          );

          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
          const data = await res.json();
          setVehicleList(data.vehicles || []);
        } catch (error) {
          console.error("Error fetching vehicles:", error);
        } finally {
          setLoadingVehicles(false);
        }
      };

      fetchVehicles();
    }
  }, [loading, user]);

  // Handle delete confirmed
  const handleDeleteConfirmed = async () => {
    if (!deleteVehicle) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/vehicles/${deleteVehicle._id}`,
        { method: "DELETE", credentials: "include" }
      );
      const data = await res.json();
      if (res.ok) {
        setVehicleList(vehicleList.filter((v) => v._id !== deleteVehicle._id));
        setIsConfirmOpen(false);
        setIsSuccessOpen(true);
      } else {
        console.error(data.message || "Failed to delete vehicle");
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
      <main className="!flex-1 !p-10 !ml-64 !bg-gray-100 !min-h-screen">
        <div className="!flex !justify-between !items-center !mb-8">
          <h1 className="!text-3xl !font-bold !text-gray-800">Vehicle List</h1>
          <Link href="/admin/add-vehicle">
            <button
              style={{ color: "#e0e7ff", backgroundColor: "#d8373fff" }}
              className="!text-white !px-5 !py-2 !rounded-lg !transition"
            >
              Add New Vehicle
            </button>
          </Link>
        </div>

        <div className="!overflow-x-auto">
          {/* Table Header */}
          <div className="!bg-white !rounded-lg !shadow !p-4 !mb-4">
            <div className="!flex !items-center !text-gray-700 !font-semibold">
              <div className="!w-15">No.</div>
              <div className="!flex-1">Company & Model</div>
              <div className="!w-65">Registration Number</div>
              <div className="!w-45">Last FASTag Date</div>
              <div className="!w-35 !text-center">View Details</div>
              <div className="!w-35 !text-center">Edit Details</div>
              <div className="!w-25 !text-center">Delete</div>
            </div>
          </div>

          {/* Table Body */}
          {loadingVehicles ? (
            <p className="!text-gray-600">Loading vehicles...</p>
          ) : vehicleList.length === 0 ? (
            <p className="!text-gray-600">No vehicles found.</p>
          ) : (
            <div className="!space-y-4">
              {vehicleList.map((vehicle, index) => (
                <div
                  key={vehicle._id}
                  className="!bg-white !rounded-lg !shadow !p-4 hover:!shadow-lg !transition !cursor-pointer"
                >
                  <div className="!flex !items-center !text-sm !text-gray-700">
                    <div className="!w-15 !font-medium">{index + 1}</div>
                    <div className="!flex-1 !text-gray-800">
                      {vehicle.companyModel}
                    </div>
                    <div className="!w-65">{vehicle.registrationNumber}</div>
                    <div className="!w-45">
                      {new Date(vehicle.lastFastagDate).toLocaleDateString()}
                    </div>
                    <div className="!w-35 !flex !items-center !justify-center">
                      <Eye
                        size={18}
                        className="!cursor-pointer !text-blue-600 hover:!text-blue-800"
                        onClick={() => openModal(vehicle)}
                      />
                    </div>
                    {/* edit button */}
                    <div className="!w-35 !text-sm !text-gray-700 !flex !items-center !justify-center">
                      <button className="!text-red-600 hover:!text-red-800">
                        <Edit size={18} color="black"/>
                      </button>
                    </div>
                    {/* delete button */}
                    <div className="!w-25 !flex !items-center !justify-center">
                      <button
                        className="!text-red-600 hover:!text-red-800"
                        onClick={() => openDeleteModal(vehicle)}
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

      {/* ===== Vehicle Details Modal ===== */}
      {isModalOpen && selectedVehicle && (
        <div className="!fixed !inset-0 !bg-black !bg-opacity-50 !flex !items-center !justify-center !z-50">
          <div className="!bg-white !rounded-lg !shadow-lg !w-[600px] !max-h-[90vh] !overflow-y-auto !p-6">
            <h2 className="!text-2xl !font-bold !mb-4 !text-gray-800 !text-center">
              Vehicle Details
            </h2>
            <div className="!flex !gap-6 !mb-2">
              <div>
                {selectedVehicle.vehiclePhoto?.url && (
                  <img
                    src={selectedVehicle.vehiclePhoto.url}
                    alt="vehiclePhoto"
                    className="!w-45 !h-45 !border !border-gray-300 !object-cover !rounded"
                  />
                )}
              </div>
              <div className="!flex !flex-col !gap-3 !text-black">
                <p>
                  <strong>Company & Model:</strong> {selectedVehicle.companyModel}
                </p>
                <p>
                  <strong>Registration Number:</strong>{" "}
                  {selectedVehicle.registrationNumber}
                </p>
                <p>
                  <strong>Last FASTag Date:</strong>{" "}
                  {new Date(selectedVehicle.lastFastagDate).toLocaleDateString()}
                </p>
                <p>
                  <strong>Last Maintenance Date:</strong>{" "}
                  {new Date(selectedVehicle.maintenanceDate).toLocaleDateString()}
                </p>
                <p>
                  <strong>PUC Date:</strong>{" "}
                  {new Date(selectedVehicle.pucDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="!flex !gap-6 !justify-center !mb-2">
              <div>
                {selectedVehicle.rcBookPhoto?.url && (
                  <img
                    src={selectedVehicle.rcBookPhoto.url}
                    alt="rcBookPhoto"
                    className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
                  />
                )}
              </div>
              <div>
                {selectedVehicle.fastagPhoto?.url && (
                  <img
                    src={selectedVehicle.fastagPhoto.url}
                    alt="fastagPhoto"
                    className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
                  />
                )}
              </div>
            </div>
            <div className="!flex !gap-6 !justify-center !mb-2">
              <div>
                {selectedVehicle.maintenancePhoto?.url && (
                  <img
                    src={selectedVehicle.maintenancePhoto.url}
                    alt="maintenancePhoto"
                    className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
                  />
                )}
              </div>
              <div>
                {selectedVehicle.pucPhoto?.url && (
                  <img
                    src={selectedVehicle.pucPhoto.url}
                    alt="pucPhoto"
                    className="!w-47 !h-47 !object-cover !rounded !border !border-gray-300"
                  />
                )}
              </div>
            </div>
            <div className="!flex !justify-center !mt-4">
              <button
                onClick={closeModal}
                className="!px-6 !py-2 !bg-red-500 !text-white !rounded-lg hover:!bg-red-600 !transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Delete Confirmation Modal ===== */}
      {isConfirmOpen && deleteVehicle && (
        <Modal onClose={closeDeleteModal}>
          <div className="!flex !flex-col !items-center !text-center">
            <Trash2 size={60} className="!text-red-500 !mb-4" />
            <h2 className="!text-2xl !font-bold !mb-2 !text-gray-800">
              Are you sure?
            </h2>
            <p className="!text-gray-600 !mb-6">
              You want to delete{" "}
              <strong>{deleteVehicle.registrationNumber}</strong>?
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
              Vehicle Deleted Successfully!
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

export default Vehicle;
