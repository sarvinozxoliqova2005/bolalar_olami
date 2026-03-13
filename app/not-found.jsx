import Link from 'next/link';

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      {/* Katta 404 raqami sayt ranglarida */}
      <div className="relative mb-8">
        <h1 className="text-[120px] font-black leading-none tracking-tighter sm:text-[180px]">
          <span className="text-[#00BFFF]">4</span>
          <span className="text-[#FF2D55] animate-bounce inline-block mx-2">0</span>
          <span className="text-[#7ED321]">4</span>
        </h1>
        {/* Orqa fondagi dekorativ doiralar */}
        <div className="absolute -top-4 -left-4 h-12 w-12 rounded-full bg-[#FFB800] opacity-20 blur-xl"></div>
        <div className="absolute -bottom-4 -right-4 h-16 w-16 rounded-full bg-[#BD10E0] opacity-20 blur-xl"></div>
      </div>

      {/* Xabarnoma matni */}
      <div className="max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
          Voy! Bu sahifa sehrlanib qolgan shekilli...
        </h2>
        <p className="mt-4 text-lg text-gray-500 font-medium">
          Siz qidirayotgan sarguzashtni topa olmadik. Balki u boshqa ertakda yashiringandir? 
        </p>
      </div>

      {/* Harakatga chaqiruvchi tugmalar */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-[#FF2D55] px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          Bosh sahifaga qaytish
        </Link>
        <Link
          href="/yordam"
          className="rounded-full border-2 border-gray-200 bg-white px-8 py-4 text-lg font-bold text-gray-600 transition-colors hover:bg-gray-50"
        >
          Yordam olish
        </Link>
      </div>

      {/* Pastki qismdagi dekorativ elementlar */}
      <div className="mt-16 flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-[#00BFFF]"></div>
          <div className="h-3 w-3 rounded-full bg-[#FFB800]"></div>
          <div className="h-3 w-3 rounded-full bg-[#7ED321]"></div>
          <div className="h-3 w-3 rounded-full bg-[#BD10E0]"></div>
      </div>
    </div>
  );
};

export default NotFound;