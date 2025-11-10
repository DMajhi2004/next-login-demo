"use client";
import { deleteCookie } from "cookies-next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IoPersonAdd } from "react-icons/io5";
import { MdKeyboardArrowDown, MdOutlineDashboard } from "react-icons/md";
import { TbClipboardData } from "react-icons/tb";
import logo from "../../../../public/skillveda-logo.svg";

const LeftNav = () => {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);

  const toggleDropdown = (title, e) => {
    e.preventDefault();
    setActiveDropdown((prev) => (prev === title ? null : title));
  };

  const toggleSubDropdown = (title, e) => {
    e.preventDefault();
    setActiveSubDropdown((prev) => (prev === title ? null : title));
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("userData");
      localStorage.removeItem("token");
      deleteCookie("userData");
      deleteCookie("authToken");
      window.location.reload();
    } catch (error) {
      console.error("Error while logging out:", error);
      alert("An error occurred while logging out. Please try again.");
    }
  };

  const navItems = [
    { title: "Dashboard", icon: MdOutlineDashboard, url: "/dashboard" },
    { title: "Course Leads", icon: IoPersonAdd, url: "/course-lead" },
    {
      title: "Master Data",
      icon: TbClipboardData,
      children: [
        { title: "All Skills", url: "/master-data/all-skills" },
        {
          title: "All Categories",
          url: "/master-data/all-category",
          children: [
            { title: "Sub Category 1", url: "/master-data/all-category/sub1" },
            { title: "Sub Category 2", url: "/master-data/all-category/sub2" },
          ],
        },
      ],
    },
  ];

  // Recursive function to render nested children
  const renderChildren = (items, level = 1) => {
    return (
      <ul
        className={`${
          level === 1 ? "bg-gray-700 px-4 py-2" : "bg-gray-600 ml-4 px-3 py-1"
        } space-y-2`}
      >
        {items.map((child, index) => {
          const hasSubChildren = !!child.children;
          const isSubActive = pathname === child.url;

          return (
            <li key={index}>
              {hasSubChildren ? (
                <button
                  onClick={(e) => toggleSubDropdown(child.title, e)}
                  className="w-full flex justify-between items-center p-2 text-sm text-gray-300 hover:bg-blue-600 rounded-sm transition-colors duration-200"
                >
                  <span>{child.title}</span>
                  <MdKeyboardArrowDown
                    className={`text-lg transform transition-transform duration-300 ${
                      activeSubDropdown === child.title ? "rotate-180" : ""
                    }`}
                  />
                </button>
              ) : (
                <Link
                  href={child.url}
                  className={`block p-2 text-sm text-gray-300 hover:bg-blue-600 rounded-sm transition-colors duration-200 ${
                    isSubActive ? "bg-blue-600" : ""
                  }`}
                  prefetch={true}
                >
                  {child.title}
                </Link>
              )}

              {hasSubChildren && activeSubDropdown === child.title && (
                <div>{renderChildren(child.children, level + 1)}</div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div className="bg-gray-800 h-full overflow-auto scrollbar-hide text-white w-64 min-h-screen shadow-xl flex flex-col">
      <div className="p-2.5 flex items-center justify-center">
        <Link href="/" prefetch={true}>
          <Image
            src={logo}
            alt="Logo"
            quality={100}
            priority
            className="w-[110px]"
          />
        </Link>
      </div>

      <div className="overflow-y-auto">
        <ul className="space-y-4">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isParentActive = item.url && pathname === item.url;

            return (
              <li key={index} className={isParentActive ? "bg-blue-700" : ""}>
                {item.children ? (
                  <button
                    onClick={(e) => toggleDropdown(item.title, e)}
                    className="w-full flex items-center justify-between p-4 hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                  >
                    <div className="flex items-center">
                      {Icon && <Icon className="mr-3 text-lg" />}
                      <span className="text-sm font-medium">{item.title}</span>
                    </div>
                    <MdKeyboardArrowDown
                      className={`text-lg transform transition-transform duration-300 ${
                        activeDropdown === item.title ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.url}
                    className={`flex items-center p-4 hover:bg-gray-700 transition-colors duration-200 ${
                      pathname === item.url ? "bg-blue-700" : ""
                    }`}
                    prefetch={true}
                  >
                    {Icon && <Icon className="mr-3 text-lg" />}
                    <span className="text-sm font-medium">{item.title}</span>
                  </Link>
                )}

                {item.children && activeDropdown === item.title && (
                  <div>{renderChildren(item.children)}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-4 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center p-3 text-gray-400 hover:bg-gray-700 rounded-lg transition-colors duration-200 w-full"
        >
          <MdOutlineDashboard className="mr-3 text-xl" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default LeftNav;
