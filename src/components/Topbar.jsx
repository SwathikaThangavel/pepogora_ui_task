import React from "react";
import {
  Menu,
  Search,
  Mic,
  Image as ImageIcon,
  Globe,
  User,
  ChevronDown,
  Bell,
  IndianRupee,
  TextAlignStart,
} from "lucide-react";

export default function TopBar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 gap-2">
        <div className="flex items-center gap-2">
          <Menu className="text-gray-700 md:hidden" size={24} />
          <a href="/" className="flex items-center">
            <img
              src="https://www.pepagora.com/_next/static/media/site-logo.3cb6536c.svg"
              alt="Pepagora Logo"
              className="h-10 w-36"
            />
          </a>
        </div>
        <div className="hidden md:flex flex-1 mx-2 lg:mx-4 items-center gap-2">
          <button className="flex items-center gap-1 px-4 py-2 text-xs font-bold text-gray-700 transition whitespace-nowrap">
            <TextAlignStart className="text-red-700" size={24} />
            All Categories
          </button>
          <div className="flex w-full border border-red-500 rounded-full overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="w-full pl-10 pr-20 py-2 text-sm text-gray-700 focus:outline-none"
              />
              <Search
                size={16}
                className="absolute left-3 top-2.5 text-gray-400"
              />
              <div className="absolute right-3 top-2 flex items-center gap-2 text-gray-500">
                <Mic
                  size={18}
                  className="cursor-pointer hover:text-blue-600 transition"
                />
                <ImageIcon
                  size={18}
                  className="cursor-pointer hover:text-blue-600 transition"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-md text-gray-600 hover:bg-gray-100 transition">
            <Globe size={16} />
            <span className="text-xs sm:text-sm">EN</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>
          <div className="hidden sm:flex items-center gap-1">
            <button className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-600 text-gray-600 hover:bg-gray-100 transition">
              <IndianRupee size={14} />
            </button>
            <ChevronDown size={16} className="text-gray-500 mt-2" />
          </div>
          <button className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-600 text-gray-600 hover:bg-gray-100 transition">
            <Bell size={19} />
          </button>
          <button className="hidden sm:flex bg-gray-700 text-white px-4 py-1.5 rounded-2xl hover:bg-blue-700 transition text-sm font-medium whitespace-nowrap">
            Post Buying Requirement
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-600 text-gray-600 hover:bg-gray-100 transition">
            <User size={14} />
          </button>
        </div>
      </div>
      <div className="flex flex-col md:hidden px-4 pb-3 gap-2">
        <button className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition whitespace-nowrap">
          <TextAlignStart className="text-red-700" size={20} />
          All Categories
        </button>
        <div className="flex w-full border border-gray-300 rounded-full overflow-hidden shadow-sm">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-full pl-10 pr-10 py-2 text-sm text-gray-700 focus:outline-none"
            />
            <Search
              size={16}
              className="absolute left-3 top-2.5 text-gray-400"
            />
            <div className="absolute right-3 top-2 flex items-center gap-2 text-gray-500">
              <Mic
                size={16}
                className="cursor-pointer hover:text-blue-600 transition"
              />
              <ImageIcon
                size={16}
                className="cursor-pointer hover:text-blue-600 transition"
              />
            </div>
          </div>
        </div>
        <button className="w-full bg-gray-700 text-white py-2 rounded-2xl hover:bg-blue-700 transition text-sm font-medium whitespace-nowrap">
          Post Buying Requirement
        </button>
      </div>
    </header>
  );
}
