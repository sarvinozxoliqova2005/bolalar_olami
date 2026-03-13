/* eslint-disable react/no-unescaped-entities */
"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BookOpen, PenTool, ImageIcon, Video, Plus, 
  Heart, Edit3, Trash2, Search, Bell, Inbox, 
  SearchX, Link as LinkIcon 
} from 'lucide-react';
import UploadForm from '../upload/page';
import Link from 'next/link';

const BASE_URL = "http://192.168.0.193:4000"; 

export default function MeningIjodim() {
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [data, setData] = useState({ texts: [], images: [], videos: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      try {
        const [t, i, v] = await Promise.all([
          axios.get(`${BASE_URL}/texts`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: [] })),
          axios.get(`${BASE_URL}/images`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: [] })),
          axios.get(`${BASE_URL}/videos`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: [] }))
        ]);
        setData({
          texts: Array.isArray(t.data) ? t.data : [],
          images: Array.isArray(i.data) ? i.data : [],
          videos: Array.isArray(v.data) ? v.data : []
        });
      } catch (err) { 
        console.error("Xato:", err); 
      } finally { 
        setLoading(false); 
      }
    };
    fetchData();
  }, []);

  // FILTR VA QIDIRUV
  const allItems = [
    ...(data.texts?.map?.(t => ({ ...t, cat: t.type === 'sher' ? "She'rlar" : "Hikoyalar", type: 'text' })) || []),
    ...(data.images?.map?.(i => ({ ...i, cat: "Rasmlar", type: 'image' })) || []),
    ...(data.videos?.map?.(v => ({ ...v, cat: "Videolar", type: 'video' })) || [])
  ].filter(item => {
    const matchesCategory = activeCategory === 'Barchasi' || item.cat === activeCategory;
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      (item.title || '').toLowerCase().includes(searchLower) || 
      (item.content || '').toLowerCase().includes(searchLower);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8FBFF] flex font-sans">
      {/* SIDEBAR */}
      <aside className="w-80 bg-white border-r border-gray-100 p-8 hidden lg:flex flex-col shadow-sm">
        <Link href="/admin" className="flex items-center gap-4 mb-12 hover:opacity-80 transition-all">
          <div className="w-12 h-12 bg-orange-500 rounded-2xl shadow-lg flex items-center justify-center text-white font-black text-xl">M</div>
          <div>
            <h1 className="text-sm font-black text-slate-800 uppercase">Admin Panel</h1>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Orqaga qaytish</p>
          </div>
        </Link>

        <nav className="space-y-2">
          {['Barchasi', 'Hikoyalar', "She'rlar", 'Rasmlar', 'Videolar'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)} 
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-3xl font-black text-[11px] uppercase transition-all 
                ${activeCategory === cat ? 'bg-orange-500 text-white shadow-xl scale-105' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              {cat === 'Barchasi' ? <div className="w-4 h-4 rounded bg-current" /> : 
               cat === 'Hikoyalar' ? <BookOpen size={18}/> : 
               cat === "She'rlar" ? <PenTool size={18}/> : 
               cat === 'Rasmlar' ? <ImageIcon size={18}/> : <Video size={18}/>}
              {cat}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="relative w-full md:w-[500px]">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            <input 
               type="text" 
               placeholder={`${activeCategory} bo'limidan qidirish...`} 
               className="w-full pl-16 pr-8 py-5 rounded-[25px] bg-white shadow-sm outline-none focus:ring-4 focus:ring-orange-50 font-bold text-sm" 
               value={searchTerm} 
               onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-orange-500 text-white px-10 py-5 rounded-[25px] font-black shadow-xl hover:scale-105 transition-all flex items-center gap-3 uppercase text-[11px]">
            <Plus size={20}/> Yangi yuklash
          </button>
        </header>

        <div className="mb-12">
          <h2 className="text-5xl font-black text-slate-800 tracking-tighter italic">Salom, ijodkor!</h2>
        </div>

        {/* GRID VA "TOPILMADI" HOLATI */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {loading ? (
            <div className="col-span-full py-20 text-center font-black text-gray-300 animate-pulse uppercase tracking-widest">Yuklanmoqda...</div>
          ) : allItems.length === 0 ? (
            /* MA'LUMOT TOPILMAGAN HOLAT */
            <div className="col-span-full flex flex-col items-center justify-center py-32 bg-white rounded-[50px] border-2 border-dashed border-gray-100 shadow-sm">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <SearchX size={48} className="text-gray-200" />
              </div>
              <h3 className="text-xl font-black text-slate-700 uppercase mb-2">Ma'lumot topilmadi</h3>
              <p className="text-gray-400 font-bold text-sm text-center max-w-xs">
                {searchTerm 
                  ? `"${searchTerm}" bo'yicha hech qanday ijod namunasi topilmadi. Qidiruv so'zini tekshirib ko'ring.` 
                  : "Bu bo'limda hozircha hech qanday ma'lumot mavjud emas."}
              </p>
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="mt-6 text-orange-500 font-black text-xs uppercase hover:underline"
                >
                  Qidiruvni tozalash
                </button>
              )}
            </div>
          ) : (
            allItems.map((item) => (
              <div key={`${item.type}-${item.id}`} className="bg-white rounded-[50px] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group border border-gray-50 flex flex-col">
                <div className="h-64 relative bg-slate-100">
                  <img 
                    src={item.image_path ? `${BASE_URL}/${item.image_path}` : "https://img.freepik.com/free-vector/kids-creative-collection_23-2148454261.jpg"} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="ijod" 
                  />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-2xl text-[10px] font-black text-orange-500 uppercase">{item.cat}</div>
                </div>
                <div className="p-10 flex-1 flex flex-col">
                  <h4 className="font-black text-slate-800 text-xl mb-4 uppercase truncate">{item.title || "Sarlavhasiz"}</h4>
                  <p className="text-gray-400 text-[13px] font-bold line-clamp-2 mb-8">{item.content || "Tavsif mavjud emas"}</p>
                  <div className="flex justify-between items-center pt-8 border-t border-gray-50 mt-auto">
                    <div className="flex gap-3">
                      <button className="w-12 h-12 bg-gray-50 rounded-2xl text-gray-400 hover:text-red-500 transition-all flex items-center justify-center"><Heart size={20}/></button>
                      <button className="w-12 h-12 bg-gray-50 rounded-2xl text-gray-400 hover:text-blue-500 transition-all flex items-center justify-center"><Edit3 size={20}/></button>
                    </div>
                    <button className="w-12 h-12 bg-gray-50 rounded-2xl text-gray-400 hover:text-white hover:bg-red-500 transition-all flex items-center justify-center"><Trash2 size={20}/></button>
                  </div>
                </div>
              </div>
            ))
          )}
          
          {/* Har doim turadigan "Yangi qo'shish" tugmasi */}
          {!loading && (
            <button onClick={() => setIsModalOpen(true)} className="border-4 border-dashed border-orange-50 rounded-[50px] p-12 flex flex-col items-center justify-center group hover:bg-orange-50 transition-all min-h-[400px]">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-all shadow-inner shadow-orange-200/50"><Plus size={40}/></div>
                <p className="font-black text-orange-400 uppercase text-[10px] tracking-widest text-center">Yangi ijod namunasi qo'shish</p>
            </button>
          )}
        </div>

        <UploadForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </main>
    </div>
  );
}