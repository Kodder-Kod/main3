import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-800 p-6">
      {/* LOGO */}
    
      {/* CARD */}
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md text-center border-t-8 border-[#0056A6]">
        
        {/* IMAGE */}
        <Image
          src="/dream_logo.jpg" // <-- Replace image easily
          alt="Maintenance"
          width={300}
          height={300}
          className="mx-auto mb-4 rounded-lg"
        />

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-[#0056A6] mb-4">
          Site Under Maintenance
        </h1>

        {/* MESSAGE */}
        <p className="text-gray-600 text-lg mb-6">
          We are currently updating our system to serve you better.
          <br />
          Please check back shortly
        </p>

        {/* BRAND COLORS BAR */}
        <div className="flex gap-2 justify-center mt-4">
          <div className="w-7 h-2 rounded bg-[#0056A6]"></div>
          <div className="w-7 h-2 rounded bg-[#FF7F00]"></div>
          <div className="w-7 h-2 rounded bg-[#ffffff] border"></div>
        </div>
      </div>

      {/* FOOTER */}
      <p className="text-sm text-gray-500 mt-6">
        © {new Date().getFullYear()} Dream Inspiration Academy Kenya
      </p>
    </div>
  );
}
