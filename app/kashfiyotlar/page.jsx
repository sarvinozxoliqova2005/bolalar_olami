/* eslint-disable react/no-unescaped-entities */
"use client"

import React, { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import GetUse from '../hook/GetUse'; 
import Image from 'next/image';

export default function KashfiyotlarPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type'); 
  const BASE_URL = "http://192.168.0.193:4000";

  const endpointMap = {
    hikoyalar: "texts",
    sherlar: "texts",
    videolar: "videos",
    portfel: "images"
  };

  const { data: rawData, loading } = GetUse(endpointMap[type] || "texts");

  // XATONI OLDINI OLISH: Agar rawData massiv bo'lmasa, uni massivga aylantiramiz
  // Agar backend { data: [...] } qaytarsa, rawData.data ni olamiz
  const data = Array.isArray(rawData) ? rawData : (rawData?.data && Array.isArray(rawData.data) ? rawData.data : []);

  // Filtrlash: Agar 'hikoyalar' bo'lsa, faqat 'hikoya' turidagilarni chiqaramiz
  const filteredData = data.filter(item => {
    if (type === 'hikoyalar') return item.type?.toLowerCase() === 'hikoya';
    if (type === 'sherlar') return item.type?.toLowerCase() === 'sher';
    return true; // videolar va portfel uchun hammasini qaytaramiz
  });

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 font-sans">
      <h1 className="text-4xl font-black mb-10 text-center uppercase">
        {type} <span className="text-red-600 italic font-serif">Bo'limi</span>
      </h1>

      {loading ? (
        <p className="text-center text-xl animate-pulse">Yuklanmoqda... 🚀</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredData.length > 0 ? (
            filteredData.map((item, idx) => (
              <div key={item.id || idx} className="group border rounded-[35px] p-5 bg-white shadow-lg transition-all hover:shadow-2xl">
                <div className="relative h-64 w-full mb-4 overflow-hidden rounded-[25px] bg-gray-100">
                  <Image 
                    src={
                      item.image_path ? `${BASE_URL}/${item.image_path}` : 
                      item.video_path ? "https://cdn-icons-png.flaticon.com/512/1179/1179069.png" : // Video uchun icon
                      "https://via.placeholder.com/400x300?text=Matn+Mavjud" // Matn/Sher uchun
                    } 
                    alt="Kontent" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized 
                  />
                </div>
                {/* Sarlavha Swaggerdagi field nomlariga moslandi */}
                <h4 className="font-bold text-2xl mb-2">
                  {item.title || item.main_title || (item.content ? item.content.substring(0, 20) + "..." : "Sarlavhasiz")}
                </h4>
                <p className="text-gray-500 italic font-medium">
                  ID: #{item.id} | {item.type || "Kontent"}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
              <p className="text-gray-400 text-lg">Hozircha {type} topilmadi. 🧸</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}