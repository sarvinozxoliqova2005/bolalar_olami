/* eslint-disable react/no-unescaped-entities */
"use client"
import React from 'react';
import Image from 'next/image';
import { LayoutDashboard, FolderHeart, Image as ImageIcon, Settings, LogOut, Plus, Eye, MessageSquare } from 'lucide-react';
import GetUse from '../hook/GetUse'; // Hook yo'lini tekshiring

export default function AdminDashboard() {
  const BASE_URL = "http://192.168.0.193:4000";

  // Backenddan ma'lumotlarni olish
  const { data: images } = GetUse("images");
  const { data: texts } = GetUse("texts");
  const { data: videos } = GetUse("videos");

  // Ma'lumotlarni massivga aylantirish va birlashtirish
  const safeImages = Array.isArray(images) ? images : (images?.data || []);
  const safeTexts = Array.isArray(texts) ? texts : (texts?.data || []);
  const safeVideos = Array.isArray(videos) ? videos : (videos?.data || []);

  // "Oxirgi yuklanganlar" uchun hammasini bitta ro'yxatga yig'amiz
  const allContent = [
    ...safeImages.map(item => ({ ...item, contentType: 'image', label: 'Rasm' })),
    ...safeTexts.map(item => ({ ...item, contentType: 'text', label: item.type === 'sher' ? "She'r" : "Hikoya" })),
    ...safeVideos.map(item => ({ ...item, contentType: 'video', label: 'Video' }))
  ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 3);

  return (
    <div className="flex min-h-screen bg-[#F0F2F5] p-6 font-sans">
      
      {/* SIDEBAR - Sizning dizayningiz */}
      <aside className="w-64 bg-white rounded-[40px] p-8 flex flex-col items-center shadow-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-orange-100">
            <Image src="https://via.placeholder.com/150" alt="Azizbek" width={80} height={80} className="object-cover" />
          </div>
          <h2 className="font-bold text-xl text-gray-800">Azizbek</h2>
          <span className="bg-[#E7F9F0] text-[#4ADE80] text-[10px] px-3 py-1 rounded-full font-bold mt-1 uppercase">Yosh Ijodkor</span>
        </div>

        <nav className="w-full space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Bosh sahifa" active />
          <SidebarItem icon={<ImageIcon size={20} />} label="Mening ijodim" />
          <SidebarItem icon={<FolderHeart size={20} />} label="Portfolio" />
          <SidebarItem icon={<Settings size={20} />} label="Sozlamalar" />
        </nav>

        <button className="mt-auto flex items-center gap-3 text-red-400 font-bold hover:text-red-600 transition-colors w-full px-6">
          <LogOut size={20} /> Chiqish
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-8">
        {/* TOP WELCOME CARD */}
        <div className="bg-white rounded-[40px] p-8 mb-8 flex justify-between items-center relative overflow-hidden shadow-sm">
          <div>
            <h1 className="text-3xl font-bold text-[#4B32A3] mb-2">Xush kelibsiz, Azizbek! 👋</h1>
            <p className="text-gray-400 font-medium">Bugun qanday ajoyib narsa yaratamiz?</p>
          </div>
          <button className="bg-gradient-to-r from-[#FF4D8D] to-[#FF8A65] text-white px-6 py-4 rounded-3xl font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform">
            <Plus size={20} /> Yangi ijod yuklash
          </button>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <StatCard title="IJODLARING" value={`${safeImages.length + safeTexts.length + safeVideos.length} ta`} icon="📝" color="blue" />
          <StatCard title="O'QUVCHILAR" value="245" icon="👥" color="green" />
          <StatCard title="YOQTIRISHLAR" value="670" icon="❤️" color="pink" />
        </div>

        {/* RECENT UPLOADS */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Oxirgi yuklanganlar</h3>
            <button className="text-[#4B32A3] font-bold text-sm hover:underline">Hammasini ko'rish →</button>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {allContent.map((item, idx) => (
              <div key={idx} className="bg-white rounded-[35px] overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-44 relative bg-[#FFE6D9]">
                  <Image 
                    src={item.image_path ? `${BASE_URL}/${item.image_path}` : "https://via.placeholder.com/400x300?text=Ijod"} 
                    alt="" fill className="object-cover" unoptimized 
                  />
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase ${
                    item.contentType === 'video' ? 'bg-red-500' : item.contentType === 'image' ? 'bg-blue-500' : 'bg-purple-500'
                  }`}>
                    {item.label}
                  </span>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-gray-800 mb-1 truncate">{item.title || item.main_title || "Sarlavhasiz"}</h4>
                  <p className="text-gray-400 text-xs mb-4">{new Date(item.created_at).toLocaleDateString()} yuklangan</p>
                  <div className="flex items-center gap-4 text-gray-400 text-xs font-bold">
                    <span className="flex items-center gap-1"><Eye size={14} /> {item.likes * 10 || 0}</span>
                    <span className="flex items-center gap-1"><MessageSquare size={14} /> {item.likes || 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS - Sizning dizayningiz */}
        <div className="bg-white rounded-[40px] p-8 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Mening Yutuqlarim</h3>
          <div className="flex gap-8">
            <AchievementBadge label="Chempion" icon="🏆" color="yellow" />
            <AchievementBadge label="Yozuvchi" icon="✒️" color="blue" />
            <AchievementBadge label="Tezkor" icon="🚀" color="gray" />
            <AchievementBadge label="Rassom" icon="🎨" color="purple" />
          </div>
        </div>
      </main>
    </div>
  );
}

// YORDAMCHI KOMPONENTLAR (Sizning dizayningizga mos)
function SidebarItem({ icon, label, active }) {
  return (
    <div className={`flex items-center gap-4 w-full px-6 py-4 rounded-2xl cursor-pointer transition-all ${active ? 'bg-[#7C5DFA] text-white shadow-lg shadow-purple-100' : 'text-gray-400 hover:bg-gray-50'}`}>
      {icon} <span className="font-bold text-sm">{label}</span>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "border-blue-100",
    green: "border-green-100",
    pink: "border-pink-100"
  };
  return (
    <div className={`bg-white p-6 rounded-[35px] border-b-4 ${colors[color]} shadow-sm flex items-center gap-4`}>
      <div className="text-3xl">{icon}</div>
      <div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-black text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function AchievementBadge({ label, icon, color }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-inner bg-gray-50 border border-gray-100">
        {icon}
      </div>
      <span className="text-[10px] font-bold text-gray-400 uppercase">{label}</span>
    </div>
  );
}