


// import React from "react";
// import {
//   Menu,
//   Search,
//   Mic,
//   Image as ImageIcon,
//   Globe,
//   User,
//   ChevronDown,
// } from "lucide-react";

// export default function TopBar() {
//   return (
//     <header className="sticky top-0 z-50 bg-white border-b shadow-sm w-full px-4 md:px-6 py-2 flex items-center justify-between">
//       {/* ===== Left: Logo ===== */}
//       <div className="flex items-center gap-2">
//         <Menu className="text-gray-700 md:hidden" size={24} />
//         <a href="/" className="flex items-center gap-1">
//           <span className="text-xl font-bold text-blue-600">Pepagora</span>
//         </a>
//       </div>

//       {/* ===== Center: Search Bar with All Categories ===== */}
//       <div className="hidden md:flex flex-1 mx-6 max-w-3xl">
//         <div className="flex w-full border border-gray-300 rounded-full overflow-hidden shadow-sm hover:shadow-md transition">
//           {/* Category Dropdown */}
//           <button className="flex items-center gap-1 px-4 py-2 bg-gray-100 border-r border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-200 transition">
//             All Categories
//             <ChevronDown size={16} className="text-gray-500" />
//           </button>

//           {/* Search Input */}
//           <div className="relative flex-1">
//             <input
//               type="text"
//               placeholder="What are you looking for?"
//               className="w-full pl-10 pr-20 py-2 text-sm text-gray-700 focus:outline-none"
//             />
//             <Search
//               size={18}
//               className="absolute left-3 top-2.5 text-gray-400"
//             />

//             {/* Right-side icons inside input */}
//             <div className="absolute right-3 top-2 flex items-center gap-2 text-gray-500">
//               <Mic
//                 size={18}
//                 className="cursor-pointer hover:text-blue-600 transition"
//               />
//               <ImageIcon
//                 size={18}
//                 className="cursor-pointer hover:text-blue-600 transition"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ===== Right: Language, Profile, and Button ===== */}
//       <div className="flex items-center gap-3">
//         {/* Language toggle */}
//         <button className="hidden sm:flex items-center gap-1 border border-gray-300 px-3 py-1.5 rounded-md text-gray-600 hover:bg-gray-100 transition">
//           <Globe size={16} />
//           <span>EN</span>
//         </button>

//         {/* Profile Icon */}
//         <button className="border border-gray-300 p-2 rounded-md text-gray-600 hover:bg-gray-100 transition">
//           <User size={18} />
//         </button>

//         {/* CTA Button */}
//         <button className="bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 transition text-sm font-medium">
//           Post Buying Requirement
//         </button>
//       </div>
//     </header>
//   );
// }

import React from "react";
import {
  Menu,
  Search,
  Mic,
  Image as ImageIcon,
  Globe,
  User,
  ChevronDown,
} from "lucide-react";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm w-full px-4 md:px-6 py-2 flex items-center justify-between">
      {/* ===== Left: Logo ===== */}
      <div className="flex items-center gap-2">
        <Menu className="text-gray-700 md:hidden" size={24} />
        <a href="/" className="flex items-center gap-1">
          <img
            src="https://www.pepagora.com/_next/static/media/site-logo.3cb6536c.svg"
            alt="Pepagora Logo"
            className="h-10 w-auto"
          />
        </a>
      </div>

      {/* ===== Center: Search Bar with All Categories ===== */}
      <div className="hidden md:flex flex-1 mx-4 max-w-3xl">
        <div className="flex w-full border border-gray-300 rounded-full overflow-hidden shadow-sm hover:shadow-md transition">
          {/* Category Dropdown */}
          
          <button className="flex items-center gap-1 px-4 py-2 bg-gray-100 border-r border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-200 transition">
            All Categories
            <ChevronDown size={16} className="text-gray-500" />
          </button>
        

          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-full pl-10 pr-20 py-2 text-sm text-gray-700 focus:outline-none"
            />
            <Search
              size={18}
              className="absolute left-3 top-2.5 text-gray-400"
            />

            {/* Right-side icons inside input */}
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

      {/* ===== Right: Language, Profile, and Button ===== */}
      <div className="flex items-center gap-3">
        {/* Language toggle */}
        <button className="hidden sm:flex items-center gap-1 border border-gray-300 px-3 py-1.5 rounded-md text-gray-600 hover:bg-gray-100 transition">
          <Globe size={16} />
          <span>EN</span>
        </button>

        {/* Profile Icon */}
        <button className="border border-gray-300 p-2 rounded-md text-gray-600 hover:bg-gray-100 transition">
          <User size={18} />
        </button>

        {/* CTA Button */}
        <button className="bg-gray-700 text-white px-4 py-1.5 rounded-2xl hover:bg-blue-700 transition text-sm font-medium">
          Post Buying Requirement
        </button>
      </div>
    </header>
  );
}
