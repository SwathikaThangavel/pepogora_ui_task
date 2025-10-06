// export default function Hero() {
//   return (
//     <div className="bg-[#0a1624] text-white flex items-center justify-center min-h-screen">
//       <div className="text-center space-y-8 p-6 w-full max-w-sm">
//         <h1 className="text-2xl md:text-3xl font-semibold">
//           Welcome To <br /> Motoworld
//         </h1>

//         <p className="text-gray-300 text-sm md:text-base">explore with fuel type</p>

//         <div className="flex flex-col gap-4">
//           <button className="bg-[#facc15] text-black font-medium py-3 rounded-full hover:bg-yellow-400 transition">
//             Electric ⚡
//           </button>
//           <button className="bg-[#facc15] text-black font-medium py-3 rounded-full hover:bg-yellow-400 transition">
//             Petrol ⛽
//           </button>
//           <button className="bg-[#facc15] text-black font-medium py-3 rounded-full hover:bg-yellow-400 transition">
//             CNG 🔋
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import React from 'react';
import TopBar from "./Topbar"; 

function Sidebar() {
  return (
    
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Add Product</h2>
      <ul className="space-y-3 text-gray-600 text-sm">
        {['Product Information', 'Pricing & MOQ', 'Product Specifications', 'Trade Details', 'Shipping and Logistics', 'Additional Information'].map((item, index) => (
          <li key={index} className="cursor-pointer hover:text-blue-600 transition-colors">{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ProductForm() {
  return (
    <form className="space-y-5 text-sm md:text-base">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Product Information</h2>

      {/* Product Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Product Name</label>
        <input type="text" placeholder="Enter product name" className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition" />
      </div>

      {/* Short Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Short Description</label>
        <textarea placeholder="Enter short description" className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition" rows="3" />
      </div>

      {/* SKU */}
      <div>
        <label className="block text-sm font-medium text-gray-700">SKU / Model No.</label>
        <input type="text" placeholder="Enter SKU or Model Number" className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition" />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Category</label>
        <select className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition">
          <option>Select Category</option>
        </select>
      </div>

      {/* Product Image */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-5 text-center hover:border-blue-400 transition">
          <p className="text-gray-500 mb-2">Drag & Drop or Choose File</p>
          <input type="file" className="hidden" id="productImage" />
          <label htmlFor="productImage" className="text-blue-600 cursor-pointer font-medium">Choose File</label>
        </div>
      </div>

      {/* Product Video */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Video (Optional)</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-5 text-center hover:border-blue-400 transition">
          <p className="text-gray-500 mb-2">Drag & Drop or Choose File</p>
          <input type="file" className="hidden" id="productVideo" />
          <label htmlFor="productVideo" className="text-blue-600 cursor-pointer font-medium">Choose File</label>
        </div>
      </div>

      {/* Brochure */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Brochure (Optional)</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-5 text-center hover:border-blue-400 transition">
          <p className="text-gray-500 mb-2">Drag & Drop or Choose File</p>
          <input type="file" className="hidden" id="productBrochure" />
          <label htmlFor="productBrochure" className="text-blue-600 cursor-pointer font-medium">Choose File</label>
        </div>
      </div>

      {/* Country of Origin */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Country of Origin</label>
        <select className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition">
          <option>Select Country</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 mt-8">
        <button type="button" className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-100 transition">Save & Continue Later</button>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Continue</button>
      </div>
    </form>
  );
}

function PreviewPanel() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Product Preview</h2>
      <div className="border border-gray-300 rounded-lg p-4 bg-white text-center shadow-sm">
        <p className="text-gray-400">Preview</p>
        <div className="mt-3 border border-dashed border-gray-300 h-40 flex items-center justify-center text-gray-400 rounded-md">
          Image Preview
        </div>
      </div>
    </div>
  );
}

// export default function AddProductPage() {
//   return (
//     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <aside className="w-full md:w-1/5 bg-white p-6 shadow-sm border-b md:border-b-0 md:border-r">
//         <Sidebar />
//       </aside>

//       {/* Main Form */}
//       <main className="flex-1 bg-white p-6 shadow-sm overflow-y-auto">
//         <ProductForm />
//       </main>

//       {/* Preview Panel */}
//       <aside className="w-full md:w-1/4 bg-gray-50 p-6 border-t md:border-t-0 md:border-l">
//         <PreviewPanel />
//       </aside>
//     </div>
//   );
// }


export default function AddProductPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navigation Bar */}
      <TopBar />

      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row flex-grow">
        {/* Sidebar */}
        <aside className="w-full md:w-1/5 bg-white p-6 shadow-sm border-b md:border-b-0 md:border-r">
          <Sidebar />
        </aside>

        {/* Main Form */}
        <main className="flex-1 bg-white p-6 shadow-sm overflow-y-auto">
          <ProductForm />
        </main>

        {/* Preview Panel */}
        <aside className="w-full md:w-1/4 bg-gray-50 p-6 border-t md:border-t-0 md:border-l">
          <PreviewPanel />
        </aside>
      </div>
    </div>
  );
}