/* eslint-disable react/no-unescaped-entities */
"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Book, PenTool, Clapperboard as Movie, Palette, Home, Star, Feather as Quill } from 'lucide-react';

export default function GazetaPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF0] font-sans pb-20">
      {/* --- HEADER SECTION --- */}
      <header className="flex flex-col items-center pt-10 pb-6 text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center mb-4 border-4 border-pink-200"
        >
          <span className="text-4xl">🐱</span>
        </motion.div>
        <h1 className="text-4xl font-black text-pink-500 mb-2">Bolalar Gazetasi</h1>
        <p className="text-sky-400 font-bold tracking-wide">Bilim va quvonch maskani!</p>

        {/* --- NAVBAR --- */}
        <nav className="mt-8 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-sm border border-orange-100 flex gap-6">
          <NavLink href="/" icon={<Home size={18} />} label="Asosiy" color="text-orange-400" />
          <NavLink href="/kashfiyotlar?type=hikoyalar" icon={<Book size={18} />} label="Hikoyalar" color="text-sky-400" />
          <NavLink href="/kashfiyotlar?type=sherlar" icon={<Quill size={18} />} label="Ijod" color="text-orange-500" />
          <NavLink href="/kashfiyotlar?type=videolar" icon={<Star size={18} />} label="Ertaklar" color="text-blue-500" />
        </nav>
      </header>

      {/* --- ACTION BUTTON --- */}
      <div className="flex justify-center my-10">
        <Link  href={"/login"}
          whileHover={{ scale: 1.1, rotate: -2 }}
          whileTap={{ scale: 0.9 }}
          className="bg-orange-500 text-white px-10 py-4 rounded-full font-black text-lg shadow-[0_10px_0_rgb(234,88,12)] hover:shadow-[0_5px_0_rgb(234,88,12)] hover:translate-y-1 transition-all flex items-center gap-2"
        >
          O'z hikoyangni yubor! 🚀
        </Link >
      </div>

      {/* --- GRID CARDS --- */}
      <main className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Yangi Hikoyalar */}
        <GazetaCard 
          href="/kashfiyotlar?type=hikoyalar"
          title="Yangi Hikoyalar"
          desc="Sehrli dunyoga sayohat qiling va yangi qahramonlar bilan tanishing!"
          icon={<Book size={40} />}
          bgColor="bg-yellow-100"
          btnText="O'QISH"
          btnColor="text-orange-500"
          imgSrc="https://img.freepik.com/free-photo/open-book-with-fairytale-scene_23-2150793694.jpg"
        />

        {/* She'rlar Bog'i */}
        <GazetaCard 
          href="/kashfiyotlar?type=sherlar"
          title="She'rlar Bog'i"
          desc="Eng shirin so'zlar va quvnoq qofiyalar maskani."
          icon={<PenTool size={40} />}
          bgColor="bg-pink-100"
          btnText="O'QISH"
          btnColor="text-pink-500"
          isDrawing
        />

        {/* Videolar & Ertaklar */}
        <GazetaCard 
          href="/kashfiyotlar?type=videolar"
          title="Videolar & Ertaklar"
          desc="Multfilmlar va audio ertaklarni tomosha qiling!"
          icon={<Movie size={40} />}
          bgColor="bg-sky-100"
          btnText="KO'RISH"
          btnColor="text-sky-500"
          isVideo
        />

        {/* Bolalar Portfeli */}
        <GazetaCard 
          href="/kashfiyotlar?type=portfel"
          title="Bolalar Portfeli"
          desc="Siz chizgan rasmlar va yaratgan ijod namunalari galereyasi."
          icon={<Palette size={40} />}
          bgColor="bg-green-100"
          btnText="GALEREYA"
          btnColor="text-green-500"
          isGallery
        />
      </main>

      {/* --- FOOTER --- */}
      <footer className="mt-20 text-center text-gray-400 text-sm border-t border-orange-100 pt-10">
        <div className="flex justify-center gap-6 mb-4 text-2xl opacity-50">
          <span>🐘</span> <span>🧸</span> <span>☀️</span> <span>🎨</span>
        </div>
        <p>© 2026 BOLALAR GAZETASI. MEHR BILAN YARATILGAN ❤️</p>
        <div className="flex justify-center gap-4 mt-2 font-bold text-sky-400 uppercase text-[10px]">
          <Link href="#">Biz haqimizda</Link>
          <Link href="#">Ota-onalar uchun</Link>
          <Link href="#">Aloqa</Link>
        </div>
      </footer>
    </div>
  );
}

// --- YORDAMCHI KOMPONENTLAR ---

function NavLink({ href, icon, label, color, active }) {
  return (
    <Link href={href} className={`flex items-center gap-1 text-[12px] font-bold ${color} ${active ? 'opacity-100' : 'opacity-60 hover:opacity-100 transition-opacity'}`}>
      {icon} {label}
    </Link>
  );
}

function GazetaCard({ href, title, desc, icon, bgColor, btnText, btnColor, imgSrc, isVideo, isGallery, isDrawing }) {
  return (
    <motion.div 
      whileHover={{ y: -15 }}
      className={`${bgColor} rounded-[45px] p-8 flex flex-col items-center text-center shadow-sm hover:shadow-2xl transition-all duration-500`}
    >
      <div className="text-gray-700 mb-2">{icon}</div>
      <h3 className={`text-2xl font-black mb-2 ${btnColor}`}>{title}</h3>
      <p className="text-gray-500 text-[12px] leading-relaxed mb-6 px-4">{desc}</p>
      
      {/* Content Area */}
      <div className="w-full aspect-square max-h-[220px] bg-white rounded-3xl mb-8 overflow-hidden relative shadow-inner border-8 border-white">
        {imgSrc && <Image src={imgSrc} alt={title} fill className="object-cover" />}
        {isDrawing && (
          <div className="flex items-center justify-center h-full text-4xl">
             ✨ ✍️ ⭐
          </div>
        )}
        {isVideo && (
          <div className="bg-gray-900 h-full flex items-center justify-center group cursor-pointer">
             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-125 transition-transform">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-blue-500 border-b-[10px] border-b-transparent ml-1"></div>
             </div>
          </div>
        )}
        {isGallery && (
          <div className="grid grid-cols-2 gap-2 p-4 h-full">
            <div className="bg-purple-100 rounded-xl"></div>
            <div className="bg-pink-100 rounded-xl"></div>
            <div className="bg-orange-100 rounded-xl"></div>
            <div className="bg-red-100 rounded-xl"></div>
          </div>
        )}
      </div>

      <Link href={href}>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`bg-white ${btnColor} font-black px-8 py-2 rounded-full shadow-md text-sm flex items-center gap-2 hover:shadow-lg transition-all`}
        >
          {btnText} <span className="text-lg">→</span>
        </motion.button>
      </Link>
    </motion.div>
  );
}