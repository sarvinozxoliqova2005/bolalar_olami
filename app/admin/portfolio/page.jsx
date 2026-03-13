/* eslint-disable react/no-unescaped-entities */
"use client"

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Heart, Share2, Plus, MessageCircle, Star, 
  Image as ImageIcon, BookOpen, PenTool, Video, LayoutGrid, ArrowLeft 
} from 'lucide-react';
import Link from 'next/link';

const BASE_URL = "http://192.168.0.193:4000";

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('Hamma');
  const [data, setData] = useState({ texts: [], images: [], videos: [], user: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      try {
        const [t, i, v, u] = await Promise.all([
          axios.get(`${BASE_URL}/texts`, { headers }).catch(() => ({ data: [] })),
          axios.get(`${BASE_URL}/images`, { headers }).catch(() => ({ data: [] })),
          axios.get(`${BASE_URL}/videos`, { headers }).catch(() => ({ data: [] })),
          axios.get(`${BASE_URL}/auth/me`, { headers }).catch(() => ({ data: null }))
        ]);

        setData({
          texts: Array.isArray(t.data) ? t.data : [],
          images: Array.isArray(i.data) ? i.data : [],
          videos: Array.isArray(v.data) ? v.data : [],
          user: u.data
        });
      } catch (err) {
        console.error("Xatolik:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredItems = [
    ...(data.images?.map(item => ({ ...item, category: 'Rasmlar', type: 'image' })) || []),
    ...(data.texts?.map(item => ({ ...item, category: item.type === 'sher' ? "She'rlar" : "Hikoyalar", type: 'text' })) || []),
    ...(data.videos?.map(item => ({ ...item, category: 'Videolar', type: 'video' })) || [])
  ].filter(item => activeTab === 'Hamma' || item.category === activeTab);

  return (
    <div className="min-h-screen bg-[#F8F9FB] pb-20 font-sans overflow-x-hidden">
      
      {/* --- ASOSIY CONTAINER --- */}
      <div className="max-w-6xl mx-auto px-6 pt-10">
        
        {/* --- ADMIN PANELGA QAYTISH (CONTAINER ICHIDA) --- */}
        <div className="mb-8">
          <Link 
            href="/admin" 
            className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-gray-100 text-gray-500 font-bold text-xs hover:bg-orange-500 hover:text-white hover:shadow-orange-100 transition-all group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Admin Panelga Qaytish
          </Link>
        </div>

        {/* --- PROFIL QISMI --- */}
        <div className="relative pb-10 flex flex-col items-center">
          {/* Background Glows */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-pink-100/40 rounded-full blur-3xl -z-10"></div>

          <div className="relative">
            <div className="w-28 h-28 rounded-full border-4 border-white shadow-xl overflow-hidden ring-4 ring-orange-50 bg-white">
              <img
                src={data.user?.avatar ? `${BASE_URL}/${data.user.avatar}` : "https://api.dicebear.com/7.x/avataaars/svg?seed=Azizbek"} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-9 h-9 bg-white rounded-full border-2 border-white shadow-md overflow-hidden flex items-center justify-center p-1">
                <img src={data.user?.avatar ? `${BASE_URL}/${data.user.avatar}` : "https://api.dicebear.com/7.x/avataaars/svg?seed=Azizbek"} alt="mini" />
            </div>
          </div>

          <div className="text-center mt-6">
            <h1 className="text-4xl font-black tracking-tight">
              <span className="text-orange-500">{data.user?.username || "Azizbek"}ning</span> <span className="text-pink-500">portfeli</span>
            </h1>
            <p className="text-gray-400 font-bold mt-2 flex items-center justify-center gap-2">
              Mening sehrli ijod olamimga xush kelibsiz! <Star size={16} fill="#FFD700" color="#FFD700" />
            </p>
          </div>

          {/* --- FILTRLAR --- */}
          <div className="mt-10 flex flex-wrap justify-center gap-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-50 w-fit mx-auto">
            {[
              { id: 'Hamma', label: 'Hammasi', icon: LayoutGrid },
              { id: 'Rasmlar', label: 'Rasmlar', icon: ImageIcon },
              { id: 'Hikoyalar', label: 'Hikoyalar', icon: BookOpen },
              { id: "She'rlar", label: "She'rlar", icon: PenTool },
              { id: 'Videolar', label: 'Videolar', icon: Video },
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all group ${
                  activeTab === tab.id ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                  <tab.icon size={16} className={`${activeTab === tab.id ? 'scale-110' : ''} transition-transform`} /> 
                  <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* --- IJODLAR GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
          
          {loading ? (
            <div className="col-span-full text-center py-20 font-black text-gray-300 animate-pulse tracking-[5px] uppercase">Yuklanmoqda...</div>
          ) : (
            <>
              {filteredItems.map((item, index) => (
                <div key={index} className="bg-white rounded-[32px] overflow-hidden shadow-md border border-gray-50 group hover:shadow-2xl transition-all duration-500 flex flex-col">
                  <div className="h-56 relative overflow-hidden bg-gray-50">
                    {item.type === 'text' ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-pink-50">
                         {item.category === "She'rlar" ? <PenTool size={40} className="text-pink-200 mb-4" /> : <BookOpen size={40} className="text-orange-200 mb-4" />}
                         <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.category}</p>
                      </div>
                    ) : (
                      <img 
                        src={item.image_path ? `${BASE_URL}/${item.image_path}` : "https://img.freepik.com/free-vector/creative-process-concept-illustration_114360-3151.jpg"} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        alt={item.title} 
                      />
                    )}
                    <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-orange-600 text-[10px] font-black px-3 py-1 rounded-lg border border-orange-100">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-8 flex-1 flex flex-col">
                    <h4 className="text-xl font-black text-gray-800 uppercase truncate">{item.title || "Sarlavhasiz"}</h4>
                    <p className="text-gray-400 text-xs mt-3 italic font-medium leading-relaxed line-clamp-2">
                      "{item.content || item.description || "Ushbu ijod namunasi uchun tavsif yozilmagan."}"
                    </p>
                    <div className="flex justify-between items-center mt-auto pt-6 border-t border-gray-50">
                      <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
                        <Heart size={16} fill="currentColor" /> 
                        <span>{Math.floor(Math.random() * 150) + 20}</span>
                      </div>
                      <button className="p-2.5 bg-orange-50 text-orange-500 rounded-xl hover:bg-orange-500 hover:text-white transition-all shadow-sm">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* YANGI QO'SHISH BOX */}
              <Link href="/admin" className="bg-transparent rounded-[32px] border-4 border-dashed border-orange-100 flex flex-col items-center justify-center p-12 group cursor-pointer hover:bg-white hover:border-orange-500 transition-all duration-500 min-h-[380px]">
                 <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-orange-200 group-hover:rotate-90 transition-transform">
                   <Plus size={32} strokeWidth={3} />
                 </div>
                 <h4 className="text-lg font-black text-gray-800 mt-6 tracking-tight uppercase">Yangi ijod</h4>
                 <p className="text-gray-400 text-[11px] font-bold mt-2">Dunyoni hayratda qoldir!</p>
              </Link>
            </>
          )}
        </div>

        {/* --- PASTDAGI XABAR BOX --- */}
        <div className="max-w-md mx-auto mt-20 bg-white p-5 rounded-[30px] shadow-xl shadow-orange-100/50 border border-gray-50 flex items-center gap-5">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-14 h-14 rounded-2xl bg-orange-50" alt="teacher" />
            <div>
              <h5 className="font-black text-orange-500 text-base italic">Barakalla, {data.user?.username || "Azizbek"}!</h5>
              <p className="text-gray-400 text-xs font-bold leading-tight mt-1">Sening ijoding barchani ruhlantirmoqda!</p>
            </div>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="mt-16 text-center text-[10px] font-bold text-gray-300 uppercase tracking-[4px]">
          © {new Date().getFullYear()} {data.user?.username || "Azizbek"}ning ijod studiyasi.
      </footer>

      {/* CHAT ICON */}
      <div className="fixed bottom-10 right-10 w-14 h-14 bg-orange-500 text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-orange-300 cursor-pointer hover:scale-110 active:scale-95 transition-transform">
        <MessageCircle size={28} fill="currentColor" />
      </div>

    </div>
  );
}