
const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      {/* Markaziy animatsiya bloki */}
      <div className="relative flex h-24 w-24 items-center justify-center">
        
        {/* Tashqi aylanuvchi kamalak (Saytingizdagi 4 ta rang) */}
        <div className="absolute h-full w-full animate-spin rounded-full border-4 border-solid border-t-[#00BFFF] border-r-[#FFB800] border-b-[#7ED321] border-l-[#BD10E0]"></div>
        
        {/* Ichki pulsatsiya qiluvchi nuqta (Saytingizdagi qizil rang) */}
        <div className="h-10 w-10 animate-ping rounded-full bg-[#FF2D55] opacity-75"></div>
      </div>

      {/* Sayt nomi va yuklanish matni */}
      <div className="mt-8 text-center">
        <h1 className="text-2xl font-black tracking-widest text-gray-800 uppercase">
          Bolalar <span className="text-[#FF2D55]">Olami</span>
        </h1>
        
        {/* Pastdagi kichik nuqtachalar animatsiyasi */}
        <div className="mt-2 flex justify-center gap-2">
          <div className="h-2 w-2 animate-bounce rounded-full bg-[#00BFFF] [animation-delay:-0.3s]"></div>
          <div className="h-2 w-2 animate-bounce rounded-full bg-[#FFB800] [animation-delay:-0.15s]"></div>
          <div className="h-2 w-2 animate-bounce rounded-full bg-[#7ED321]"></div>
        </div>
        
        <p className="mt-4 text-sm font-medium text-gray-400">
          Sehrli dunyo yuklanmoqda...
        </p>
      </div>
    </div>
  );
};

export default Loader;