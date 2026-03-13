"use client"
import { BookOpen, PenTool, PlayCircle, UserCircle, Star, ChevronRight, Search } from 'lucide-react';
import { motion } from 'framer-motion'
import Link from 'next/link';
import Image from 'next/image';
import GetUse from './hook/GetUse';
import avatar from "./assets/avatar.svg";

export default function HomePage() {
  const BASE_URL = "http://192.168.0.193:4000";

  const { data: rawData, loading } = GetUse("videos");
  const recommendations = Array.isArray(rawData) 
    ? rawData 
    : (rawData?.data && Array.isArray(rawData.data) ? rawData.data : []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <nav className="max-w-7xl mx-auto py-4 px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-red-600 p-2 rounded-full transition-transform group-hover:rotate-12">
              <div className="w-4 h-4 border-2 border-white rounded-full"></div>
            </div>
            <span className="font-bold text-xl tracking-tighter">
              Bolalar <span className="text-red-600 uppercase">olami</span>
            </span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/yulduzliTun" className="hover:text-red-600 transition-colors relative group">
              Yulduzli Tunlar
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/gazeta" className="hover:text-red-600 transition-colors relative group">
              Bolalar gazetasi
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 cursor-pointer hover:text-red-600" />
            <Link href="/register" className='px-4 py-2 bg-[#E7000B] text-white font-medium rounded-full text-sm'>
              Ro'yxatdan o'tish
            </Link>
            <Link href="/login" className="w-10 h-10 rounded-full bg-orange-100 overflow-hidden border-2 border-transparent hover:border-red-600 transition-all">
              <Image src={avatar} alt='User'/>
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-8">
        <section className="flex flex-col lg:flex-row items-center gap-12 py-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <h1 className="text-6xl font-black leading-tight mb-6 tracking-tighter uppercase italic">
              Ijodkorlik <span className="text-red-600">olamiga</span> xush kelibsiz!
            </h1>
            <p className="text-gray-500 text-lg mb-8">O'z tasavvuringizni ishga soling va yangi dunyolarni kashf qiling!</p>
            <motion.div>
              <Link href="/login" className="bg-red-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-red-700 transition-all inline-block">
                Hikoyangni joylashtir!
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="flex-1 h-[400px] w-full bg-[#EAE8E4] rounded-[50px] border-[12px] border-white shadow-2xl flex items-center justify-center"
          >
            <h2 className="text-6xl font-serif text-[#C5B8A5] opacity-40 select-none">STORY</h2>
          </motion.div>
        </section>

        <section className="py-16 text-center">
          <motion.h2 
            {...fadeInUp}
            className="text-3xl font-black mb-12 italic uppercase"
          >
            Kashfiyotlar maydonchasi
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <CategoryCard href="/kashfiyotlar?type=hikoyalar" title="Yangi hikoyalar" icon={<BookOpen />} color="bg-sky-400" />
            <CategoryCard href="/kashfiyotlar?type=sherlar" title="She'rlar olami" icon={<PenTool />} color="bg-amber-400" />
            <CategoryCard href="/kashfiyotlar?type=videolar" title="Video ertaklar" icon={<PlayCircle />} color="bg-lime-500" />
            <CategoryCard href="/kashfiyotlar?type=portfel" title="Bolalar portfeli" icon={<UserCircle />} color="bg-purple-500" />
          </motion.div>
        </section>
        
        <section className="py-16">
          <motion.div 
            {...fadeInUp}
            className="flex items-center justify-between mb-10"
          >
            <div className="flex items-center gap-2">
              <Star className="text-red-600 fill-red-600 animate-pulse" />
              <h2 className="text-3xl font-black italic uppercase">Yulduzli tavsiyalar</h2>
            </div>
            <Link href="/kashfiyotlar?type=videolar" className="text-red-600 font-bold flex items-center gap-1 text-sm group">
              Hammasini ko'rish 
              <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {loading ? (
              <div className="col-span-full py-10 text-center text-gray-400 font-bold uppercase tracking-widest">Yuklanmoqda... 🚀</div>
            ) : recommendations.length > 0 ? (
              recommendations.slice(0, 3).map((item, idx) => (
                <motion.div 
                  key={item.id || idx} 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden rounded-[35px] mb-4 border-4 border-white shadow-md transition-all group-hover:shadow-2xl bg-gray-100">
                    <Image 
                      src={item.image_path ? `${BASE_URL}/${item.image_path}` : "https://via.placeholder.com/400x300?text=Video+Cover"} 
                      alt={item.title || "Video"} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110" 
                      unoptimized 
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                        <PlayCircle size={48} className="text-white drop-shadow-lg" />
                    </div>
                  </div>
                  <h4 className="font-bold text-xl group-hover:text-red-600 transition-colors">
                    {item.main_title || item.title || "Sarlavhasiz"}
                  </h4>
                  <p className="text-gray-400 text-sm italic font-medium">
                    Video fayl • {new Date(item.created_at || Date.now()).toLocaleDateString()}
                  </p>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-gray-100 rounded-[40px] border-2 border-dashed border-gray-300">
                <p className="text-gray-400 font-bold uppercase">Hozircha videolar mavjud emas 🧸</p>
              </div>
            )}
          </motion.div>
        </section>
      </main>
    </div>
  );
}

function CategoryCard({ href, title, icon, color }) {
  return (
    <Link href={href}>
      <motion.div 
        variants={{
          hidden: { opacity: 0, scale: 0.9 },
          show: { opacity: 1, scale: 1 }
        }}
        whileHover={{ 
          y: -8, 
          scale: 1.05,
          transition: { duration: 0.4, ease: "easeOut" } 
        }}
        whileTap={{ scale: 0.95 }}
        className={`${color} p-8 rounded-[35px] text-white flex flex-col items-center gap-4 cursor-pointer shadow-lg transition-shadow hover:shadow-2xl`}
      >
        <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
          {icon}
        </div>
        <h4 className="font-bold text-lg leading-tight">{title}</h4>
      </motion.div>
    </Link>
  );
}