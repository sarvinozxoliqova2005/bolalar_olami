/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // 1. Avvaldan login qilganini tekshirish
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/admin");
    }
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // MUHIM: URL manzilini Swagger "Request URL" dan olib qo'ying. 
      // Odatda /api-docs emas, /api/login yoki shunchaki /login bo'ladi.
      const API_URL = "http://192.168.0.193:4000/login"; 

      const res = await axios.post(API_URL, {
        username: username,
        password: password
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log("Serverdan kelgan javob:", res.data);

      // 2. Tokenni tekshirish (ba'zan res.data.data.token bo'lishi mumkin)
      const token = res.data?.token || res.data?.accessToken;

      if (token) {
        localStorage.setItem("token", token);
        // Muvaffaqiyatli kirish signali
        router.push("/admin");
      } else {
        alert("Server token qaytarmadi. API javobini tekshiring.");
      }

    } catch (err) {
      // 3. Xatolikni batafsil ko'rsatish
      console.error("To'liq xato obyekti:", err);
      
      let errorMsg = "Tizimga kirishda xatolik yuz berdi";
      
      if (err.response) {
        // Server xato qaytardi (400, 401, 404, 500)
        errorMsg = err.response.data?.message || "Login yoki parol noto'g'ri!";
      } else if (err.request) {
        // Serverga so'rov ketdi, lekin javob kelmadi (Network error)
        errorMsg = "Server bilan aloqa bog'lanmadi. Internetni yoki Server IP manzilini tekshiring.";
      }

      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E0F2FE] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* FON ELEMENTI */}
      <div className="absolute top-10 left-10 opacity-60 italic text-blue-400 font-bold hidden md:block">
        Bolalar Gazetasi 📰
      </div>

      <div className="w-full max-w-[420px] z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full border-4 border-[#A78BFA] overflow-hidden bg-white shadow-lg">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="Admin profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-black text-[#1D4ED8] text-center uppercase italic">
            Tahririyatga kirish
          </h1>
        </div>

        <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-2xl border border-white">
          <form onSubmit={handleLogin} className="space-y-6">
            
            <div>
              <label className="block text-[#3B82F6] font-black text-sm mb-2 ml-2">
                Foydalanuvchi nomi
              </label>
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username..."
                className="w-full px-6 py-4 rounded-3xl bg-[#F8FAFC] border-2 border-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-slate-600"
              />
            </div>

            <div>
              <label className="block text-[#A855F7] font-black text-sm mb-2 ml-2">
                Parol
              </label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="w-full px-6 py-4 rounded-3xl bg-[#F8FAFC] border-2 border-purple-100 focus:border-purple-400 outline-none transition-all font-bold text-slate-600"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-4 text-white font-black rounded-3xl shadow-lg active:scale-95 transition-all uppercase 
                ${loading ? "bg-gray-400" : "bg-[#2ECC71] hover:bg-[#27ae60]"}`}
            >
              {loading ? "Yuklanmoqda..." : "Kirish"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;