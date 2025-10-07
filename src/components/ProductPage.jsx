import React from 'react';
import TopBar from "./Topbar"; 
import {MoveLeft} from "lucide-react";

function Sidebar() {
  return (
    <div className="space-y-6">
      <div className='flex gap-1'>
      <MoveLeft className="text-red-400 mt-1" size={24}/>
         <h2 className="text-xl font-bold text-gray-800 ">Add Product</h2></div>
  <ul className="space-y-5 text-gray-700 text-sm ">
    {[
      {
        title: 'Product Information',
        description: 'Increase visibility and reach the right buyers with accurate product details.',
      },
      {
        title: 'Pricing & MOQ',
        description: 'Provide pricing details and quantity.',
      },
      {
        title: 'Product Specifications',
        description: 'Provide product specification and description.',
      },
      {
        title: 'Trade Details',
        description: 'Add production and stock details.',
      },
      {
        title: 'Shipping and Logistics',
        description: 'Add shipping modes, lead time, and packaging details.',
      },
      {
        title: 'Additional Information',
        description: 'Add FAQs and additional product info.',
      },
    ].map((item, index) => (
      <li key={index} className="cursor-pointer hover:text-blue-600 transition-colors border border-gray-600 rounded-md px-3 py-3">
        <div className="font-medium text-gray-800">{item.title}</div>
        <div className="text-gray-500 text-xs">{item.description}</div>
      </li>
    ))}
  </ul>
</div>

  );
}
function ProductForm() {
  return (
    <form className="space-y-5 text-sm md:text-base">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Product Information</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700">Product Name</label>
        <input type="text" placeholder="Enter product name" className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Short Description</label>
        <textarea placeholder="Enter short description" className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition" rows="3" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">SKU / Model No.</label>
        <input type="text" placeholder="Enter SKU or Model Number" className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Category</label>
        <select className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition">
          <option>Select Category</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-5 text-center hover:border-blue-400 transition">
          <p className="text-gray-500 mb-2">Drag & Drop </p>
          <input type="file" className="hidden" id="productImage" />
          <label htmlFor="productImage" className="rounded-full border border-gray-400  px-3.5 py-1 cursor-pointer">Choose File</label>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Video (Optional)</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-5 text-center hover:border-blue-400 transition">
          <p className="text-gray-500 mb-2">Drag & Drop </p>
          <input type="file" className="hidden" id="productVideo" />
          <label htmlFor="productVideo" className="rounded-full border border-gray-400  px-3.5 py-1 cursor-pointer">Choose File</label>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Brochure (Optional)</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-5 text-center hover:border-blue-400 transition">
          <p className="text-gray-500 mb-2">Drag & Drop</p>
          <input type="file" className="hidden" id="productBrochure" />
          <label htmlFor="productBrochure" className="rounded-full border border-gray-400  px-3.5 py-1 cursor-pointer">Choose File</label>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Country of Origin</label>
        <select className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition">
          <option>Select Country</option>
        </select>
      </div>
      <div className="flex flex-col sm:flex-row justify-end gap-3 mt-8">
        <button type="button" className="border border-black-500 font-semibold  text-gray-700 px-4 py-2 rounded-full hover:bg-gray-100 transition">Save & Continue Later</button>
        <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-full transition">Continue</button>
      </div>
    </form>
  );
}

function PreviewPanel() {
  return (
    <div>
      <h2 className="text-lg font-semibold  text-gray-800 mb-4"> Preview</h2>
      <div className="border border-gray-300 rounded p-4 bg-gray-200 text-center shadow-xs h-60">
        <p className="text-black-400 bg-white ml-24 ">Main Thumbnail</p>
      </div>
    </div>
  );
}
export default function AddProductPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <TopBar />
      <div className="flex flex-col md:flex-row flex-grow">
        <aside className="w-full md:w-1/5 bg-white p-6 shadow-xs border-b md:border-b-0 md:border-r">
          <Sidebar />
        </aside>
        <main className="flex-1 bg-white p-6 shadow-xs overflow-y-auto">
          <ProductForm />
        </main>
        <aside className="w-full md:w-1/4 bg-gray-50 p-6 border-t md:border-t-0 md:border-l">
          <PreviewPanel />
        </aside>
      </div>
    </div>
  );
}