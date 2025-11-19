"use client";

import {
  User,
  Home,
  UserSquare,
  UserCheck,
  ShieldCheck,
  Car,
  Users,
  MapPin,
  BarChart2,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Dashboard = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();

  // Redirect only after auth state is loaded
  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/"); // redirect non-admin users
    }
  }, [user, loading, router]);

  // Don't render until auth is loaded and user is admin
  if (loading || !user || user.role !== "admin") return null;

  const chartData = [
    { name: "Driver On Ride", value: 200, color: "#f97316" },
    { name: "Available Driver", value: 280, color: "#22c55e" },
    { name: "Today's Security", value: 520, color: "#3b82f6" },
  ];

  return (
    <div className="flex font-sans bg-[#F7F2E9]">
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
            <div
              style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
              className="
            !flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
            >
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
              className="
            !flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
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
      <main className="!flex-1 !p-8 !ml-64">
  <h1 className="!text-3xl !font-bold !mb-3 !text-[#222]">Admin Dashboard</h1>

  {/* Top Cards */}
  <div className="!flex !gap-4 !mb-4">
    <div className="!w-70 !h-36 !bg-gradient-to-r !from-[#FF7F50] !to-[#fbdbdb] !text-black !rounded-xl !p-4 !shadow !flex !flex-col !justify-between">
      <div className="!flex !justify-between !items-center">
        <h2 className="!text-4xl !font-semibold">40</h2>
        <Users size={30} />
      </div>
      <h4 className="!text-2xl">Total Drivers</h4>
    </div>

    <div className="!w-70 !h-36 !bg-white !rounded-xl !p-4 !shadow !flex !flex-col !justify-between">
      <div className="!flex !justify-between !items-center">
        <h2 className="!text-4xl !text-black !font-semibold">26</h2>
        <UserSquare size={30} color="orange" />
      </div>
      <p className="!text-2xl !text-gray-700">Drivers on Ride</p>
    </div>

    <div className="!w-70 !h-36 !bg-white !rounded-xl !p-4 !shadow !flex !flex-col !justify-between">
      <div className="!flex !justify-between !items-center">
        <h2 className="!text-4xl !text-black !font-semibold">14</h2>
        <UserCheck size={30} color="orange" />
      </div>
      <p className="!text-2xl !text-gray-700">Available Driver</p>
    </div>

    <div className="!w-70 !h-36 !bg-white !rounded-xl !p-4 !shadow !flex !flex-col !justify-between">
      <div className="!flex !justify-between !items-center">
        <h2 className="!text-4xl !text-black !font-semibold">10</h2>
        <ShieldCheck size={30} color="orange" />
      </div>
      <p className="!text-2xl !text-gray-700">Security Count</p>
    </div>
  </div>

  {/* Driver Info + Progress */}
  <div className="!flex !gap-6">
    {/* Left Section */}
    <div className="!flex-1 !flex !flex-col !gap-3">
      <h2 className="!text-xl !font-bold !text-black !ml-2">
        Current Activity
      </h2>

      {[
        {
          name: "Akshay Kumar",
          route: "Pune to Mumbai",
          passenger: "Dhanshree Gandas",
          car: "BMW",
          reg: "MH12AB1234",
        },
        {
          name: "Dilip Jadhav",
          route: "Delhi to Mumbai",
          passenger: "Purva Jadhav",
          car: "Audi",
          reg: "MH02AC2548",
        },
        {
          name: "Premraj Joshi",
          route: "Bengaluru to Pune",
          passenger: "Sharmila Suryavanshi",
          car: "Tata Nexon",
          reg: "MH16BH3199",
        },
        {
          name: "Sachin Deshmukh",
          route: "Kerala to Pune",
          passenger: "Madan Piske",
          car: "Tata Safari",
          reg: "MH02KY7856",
        },
      ].map((d, i) => (
        <div
          key={i}
          className="!bg-white !border-2 !border-gray-300 !rounded-xl !p-4 !shadow-sm !text-sm !text-black"
        >
          <div className="!flex !justify-between !mb-2">
            <p>
              <b>Name:</b> {d.name}
            </p>
            <p>
              <b>Route:</b> {d.route}
            </p>
          </div>
          <div className="!flex !justify-between !mb-2">
            <p>
              <b>Passenger:</b> {d.passenger}
            </p>
            <p>
              <b>Car:</b> {d.car}
            </p>
          </div>
          <div className="!flex !justify-between">
            <p>
              <b>Car Registration No.:</b> {d.reg}
            </p>
            <Link
              href="/admin/track"
              className="!bg-[#c52c2d] !text-white !px-4 !py-1 !rounded-md !font-bold !hover:bg-[#a32c2d]"
            >
              Track
            </Link>
          </div>
        </div>
      ))}
    </div>

    {/* Right Section */}
    <div className="!flex-1 !mr-6">
      <h2 className="!text-xl !font-bold !text-black !mb-3">Analytics</h2>

      <div className="!bg-white !rounded-xl !shadow-md !flex !items-center !justify-between !p-6 !w-[565px] !h-[373px]">
        {/* Donut Pie Chart */}
        <ResponsiveContainer width="50%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={106}
              dataKey="value"
              label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="!flex !flex-col !gap-3 !text-gray-700 !text-base !font-medium !ml-6">
          {chartData.map((item, idx) => (
            <div key={idx} className="!flex !items-center !gap-2">
              <span
                className="!w-3 !h-3 !rounded-sm !inline-block"
                style={{ background: item.color }}
              ></span>
              {item.name}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="!flex !gap-4 !mt-5">
        <div className="!w-69 !relative !bg-white !shadow-md !rounded-xl !p-6 !h-[115px]">
          <div className="!absolute !top-3 !right-3 !bg-green-500 !text-white !text-lg !font-bold !w-8 !h-8 !flex !items-center !justify-center !rounded-full">
            5
          </div>
          <div className="!pt-6 !text-black !text-2xl !font-semibold !text-center">
            Pending Requests
          </div>
        </div>

        <div className="!w-69 !relative !bg-white !shadow-md !rounded-xl !p-6 !h-[115px]">
          <div className="!pt-5 !text-black !text-2xl !font-semibold !text-center">
            <Link href="/admin/request">View All Requests</Link>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>

    </div>
  );
};

export default Dashboard;
