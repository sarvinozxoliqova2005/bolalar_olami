/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

export default function UploadForm({ isOpen, onClose }) {
  // 1. Holat boshqaruvi (Tabs va Form)
  const [activeTab, setActiveTab] = useState('texts'); // texts, images, videos
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    type: 'sher',       // texts uchun: "sher" yoki "hikoya"
    content: '',        // texts uchun
    title: '',          // images/videos uchun
    path: '',           // image_path yoki video_path
    description: '',    // faqat images uchun
  });

  // 2. Ma'lumotni saqlash funksiyasi
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // --- TOKEN LOGIKASI ---
    const token = localStorage.getItem("token"); 

    if (!token) {
      alert("Siz tizimga kirmagansiz! Iltimos, avval login qiling.");
      setLoading(false);
      return;
    }

    // --- PAYLOAD (Backend kutayotgan format) ---
    let payload = { user_id: 1 }; // user_id doim yuborilishi shart bo'lishi mumkin

    if (activeTab === 'texts') {
      payload = { ...payload, type: formData.type, content: formData.content };
    } else if (activeTab === 'images') {
      payload = { 
        ...payload, 
        image_path: formData.path, 
        title: formData.title, 
        description: formData.description,
        likes: 0 
      };
    } else if (activeTab === 'videos') {
      payload = { 
        ...payload, 
        video_path: formData.path, 
        main_title: "Ijodiy Video", 
        title: formData.title 
      };
    }

    try {
      // API manzilidan "/api"ni olib tashladik (Swaggerga asosan)
      const res = await axios.post(`http://192.168.0.193:4000/api-docs/${activeTab}`, payload, {
        headers: {
          'Authorization': `Bearer ${token}`, // 401 xatosini oldini oladi
          'Content-Type': 'application/json'
        }
      });

      if (res.status === 200 || res.status === 201) {
        alert("Muvaffaqiyatli saqlandi! 🎉");
        onClose(); // Modalni yopish
        window.location.reload(); // Dashboardni yangilash
      }
    } catch (err) {
      console.error("Xatolik:", err.response);
      if (err.response?.status === 401) {
        alert("Ruxsat berilmadi! Token muddati tugagan bo'lishi mumkin. Qayta login qiling.");
      } else {
        alert("Xato: " + (err.response?.data?.message || "Serverga ulanib bo'lmadi"));
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        className="bg-white w-full max-w-lg rounded-[40px] p-8 md:p-10 shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-red-500 font-bold text-xl">✕</button>
        
        <h2 className="text-2xl font-black mb-6 uppercase italic tracking-tighter text-slate-800">Yangi ijod namunasi</h2>
        
        {/* TABLAR (Kategoriyalar) */}
        <div className="flex bg-gray-100 p-1.5 rounded-[22px] mb-8">
          {['texts', 'images', 'videos'].map((tab) => (
            <button 
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 rounded-[18px] font-black text-[10px] uppercase transition-all ${activeTab === tab ? 'bg-white text-orange-500 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab === 'texts' ? 'Matn' : tab === 'images' ? 'Rasm' : 'Video'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* MATN UCHUN INPUTLAR */}
          {activeTab === 'texts' && (
            <>
              <select 
                className="w-full p-4 bg-gray-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-orange-400 text-slate-600"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="sher">She'r</option>
                <option value="hikoya">Hikoya</option>
              </select>
              <textarea 
                required 
                placeholder="Matn mazmuni..."
                className="w-full p-5 bg-gray-50 rounded-[30px] h-40 outline-none border-2 border-transparent focus:border-orange-400 resize-none font-medium text-slate-600 shadow-inner"
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
              />
            </>
          )}

          {/* RASM VA VIDEO UCHUN INPUTLAR */}
          {activeTab !== 'texts' && (
            <>
              <input 
                required 
                placeholder="Sarlavha (Title)"
                className="w-full p-4 bg-gray-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-orange-400 text-slate-600 shadow-inner"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
              <input 
                required 
                placeholder={activeTab === 'images' ? "image_path (masalan: uploads/rasm.jpg)" : "video_path (masalan: uploads/video.mp4)"}
                className="w-full p-4 bg-gray-50 rounded-2xl font-mono text-xs outline-none border-2 border-transparent focus:border-orange-400 text-slate-500 shadow-inner"
                value={formData.path}
                onChange={(e) => setFormData({...formData, path: e.target.value})}
              />
              {activeTab === 'images' && (
                <textarea 
                  placeholder="Qisqacha tavsif (Description)..."
                  className="w-full p-4 bg-gray-50 rounded-2xl h-24 outline-none border-2 border-transparent focus:border-orange-400 text-slate-600 shadow-inner resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              )}
            </>
          )}

          {/* YUBORISH TUGMASI */}
          <button 
            disabled={loading}
            className="w-full bg-[#FF7043] hover:bg-[#F4511E] text-white font-black py-5 rounded-[25px] shadow-lg shadow-orange-100 active:scale-95 transition-all uppercase tracking-[2px] text-xs disabled:opacity-50"
          >
            {loading ? "SAQLANMOQDA..." : "SAQLASH"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}