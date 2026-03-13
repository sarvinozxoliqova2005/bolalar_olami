"use client"
import Image from 'next/image';
import GetUse from '../hook/GetUse';

export default function YulduzliTunlar() {
  const { data: videos } = GetUse("videos");
  const { data: texts } = GetUse("texts");
  const { data: images } = GetUse("images");

  // Barcha ma'lumotlarni yig'ish
  const combinedData = [...(videos || []), ...(texts || []), ...(images || [])];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 font-sans">
      <div className="flex items-center gap-3 mb-12">
        <span className="text-4xl">🌟</span>
        <h2 className="text-4xl font-black text-gray-800">Yulduzli tavsiyalar olami</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {combinedData.map((item, idx) => (
          <div key={idx} className="group">
            <div className="relative h-60 w-full mb-4 overflow-hidden rounded-[35px] shadow-lg border-2 border-gray-50">
              <Image src={item.image || item.url || "/placeholder.png"} alt="Ijod" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <h5 className="font-bold text-lg px-1 group-hover:text-red-600 transition-colors">{item.title || item.name}</h5>
            <p className="text-gray-400 text-sm italic px-1">Muallif: {item.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}