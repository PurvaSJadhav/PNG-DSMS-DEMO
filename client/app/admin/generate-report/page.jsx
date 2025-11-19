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
  FileText,
} from "lucide-react";
import Link from "next/link";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const GenerateReport = () => {
  const { logout, user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/"); // redirect non-admin users
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "admin") return null;

  const downloadPDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth(); 
  doc.setFontSize(16);
  doc.text("Report", pageWidth / 2, 20, { align: "center" });
  doc.setFontSize(12);
  doc.text("1 Jan 2025 to 1 Sept 2025", pageWidth / 2, 28, { align: "center" });

  const tableBody = [
    ["Driver Name", "Akshay Kumar"],
    ["Car Details", "Audi (MH12AB4589)"],
    ["Total Trip (in KM)", "20000"],
    ["FASTag", "2000"], 
    ["PUC", "500"],
    ["Stay Allowance", "2000"],
    ["Food Allowance", "4000"],
    ["Maintenance Expenses", "15000"],
    ["Miscellaneous expenses", "3000"],
    ["Car Mileage", "10"],
  ];

  autoTable(doc, {
    startY: 40,
    head: [["Label", "Value"]],
    body: tableBody,
  });

  doc.save("report.pdf");
};

  return (
    <div className="!flex !font-sans !bg-[#F7F2E9] !min-h-screen">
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
            <div
              style={{ backgroundColor: "#e0e7ff", color: "#a33036ff" }}
              className="!flex !items-center !gap-3 !px-3 !py-2 !rounded-md hover:!bg-[#D7A260] !transition-colors"
            >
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

      {/* Report Main Content */}
      <main className="!flex-1 !pl-[200px] !pt-12">
        <div className="!max-w-[800px] !mx-auto !p-5 !text-center !font-sans">
          <h1 className="!text-4xl !font-bold !mb-5 !text-[#c52c2d]">Report</h1>
          <p className="!text-xl !font-bold !mt-1 !mb-5 !text-black">
            1 Jan 2025 To 1 Sept 2025
          </p>

          <table className="!w-[600px] !border-collapse !mx-auto !my-5">
            <tbody>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Driver Name
                </td>
                <td className="!text-black !border !border-black !p-3 !text-left">
                  Akshay Kumar
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Car Details
                </td>
                <td className="!text-black !border !border-black !p-3 !text-left">
                  Audi (MH 12 AB 4589)
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Total Trip (in KM)
                </td>
                <td className="!text-black !border !border-black !p-3 !text-left">
                  20000
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  FASTag
                </td>
                <td className="!flex !justify-between !items-center !border !border-black !p-3 !text-left">
                  <span></span>
                  <Link href="/diagnosis">
                    <span className="!text-blue-500 !font-bold !cursor-pointer !ml-2">
                      See
                    </span>
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  PUC
                </td>
                <td className="!flex !justify-between !items-center !border !border-black !p-3 !text-left">
                  <span></span>
                  <Link href="/diagnosis">
                    <span className="!text-blue-500 !font-bold !cursor-pointer !ml-2">
                      See
                    </span>
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Stay Allowance
                </td>
                <td className="!text-black !flex !justify-between !items-center !border !border-black !p-3 !text-left">
                  <span>2000</span>
                  <Link href="/diagnosis">
                    <span className="!text-blue-500 !font-bold !cursor-pointer !ml-2">
                      See
                    </span>
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Food Allowance
                </td>
                <td className="!text-black !flex !justify-between !items-center !border !border-black !p-3 !text-left">
                  <span>4000</span>
                  <Link href="/diagnosis">
                    <span className="!text-blue-500 !font-bold !cursor-pointer !ml-2">
                      See
                    </span>
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Maintenance Expenses
                </td>
                <td className="!text-black !flex !justify-between !items-center !border !border-black !p-3 !text-left">
                  <span>15000</span>
                  <Link href="/diagnosis">
                    <span className="!text-blue-500 !font-bold !cursor-pointer !ml-2">
                      See
                    </span>
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Miscellaneous expenses
                </td>
                <td className="!text-black !flex !justify-between !items-center !border !border-black !p-3 !text-left">
                  <span>3000</span>
                  <Link href="/diagnosis">
                    <span className="!text-blue-500 !font-bold !cursor-pointer !ml-2">
                      See
                    </span>
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="!text-black !font-bold !bg-[#E8DCC7] !w-[250px] !border !border-black !p-3 !text-left">
                  Car Mileage
                </td>
                <td className="!text-black !flex !justify-between !items-center !border !border-black !p-3 !text-left">
                  <span>10</span>
                  <Link href="/diagnosis">
                    <span className="!text-blue-500 !font-bold !cursor-pointer !ml-2">
                      See
                    </span>
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Download PDF Button */}
          <div className="!inline-flex !items-center !gap-2 !font-bold !cursor-pointer !mt-5">
            <FileText size={18} />
            <button
              onClick={downloadPDF}
              className="!bg-[#C62829] !text-white !px-5 !py-2 !rounded-lg !shadow !transition !mr-3"
            >
              Download PDF
            </button>
            <Link href="/admin/reports">
              <button className="!bg-[#C62829] !text-white !px-5 !py-2 !rounded-lg !shadow !transition">
                Back to Reports
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GenerateReport;
