"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { User, Phone, Lock, UserCircle } from 'lucide-react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone_number: '',
    username: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };


  const handleRegister = async (e) => {
    e.preventDefault(); 
    setLoading(true);

    try {
      const res = await axios.post("http://192.168.0.193:4000/api-docs/register", formData);

      if (res.status === 201 || res.status === 200) {
        alert("Tabriklaymiz! Ro'yxatdan muvaffaqiyatli o'tdingiz ✨");
        router.push("/login");
      }
    } catch (err) {
      console.error("Registratsiya xatosi:", err);
      const msg = err.response?.data?.message || "Xatolik yuz berdi. Username band bo'lishi mumkin!";
      alert("Xato: " + msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E0F2FE] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-10 left-10 opacity-60 animate-bounce">
        <svg width="120" height="50" viewBox="0 0 100 40" fill="white">
          <circle cx="20" cy="25" r="15" /><circle cx="45" cy="20" r="20" /><circle cx="75" cy="25" r="15" />
        </svg>
      </div>

      <div className="w-full max-w-[550px] z-10">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-white p-3 rounded-full shadow-lg mb-4 text-4xl">🚀</div>
          <h1 className="text-3xl md:text-4xl font-black text-[#1D4ED8] text-center uppercase italic">
            Xush kelibsiz, <span className="text-[#F97316]">yosh ijodkor!</span>
          </h1>
        </div>

        <div className="bg-white rounded-[45px] p-8 md:p-10 shadow-2xl border-4 border-white">
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[#3B82F6] font-black text-sm ml-2">
                  <User size={16} /> Ismingiz
                </label>
                <input 
                  name="name" 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ali"
                  className="w-full px-6 py-4 rounded-[25px] bg-[#F8FAFC] border-2 border-blue-200 focus:border-blue-400 outline-none transition-all font-bold text-slate-700"
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[#3B82F6] font-black text-sm ml-2">
                  Familyangiz
                </label>
                <input 
                  name="surname"
                  type="text" 
                  required
                  value={formData.surname}
                  onChange={handleChange}
                  placeholder="Valiyev"
                  className="w-full px-6 py-4 rounded-[25px] bg-[#F8FAFC] border-2 border-blue-200 focus:border-blue-400 outline-none transition-all font-bold text-slate-700"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[#3B82F6] font-black text-sm ml-2">
                  <Phone size={16} /> Telefon
                </label>
                <input 
                  name="phone_number"
                  type="tel" 
                  required
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="+998"
                  className="w-full px-6 py-4 rounded-[25px] bg-[#F8FAFC] border-2 border-blue-200 focus:border-blue-400 outline-none transition-all font-bold text-slate-700"
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[#3B82F6] font-black text-sm ml-2">
                  <UserCircle size={16} /> Username
                </label>
                <input 
                  name="username"
                  type="text" 
                  required
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="alijon123"
                  className="w-full px-6 py-4 rounded-[25px] bg-[#F8FAFC] border-2 border-blue-200 focus:border-blue-400 outline-none transition-all font-bold text-slate-700"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[#A855F7] font-black text-sm ml-2">
                <Lock size={16} /> Maxfiy so'z
              </label>
              <input 
                name="password"
                type="password" 
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-6 py-4 rounded-[25px] bg-[#F8FAFC] border-2 border-purple-200 focus:border-purple-400 outline-none transition-all font-bold text-slate-700"
              />
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#F97316] hover:bg-[#ea580c] text-white font-black rounded-[25px] shadow-lg active:scale-95 transition-all uppercase border-b-4 border-orange-700 disabled:opacity-50"
              >
                {loading ? "Yuborilmoqda..." : "Ro'yxatdan o'tish ✨"}
              </button>
              
              <div className="flex items-center justify-center gap-2 text-sm">
                <span className="text-slate-400 font-bold">A'zosiz?</span>
                <Link href="/" className="text-[#3B82F6] font-black hover:underline underline-offset-4">
                  Kirish qiling
                </Link>
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;