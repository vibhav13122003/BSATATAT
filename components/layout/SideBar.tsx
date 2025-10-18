"use client";

import { useEffect, useState } from "react";
import { MdDashboard } from "react-icons/md";
import {
  FaShoppingCart,
  FaStore,
  FaMapMarkerAlt,
  FaPercentage,
} from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { IoMan } from "react-icons/io5"; // Added this import for "user management"
import clsx from "clsx";

export default function Sidebar() {
  // FIX: Replaced usePathname hook with window.location.pathname for broader compatibility.
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    // Ensure window object is available before accessing it.
    if (typeof window !== "undefined") {
      setPathname(window.location.pathname);
    }
  }, []);

  // The menu items are now generated dynamically based on vendorType
  const menuItems = [
    { name: "Dashboard", href: "/", icon: MdDashboard },
    { name: "Vendors", href: "/vendor", icon: FaStore },
    { name: "Orders", href: "/orders", icon: FaShoppingCart },
    // Note: You were using FaShoppingCart twice, I changed this one to IoMan
    { name: "user management", href: "/user", icon: IoMan },
    { name: "Delivery Zones", href: "/delivery", icon: FaMapMarkerAlt },
    { name: "Commission", href: "/comission", icon: FaPercentage },
    { name: "Settings", href: "/settings", icon: IoMdSettings },
  ];

  return (
    <aside className='w-64 bg-white border-r min-h-screen p-4'>
      {/* Brand */}
      <h1 className='text-xl font-bold text-[#800000] mb-8'>BASTAT Vendor</h1>

      {/* Navigation */}
      <nav className='space-y-2'>
        {/* FIX: Replaced Next.js <Link> with standard <a> tag */}
        {menuItems.map(({ name, href, icon: Icon }) => (
          <a
            key={name}
            href={href}
            className={clsx(
              "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
              // =================== THIS IS THE FIX ===================
              // Check for exact match on root ("/") but use startsWith for others
              (href === "/" ? pathname === href : pathname.startsWith(href))
                ? // =======================================================
                  "bg-[#800000]/10 text-[#800000] font-medium"
                : "text-gray-700 hover:bg-gray-100"
            )}
          >
            <Icon className='w-5 h-5' />
            {name}
          </a>
        ))}
      </nav>
    </aside>
  );
}
