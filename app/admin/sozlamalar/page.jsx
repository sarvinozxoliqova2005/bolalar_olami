/* eslint-disable react/no-unescaped-entities */
"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Settings, Camera, Save, Globe, Lock, User } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const BASE_URL = "http://192.168.0.193:4000/api-docs";

export default function Sozlamalar() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);
    const [formData, setFormData] = useState({
        username: '',
        age: '',
        currentPassword: '',
        newPassword: '',
        avatar: null
    });

    // 1. Foydalanuvchi ma'lumotlarini yuklash
    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem("token");
            try {
                const res = await axios.get(`${BASE_URL}/auth/me`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.data) {
                    setFormData(prev => ({
                        ...prev,
                        username: res.data.username || '',
                        age: res.data.age || ''
                    }));
                    if (res.data.avatar) {
                        setPreviewImage(`${BASE_URL}/${res.data.avatar}`);
                    }
                }
            } catch (err) {
                console.error("Yuklashda xato:", err);
            }
        };
        fetchUserData();
    }, []);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, avatar: file });
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        setLoading(true);
        const token = localStorage.getItem("token");
        
        const data = new FormData();
        data.append('username', formData.username);
        data.append('age', formData.age);
        if (formData.avatar) data.append('avatar', formData.avatar);
        if (formData.newPassword) {
            data.append('currentPassword', formData.currentPassword);
            data.append('newPassword', formData.newPassword);
        }

        try {
            await axios.put(`${BASE_URL}/auth/update`, data, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            
            toast.success("Muvaffaqiyatli saqlandi! ✨");
            setTimeout(() => {
                router.push('/admin'); 
            }, 1500);

        } catch (err) {
            toast.error(err.response?.data?.message || "Xatolik yuz berdi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F9FB] pb-20 font-sans p-6">
            <Toaster position="top-center" />
            
            {/* Header (Rasmdagidek) */}
            <header className="max-w-6xl mx-auto flex items-center gap-4 mb-10">
                <div className="w-16 h-16 bg-orange-500 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-orange-200">
                    <Settings size={32} />
                </div>
                <div>
                    <h1 className="text-4xl font-black text-[#1E293B]">Sozlamalar</h1>
                    <p className="text-orange-500 font-bold text-sm">O'z dunyongizni moslashtiring!</p>
                </div>
            </header>

            <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* 1-blok: PROFIL RASMI (Ko'k gradientli fon) */}
                <div className="bg-[#EEF2FF] rounded-[45px] p-10 flex flex-col items-center border border-white shadow-sm relative">
                    <p className="text-[11px] font-black text-[#6366F1] uppercase tracking-[2px] mb-8 flex items-center gap-2">
                        <User size={14} /> Profil Rasmi
                    </p>
                    <div className="relative">
                        <div className="w-44 h-44 rounded-full border-[10px] border-white shadow-2xl overflow-hidden bg-white">
                            <img 
                                src={previewImage || "https://api.dicebear.com/7.x/bottts/svg?seed=Felix"} 
                                className="w-full h-full object-cover" 
                                alt="Avatar" 
                            />
                        </div>
                        <label className="absolute bottom-1 right-1 bg-orange-500 p-3 rounded-2xl text-white shadow-lg cursor-pointer hover:scale-110 transition-transform border-4 border-white">
                            <Camera size={20} />
                            <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                        </label>
                    </div>
                    <button 
                        onClick={() => document.querySelector('input[type="file"]').click()}
                        className="mt-8 px-10 py-3 bg-white text-[#6366F1] font-black rounded-2xl shadow-sm hover:shadow-md transition-all text-[11px] uppercase tracking-wider"
                    >
                        Rasm yuklash
                    </button>
                </div>

                {/* 2-blok: PAROLNI O'ZGARTIRISH (Pushti/Sariq fon) */}
                <div className="bg-[#FFF7ED] rounded-[45px] p-10 border border-white shadow-sm">
                    <p className="text-[11px] font-black text-[#F97316] uppercase tracking-[2px] mb-8 flex items-center gap-2">
                        <Lock size={14} /> Parolni o'zgartirish
                    </p>
                    <div className="space-y-4">
                        <input 
                            type="password" 
                            placeholder="Hozirgi parol" 
                            className="w-full px-7 py-5 rounded-[22px] bg-white border-none shadow-sm focus:ring-2 ring-orange-100 font-bold text-gray-500"
                            value={formData.currentPassword}
                            onChange={(e) => setFormData({...formData, currentPassword: e.target.value})}
                        />
                        <input 
                            type="password" 
                            placeholder="Yangi parol" 
                            className="w-full px-7 py-5 rounded-[22px] bg-white border-none shadow-sm focus:ring-2 ring-orange-100 font-bold text-gray-500"
                            value={formData.newPassword}
                            onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                        />
                    </div>
                </div>

                {/* 3-blok: ISM VA YOSH (Yashil fon) */}
                <div className="bg-[#ECFDF5] rounded-[45px] p-10 border border-white shadow-sm">
                    <p className="text-[11px] font-black text-[#10B981] uppercase tracking-[2px] mb-8">Ism va Yosh</p>
                    <div className="space-y-6">
                        <div>
                            <label className="text-[10px] font-black text-[#10B981] uppercase ml-3 mb-2 block">Ismingiz nima?</label>
                            <input 
                                type="text" 
                                className="w-full px-7 py-5 rounded-[22px] bg-white border-none shadow-sm font-black text-slate-700"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-[#10B981] uppercase ml-3 mb-2 block">Yoshingiz nechada?</label>
                            <input 
                                type="number" 
                                className="w-full px-7 py-5 rounded-[22px] bg-white border-none shadow-sm font-black text-slate-700"
                                value={formData.age}
                                onChange={(e) => setFormData({...formData, age: e.target.value})}
                            />
                        </div>
                    </div>
                </div>

                {/* 4-blok: TIL TANLASH (Oq fon) */}
                <div className="bg-white rounded-[45px] p-10 border border-gray-100 shadow-sm">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] mb-8 flex items-center gap-2">
                        <Globe size={14} /> Tilni tanlang
                    </p>
                    <select className="w-full px-7 py-5 rounded-[22px] bg-[#F8FAFC] border-none outline-none font-bold text-slate-600 appearance-none shadow-inner">
                        <option>O'zbekcha</option>
                        <option>English</option>
                    </select>
                    
                    <div className="mt-10 space-y-4">
                        <div className="flex items-center justify-between p-5 bg-[#F8FAFC] rounded-2xl border border-gray-50">
                            <span className="text-sm font-bold text-slate-600">Dars eslatmalari</span>
                            <div className="w-12 h-6 bg-orange-500 rounded-full relative">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-5 bg-[#F8FAFC] rounded-2xl border border-gray-50 opacity-50">
                            <span className="text-sm font-bold text-slate-600">Yangi tanlovlar</span>
                            <div className="w-12 h-6 bg-slate-200 rounded-full relative">
                                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Bottom Bar: Robot va Saqlash tugmasi */}
            <div className="max-w-6xl mx-auto mt-12 bg-white p-6 rounded-[35px] shadow-2xl shadow-slate-200/50 flex items-center justify-between border border-gray-50">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-yellow-400 rounded-3xl flex items-center justify-center shadow-lg shadow-yellow-100 animate-bounce">
                        <img src="https://api.dicebear.com/7.x/bottts/svg?seed=helper" className="w-12 h-12" alt="bot" />
                    </div>
                    <div className="bg-[#F8FAFC] px-6 py-3 rounded-2xl border border-gray-100">
                        <p className="text-slate-500 text-xs font-bold italic">"Hammasi xavfsiz!"</p>
                    </div>
                </div>
                
                <button 
                    onClick={handleSave}
                    disabled={loading}
                    className={`flex items-center gap-3 px-14 py-5 rounded-[25px] font-black text-white uppercase text-sm tracking-widest transition-all active:scale-95 shadow-2xl ${loading ? 'bg-gray-400' : 'bg-[#22C55E] shadow-[#22C55E]/20 hover:bg-[#16A34A]'}`}
                >
                    <Save size={20} />
                    {loading ? "Saqlanmoqda..." : "Saqlash"}
                </button>
            </div>

            <footer className="mt-12 text-center text-[10px] font-bold text-gray-300 uppercase tracking-[3px]">
                © 2024 IJODIY DUNYO - BOLALAR UCHUN MEHR BILAN YARATILGAN
            </footer>
        </div>
    );
}