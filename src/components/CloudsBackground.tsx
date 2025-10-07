"use client";

export default function CloudsBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Cloud 1 */}
      <div className="absolute top-[10%] left-[5%] animate-float-slow">
        <div className="relative w-32 h-16">
          <div className="absolute top-4 left-0 w-12 h-12 bg-white/40 rounded-full blur-sm"></div>
          <div className="absolute top-2 left-6 w-16 h-16 bg-white/50 rounded-full blur-sm"></div>
          <div className="absolute top-4 left-14 w-12 h-12 bg-white/40 rounded-full blur-sm"></div>
        </div>
      </div>

      {/* Cloud 2 */}
      <div className="absolute top-[20%] right-[10%] animate-float-medium">
        <div className="relative w-40 h-20">
          <div className="absolute top-5 left-0 w-14 h-14 bg-white/35 rounded-full blur-sm"></div>
          <div className="absolute top-2 left-8 w-20 h-20 bg-white/45 rounded-full blur-sm"></div>
          <div className="absolute top-5 left-18 w-14 h-14 bg-white/35 rounded-full blur-sm"></div>
        </div>
      </div>

      {/* Cloud 3 */}
      <div className="absolute top-[60%] left-[15%] animate-float-fast">
        <div className="relative w-28 h-14">
          <div className="absolute top-3 left-0 w-10 h-10 bg-white/40 rounded-full blur-sm"></div>
          <div className="absolute top-1 left-5 w-14 h-14 bg-white/50 rounded-full blur-sm"></div>
          <div className="absolute top-3 left-12 w-10 h-10 bg-white/40 rounded-full blur-sm"></div>
        </div>
      </div>

      {/* Cloud 4 */}
      <div className="absolute top-[70%] right-[20%] animate-float-slow">
        <div className="relative w-36 h-18">
          <div className="absolute top-4 left-0 w-12 h-12 bg-white/35 rounded-full blur-sm"></div>
          <div className="absolute top-1 left-7 w-18 h-18 bg-white/45 rounded-full blur-sm"></div>
          <div className="absolute top-4 left-16 w-12 h-12 bg-white/35 rounded-full blur-sm"></div>
        </div>
      </div>

      {/* Cloud 5 */}
      <div className="absolute top-[35%] left-[70%] animate-float-medium">
        <div className="relative w-32 h-16">
          <div className="absolute top-4 left-0 w-11 h-11 bg-white/40 rounded-full blur-sm"></div>
          <div className="absolute top-2 left-6 w-16 h-16 bg-white/50 rounded-full blur-sm"></div>
          <div className="absolute top-4 left-14 w-11 h-11 bg-white/40 rounded-full blur-sm"></div>
        </div>
      </div>

      {/* Cloud 6 */}
      <div className="absolute top-[45%] right-[5%] animate-float-fast">
        <div className="relative w-30 h-15">
          <div className="absolute top-3 left-0 w-10 h-10 bg-white/35 rounded-full blur-sm"></div>
          <div className="absolute top-0 left-5 w-15 h-15 bg-white/45 rounded-full blur-sm"></div>
          <div className="absolute top-3 left-13 w-10 h-10 bg-white/35 rounded-full blur-sm"></div>
        </div>
      </div>

      {/* Cloud 7 - Small */}
      <div className="absolute top-[15%] left-[40%] animate-float-slow">
        <div className="relative w-24 h-12">
          <div className="absolute top-3 left-0 w-8 h-8 bg-white/40 rounded-full blur-sm"></div>
          <div className="absolute top-1 left-4 w-12 h-12 bg-white/50 rounded-full blur-sm"></div>
          <div className="absolute top-3 left-10 w-8 h-8 bg-white/40 rounded-full blur-sm"></div>
        </div>
      </div>

      {/* Cloud 8 - Small */}
      <div className="absolute top-[80%] left-[45%] animate-float-medium">
        <div className="relative w-28 h-14">
          <div className="absolute top-3 left-0 w-9 h-9 bg-white/35 rounded-full blur-sm"></div>
          <div className="absolute top-0 left-5 w-14 h-14 bg-white/45 rounded-full blur-sm"></div>
          <div className="absolute top-3 left-12 w-9 h-9 bg-white/35 rounded-full blur-sm"></div>
        </div>
      </div>
    </div>
  );
}
