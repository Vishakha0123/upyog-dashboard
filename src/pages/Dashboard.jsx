import { useState } from "react";

import {
  LayoutDashboard,
  BarChart3,
  Bot,
  Menu,
  X,
} from "lucide-react";

import data from "../properties.json";

import KPIcards from "../components/KPIcards";
import TenantFilter from "../components/TenantFilter";
import CollectionChart from "../components/CollectionChart";
import StatusChart from "../components/StatusChart";
import PropertyTable from "../components/PropertyTable";
import ChatAssistant from "../components/ChatAssistant";

export default function Dashboard() {

  const [selectedTenant, setSelectedTenant] =
    useState("All Cities");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const tenants = [
    "All Cities",
    ...new Set(data.map((item) => item.tenant)),
  ];

  const tenantFiltered =
    selectedTenant === "All Cities"
      ? data
      : data.filter(
          (item) => item.tenant === selectedTenant
        );

  const filteredData = tenantFiltered.filter(
    (item) =>
      item.property_id
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||

      item.owner_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||

      item.tenant
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#0f172a] text-white min-h-screen flex">

      {/* MOBILE SIDEBAR OVERLAY */}

      {sidebarOpen && (
        <div
          className="
          fixed
          inset-0
          bg-black/50
          z-40
          lg:hidden
          "
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}

      <div
        className={`
        fixed
        top-0
        left-0
        h-screen
        w-64
        bg-[#111827]
        p-6
        z-50
        transform
        transition-transform
        duration-300

        ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }

        lg:translate-x-0
        `}
      >

        {/* CLOSE BUTTON MOBILE */}

        <div className="flex justify-between items-center mb-10">

          <h1 className="text-2xl font-bold">
            UPYOG
          </h1>

          <button
            className="lg:hidden"
            onClick={() =>
              setSidebarOpen(false)
            }
          >
            <X />
          </button>

        </div>

        {/* MENU */}

        <div className="space-y-6">

          <div className="flex items-center gap-3 text-blue-400">

            <LayoutDashboard size={20} />

            <span>Dashboard</span>

          </div>

          <div className="flex items-center gap-3 text-gray-400">

            <BarChart3 size={20} />

            <span>Analytics</span>

          </div>

          <div className="flex items-center gap-3 text-gray-400">

            <Bot size={20} />

            <span>AI Assistant</span>

          </div>

        </div>

      </div>

      {/* MAIN CONTENT */}

      <div
        className="
        flex-1
        lg:ml-64
        p-4
        sm:p-6
        overflow-y-auto
        "
      >

        {/* TOPBAR */}

        <div
          className="
          flex
          flex-col
          gap-5
          mb-8
          "
        >

          {/* TOP ROW */}

          <div className="flex justify-between items-center">

            {/* MOBILE MENU */}

            <button
              className="
              lg:hidden
              bg-[#1e293b]
              p-3
              rounded-xl
              "
              onClick={() =>
                setSidebarOpen(true)
              }
            >
              <Menu />
            </button>

            <div>

              <h1 className="text-2xl sm:text-4xl font-bold">
                Property Analytics
              </h1>

              <p className="text-gray-400 text-sm sm:text-base mt-2">
                Monitor tax collection and approvals
              </p>

            </div>

          </div>

          {/* SEARCH + FILTER */}

          <div
            className="
            flex
            flex-col
            md:flex-row
            gap-4
            "
          >

            {/* SEARCH */}

            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="
              bg-[#1e293b]
              border
              border-gray-700
              rounded-2xl
              px-5
              py-3
              text-white
              outline-none
              w-full
              "
            />

            {/* FILTER */}

            <TenantFilter
              tenants={tenants}
              selectedTenant={selectedTenant}
              setSelectedTenant={setSelectedTenant}
            />

          </div>

        </div>

        {/* KPI */}

        <KPIcards data={filteredData} />

        {/* CHARTS */}

        <div
          className="
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-6
          mt-8
          "
        >

          <CollectionChart data={data} />

          <StatusChart data={filteredData} />

        </div>

        {/* TABLE */}

        <div className="mt-8 overflow-x-auto">

          <PropertyTable data={filteredData} />

        </div>

        {/* AI */}

        <div className="mt-8">

          <ChatAssistant data={data} />

        </div>

      </div>

    </div>
  );
}